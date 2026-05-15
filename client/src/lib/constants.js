

export const getOAuthUrl = (provider = "google") => {
  const base = import.meta.env.VITE_API_URL;
  if (!base || typeof base !== "string") {
    throw new Error("VITE_API_URL is not configured");
  }
  let origin;
  try {
    origin = new URL(base).origin;
  } catch {
    throw new Error("Invalid VITE_API_URL");
  }

  if (import.meta.env.PROD) {
    const raw = import.meta.env.VITE_ALLOWED_API_ORIGINS;
    const allowed =
      typeof raw === "string" && raw.trim()
        ? raw.split(",").map((s) => s.trim()).filter(Boolean)
        : null;
    if (allowed?.length && !allowed.includes(origin)) {
      throw new Error("API origin is not allowed for OAuth (check VITE_ALLOWED_API_ORIGINS)");
    }
    if (!allowed?.length && !/^https:/i.test(origin)) {
      throw new Error("Production OAuth requires an HTTPS API origin");
    }
  }

  const safe = /^[a-z0-9_-]+$/i.test(String(provider)) ? String(provider) : "google";
  return `${origin}/auth/${safe}`;
};

export const SYSTEM_CONFIG = {
  NAME: 'Pulse.Pro',
  VERSION: 'v1.0.4',
  API_PREFIX: '/api/v1',
  WS_NAMESPACE: '/live-wire',
};

export const POLL_LIMITS = {
  MAX_QUESTIONS: 50,
  MAX_OPTIONS_PER_QUESTION: 10,
  MAX_TITLE_LENGTH: 150,
  DEFAULT_EXPIRY_DAYS: 7,
};

export const NOIR_THEME = {
  OBSIDIAN: '#050505',
  GRAPHITE: '#121212',
  BONE: '#FFFFFF',
  SURFACE_ALPHA: 'rgba(255, 255, 255, 0.05)',
};

export const PAGINATION = {
  DASHBOARD_LIMIT: 12,
  ANALYTICS_WINDOW: 100, 
};