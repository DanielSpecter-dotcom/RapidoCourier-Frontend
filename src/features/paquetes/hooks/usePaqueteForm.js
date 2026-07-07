import { useState } from 'react';
import * as paqueteService from '../../../services/paqueteService';

export function usePaqueteForm(onSuccess) {
  const [formData, setFormData] = useState({
    dniRemitente: '',
    dniDestinatario: '',
    pesoKg: '',
    valorDeclarado: '',
    sucursalOrigen: 'Lima',
    sucursalDestino: 'Arequipa',
    descripcion: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = {
        ...formData,
        pesoKg: parseFloat(formData.pesoKg) || 0,
        valorDeclarado: parseFloat(formData.valorDeclarado) || 0,
      };
      const { data } = await paqueteService.crearPaquete(payload);
      console.log('DEBUG [crearPaquete]:', data.data);
      if (onSuccess) onSuccess(data.data);
      setFormData({
        dniRemitente: '',
        dniDestinatario: '',
        pesoKg: '',
        valorDeclarado: '',
        sucursalOrigen: 'Lima',
        sucursalDestino: 'Arequipa',
        descripcion: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar el envío');
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, handleSubmit, loading, error, setFormData };
}
