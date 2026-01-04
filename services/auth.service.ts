import {
    ProfilesEndpointsApi,
    LoginRequest,
    RegisterRequest,
    UserProfileDto
} from '@/api';
import { axiosInstance } from './axios';

// Instantiate the API clients using our custom axios instance (which points to /api/proxy)
const profilesApi = new ProfilesEndpointsApi(undefined, undefined, axiosInstance);

export const AuthService = {
    login: async (credentials: LoginRequest) => {
        // Call our Next.js Route Handler to set HttpOnly cookies
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Login failed');
        }

        // Return empty success, real user data fetched separately
        return { success: true };
    },

    register: async (data: RegisterRequest) => {
        const response = await axiosInstance.post('/Auth/register', data);
        return response.data;
    },

    logout: async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        if (typeof window !== 'undefined') {
            window.location.href = '/login';
        }
    },

    getCurrentUser: async (): Promise<UserProfileDto> => {
        const response = await profilesApi.getMyProfile();
        return response.data;
    }
};
