import axios from 'axios';
import { ENV } from '@/config/env';

export const apiClient = axios.create({
    baseURL: ENV.API_URL,
    headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('accessToken');
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401 && typeof window !== 'undefined') {
            // Redirect to login if token expires (simplified for now)
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);