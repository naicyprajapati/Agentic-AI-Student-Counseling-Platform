from faker import Faker
import random, pymysql

fake = Faker()

db = pymysql.connect(
    host="localhost",
    user="root",
    password="root",
    database="nextgen_academy"
)

cur = db.cursor()

for i in range(300):
    cur.execute(
        "INSERT INTO courses(course_name,fees,duration,career_path,eligibility,description) VALUES (%s,%s,%s,%s,%s,%s)",
        (
            fake.job(),
            random.randint(30000,250000),
            random.choice(["3 Months","6 Months","1 Year"]),
            fake.job(),
            "12th / Graduate",
            fake.text(120)
        )
    )

db.commit()
print("Courses inserted successfully")
