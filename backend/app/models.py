from sqlalchemy import Column, Integer, String, Text, ForeignKey, Date
from sqlalchemy.orm import relationship
from app.database import Base

class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    course_name = Column(String(255))
    fees = Column(Integer)
    duration = Column(String(100))
    career_path = Column(String(255))
    eligibility = Column(String(255))
    description = Column(Text)
    image_url = Column(String(500))
    rating = Column(String(10))  # e.g., "4.8"
    lesson_count = Column(Integer, default=0)
    category = Column(String(100))


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255))
    education = Column(String(255))
    interests = Column(String(255))
    budget = Column(Integer)


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    course_id = Column(Integer, ForeignKey("courses.id"))
    session_date = Column(Date)
    payment_status = Column(String(50))

    student = relationship("Student")
    course = relationship("Course")
