import pymysql

def manual_sync():
    print("Connecting to database...")
    conn = pymysql.connect(host='localhost', user='root', password='root', database='nextgen_academy')
    cursor = conn.cursor()
    
    try:
        print("Disabling foreign key checks...")
        cursor.execute("SET FOREIGN_KEY_CHECKS = 0;")
        
        print("Dropping and recreating courses table...")
        cursor.execute("DROP TABLE IF EXISTS courses;")
        cursor.execute("""
            CREATE TABLE courses (
                id INT AUTO_INCREMENT PRIMARY KEY,
                course_name VARCHAR(255),
                fees INT,
                duration VARCHAR(100),
                career_path VARCHAR(255),
                eligibility VARCHAR(255),
                description TEXT,
                image_url VARCHAR(500),
                rating VARCHAR(10),
                lesson_count INT,
                category VARCHAR(100)
            );
        """)
        
        print("Seeding premium data...")
        premium_courses = [
            ("AI Engineering Mastery", 499, "12 Weeks", "AI Engineer, ML Researcher", "Basic Programming Knowledge", "Deep dive into Large Language Models, Generative AI, and Neural Networks using PyTorch and OpenAI APIs.", "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800", "4.9", 48, "AI"),
            ("Full Stack Web Development", 399, "16 Weeks", "Full Stack Developer, Frontend Engineer", "Open for Beginners", "Master the MERN stack (MongoDB, Express, React, Node.js) and build production-ready applications.", "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800", "4.8", 64, "Web Dev"),
            ("UI/UX Design Excellence", 299, "8 Weeks", "Product Designer, UI Researcher", "Creative Mindset", "Learn advanced Figma techniques, design systems, and user-centric psychology for modern digital products.", "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800", "4.7", 32, "Design"),
            ("Cybersecurity Essentials Pro", 449, "10 Weeks", "Security Analyst, Penetration Tester", "Networking Basics Helpful", "Protect high-stakes data. Learn network security, ethical hacking, and advanced threat detection strategies.", "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800", "4.9", 40, "Security"),
            ("Data Science & Machine Learning", 349, "14 Weeks", "Data Scientist, Data Analyst", "Basic Mathematics", "Extract insights from complex data. Master Python, Pandas, Scikit-learn, and data visualization techniques.", "https://images.pexels.com/photos/3183174/pexels-photo-3183174.jpeg?auto=format&fit=crop&q=80&w=800", "4.8", 52, "Data Science"),
            ("Cloud Architecture (AWS/Azure)", 599, "12 Weeks", "Cloud Architect, DevOps Engineer", "IT Fundamentals", "Build scalable, resilient, and secure cloud infrastructure using the industry's leading platforms.", "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800", "4.9", 45, "Cloud")
        ]
        
        sql = "INSERT INTO courses (course_name, fees, duration, career_path, eligibility, description, image_url, rating, lesson_count, category) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
        cursor.executemany(sql, premium_courses)
        
        print("Enabling foreign key checks...")
        cursor.execute("SET FOREIGN_KEY_CHECKS = 1;")
        
        conn.commit()
        print(f"Successfully synced schema and seeded {len(premium_courses)} courses!")
        
    except Exception as e:
        conn.rollback()
        print(f"FAILED: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    manual_sync()
