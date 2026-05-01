# models.py
from sqlalchemy import Column, Integer, String, Text, DateTime, func
from database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    hcp_name = Column(String(100), index=True)
    interaction_date = Column(DateTime(timezone=True), server_default=func.now())
    topic = Column(String(200))
    sentiment = Column(String(50)) # e.g., Positive, Neutral, Negative
    materials_shared = Column(Text) # e.g., Brochures, Links
    notes = Column(Text)