import pymysql

def update_images():
    print("Connecting to database...")
    conn = pymysql.connect(host='localhost', user='root', password='root', database='nextgen_academy')
    cursor = conn.cursor()
    
    try:
        updates = [
            ("https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800", "%UI/UX%"),
            ("https://images.pexels.com/photos/3183174/pexels-photo-3183174.jpeg?auto=format&fit=crop&q=80&w=800", "%Data Science%")
        ]
        
        for url, name_pattern in updates:
            print(f"Updating {name_pattern} with {url}...")
            cursor.execute("UPDATE courses SET image_url = %s WHERE course_name LIKE %s", (url, name_pattern))
            print(f"Rows affected: {cursor.rowcount}")
            
        conn.commit()
        print("Update complete!")
    except Exception as e:
        conn.rollback()
        print(f"FAILED: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    update_images()
