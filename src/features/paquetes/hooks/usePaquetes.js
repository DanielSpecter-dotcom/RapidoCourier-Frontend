import { useState, useCallback, useMemo } from 'react';
import * as paqueteService from '../../../services/paqueteService';

// Strict AND logic filtering (propositional logic)
function applyFilters(list, { texto, sucursal, estado }) {
  return list.filter((p) => {
    // 1. Text filter (AND logic: if text is provided, at least one subfield must match)
    if (texto) {
      const query = texto.toLowerCase();
      const codeMatch = p.codigoRastreo?.toLowerCase().includes(query);
      const descMatch = p.descripcion?.toLowerCase().includes(query);
      
      const remitenteMatch = (p.dniRemitente && p.dniRemitente.includes(query)) || (p.remitente && (
        p.remitente.dni?.includes(query) ||
        p.remitente.nombre?.toLowerCase().includes(query) ||
        p.remitente.apellidoPaterno?.toLowerCase().includes(query) ||
        p.remitente.apellidoMaterno?.toLowerCase().includes(query) ||
        p.remitente.email?.toLowerCase().includes(query)
      ));

      const destinatarioMatch = (p.dniDestinatario && p.dniDestinatario.includes(query)) || (p.destinatario && (
        p.destinatario.dni?.includes(query) ||
        p.destinatario.nombre?.toLowerCase().includes(query) ||
        p.destinatario.apellidoPaterno?.toLowerCase().includes(query) ||
        p.destinatario.apellidoMaterno?.toLowerCase().includes(query) ||
        p.destinatario.email?.toLowerCase().includes(query)
      ));

      if (!codeMatch && !descMatch && !remitenteMatch && !destinatarioMatch) {
        return false;
      }
    }

    // 2. Sucursal filter (AND logic: if branch is selected, origin or destination must match)
    if (sucursal) {
      const matchOrigen = p.sucursalOrigen?.toLowerCase() === sucursal.toLowerCase();
      const matchDestino = p.sucursalDestino?.toLowerCase() === sucursal.toLowerCase();
      if (!matchOrigen && !matchDestino) {
        return false;
      }
    }

    // 3. Estado filter (AND logic: if state is selected, actual state must match)
    if (estado) {
      if (p.estadoActual?.toLowerCase() !== estado.toLowerCase()) {
        return false;
      }
    }

    return true;
  });
}

export function usePaquetes() {
  const [allPaquetes, setAllPaquetes] = useState([]);
  const [activeFilters, setActiveFilters] = useState({ texto: '', sucursal: '', estado: '' });
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  // Derived state using strict AND filters
  const paquetes = useMemo(() => {
    return applyFilters(allPaquetes, activeFilters);
  }, [allPaquetes, activeFilters]);

  const buscar = useCallback(async (filtros = {}) => {
    setLoading(true);
    setError(null);
    try {
      // Always fetch all packages to ensure strict client-side AND logic across the dataset
      const { data } = await paqueteService.buscarPaquetes({});
      console.log('DEBUG [buscarPaquetes] raw list:', data.data);
      setAllPaquetes(data.data || []);
      setActiveFilters(filtros);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar paquetes');
    } finally {
      setLoading(false);
    }
  }, []);

  const cambiarEstado = useCallback(async (id, estadoNuevo) => {
    const { data } = await paqueteService.actualizarEstado(id, estadoNuevo);
    console.log('DEBUG [cambiarEstado] response:', data.data);
    setAllPaquetes((prev) =>
      prev.map((p) => (p.id === id ? data.data : p))
    );
    return data.data;
  }, []);

  const eliminar = useCallback(async (id) => {
    await paqueteService.eliminarPaquete(id);
    setAllPaquetes((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { 
    paquetes, 
    loading, 
    error, 
    buscar, 
    cambiarEstado, 
    eliminar, 
    setPaquetes: setAllPaquetes 
  };
}
