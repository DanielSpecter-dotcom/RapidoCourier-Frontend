import { useState, useCallback } from 'react';
import * as paqueteService from '../../../services/paqueteService';

export function useRastreo() {
  const [paquete, setPaquete] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const rastrear = useCallback(async (codigo) => {
    if (!codigo) return;
    setLoading(true);
    setError(null);
    setPaquete(null);
    setHistorial([]);
    try {
      const { data } = await paqueteService.rastrearPaquete(codigo);
      const pkg = data.data;
      setPaquete(pkg);
      
      if (pkg && pkg.id) {
        try {
          const { data: histData } = await paqueteService.obtenerHistorial(pkg.id);
          setHistorial(histData.data || []);
        } catch (histErr) {
          console.warn('Error al obtener el historial de estados', histErr);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'No se encontró ningún paquete con el código de rastreo indicado');
    } finally {
      setLoading(false);
    }
  }, []);

  return { paquete, historial, loading, error, rastrear };
}
