import { create } from "zustand";
import Cookies from "js-cookie";
import type { AuthState } from "../lib/models/globalModels";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  favorites: [],

  login: (user) => {
    Cookies.set("user", JSON.stringify(user), { expires: 7 });
    set({ user, isAuthenticated: true });
  },
  logout: () => {
    Cookies.remove("user");
    set({ user: null, isAuthenticated: false });
  },
  restoreSession: () => {
    const userData = Cookies.get("user");

    if (userData) {
      try {
        const user = JSON.parse(userData);
        set({ user, isAuthenticated: true });
      } catch {
        Cookies.remove("user");
      }
    }
  },
  addFavorite: (pokemon) => {
    set((state) => {
      const alreadyExists = state.favorites.some((p) => p.id === pokemon.id);
      if (alreadyExists) return state;
      return {
        favorites: [...state.favorites, { ...pokemon }],
      };
    });
  },
}));
