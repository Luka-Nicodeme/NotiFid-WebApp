import Navbar from "../navigation/Navbar";

function Layout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.08),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.08),transparent_24%),linear-gradient(180deg,#020617_0%,#0b1120_45%,#020617_100%)]" />
      <div className="pointer-events-none absolute left-[-80px] top-24 h-44 w-44 rounded-full bg-cyan-400/6 blur-[96px]" />
      <div className="pointer-events-none absolute bottom-16 right-[-60px] h-48 w-48 rounded-full bg-violet-500/6 blur-[108px]" />

      <Navbar />
      <main className="relative mx-auto w-full max-w-7xl px-4 pb-6 pt-20 sm:px-6 sm:pb-8 sm:pt-24">
        {children}
      </main>
    </div>
  );
}

export default Layout;
