from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
import logging

app = FastAPI()

# Configure logging messages to display for debugging
logging.basicConfig(level=logging.INFO)

# Allows frontend to communicate seamlessley with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

#Defines the route that handles GET requests.
@app.get("/")
#At the above route run the home function
def home():
    return {"message": "SmartClaim API Running"}

# Handle GET requests for a specific bag tag
@app.get("/bag/{tag_id}")
def get_bag(tag_id: str):
    logging.info("GET /bag/%s", tag_id)

    
    with sqlite3.connect("airport_kiosk.db") as conn:
        cursor = conn.cursor()

        # Select passenger data from the aforementioned columns in the database 
        # and connects each item from the database to that piece of information 
        # for a specific passenger. 
        query = """
        SELECT passengers.name, inventory.slot_number, flights.origin
        FROM inventory
        JOIN passengers ON inventory.passenger_id = passengers.passenger_id
        JOIN flights ON passengers.flight_id = flights.flight_id
        WHERE inventory.tag_id = ?
        """

        try:
            # Sends tag_id to database server
            cursor.execute(query, (tag_id,))
            
            result = cursor.fetchone()

            if result is None:
                #Return 404 if a tag is not found
                raise HTTPException(status_code=404, detail="Tag not found")

            return {
                "passenger": result[0],
                "slot": result[1],
                "origin": result[2],
            }

        except HTTPException:
            raise
        except Exception as e:
            logging.exception("Database query failed for tag_id=%s", tag_id)
            raise HTTPException(status_code=500, detail="Internal server error")