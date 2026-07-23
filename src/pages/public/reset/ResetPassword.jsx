import { Link } from "react-router-dom";

function ResetPassword() {
  return (
    <main className="nf-page">
      <div className="nf-page-wrap">
        <section className="nf-route-enter nf-surface relative mx-auto w-full max-w-md p-5 sm:p-8">
          <div className="pointer-events-none absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full bg-cyan-400/8 blur-2xl" />
          <h1 className="mb-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Réinitialiser le mot de passe
          </h1>
          <p className="mb-8 text-sm text-slate-300">
            Saisissez votre e-mail pour recevoir les instructions de
            réinitialisation.
          </p>

          <form className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="reset-email" className="text-sm font-medium text-slate-200">
                E-mail
              </label>
              <input
                id="reset-email"
                name="email"
                type="email"
                autoComplete="email"
                className="nf-input"
                placeholder="commerce@exemple.fr"
              />
            </div>

            <button
              type="submit"
              className="nf-button-primary w-full"
            >
              Envoyer le lien
            </button>
          </form>

          <div className="mt-4 text-left sm:text-right">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-300 underline-offset-4 transition hover:text-white hover:underline"
            >
              Retour à la connexion
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ResetPassword;
