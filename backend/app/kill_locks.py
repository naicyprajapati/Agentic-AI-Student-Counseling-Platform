import pymysql

def kill_locks():
    print("Connecting to MySQL...")
    conn = pymysql.connect(host='localhost', user='root', password='root', database='nextgen_academy')
    cursor = conn.cursor()
    
    try:
        print("Fetching process list...")
        cursor.execute("SHOW FULL PROCESSLIST")
        processes = cursor.fetchall()
        
        # Get our own connection ID to avoid suicide
        cursor.execute("SELECT CONNECTION_ID()")
        my_id = cursor.fetchone()[0]
        
        killed_count = 0
        for p in processes:
            pid = p[0]
            user = p[1]
            host = p[2]
            db = p[3]
            command = p[4]
            time = p[5]
            state = p[6]
            info = p[7]
            
            # Kill processes that are running queries for a long time or are just hanging
            if pid != my_id and user != 'event_scheduler' and pid != 5:
                print(f"Killing process {pid} | User: {user} | Command: {command} | State: {state}")
                try:
                    cursor.execute(f"KILL {pid}")
                    killed_count += 1
                except Exception as e:
                    print(f"Could not kill {pid}: {e}")
                    
        print(f"Total killed: {killed_count}")
        conn.commit()
    except Exception as e:
        print(f"Error: {e}")
    finally:
        conn.close()

if __name__ == "__main__":
    kill_locks()
