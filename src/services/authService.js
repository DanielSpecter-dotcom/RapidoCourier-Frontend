import { axiosInstance } from './axiosInstance';

// POST /api/v1/auth/login
export const login = (email, password) =>
  axiosInstance.post('/api/v1/auth/login', { email, password });

// POST /api/v1/auth/register
export const register = (nombre, email, password, role) =>
  axiosInstance.post('/api/v1/auth/register', { nombre, email, password, role });
