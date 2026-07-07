import { axiosInstance } from './axiosInstance';

// POST /api/v1/clientes
export const registrarCliente = (data) =>
  axiosInstance.post('/api/v1/clientes', data);

// GET /api/v1/clientes/{dni}
export const obtenerPorDni = (dni) =>
  axiosInstance.get(`/api/v1/clientes/${dni}`);

// GET /api/v1/clientes/buscar?texto=
export const buscarClientes = (texto) =>
  axiosInstance.get('/api/v1/clientes/buscar', { params: { texto } });

// GET /api/v1/clientes/email/{email}
export const obtenerPorEmail = (email) =>
  axiosInstance.get(`/api/v1/clientes/email/${email}`);
