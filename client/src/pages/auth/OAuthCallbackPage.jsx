import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/useAuthStore";

export const OAuthCallbackPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setAuth = useAuthStore((state) => state.setAuth);
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;

    const token = searchParams.get("token");
    const userRaw = searchParams.get("user");
    const error = searchParams.get("error");

    if (error || !token || !userRaw) {
      navigate(`/login?error=${error || "oauth_failed"}`, { replace: true });
      return;
    }

    try {
      const user = JSON.parse(userRaw);
      setAuth(user, token);
      navigate("/dashboard", { replace: true });
    } catch {
      navigate("/login?error=parse_error", { replace: true });
    }
  }, [searchParams, setAuth, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#020202]">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-white/[0.08]" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-white" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/35">
        Signing you in…
      </p>
    </div>
  );
};
