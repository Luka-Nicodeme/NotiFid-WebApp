import { useMemo, useState } from "react";

const MAX_MESSAGE_LENGTH = 120;
const MONTHLY_NOTIFICATIONS_LIMIT = 4;

function Notifications() {
  const [message, setMessage] = useState("");
  const [remainingNotifications, setRemainingNotifications] = useState(
    MONTHLY_NOTIFICATIONS_LIMIT,
  );
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  const remainingChars = useMemo(
    () => MAX_MESSAGE_LENGTH - message.length,
    [message.length],
  );

  const openConfirmation = () => {
    if (!message.trim()) {
      setFeedback("Saisissez un message avant l'envoi.");
      return;
    }

    if (remainingNotifications <= 0) {
      setFeedback("Quota mensuel atteint.");
      return;
    }

    setIsConfirmOpen(true);
    setFeedback("");
  };

  const closeConfirmation = () => {
    setIsConfirmOpen(false);
  };

  const confirmSend = () => {
    setRemainingNotifications((current) => current - 1);
    setMessage("");
    setFeedback("Notification envoyée.");
    setIsConfirmOpen(false);
  };

  return (
    <section className="nf-surface relative mx-auto w-full max-w-2xl p-4 sm:p-6">
      <div className="pointer-events-none absolute left-6 top-6 h-20 w-20 rounded-full bg-cyan-400/8 blur-2xl" />
      <div className="pointer-events-none absolute bottom-4 right-6 h-20 w-20 rounded-full bg-violet-500/8 blur-2xl" />
      <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
        Centre de Notifications
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        Notifications restantes ce mois-ci :{" "}
        <span className="font-semibold text-slate-100">
          {remainingNotifications}/{MONTHLY_NOTIFICATIONS_LIMIT}
        </span>
      </p>

      <div className="mt-6 space-y-2">
        <label htmlFor="push-message" className="text-sm font-medium text-slate-200">
          Message push
        </label>
        <textarea
          id="push-message"
          value={message}
          onChange={(event) => setMessage(event.target.value.slice(0, MAX_MESSAGE_LENGTH))}
          rows={4}
          placeholder="Écrivez votre notification (120 caractères max)"
          className="nf-input min-h-28 resize-none"
        />
        <p className="text-right text-xs text-slate-400">{remainingChars} caractères restants</p>
      </div>

      <button
        type="button"
        onClick={openConfirmation}
        className="nf-button-primary mt-5 w-full sm:w-auto"
      >
        Envoyer
      </button>

      {feedback ? <p className="mt-4 text-sm text-slate-300">{feedback}</p> : null}

      {isConfirmOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Fermer la modale"
            onClick={closeConfirmation}
            className="nf-modal-overlay"
          />

          <div className="nf-modal">
            <h2 className="text-lg font-semibold text-slate-50">
              Confirmer l'envoi
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Voulez-vous envoyer cette notification à toutes les cartes Wallet installées ?
            </p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={confirmSend}
                className="nf-button-primary w-full sm:w-auto"
              >
                Confirmer
              </button>
              <button
                type="button"
                onClick={closeConfirmation}
                className="nf-button-secondary w-full sm:w-auto"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default Notifications;
