import { Link, Navigate } from "react-router-dom";
import {
  getMockSessionMerchantId,
  hasActiveSession,
} from "../../../app/session/mockSession";

function Home() {
  if (hasActiveSession()) {
    return <Navigate to={`/client/${getMockSessionMerchantId()}`} replace />;
  }

  return (
    <main className="nf-page">
      <div className="nf-page-wrap">
        <section className="nf-route-enter nf-surface relative mx-auto w-full max-w-md p-5 sm:p-8">
          <div className="pointer-events-none absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full bg-cyan-400/8 blur-2xl" />
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-slate-400">
            NotiFid
          </p>
          <h1 className="mb-3 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Bienvenue
          </h1>
          <p className="mb-4 text-sm text-slate-300">
            Accédez à votre espace commerçant ou retournez vers le site vitrine.
          </p>
          <p className="mb-8 rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-xs text-slate-400">
            Accès démo disponible depuis la page de connexion.
          </p>

          <div className="space-y-3">
            <Link
              to="/login"
              className="nf-button-primary w-full"
            >
              Se connecter
            </Link>

            <a
              href="https://www.notifid.fr"
              target="_blank"
              rel="noreferrer"
              className="nf-button-secondary w-full"
            >
              Retour au site vitrine
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;
