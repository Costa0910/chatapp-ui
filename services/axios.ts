import axios from 'axios';

// Create base instance pointing to our BFF Proxy
// The proxy will handle:
// 1. Attaching the Authorization header (from HttpOnly cookie)
// 2. Refreshing the token on 401
export const axiosInstance = axios.create({
    baseURL: '/api/proxy', // Relative path to Next.js Proxy
    headers: {
        'Content-Type': 'application/json',
    },
});
