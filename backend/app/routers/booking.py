from fastapi import APIRouter

router = APIRouter()

@router.post("/book-session")
def book():
    return {"status": "Session booked (demo mode)"}
