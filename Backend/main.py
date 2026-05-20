from fastapi import FastAPI
import sqlite3

app = FastAPI()

@app.get("/")
def home():
    return {"message": "SmartClaim API Running"}

@app.get("/bag/{tag_id}")
def get_bag(tag_id: str):
    conn = sqlite3.connect("airport_kiosk.db")
    cursor = conn.cursor()

    query = """
    SELECT passengers.name, inventory.slot_number, flights.origin
    FROM inventory
    JOIN passengers ON inventory.passenger_id = passengers.passenger_id
    JOIN flights ON passengers.flight_id = flights.flight_id
    WHERE inventory.tag_id = ?
    """

    cursor.execute(query, (tag_id,))
    result = cursor.fetchone()

    conn.close()

    if result:
        return {
            "passenger": result[0],
            "slot": result[1],
            "origin": result[2]
        }

    return {"error": "Tag not found"}
