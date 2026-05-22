"use client";

import { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function Home() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250,
      },
      false
    );

    scanner.render(
      async (decodedText) => {
        console.log("Scanned:", decodedText);

        try {
          const response = await fetch(
            `http://127.0.0.1:8000/bag/${decodedText}`
          );

          const data = await response.json();

          setResult(data);

          scanner.clear();
        } catch (error) {
          console.error(error);
        }
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, []);

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold text-blue-700 mb-2">
        SmartClaim
      </h1>

      <p className="text-gray-600 mb-8">
        Scan Your Digital Claim Tag
      </p>

      <div
        id="reader"
        className="w-full max-w-md border rounded-xl overflow-hidden"
      ></div>

      {result && (
        <div className="mt-10 bg-gray-100 rounded-2xl p-6 shadow-lg w-full max-w-md">
          <h2 className="text-green-600 font-bold text-xl mb-4">
            Passenger Located
          </h2>

          <p>
            <strong>Name:</strong> {result.passenger}
          </p>

          <p>
            <strong>Flight Origin:</strong> {result.origin}
          </p>

          <p className="mt-4 text-3xl font-bold text-blue-700">
            {result.slot}
          </p>

          <p className="mt-4 text-green-700 font-semibold">
            Locker Opening...
          </p>
        </div>
      )}
    </main>
  );
}