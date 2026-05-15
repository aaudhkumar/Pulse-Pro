import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../features/auth/store/useAuthStore";

export const AuthGuard = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);

  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#020202]">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-white/[0.08]" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-white" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Restoring session…
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};
