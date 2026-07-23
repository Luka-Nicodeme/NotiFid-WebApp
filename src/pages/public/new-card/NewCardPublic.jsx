import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

function toMerchantName(merchantId) {
  if (!merchantId) {
    return "Commerce";
  }

  return merchantId
    .split("-")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function NewCardPublic() {
  const { merchant_id: merchantId } = useParams();
  const merchantName = useMemo(() => toMerchantName(merchantId), [merchantId]);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("form");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setStatus("error");
      setMessage("Veuillez saisir votre adresse e-mail.");
      return;
    }

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    if (!isEmailValid) {
      setStatus("error");
      setMessage("Format d'e-mail invalide.");
      return;
    }

    if (normalizedEmail.includes("fail")) {
      setStatus("error");
      setMessage("Une erreur est survenue. Veuillez réessayer.");
      return;
    }

    setStatus("success");
    setMessage("Votre carte est en cours d'envoi par e-mail.");
    setEmail("");
  };

  const resetFlow = () => {
    setStatus("form");
    setMessage("");
  };

  return (
    <main className="nf-page">
      <div className="nf-page-wrap">
        <section className="nf-route-enter nf-surface relative mx-auto w-full max-w-md p-5 sm:p-8">
          <div className="pointer-events-none absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full bg-cyan-400/8 blur-2xl" />
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-sm font-bold text-white">
              {merchantName
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Carte fidélité</p>
              <h1 className="text-xl font-semibold text-slate-50">{merchantName}</h1>
            </div>
          </div>

          {status === "form" ? (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label
                htmlFor="customer-email"
                className="text-sm font-medium text-slate-200"
              >
                Entrez votre e-mail
              </label>
              <input
                id="customer-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="client@exemple.fr"
                className="nf-input"
              />
              <button
                type="submit"
                className="nf-button-primary w-full"
              >
                Obtenir ma carte
              </button>
            </form>
          ) : (
            <div className="space-y-4 rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
              <p
                className={`text-sm font-medium ${
                  status === "success" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {status === "success" ? "Succès" : "Échec"}
              </p>
              <p className="text-sm text-slate-300">{message}</p>
              <button
                type="button"
                onClick={resetFlow}
                className="nf-button-secondary w-full"
              >
                Réessayer
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default NewCardPublic;
