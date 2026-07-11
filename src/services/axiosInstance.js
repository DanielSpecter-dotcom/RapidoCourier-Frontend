import axios from 'axios';

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('rc_token');
  if (token) {
    config.headers['Authorization'] = 'Bearer ' + token;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response && error.response.status;
    const url = (error.config && error.config.url) || '';

    if (status === 401 && !url.includes('/auth/login')) {
      localStorage.clear();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);
