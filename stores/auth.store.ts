import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { AuthService } from '@/services/auth.service';
import { LoginRequest, RegisterRequest, UserProfileDto } from '@/api';
import { queryClient } from '@/lib/react-query';

interface AuthState {
    user: UserProfileDto | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;

    login: (credentials: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    loadSession: () => Promise<void>;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>()(devtools((set, get) => ({
    user: null,
    isAuthenticated: false,
    loading: true,
    error: null,

    login: async (credentials: LoginRequest) => {
        set({ loading: true, error: null });
        try {
            await AuthService.login(credentials);
            // After successful login cookie set, fetch user
            const user = await AuthService.getCurrentUser();
            set({
                user: user,
                isAuthenticated: true,
                loading: false
            });
        } catch (err: any) {
            console.error("Login failed", err);
            set({
                loading: false,
                error: err.message || "Login failed. Please check your credentials."
            });
            throw err;
        }
    },

    register: async (data: RegisterRequest) => {
        set({ loading: true, error: null });
        try {
            await AuthService.register(data);

            // Auto login after register
            await get().login({ email: data.email, password: data.password });
        } catch (err: any) {
            console.error("Registration failed", err);
            set({
                loading: false,
                error: err.response?.data?.message || "Registration failed. Please try again."
            });
            throw err;
        }
    },

    logout: async () => {
        await AuthService.logout();
        set({
            user: null,
            isAuthenticated: false,
            loading: false
        });
        queryClient.clear();
    },

    loadSession: async () => {
        set({ loading: true });
        try {
            // Get current user from API
            const user = await AuthService.getCurrentUser();
            set({
                user: user,
                isAuthenticated: true,
                loading: false
            });
        } catch (error) {
            // 401 or other error implies no active session
            set({
                user: null,
                isAuthenticated: false,
                loading: false
            });
        }
    },

    clearError: () => set({ error: null })
}), { name: 'AuthStore' }));