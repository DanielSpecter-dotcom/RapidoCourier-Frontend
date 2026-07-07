import { useState, useEffect } from 'react';
import * as paqueteService from '../../../services/paqueteService';

// El backend no expone un endpoint de sucursales: son texto libre por paquete
// (sucursalOrigen/sucursalDestino). Las derivamos de los paquetes existentes.
export function useSucursales() {
  const [sucursales, setSucursales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadSucursales() {
      setLoading(true);
      try {
        const { data } = await paqueteService.buscarPaquetes({});
        const paquetes = data.data || [];
        const unicas = new Set();
        paquetes.forEach((p) => {
          if (p.sucursalOrigen) unicas.add(p.sucursalOrigen);
          if (p.sucursalDestino) unicas.add(p.sucursalDestino);
        });
        if (active) setSucursales(Array.from(unicas).sort());
      } catch {
        if (active) setSucursales([]);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSucursales();
    return () => { active = false; };
  }, []);

  return { sucursales, loading };
}
