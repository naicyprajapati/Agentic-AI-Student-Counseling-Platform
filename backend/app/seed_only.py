from app.database import engine, Base, SessionLocal
from app.models import Course
from sqlalchemy import text

def seed_only():
    print("Connecting to database...")
    db = SessionLocal()
    
    try:
        # Check if courses already exist
        count = db.query(Course).count()
        print(f"Current course count: {count}")
        
        if count == 0:
            print("Seeding premium data...")
            premium_courses = [
                Course(
                    course_name="AI Engineering Mastery",
                    fees=499,
                    duration="12 Weeks",
                    career_path="AI Engineer, ML Researcher",
                    eligibility="Basic Programming Knowledge",
                    description="Deep dive into Large Language Models, Generative AI, and Neural Networks using PyTorch and OpenAI APIs.",
                    image_url="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
                    rating="4.9",
                    lesson_count=48,
                    category="AI"
                ),
                Course(
                    course_name="Full Stack Web Development",
                    fees=399,
                    duration="16 Weeks",
                    career_path="Full Stack Developer, Frontend Engineer",
                    eligibility="Open for Beginners",
                    description="Master the MERN stack (MongoDB, Express, React, Node.js) and build production-ready applications.",
                    image_url="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
                    rating="4.8",
                    lesson_count=64,
                    category="Web Dev"
                ),
                Course(
                    course_name="UI/UX Design Excellence",
                    fees=299,
                    duration="8 Weeks",
                    career_path="Product Designer, UI Researcher",
                    eligibility="Creative Mindset",
                    description="Learn advanced Figma techniques, design systems, and user-centric psychology for modern digital products.",
                    image_url="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
                    rating="4.7",
                    lesson_count=32,
                    category="Design"
                ),
                Course(
                    course_name="Cybersecurity Essentials Pro",
                    fees=449,
                    duration="10 Weeks",
                    career_path="Security Analyst, Penetration Tester",
                    eligibility="Networking Basics Helpful",
                    description="Protect high-stakes data. Learn network security, ethical hacking, and advanced threat detection strategies.",
                    image_url="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
                    rating="4.9",
                    lesson_count=40,
                    category="Security"
                ),
                Course(
                    course_name="Data Science & Machine Learning",
                    fees=349,
                    duration="14 Weeks",
                    career_path="Data Scientist, Data Analyst",
                    eligibility="Basic Mathematics",
                    description="Extract insights from complex data. Master Python, Pandas, Scikit-learn, and data visualization techniques.",
                    image_url="https://images.pexels.com/photos/3183174/pexels-photo-3183174.jpeg?auto=format&fit=crop&q=80&w=800",
                    rating="4.8",
                    lesson_count=52,
                    category="Data Science"
                ),
                 Course(
                    course_name="Cloud Architecture (AWS/Azure)",
                    fees=599,
                    duration="12 Weeks",
                    career_path="Cloud Architect, DevOps Engineer",
                    eligibility="IT Fundamentals",
                    description="Build scalable, resilient, and secure cloud infrastructure using the industry's leading platforms.",
                    image_url="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
                    rating="4.9",
                    lesson_count=45,
                    category="Cloud"
                )
            ]
            
            db.add_all(premium_courses)
            db.commit()
            print(f"Successfully seeded {len(premium_courses)} premium courses!")
        else:
            print("Courses already exist. Skipping seed.")
        
    except Exception as e:
        db.rollback()
        print(f"FAILED: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    # Ensure tables exist first
    Base.metadata.create_all(bind=engine)
    seed_only()
