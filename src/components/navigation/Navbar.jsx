import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  clearMockSession,
  getMockSessionMerchantId,
} from "../../app/session/mockSession";

function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const merchantId = getMockSessionMerchantId();
  const navItems = [
    { label: "Scanner un QR Code", to: `/client/${merchantId}` },
    { label: "Liste des Clients", to: "/clients" },
    { label: "Dashboard Global", to: "/dashboard" },
    { label: "Envoyer une Notification", to: "/notifications" },
  ];

  const closeDrawer = () => setIsDrawerOpen(false);

  const handleLogout = () => {
    clearMockSession();
    closeDrawer();
    navigate("/", { replace: true });
  };

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <div className="text-lg font-semibold tracking-tight text-slate-50">
            NotiFid
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={isDrawerOpen}
            onClick={() => setIsDrawerOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:bg-white/[0.06]"
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1">
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
              <span className="h-0.5 w-5 bg-current" />
            </span>
          </button>
        </div>
      </header>

      {isDrawerOpen ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={closeDrawer}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
          />

          <aside className="absolute right-0 top-0 flex h-full w-full max-w-xs flex-col border-l border-white/10 bg-slate-950/90 p-4 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:max-w-[85vw] sm:p-5">
            <div className="pointer-events-none absolute right-0 top-8 h-28 w-28 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-10 left-2 h-24 w-24 rounded-full bg-violet-500/10 blur-3xl" />
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-50">Menu</h2>
              <button
                type="button"
                onClick={closeDrawer}
                className="rounded-lg px-2 py-1 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                Fermer
              </button>
            </div>

            <nav className="relative z-10 flex flex-1 flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "border border-white/10 bg-white text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.08)]"
                        : "text-slate-200 hover:bg-white/[0.06]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={handleLogout}
              className="relative z-10 mt-4 inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06]"
            >
              Déconnexion
            </button>
          </aside>
        </div>
      ) : null}
    </>
  );
}

export default Navbar;
