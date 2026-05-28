import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'CUSTOMER' | 'RESTAURANT_OWNER' | 'STAFF' | 'DELIVERY_AGENT' | 'SUPER_ADMIN';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  isAdmin: () => boolean;
  isDriver: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,

      login: (user: User, token: string) => set({ user, token }),

      logout: () => set({ user: null, token: null }),

      isAdmin: () => {
        const role = get().user?.role;
        return role === 'RESTAURANT_OWNER' || role === 'SUPER_ADMIN';
      },

      isDriver: () => get().user?.role === 'DELIVERY_AGENT',
    }),
    { name: '911foodies-auth' }
  )
);
