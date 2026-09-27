# SmartClaim

SmartClaim is an in-progress full-stack baggage-claim kiosk prototype that streamlines baggage pickup by making it as simple as scanning your bags' tags at a kiosk and picking your bags up from the appropriate pickup slot. A passenger scans a QR claim tag in the browser, and the kiosk retrieves the associated passenger, flight origin, and assigned pickup slot from a FastAPI service backed by SQLite.

> **Project Status:** QR scanning, database lookup, and the multilingual interface are prototype features. The interface displays an assigned slot; it does not control or open a physical locker. 

## Why This Project

Baggage pickup can be confusing, especially when passengers need to find the right collection point and prevent picking up the wrong bag because it looks similar to another passenger's. SmartClaim explores a kiosk flow that turns a confusing and exhausting retrieval process into a clear and streamlined scan, grab and go process.

## Current Features

- **QR Scanning:** Browser-based QR scanning powered by `html5-qrcode`.
- **FastAPI Backend:** Secure endpoint that looks up a claim tag and returns passenger, flight-origin, and slot details.
- **Relational Database:** SQLite model featuring structured `flights`, `passengers`, and `inventory` tables.
- **Localization:** Frontend language selector featuring nine distinct locale options.
- **Demo Ready:** Pre-configured sample database records for immediate local demonstration.

## How It Works

1. The Next.js interface scans a QR code containing a claim tag.
2. The frontend requests `GET /bag/{tag_id}` from the FastAPI backend.
3. The backend joins the inventory, passenger, and flight records in SQLite.
4. The interface displays the passenger details and assigned slot.

## Technology

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, `html5-qrcode`
- **Backend:** Python, FastAPI
- **Database:** SQLite

## Run Locally

Requirements: Python, Node.js, and npm. Start each part in a separate terminal from the repository root.

### Backend

```powershell
cd Backend
python -m pip install fastapi uvicorn
python init_db.py
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The database setup script creates the tables and inserts a sample claim tag: `CLAIM_12345`.

### Frontend

```powershell
cd Frontend/frontend
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Allow camera access to try QR scanning. The frontend calls the backend at `http://127.0.0.1:8000`.

### Verify the API

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) to check that the API is running, or try the sample lookup at [http://127.0.0.1:8000/bag/CLAIM_12345](http://127.0.0.1:8000/bag/CLAIM_12345).

## Repository Layout

```text
Backend/                 FastAPI app and SQLite initialization
Frontend/frontend/       Next.js kiosk interface
Legacy Files/            Earlier desktop UI experiment
```

## Future Roadmap

This project is a local software prototype using sample data. Future development goals include the following:
- **Testing:** Implementing a comprehensive automated test suite (Unit and Integration testing).
- **Hardware Integration:** Simulating or integrating physical locker actuator APIs.
- **Cloud Deployment:** Moving from a local environment to a live deployed cloud service.
