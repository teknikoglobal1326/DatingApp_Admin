import { create } from 'zustand';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
  permissions: string[];
}

interface AuthState {
  user: AdminUser | null;
  themeMode: 'light' | 'dark';
  setUser: (user: AdminUser | null) => void;
  toggleTheme: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  themeMode: 'light',
  setUser: (user) => set({ user }),
  toggleTheme: () =>
    set((state) => ({
      themeMode: state.themeMode === 'light' ? 'dark' : 'light',
    })),
  logout: () => set({ user: null }),
}));
