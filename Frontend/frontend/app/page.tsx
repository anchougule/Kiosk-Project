"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Creates a function called Home with a default export path
export default function Home() {
  // Sets up a variable and function for storing the peripheral data of the scan
  // and initially sets it to any state.
  const [result, setResult] = useState<any>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [scanStarted, setScanStarted] = useState<boolean>(false);
  const [lang, setLang] = useState<
    | "en"
    | "es"
    | "fr"
    | "de"
    | "it"
    | "zh"
    | "ja"
    | "ko"
    | "hi"
  >("en");
  const scannerRef = useRef<any>(null);

  const translations = {
    en: {
      title: "SmartClaim",
      languageLabel: "Language",
      subtitle: "Scan Your Digital Claim Tag",
    startButton: "Start Scanner",
    statusReady: "Press Start to begin scanning.",
    statusScanning: "Starting scanner...",
    statusScanned: "Result received",
    resultTitle: "Passenger Located",
    nameLabel: "Name",
    originLabel: "Flight Origin",
    lockerLabel: "Locker Opening...",
    tagNotFound: "Error: tag not found",
    fetchError: "Fetch error — see console",
    },

    es: {
      title: "SmartClaim",
      languageLabel: "Idioma",
      subtitle: "Escanea tu etiqueta digital de reclamación",
      startButton: "Iniciar escáner",
      statusReady: "Pulsa «Inicio» para iniciar el escaneo.",
      statusScanning: "Iniciando el escáner...",
      statusScanned: "Resultado recibido",
      resultTitle: "Pasajero localizado",
      nameLabel: "Nombre",
      originLabel: "Origen del vuelo",
      lockerLabel: "Apertura de la taquilla...",
      tagNotFound: "Error: etiqueta no encontrada",
      fetchError: "Error de recuperación — consulta la consola"
    },

    fr: {
      title: "SmartClaim",
      languageLabel: "Langue",
      subtitle: "Scannez votre étiquette de réclamation numérique",
    startButton: "Démarrer le scanner",
    statusReady: "Appuyez sur Démarrer pour commencer le scan.",
    statusScanning: "Démarrage du scanner...",
    statusScanned: "Résultat reçu",
    resultTitle: "Passager localisé",
    nameLabel: "Nom",
    originLabel: "Origine du vol",
    lockerLabel: "Ouverture du casier...",
    tagNotFound: "Erreur : étiquette introuvable",
    fetchError: "Erreur de récupération — voir la console",
    },

    de: {
      title: "SmartClaim",
      languageLabel: "Sprache",
      subtitle: "Scannen Sie Ihren digitalen Schadensmeldeschein",
      startButton: "Scanner starten",
      statusReady: "Drücken Sie „Start“, um den Scanvorgang zu starten.",
      statusScanning: "Scanner wird gestartet...",
      statusScanned: "Ergebnis empfangen",
      resultTitle: "Passagier gefunden",
      nameLabel: "Name",
      originLabel: "Abflugort",
      lockerLabel: "Schließfach wird geöffnet...",
      tagNotFound: "Fehler: Tag nicht gefunden",
      fetchError: "Abruffehler — siehe Konsole"
    },

    it: {
      title: "SmartClaim",
      languageLabel: "Lingua",
      subtitle: "Scansiona la tua etichetta di reclamo digitale",
    startButton: "Avvia scanner",
    statusReady: "Premi Avvia per iniziare la scansione.",
    statusScanning: "Avvio dello scanner...",
    statusScanned: "Risultato ricevuto",
    resultTitle: "Passeggero individuato",
    nameLabel: "Nome",
    originLabel: "Origine del volo",
    lockerLabel: "Apertura dell'armadietto...",
    tagNotFound: "Errore: etichetta non trovata",
    fetchError: "Errore di recupero — vedi console",
    },

    zh: {
      title: "SmartClaim",
      languageLabel: "语言",
      subtitle: "扫描您的电子认领标签",
    startButton: "开始扫描",
    statusReady: "请按“开始”进行扫描。",
    statusScanning: "正在启动扫描仪...",
    statusScanned: "已收到结果",
    resultTitle: "已找到乘客",
    nameLabel: "姓名",
    originLabel: "航班始发地",
    lockerLabel: "储物柜开启中...",
    tagNotFound: "错误：未找到标签",
    fetchError: "获取数据出错 — 请查看控制台",
    },

    ja: {
      title: "SmartClaim",
      languageLabel: "言語",
      subtitle: "デジタル手荷物タグをスキャンしてください",
    startButton: "スキャン開始",
    statusReady: "「開始」を押してスキャンを始めてください。",
    statusScanning: "スキャナーを起動しています...",
    statusScanned: "結果を受信しました",
    resultTitle: "乗客が見つかりました",
    nameLabel: "氏名",
    originLabel: "出発地",
    lockerLabel: "ロッカー開錠中...",
    tagNotFound: "エラー：タグが見つかりません",
    fetchError: "取得エラー — コンソールを確認してください",
    },

    ko: {
      title: "SmartClaim",
      languageLabel: "언어",
      subtitle: "디지털 수하물 태그를 스캔하세요",
    startButton: "스캔 시작",
    statusReady: "시작 버튼을 눌러 스캔을 시작하세요.",
    statusScanning: "스캐너를 시작하는 중...",
    statusScanned: "결과 수신 완료",
    resultTitle: "승객을 찾았습니다",
    nameLabel: "성명",
    originLabel: "출발지",
    lockerLabel: "보관함 개방 중...",
    tagNotFound: "오류: 태그를 찾을 수 없습니다",
    fetchError: "가져오기 오류 — 콘솔을 확인하세요",
    },

    hi: {
      title: "SmartClaim",
      languageLabel: "भाषा",
      subtitle: "अपना डिजिटल क्लेम टैग स्कैन करें",
    startButton: "स्कैनर शुरू करें",
    statusReady: "स्कैनिंग शुरू करने के लिए 'शुरू करें' दबाएँ।",
    statusScanning: "स्कैनर शुरू हो रहा है...",
    statusScanned: "परिणाम प्राप्त हुआ",
    resultTitle: "यात्री मिल गया",
    nameLabel: "नाम",
    originLabel: "उड़ान का प्रस्थान स्थान",
    lockerLabel: "लॉकर खुल रहा है...",
    tagNotFound: "त्रुटि: टैग नहीं मिला",
    fetchError: "फ़ेच त्रुटि — कंसोल देखें",
    }
  }

  const languageNames = {
    en: "English",
    es: "Español",
    fr: "Français",
    de: "Deutsch",
    it: "Italiano",
    zh: "中文",
    ja: "日本語",
    ko: "한국어",
    hi: "हिंदी",
  } as const;

  const t = translations[lang];

  //Clears current scanner reference after each use to prevent excessive RAM usage
  const clearScanner = useCallback(async () => {
    if (scannerRef.current) {
      // Error handling for clearing scanner
      try {
        await scannerRef.current.clear();
      } catch (e) {
        console.warn("Error clearing scanner:", e);
      } finally {
        // Null out the ref immediately so a second call is a no-op
        scannerRef.current = null;
      }
    }
  }, []);

  // Function for starting the scanner
  const startScanner = async () => {
    if (scanStarted) return;

    setStatus(t.statusScanning);
    setScanStarted(true);

    //Sets up the QR scanning work once the scanner is successfully initialized.
    try {
      const { Html5QrcodeScanner } = await import("html5-qrcode");
      const scanner = new Html5QrcodeScanner(
        "reader",
        { 
    fps: 10,
    qrbox: { width: 300, height: 300 },  // bigger box
    aspectRatio: 1.0
   },
        false
      );

      scannerRef.current = scanner;

      scanner.render(
        async (decodedText: string) => {
          setStatus(`Scanned: ${decodedText}`);

          // Stop scanning immediately on first hit 
          await clearScanner();
          setScanStarted(false);

          //Fetches the direct web link to the decoded text in case the scanner fails.
          try {
            const response = await fetch(`http://127.0.0.1:8000/bag/${decodedText}`);

            //Returns an error message if a QR code with a nonexistent tag is used.
            if (!response.ok) {
              setStatus(`${t.tagNotFound} (${response.status})`);
              return;
            }

            // Checks if the QR code scan was recieved by the server
            const data = await response.json();
            setResult(data);
            setStatus(t.statusScanned);
          } catch (error) {
            console.error("Fetch error:", error);
            setStatus(t.fetchError);
          }
        },
        (error: any) => {
          console.debug("Scan decode error:", error);
          setStatus(t.statusScanning);
        }
      );
    } catch (err) {
      console.error("Scanner init error:", err);
      setStatus(t.fetchError);
      setScanStarted(false);
    }
  };

  //clearScanner only runs when the scanning component is removed from the screen
  useEffect(() => {
    return () => {
      clearScanner();
    };
  }, [clearScanner]);

  //Visual layout of the scanning

  return (
    <main className="relative min-h-screen bg-white flex flex-col items-center justify-center p-8">
      <div className="absolute right-4 top-4 z-10">
        <label className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm transition-colors hover:border-slate-400 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
          <span aria-hidden="true" className="text-lg leading-none">🌐</span>
          <span className="sr-only">{t.languageLabel}</span>
          <select
            aria-label={t.languageLabel}
            value={lang}
            onChange={(event) => setLang(event.target.value as keyof typeof translations)}
            className="max-w-36 cursor-pointer bg-transparent text-sm font-medium text-slate-800 outline-none"
          >
            {(Object.keys(translations) as Array<keyof typeof translations>).map((code) => (
              <option key={code} value={code}>
                {languageNames[code]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <h1 className="text-5xl font-bold text-blue-700 mb-2">{t.title}</h1>

        

  

      <p className="text-gray-600 mb-2">{t.subtitle}</p>

      <div className="mb-6 flex flex-col items-center gap-3">
        {!scanStarted && (
          <button
            type="button"
            onClick={startScanner}
            className="rounded-full bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            {t.startButton}
          </button>
        )}
        <p className="text-sm text-gray-500">
          {status || t.statusReady}
        </p>
      </div>

      <div
        id="reader"
        className="w-full max-w-md border rounded-xl overflow-hidden"
      />

      {result && (
        <div className="mt-10 bg-gray-100 rounded-2xl p-6 shadow-lg w-full max-w-md">
          <h2 className="text-green-600 font-bold text-xl mb-4">
            {t.resultTitle}
          </h2>
          <p className="text-black-600"><strong>{t.nameLabel}:</strong> {result.passenger}</p>
          <p className = "text-black-600"><strong>{t.originLabel}:</strong> {result.origin}</p>
          <p className="mt-4 text-3xl font-bold text-blue-700">{result.slot}</p>
          <p className="mt-4 text-green-700 font-semibold">{t.lockerLabel}</p>
        </div>
      )}
    </main>
  );
}