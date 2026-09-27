import sqlite3

def setup_database():
    connection = sqlite3.connect('airport_kiosk.db')
    cursor = connection.cursor()

    # Creates the flights table and adds the
    # Flight ID, origin, and arrival time keys
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS flights (
            flight_id TEXT PRIMARY KEY,
            origin TEXT,
            arrival_time TEXT
        )''')

    # Creates the Passengers table, along with the Passenger ID column,
    # Name, and Flight ID columns, as well as the flights column
    # that references the Flight ID table and links each passenger to a 
    # flight record and makes sure a flight exists.
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS passengers (
            passenger_id INTEGER PRIMARY KEY,
            name TEXT,
            flight_id TEXT,
            FOREIGN KEY (flight_id) REFERENCES flights (flight_id)
        )''')

    # Creates the Inventory table, adding the Tag ID, Passenger ID, 
    # Slot Number ahd Status columns, with the default state of status being occupied.
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS inventory (
            tag_id TEXT PRIMARY KEY,
            passenger_id INTEGER,
            slot_number TEXT,
            status TEXT DEFAULT 'occupied',
            FOREIGN KEY (passenger_id) REFERENCES passengers (passenger_id)
        )''')

    #Adds a new entry to the flights table
    cursor.execute("INSERT OR IGNORE INTO flights VALUES ('AI126', 'CLT', '2026-06-16 08:00')")

    # Adds a new entry to the passengers table
    cursor.execute("INSERT OR IGNORE INTO passengers (name, flight_id) VALUES ('Anshruta Chougule', 'AI126')")
    
    # Adds a new entry to the inventory table
    cursor.execute("INSERT OR IGNORE INTO inventory (tag_id, passenger_id, slot_number) VALUES ('CLAIM_12345', 1, 'Slot A-10')")

    # Saves changes made during the current database connection
    connection.commit()
    # Closes SQLite database connection
    connection.close()
    # Prints success message to console
    print("Relational Database 'airport_kiosk.db' updated successfully!")

def check_bag_status(scanned_tag):
    # Connect to database and activate cursor
    conn = sqlite3.connect('airport_kiosk.db')
    cursor = conn.cursor()
    
    # Selects the slot number column from inventory where tag_id is equal to the provided value
    # (scanned_tag, ) is a tuple that safely binds with the "?" placeholder to prevent SQL injection.
    cursor.execute("SELECT slot_number FROM inventory WHERE tag_id = ?", (scanned_tag,))
    # Fetches the first row from the query result and checks if a match exists.
    result = cursor.fetchone()
    
    #Closes database connection
    conn.close()
    # Return slot string if slot was found
    return result[0] if result else None

setup_database()