import threading
import flet as ft
import cv2
import sqlite3
from pyzbar.pyzbar import decode
import time

def get_claim_details(scanned_tag):
    conn = sqlite3.connect("airport_kiosk.db")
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

def main(page: ft.Page):
    page.title = "SmartClaim Kiosk"

    header = ft.Text("SmartClaim", size=40)
    sub_header = ft.Text("Scan Bag Tag Below")

    cam_img = ft.Image(
        width=400,
        height=300,
        fit="contain",
        src = ""
    )

    info_card = ft.Card(
        visible=False,
        content=ft.Container(
            padding=20,
            content=ft.Column([
                ft.Text("PASSENGER LOCATED"),
                ft.Text(size=20),
                ft.Text(size=14),
                ft.Text(size=32)
            ])
        )
    )

    page.add(header, sub_header, cam_img, info_card)

    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        sub_header.value = "Unable to open webcam"
        page.update()
        return

    def update_frame():
        while True:
            ret, frame = cap.read()

            if not ret:
                continue

            # QR scanning
            for code in decode(frame):
                tag_data = code.data.decode("utf-8")
                details = get_claim_details(tag_data)

                if details:
                    info_card.content.content.controls[1].value = f"Name: {details[0]}"
                    info_card.content.content.controls[2].value = f"From: {details[2]}"
                    info_card.content.content.controls[3].value = details[1]

                    info_card.visible = True

                    sub_header.value = "Scan Successful!"
                    sub_header.color = "green"

            # Save frame
            frame_path = "temp_frame.jpg"
            cv2.imwrite(frame_path, frame)

            # Force refresh
            cam_img.src = f"{frame_path}?{time.time()}"

            page.update()

            time.sleep(0.03)

    thread = threading.Thread(target=update_frame, daemon=True)
    thread.start()

ft.app(target=main)