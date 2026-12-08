"use client";

import { create } from "zustand";

/* ————— Global auth state — shared by the nav and the review wall ————— */

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
};

type AuthState = {
  user: AuthUser | null;
  /** true once the first /api/auth/me lookup has settled */
  ready: boolean;
  /** which face of the auth dialog is open, if any */
  modal: null | "signin" | "signup";
  openModal: (mode: "signin" | "signup") => void;
  closeModal: () => void;
  setUser: (user: AuthUser | null) => void;
  /** asks the server who we are; safe to call on mount */
  load: () => Promise<void>;
  signOut: () => Promise<void>;
};

export const useAuth = create<AuthState>((set) => ({
  user: null,
  ready: false,
  modal: null,
  openModal: (mode) => set({ modal: mode }),
  closeModal: () => set({ modal: null }),
  setUser: (user) => set({ user, ready: true }),

  load: async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = (await res.json()) as { user: AuthUser | null };
      set({ user: data.user ?? null, ready: true });
    } catch {
      set({ user: null, ready: true });
    }
  },

  signOut: async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      /* the cookie clear is best-effort; state drops regardless */
    }
    set({ user: null });
  },
}));
