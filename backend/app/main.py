from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# import routers
from app.api.v1.endpoints import chat, courses, payment

app = FastAPI(title="Agentic AI Counsellor Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Backend running ✅"}

# connect routers
app.include_router(chat.router)
app.include_router(courses.router)
app.include_router(payment.router)