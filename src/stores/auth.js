import { create } from 'zustand';

// The token stays in memory only. For sessions that survive a reload, let the server set an httpOnly cookie.
export const useAuth = create(set => ({
  user: null,
  token: null,
  signIn: ({ user, token }) => set({ user, token }),
  signOut: () => set({ user: null, token: null }),
}));
