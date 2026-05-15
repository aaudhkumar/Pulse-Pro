import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import * as authApi from "../services/auth.api";
import { getApiErrorMessage } from "../../../lib/apiError";

export const useAuth = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const logoutStore = useAuthStore((state) => state.logout);
  const token = useAuthStore((state) => state.token);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(
    async (credentials) => {
      setIsLoading(true);
      setError(null);
      try {
        const { user, token } = await authApi.login(credentials);
        setAuth(user, token);
        navigate("/dashboard");
      } catch (err) {
        setError(getApiErrorMessage(err, "Login failed. Please check your credentials."));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [setAuth, navigate],
  );

  const register = useCallback(
    async (userData) => {
      setIsLoading(true);
      setError(null);
      try {
        const { user, token } = await authApi.register(userData);
        if (!token) {
          const loginResult = await authApi.login({
            identifier: userData.email ?? userData.username,
            password: userData.password,
          });
          setAuth(loginResult.user, loginResult.token);
        } else {
          setAuth(user, token);
        }
        navigate("/dashboard");
      } catch (err) {
        setError(getApiErrorMessage(err, "Registration failed."));
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [setAuth, navigate],
  );

  const logout = useCallback(async () => {
    
    if (token) {
      try {
        await authApi.logout();
      } catch 
      {}
    }
    logoutStore();
    navigate("/login");
  }, [logoutStore, navigate, token]);

  return { login, register, logout, isLoading, error };
};
