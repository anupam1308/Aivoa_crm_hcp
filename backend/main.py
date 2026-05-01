from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware 
from sqlalchemy.orm import Session
from pydantic import BaseModel
from langchain_core.messages import HumanMessage
from agent import agent_graph
import json
import models, schemas
from database import engine, get_db
from dotenv import load_dotenv

# Initialize
load_dotenv()
models.Base.metadata.create_all(bind=engine)
app = FastAPI(title="AI-CRM Backend")

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.post("/chat/")
def chat_with_agent(request: ChatRequest):
    try:
        # Recursion limit to handle complex reasoning
        config = {"recursion_limit": 50}
        
        # Invoke the real LangGraph Agent
        result = agent_graph.invoke(
            {"messages": [HumanMessage(content=request.message)]}, 
            config=config
        )
        
        messages = result.get("messages", [])
        if not messages:
            return {"type": "message", "text": "I'm sorry, I couldn't process that."}

        # Check for Tool Outputs or AI Responses
        for msg in reversed(messages):
            if msg.type == "tool":
                try:
                    data = json.loads(msg.content)
                    if isinstance(data, dict) and "action" in data:
                        return {"type": "action", "data": data, "text": "I've processed that for you."}
                except:
                    return {"type": "message", "text": msg.content}
            
            if msg.type == "ai" and msg.content and not msg.tool_calls:
                return {"type": "message", "text": msg.content}

        return {"type": "message", "text": messages[-1].content}

    except Exception as e:
        return {"type": "error", "text": f"Agent Error: {str(e)}"}

@app.post("/interactions/", response_model=schemas.Interaction)
def create_interaction(interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = models.Interaction(**interaction.dict())
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction