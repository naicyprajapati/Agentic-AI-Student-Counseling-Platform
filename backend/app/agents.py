from app.models import Course
from app.database  import SessionLocal

class IntentAgent:
    def run(self, text: str):
        text = text.lower()
        interest = "Data Science" if "data" in text else "Software"
        budget = 150000
        return {"interest": interest, "budget": budget}


class RetrievalAgent:
    def run(self, intent):
        db = SessionLocal()
        return db.query(Course).filter(Course.fees <= intent["budget"]).limit(5).all()


class RecommendationAgent:
    def run(self, courses):
        return [{
            "course": c.course_name,
            "fees": c.fees,
            "duration": c.duration,
            "career": c.career_path
        } for c in courses]
