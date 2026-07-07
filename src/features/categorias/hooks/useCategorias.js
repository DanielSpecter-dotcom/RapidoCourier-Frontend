import { useState, useCallback } from 'react';
import * as categoriaService from '../../../services/categoriaService';

export function useCategorias() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const cargar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await categoriaService.listarCategorias();
      setCategorias(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  }, []);

  const crear = async (nombre) => {
    setError(null);
    try {
      const { data } = await categoriaService.crearCategoria(nombre);
      setCategorias((prev) => [...prev, data.data]);
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Error al crear categoría');
    }
  };

  const actualizar = async (id, nombre) => {
    setError(null);
    try {
      const { data } = await categoriaService.actualizarCategoria(id, nombre);
      setCategorias((prev) => prev.map((c) => (c.id === id ? data.data : c)));
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Error al actualizar categoría');
    }
  };

  const eliminar = async (id) => {
    setError(null);
    try {
      await categoriaService.eliminarCategoria(id);
      setCategorias((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Error al eliminar categoría');
    }
  };

  return { categorias, loading, error, cargar, crear, actualizar, eliminar, setCategorias };
}
