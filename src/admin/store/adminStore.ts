import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AdminUser {
    id: string;
    username: string;
    name: string;
    email: string;
    role: 'admin' | 'super_admin';
    avatar?: string;
}

interface AdminAuthState {
    user: AdminUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (username: string, password: string, rememberMe: boolean) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
}

// Mock admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123',
    user: {
        id: '1',
        username: 'admin',
        name: 'Admin StayinUBUD',
        email: 'admin@stayinubud.com',
        role: 'super_admin' as const,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
};

export const useAdminStore = create<AdminAuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,

            login: async (username, password, rememberMe) => {
                set({ isLoading: true });

                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 1000));

                if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
                    set({
                        user: ADMIN_CREDENTIALS.user,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                    return { success: true };
                }

                set({ isLoading: false });
                return { success: false, error: 'Invalid username or password' };
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },
        }),
        {
            name: 'stayinubud-admin-auth',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);
