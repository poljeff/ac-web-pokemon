import type { Pokemon } from "./pokemonModels";

export interface AuthState {
  user: string | null;
  isAuthenticated: boolean;
  favorites: Pokemon[];

  login: (user: string) => void;
  logout: () => void;
  restoreSession: () => void;
  addFavorite: (pokemon: Pokemon) => void;
}

export interface SessionData {
  id: string;
  name: string;
  email: string;
}
