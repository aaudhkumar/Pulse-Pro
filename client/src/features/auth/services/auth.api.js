import api from "../../../lib/axios";

const unwrapAuthResponse = (payload) => {
  if (!payload || typeof payload !== "object") {
    return { user: null, token: null };
  }
  const nested = payload.data;
  const envelope =
    nested && typeof nested === "object" && !Array.isArray(nested)
      ? nested
      : payload;
  const user =
    envelope.user ??
    envelope.profile ??
    (envelope.data && envelope.data.user);
  const token =
    envelope.token ??
    envelope.accessToken ??
    payload.token ??
    payload.accessToken;

  return { user, token };
};

export const login = async ({ identifier, password }) => {
  const { data } = await api.post("/auth/login", { identifier, password });
  return unwrapAuthResponse(data);
};

export const register = async ({ username, email, password }) => {
  const { data } = await api.post("/auth/register", {
    username,
    email,
    password,
  });
  return unwrapAuthResponse(data);
};

export const logout = async () => {
  try {
    await api.post("/auth/logout");
  } catch {
    
  }
};

export const initiateGoogleLogin = () => {
  const base = import.meta.env.VITE_API_URL;
  if (!base) throw new Error("VITE_API_URL not configured");
  let origin;
  try {
    origin = new URL(base).origin;
  } catch {
    throw new Error("Invalid VITE_API_URL");
  }
  window.location.href = `${origin}/auth/google`;
};
