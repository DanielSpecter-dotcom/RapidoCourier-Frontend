import { axiosInstance } from './axiosInstance';

// POST /api/v1/paquetes - Crear paquete
export const crearPaquete = (data) =>
  axiosInstance.post('/api/v1/paquetes', data);

// GET /api/v1/paquetes/{id} - Obtener paquete por ID
export const obtenerPorId = (id) =>
  axiosInstance.get(`/api/v1/paquetes/${id}`);

// GET /api/v1/paquetes/rastreo/{codigo} - Rastrear paquete por código
export const rastrearPaquete = (codigo) =>
  axiosInstance.get(`/api/v1/paquetes/rastreo/${codigo}`);

// GET /api/v1/paquetes?texto=&sucursal=&estado= - Buscar paquetes
export const buscarPaquetes = (params) =>
  axiosInstance.get('/api/v1/paquetes', { params });

// PUT /api/v1/paquetes/{id} - Actualizar paquete
export const actualizarPaquete = (id, data) =>
  axiosInstance.put(`/api/v1/paquetes/${id}`, data);

// PATCH /api/v1/paquetes/{id}/estado - Actualizar estado
export const actualizarEstado = (id, estadoNuevo) =>
  axiosInstance.patch(`/api/v1/paquetes/${id}/estado`, { estadoNuevo });

// DELETE /api/v1/paquetes/{id} - Eliminar paquete
export const eliminarPaquete = (id) =>
  axiosInstance.delete(`/api/v1/paquetes/${id}`);

// GET /api/v1/paquetes/{id}/historial - Obtener historial de estados
export const obtenerHistorial = (id) =>
  axiosInstance.get(`/api/v1/paquetes/${id}/historial`);

// POST /api/v1/paquetes/{id}/categorias/{categoriaId} - Asignar categoría
export const asignarCategoria = (id, categoriaId) =>
  axiosInstance.post(`/api/v1/paquetes/${id}/categorias/${categoriaId}`);
