import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useSearchParams } from "react-router-dom";
import { loginSchema } from "../../../../shared/schemas";
import { useAuth } from "../hooks/useAuth";
import { initiateGoogleLogin } from "../services/auth.api";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

export const LoginForm = () => {
  const { login, isLoading, error: authError } = useAuth();
  const [searchParams] = useSearchParams();
  const [oauthError, setOauthError] = useState(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    const err = searchParams.get("error");
    if (err) {
      const messages = {
        google_auth_failed: "Google sign-in failed. Please try again.",
        oauth_disabled: "Google login is not available right now.",
        oauth_failed: "OAuth authentication failed.",
        no_user: "Could not retrieve your account.",
        parse_error: "Sign-in error. Please try again.",
        server_error: "Server error during Google sign-in.",
      };
      setOauthError(messages[err] || "Authentication failed.");
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data) => {
    try {
      await login(data);
    } catch {}
  } ;

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    try {
      initiateGoogleLogin();
    } catch (err) {
      setOauthError(err.message || "Failed to initiate Google login");
      setGoogleLoading(false);
    }
  };

  const displayError = authError || oauthError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tighter text-white">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-white/40">Sign in to your Pulse Pro account</p>
      </div>

      
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={googleLoading || isLoading}
        className="mb-6 flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {googleLoading ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        ) : (
          <GoogleIcon />
        )}
        {googleLoading ? "Redirecting…" : "Continue with Google"}
      </button>

      <div className="relative mb-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/25">or</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-white/50">
            Email or username
          </label>
          <input
            {...register("identifier")}
            className="w-full border border-white/10 bg-black px-4 py-3 text-white transition-all placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/10"
            placeholder="name@company.com or j_doe"
            autoComplete="username"
          />
          {errors.identifier && (
            <p className="mt-1 text-[11px] text-rose-400">{errors.identifier.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-white/50">
            Password
          </label>
          <input
            type="password"
            {...register("password")}
            className="w-full border border-white/10 bg-black px-4 py-3 text-white transition-all placeholder:text-white/20 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/10"
            placeholder="••••••••"
          />
          {errors.password && (
            <p className="mt-1 text-[11px] text-rose-400">{errors.password.message}</p>
          )}
        </div>

        {displayError && (
          <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-3">
            <p className="text-xs text-rose-400">{displayError}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || googleLoading}
          className="w-full bg-white py-3 text-sm font-bold uppercase tracking-widest text-black transition-all hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Authenticating…" : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-white/30">
        No account?{" "}
        <Link to="/signup" className="text-white/60 underline hover:text-white">
          Create one
        </Link>
      </p>
    </motion.div>
  );
};
