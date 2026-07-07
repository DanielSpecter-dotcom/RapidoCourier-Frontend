import { axiosInstance } from './axiosInstance';

// POST /api/v1/categorias
export const crearCategoria = (nombre) =>
  axiosInstance.post('/api/v1/categorias', { nombre });

// GET /api/v1/categorias
export const listarCategorias = () =>
  axiosInstance.get('/api/v1/categorias');

// GET /api/v1/categorias/{id}
export const obtenerCategoriaPorId = (id) =>
  axiosInstance.get(`/api/v1/categorias/${id}`);

// PUT /api/v1/categorias/{id}
export const actualizarCategoria = (id, nombre) =>
  axiosInstance.put(`/api/v1/categorias/${id}`, { nombre });

// DELETE /api/v1/categorias/{id}
export const eliminarCategoria = (id) =>
  axiosInstance.delete(`/api/v1/categorias/${id}`);
