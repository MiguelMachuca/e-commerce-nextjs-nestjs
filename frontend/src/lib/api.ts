import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to inject the token
api.interceptors.request.use(
    (config) => {
        // We need to import the store dynamically or access localStorage directly to avoid circular deps or hook issues outside components
        // For simplicity, let's try reading from localStorage as Zustand persists there
        const storage = localStorage.getItem('auth-storage');
        if (storage) {
            const { state } = JSON.parse(storage);
            if (state?.token) {
                config.headers.Authorization = `Bearer ${state.token}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add a response interceptor to handle errors globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // You can handle specific error status codes here (e.g., 401 for logout)
        if (error.response) {
            console.error('API Error Status:', error.response.status);
            console.error('API Error Data:', error.response.data);
            console.error('API Error Headers:', error.response.headers);

            if (error.response.status === 401) {
                // Token expired or invalid
                console.warn('Token expired or invalid. Logging out...');
                localStorage.removeItem('auth-storage');
                window.location.href = '/login';
            }
        } else if (error.request) {
            console.error('API Error Request:', error.request);
        } else {
            console.error('API Error Message:', error.message);
        }
        return Promise.reject(error);
    }
);

export default api;
