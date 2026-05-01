# schemas.py
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

# Base properties that are shared
class InteractionBase(BaseModel):
    hcp_name: str
    topic: str
    sentiment: Optional[str] = None
    materials_shared: Optional[str] = None
    notes: Optional[str] = None

# Schema for creating a new interaction (Frontend/AI sends this)
class InteractionCreate(InteractionBase):
    pass

# Schema for sending data back to the frontend (Includes ID and Date)
class InteractionResponse(InteractionBase):
    id: int
    interaction_date: datetime

    class Config:
        from_attributes = True  # Tells Pydantic to read data from SQLAlchemy models