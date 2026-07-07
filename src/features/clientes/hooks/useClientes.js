import { useState, useCallback } from 'react';
import * as clienteService from '../../../services/clienteService';

export function useClientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const buscar = useCallback(async (texto = '') => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await clienteService.buscarClientes(texto);
      setClientes(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al buscar clientes');
    } finally {
      setLoading(false);
    }
  }, []);

  return { clientes, loading, error, buscar, setClientes };
}
