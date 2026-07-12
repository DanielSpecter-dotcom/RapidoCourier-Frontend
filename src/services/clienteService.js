import { axiosInstance } from './axiosInstance';

// POST /api/v1/clientes - Registrar cliente
export const registrarCliente = (data) =>
  axiosInstance.post('/api/v1/clientes', data);

// GET /api/v1/clientes/{dni} - Obtener cliente por DNI
export const obtenerPorDni = (dni) =>
  axiosInstance.get(`/api/v1/clientes/${dni}`);

// GET /api/v1/clientes/buscar?texto= - Buscar clientes
export const buscarClientes = (texto) =>
  axiosInstance.get('/api/v1/clientes/buscar', { params: { texto } });

// GET /api/v1/clientes/email/{email} - Obtener cliente por email
export const obtenerPorEmail = (email) =>
  axiosInstance.get(`/api/v1/clientes/email/${email}`);
