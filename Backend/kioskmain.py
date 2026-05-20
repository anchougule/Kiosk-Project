import cv2
from pyzbar.pyzbar import decode
import sqlite3

def get_full_claim_details(scanned_tag):
    """Queries the database for passenger and flight info based on the QR tag."""
    conn = sqlite3.connect('airport_kiosk.db')
    cursor = conn.cursor()
    
    query = """
    SELECT passengers.name, inventory.slot_number, flights.origin
    FROM inventory
    JOIN passengers ON inventory.passenger_id = passengers.passenger_id
    JOIN flights ON passengers.flight_id = flights.flight_id
    WHERE inventory.tag_id = ?
    """
    
    cursor.execute(query, (scanned_tag,))
    result = cursor.fetchone()
    conn.close()
    return result

def start_kiosk():
    # Initialize the camera
    cap = cv2.VideoCapture(0)
    print("Kiosk Active: Scan your digital claim tag...")

    while True:
        # Capture frame-by-frame
        success, frame = cap.read()
        if not success:
            break

        # Decode any QR codes in the current frame
        for code in decode(frame):
            # Convert barcode data to string
            tag_data = code.data.decode('utf-8')
            print(f"Scanned Tag: {tag_data}")

            # Check our relational database
            details = get_full_claim_details(tag_data)

            if details:
                name, slot, origin = details
                print("\n" + "="*30)
                print(f"MATCH FOUND!")
                print(f"Passenger: {name}")
                print(f"Flight Origin: {origin}")
                print(f"YOUR BAG IS IN: {slot}")
                print("="*30 + "\n")
                
                # Exit the loop once a bag is found (for now)
                cap.release()
                cv2.destroyAllWindows()
                return
            else:
                print("Error: Tag not found in system.")

        # Display the camera feed in a window
        cv2.imshow('SmartClaim Kiosk Scanner', frame)

        # Allow quitting by pressing 'q'
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    # Clean up
    cap.release()
    cv2.destroyAllWindows()

start_kiosk()
