import sqlite3

def setup_database():
    connection = sqlite3.connect('airport_kiosk.db')
    cursor = connection.cursor()

    # 1. Flights Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS flights (
            flight_id TEXT PRIMARY KEY,
            origin TEXT,
            arrival_time TEXT
        )''')

    # 2. Passengers Table (Linked to Flight)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS passengers (
            passenger_id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            flight_id TEXT,
            FOREIGN KEY (flight_id) REFERENCES flights (flight_id)
        )''')

    # 3. Baggage & Slots Table (Linked to Passenger)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS inventory (
            tag_id TEXT PRIMARY KEY,
            passenger_id INTEGER,
            slot_number TEXT,
            status TEXT DEFAULT 'occupied',
            FOREIGN KEY (passenger_id) REFERENCES passengers (passenger_id)
        )''')

    # Insert Mock Data
    cursor.execute("INSERT OR IGNORE INTO flights VALUES ('AI126', 'CLT', '2026-06-16 08:00')")
    cursor.execute("INSERT OR IGNORE INTO passengers (name, flight_id) VALUES ('Anshruta Chougule', 'AI126')")
    
    # Assuming Anshruta is ID 1
    cursor.execute("INSERT OR IGNORE INTO inventory (tag_id, passenger_id, slot_number) VALUES ('CLAIM_12345', 1, 'Slot A-10')")

    connection.commit()
    connection.close()
    print("Relational Database 'airport_kiosk.db' updated successfully!")

def check_bag_status(scanned_tag):
    conn = sqlite3.connect('airport_kiosk.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT slot_number FROM inventory WHERE tag_id = ?", (scanned_tag,))
    result = cursor.fetchone()
    
    conn.close()
    return result[0] if result else None

setup_database()