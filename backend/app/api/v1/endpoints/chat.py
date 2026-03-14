from fastapi import APIRouter
from pydantic import BaseModel

from app.agents import (
    IntentAgent,
    RetrievalAgent,
    RecommendationAgent
)

router = APIRouter()


class ChatRequest(BaseModel):
    session_id: str
    message: str


@router.post("/chat")
def chat(req: ChatRequest):
    intent = IntentAgent().run(req.message)
    courses = RetrievalAgent().run(intent)
    recs = RecommendationAgent().run(courses)

    return {"recommendations": recs}