import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ScanHome() {
  const { merchant_id: merchantId } = useParams();
  const navigate = useNavigate();
  const detectionTimeoutRef = useRef(null);
  const redirectTimeoutRef = useRef(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [status, setStatus] = useState("Prêt à scanner");
  const [manualCardId, setManualCardId] = useState("");

  const clearTimers = () => {
    if (detectionTimeoutRef.current) {
      window.clearTimeout(detectionTimeoutRef.current);
      detectionTimeoutRef.current = null;
    }

    if (redirectTimeoutRef.current) {
      window.clearTimeout(redirectTimeoutRef.current);
      redirectTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const redirectToClientCard = (cardId) => {
    clearTimers();
    setStatus(`QR détecté : ${cardId}`);
    setIsScanning(false);
    setIsCameraOpen(false);

    redirectTimeoutRef.current = window.setTimeout(() => {
      navigate(`/client/${merchantId}/${cardId}`);
    }, 350);
  };

  const handleStartScan = () => {
    clearTimers();
    setIsCameraOpen(true);
    setIsScanning(true);
    setStatus("Caméra ouverte - recherche d'un QR code...");

    detectionTimeoutRef.current = window.setTimeout(() => {
      const simulatedCardId = `card-${Math.floor(100000 + Math.random() * 900000)}`;
      redirectToClientCard(simulatedCardId);
    }, 1800);
  };

  const handleManualDetection = () => {
    const cardId = manualCardId.trim();

    if (!cardId) {
      setStatus("Saisissez un card_id pour simuler une détection.");
      return;
    }

    redirectToClientCard(cardId);
  };

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-0">
      <div className="nf-surface relative mx-auto w-full max-w-md p-5 sm:max-w-xl sm:p-8">
        <div className="pointer-events-none absolute left-8 top-8 h-20 w-20 rounded-full bg-cyan-400/8 blur-2xl" />
        <div className="pointer-events-none absolute bottom-8 right-8 h-20 w-20 rounded-full bg-violet-500/8 blur-2xl" />
        <h1 className="text-center text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          Scanner un QR Code
        </h1>
        <p className="mt-2 text-center text-sm text-slate-300">
          Merchant ID: <span className="font-medium">{merchantId}</span>
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleStartScan}
            disabled={isScanning}
            className="inline-flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-2xl font-bold tracking-wide text-white shadow-[0_18px_40px_rgba(34,211,238,0.08)] transition duration-200 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-60 sm:h-40 sm:w-40 sm:text-3xl"
          >
            SCAN
          </button>
        </div>

        {isCameraOpen ? (
          <div className="nf-surface-inner mt-8 p-5">
            <div className="mb-4 rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-6 text-center text-sm text-slate-100 sm:p-10">
              Simulation caméra active...
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={manualCardId}
                onChange={(event) => setManualCardId(event.target.value)}
                placeholder="Simuler un card_id (ex: card-123456)"
                className="nf-input"
              />
              <button
                type="button"
                onClick={handleManualDetection}
                className="nf-button-secondary w-full shrink-0 sm:w-auto"
              >
                Détecter
              </button>
            </div>
          </div>
        ) : null}

        <p className="mt-6 text-center text-sm text-slate-300">{status}</p>
      </div>
    </section>
  );
}

export default ScanHome;
