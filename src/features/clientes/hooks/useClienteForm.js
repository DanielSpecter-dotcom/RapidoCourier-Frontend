import { useState } from 'react';
import * as clienteService from '../../../services/clienteService';

export function useClienteForm(onSuccess) {
  const [formData, setFormData] = useState({
    dni: '',
    email: '',
    telefono: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      dni: '',
      email: '',
      telefono: '',
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { data } = await clienteService.registrarCliente(formData);
      if (onSuccess) onSuccess(data.data);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar cliente');
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, handleSubmit, loading, error, resetForm, setFormData };
}
