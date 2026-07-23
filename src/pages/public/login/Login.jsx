import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  DEMO_CREDENTIALS,
  getMockCredential,
  startMockSession,
} from "../../../app/session/mockSession";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const credential = getMockCredential(normalizedEmail, password);

    if (!credential) {
      setError("Identifiants fictifs invalides.");
      return;
    }

    setError("");
    startMockSession(normalizedEmail, credential.merchantId);
    navigate(`/client/${credential.merchantId}`, { replace: true });
  };

  return (
    <main className="nf-page">
      <div className="nf-page-wrap">
        <section className="nf-route-enter nf-surface relative mx-auto w-full max-w-md p-5 sm:p-8">
          <div className="pointer-events-none absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full bg-violet-500/8 blur-2xl" />
          <h1 className="mb-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Connexion commerçant
          </h1>
          <p className="mb-6 text-sm text-slate-300">
            Entrez vos identifiants pour accéder à votre tableau de bord.
          </p>
          <div className="mb-6 rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Identifiants fictifs
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              {DEMO_CREDENTIALS.map((credential) => (
                <div
                  key={credential.email}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <p className="font-medium text-slate-100">{credential.label}</p>
                  <p>E-mail : {credential.email}</p>
                  <p>Mot de passe : {credential.password}</p>
                </div>
              ))}
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-200">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="nf-input"
                placeholder="commerce@exemple.fr"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-slate-200">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="nf-input"
                placeholder="********"
              />
            </div>

            {error ? <p className="text-sm text-rose-400">{error}</p> : null}

            <button
              type="submit"
              className="nf-button-primary w-full"
            >
              Se connecter
            </button>
          </form>

          <div className="mt-4 text-left sm:text-right">
            <Link
              to="/reset"
              className="text-sm font-medium text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
