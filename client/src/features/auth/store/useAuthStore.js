import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const LEGACY_STORAGE_KEYS = ["pulse_pro_identity", "pulse-pro-auth"];

const clearLegacyAuthStorage = () => {
  for (const key of LEGACY_STORAGE_KEYS) {
    try {
      localStorage.removeItem(key);
    } catch {} 
  }
};

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,

      setAuth: (user, token) => {
        clearLegacyAuthStorage();
        set({
          user,
          token,
          isAuthenticated: !!token,
          isLoading: false,
        });
      },

      logout: () => {
        clearLegacyAuthStorage();
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      updateUser: (updatedFields) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedFields } : null,
        })),

      setLoading: (status) => set({ isLoading: status }),
    }),
    {
      name: "pulse-pro-auth",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
  user: state.user,
  token: state.token,
  isAuthenticated: state.isAuthenticated,
}),
      onRehydrateStorage: () => (state, error) => {
        if (error) return;
        state?.setLoading(false);
        queueMicrotask(() => {
          const { isAuthenticated, token, logout } = useAuthStore.getState();
          if (isAuthenticated && !token) logout();
        });
      },
    },
  ),
);
