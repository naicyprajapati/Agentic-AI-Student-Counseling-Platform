from fastapi import APIRouter
from app.database import SessionLocal
from app.models import Course

router = APIRouter()

@router.get("/courses")
def get_courses(budget: float = None):
    db = SessionLocal()
    q = db.query(Course)
    if budget:
        q = q.filter(Course.fees <= budget)
    return q.limit(10).all()
