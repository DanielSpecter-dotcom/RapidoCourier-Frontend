import { axiosInstance } from './axiosInstance';

// POST /api/v1/paquetes
export const crearPaquete = (data) =>
  axiosInstance.post('/api/v1/paquetes', data);

// GET /api/v1/paquetes/{id}
export const obtenerPorId = (id) =>
  axiosInstance.get(`/api/v1/paquetes/${id}`);

// GET /api/v1/paquetes/rastreo/{codigo}
export const rastrearPaquete = (codigo) =>
  axiosInstance.get(`/api/v1/paquetes/rastreo/${codigo}`);

// GET /api/v1/paquetes?texto=&sucursal=&estado=
export const buscarPaquetes = (params) =>
  axiosInstance.get('/api/v1/paquetes', { params });

// PUT /api/v1/paquetes/{id}
export const actualizarPaquete = (id, data) =>
  axiosInstance.put(`/api/v1/paquetes/${id}`, data);

// PATCH /api/v1/paquetes/{id}/estado
export const actualizarEstado = (id, estadoNuevo) =>
  axiosInstance.patch(`/api/v1/paquetes/${id}/estado`, { estadoNuevo });

// DELETE /api/v1/paquetes/{id}
export const eliminarPaquete = (id) =>
  axiosInstance.delete(`/api/v1/paquetes/${id}`);

// GET /api/v1/paquetes/{id}/historial
export const obtenerHistorial = (id) =>
  axiosInstance.get(`/api/v1/paquetes/${id}/historial`);

// POST /api/v1/paquetes/{id}/categorias/{categoriaId}
export const asignarCategoria = (id, categoriaId) =>
  axiosInstance.post(`/api/v1/paquetes/${id}/categorias/${categoriaId}`);
