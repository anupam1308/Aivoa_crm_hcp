import os
from dotenv import load_dotenv
from typing import Annotated, TypedDict
from langchain_groq import ChatGroq
from langchain_core.tools import tool
from langchain_core.messages import SystemMessage
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode, tools_condition
from database import SessionLocal
import models
import json

load_dotenv()

# Using Llama 3 for best tool calling performance
llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0)

class AgentState(TypedDict): 
    messages: Annotated[list, add_messages]

@tool
def log_interaction(hcp_name: str, topic: str, sentiment: str = "Neutral", materials_shared: str = "", notes: str = ""):
    """Logs HCP meeting details."""
    return json.dumps({
        "action": "FILL_FORM",
        "extracted_data": {
            "hcp_name": hcp_name, "topic": topic, "sentiment": sentiment,
            "materials_shared": materials_shared, "notes": notes
        }
    })

@tool
def fetch_hcp_history(hcp_name: str):
    """Fetches history from MySQL."""
    db = SessionLocal()
    try:
        records = db.query(models.Interaction).filter(models.Interaction.hcp_name.ilike(f"%{hcp_name}%")).all()
        if not records: return f"No previous records for {hcp_name}."
        return "\n".join([f"- {r.interaction_date}: {r.topic}" for r in records])
    finally:
        db.close()

@tool
def draft_follow_up_email(hcp_name: str, topic: str, sentiment: str):
    """Generates an email draft."""
    return f"Subject: Follow-up: {topic}\n\nDear Dr. {hcp_name}, thanks for the meeting."

tools = [log_interaction, fetch_hcp_history, draft_follow_up_email]
llm_with_tools = llm.bind_tools(tools)

def chatbot(state: AgentState):
    system_prompt = SystemMessage(content="You are a CRM assistant. Use EXACT tool names without prefixes.")
    response = llm_with_tools.invoke([system_prompt] + state["messages"])
    
    # Prefix Fixer Logic
    if hasattr(response, 'tool_calls'):
        for call in response.tool_calls:
            if call['name'].startswith('f '):
                call['name'] = call['name'].replace('f ', '', 1)
    return {"messages": [response]}

graph_builder = StateGraph(AgentState)
graph_builder.add_node("chatbot", chatbot)
graph_builder.add_node("tools", ToolNode(tools))
graph_builder.add_edge(START, "chatbot")
graph_builder.add_conditional_edges("chatbot", tools_condition)
graph_builder.add_edge("tools", "chatbot")
agent_graph = graph_builder.compile()