import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ErrorBoundary } from "./components/shared/ErrorBoundary";

import { RootLayout } from "./layouts/RootLayout";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { AuthGuard } from "./layouts/AuthGuard";

const LandingPage = lazy(() =>
  import("./pages/LandingPage").then((m) => ({ default: m.LandingPage })),
);
const LoginPage = lazy(() =>
  import("./pages/auth/LoginPage").then((m) => ({ default: m.LoginPage })),
);
const SignupPage = lazy(() =>
  import("./pages/auth/SignupPage").then((m) => ({ default: m.SignupPage })),
);
const OAuthCallbackPage = lazy(() =>
  import("./pages/auth/OAuthCallbackPage").then((m) => ({ default: m.OAuthCallbackPage })),
);
const OverviewPage = lazy(() =>
  import("./pages/dashboard/OverviewPage").then((m) => ({ default: m.DashboardLayout })),
);
const CreatePollPage = lazy(() =>
  import("./pages/dashboard/CreatePollPage").then((m) => ({ default: m.CreatePollPage })),
);
const AnalyticsPage = lazy(() =>
  import("./pages/dashboard/AnalyticsPage").then((m) => ({ default: m.AnalyticsPage })),
);
const VotePage = lazy(() =>
  import("./pages/public/VotePage").then((m) => ({ default: m.VotePage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);
const ResultsPage = lazy(() =>
  import("./pages/public/ResultsPage").then((m) => ({
    default: m.ResultsPage,
  })),
);

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<GlobalLoadingState />}>
        <Routes>
          <Route element={<RootLayout />}>
            
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            
            <Route path="/auth/callback" element={<OAuthCallbackPage />} />

            
            <Route path="/v/:pollId" element={<VotePage />} />
            <Route path="/results/:slug" element={<ResultsPage />} />

            
            <Route
              element={
                <AuthGuard>
                  <DashboardLayout />
                </AuthGuard>
              }
            >
              <Route path="/dashboard" element={<OverviewPage />} />
              <Route path="/polls/create" element={<CreatePollPage />} />
              <Route path="/polls/:pollId/analytics" element={<AnalyticsPage />} />
            </Route>

            
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function GlobalLoadingState() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-6 bg-[#020202]">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-white/[0.08]" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-white" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">
        Loading…
      </p>
    </div>
  );
}
