import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: adjunta el token JWT en cada request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('rc_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor: manejo global de errores 401 / 403
axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      localStorage.clear();
      // Redirigir a login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
