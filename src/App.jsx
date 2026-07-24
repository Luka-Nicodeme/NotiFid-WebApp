import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./app/routes/ProtectedRoute";
import Layout from "./components/layout/Layout";
import PageTransition from "./components/ui/PageTransition";

const Home = lazy(() => import("./pages/public/home/Home"));
const Login = lazy(() => import("./pages/public/login/Login"));
const NewCardPublic = lazy(() => import("./pages/public/new-card/NewCardPublic"));
const ResetPassword = lazy(() => import("./pages/public/reset/ResetPassword"));
const ClientDetail = lazy(() => import("./pages/protected/client-card/ClientDetail"));
const GlobalDashboard = lazy(() => import("./pages/protected/dashboard/GlobalDashboard"));
const Notifications = lazy(() => import("./pages/protected/notifications/Notifications"));
const ScanHome = lazy(() => import("./pages/protected/scan/ScanHome"));

const ClientsListPageStub = () => (
  <section className="mx-auto w-full max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-sm sm:p-6">
    <h1 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
      Liste des Clients
    </h1>
  </section>
);

const RouteFallback = () => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300 backdrop-blur-sm">
      Chargement...
    </div>
  </div>
);

const ProtectedPage = ({ children }) => (
  <ProtectedRoute>
    <Layout>
      <PageTransition>{children}</PageTransition>
    </Layout>
  </ProtectedRoute>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reset" element={<ResetPassword />} />
          <Route path="/new_card/:merchant_id" element={<NewCardPublic />} />

          <Route
            path="/client/:merchant_id"
            element={
              <ProtectedPage>
                <ScanHome />
              </ProtectedPage>
            }
          />
          <Route
            path="/client/:merchant_id/:card_id"
            element={
              <ProtectedPage>
                <ClientDetail />
              </ProtectedPage>
            }
          />
          <Route
            path="/clients"
            element={
              <ProtectedPage>
                <ClientsListPageStub />
              </ProtectedPage>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedPage>
                <GlobalDashboard />
              </ProtectedPage>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedPage>
                <Notifications />
                
              </ProtectedPage>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
