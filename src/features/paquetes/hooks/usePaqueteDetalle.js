import { useState, useEffect } from 'react';
import * as paqueteService from '../../../services/paqueteService';

export function usePaqueteDetalle(id) {
  const [paquete, setPaquete] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    async function loadDetalle() {
      setLoading(true);
      setError(null);
      try {
        const { data } = await paqueteService.obtenerPorId(id);
        if (!active) return;
        setPaquete(data.data);

        try {
          const { data: histData } = await paqueteService.obtenerHistorial(id);
          if (active) setHistorial(histData.data || []);
        } catch (histErr) {
          console.warn('Error al obtener el historial de estados', histErr);
        }
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'No se encontró el paquete solicitado');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDetalle();
    return () => { active = false; };
  }, [id]);

  return { paquete, historial, loading, error };
}
