import { axiosInstance } from './axiosInstance';

// POST /api/v1/categorias - Crear categoría
export const crearCategoria = (nombre) =>
  axiosInstance.post('/api/v1/categorias', { nombre });

// GET /api/v1/categorias - Listar categorías
export const listarCategorias = () =>
  axiosInstance.get('/api/v1/categorias');

// GET /api/v1/categorias/{id} - Obtener categoría por ID
export const obtenerCategoriaPorId = (id) =>
  axiosInstance.get(`/api/v1/categorias/${id}`);

// PUT /api/v1/categorias/{id} - Actualizar categoría
export const actualizarCategoria = (id, nombre) =>
  axiosInstance.put(`/api/v1/categorias/${id}`, { nombre });

// DELETE /api/v1/categorias/{id} - Eliminar categoría
export const eliminarCategoria = (id) =>
  axiosInstance.delete(`/api/v1/categorias/${id}`);
