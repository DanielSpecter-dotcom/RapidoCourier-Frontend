import React, { useState, useEffect } from 'react';
import { FormInput } from '../../../common/components/ui/FormInput';
import { Button } from '../../../common/components/ui/Button';

export function CategoriaForm({ initialValue = '', onSubmit, onCancel, isLoading = false }) {
  const [nombre, setNombre] = useState(initialValue);
  const [error, setError] = useState(null);

  useEffect(() => {
    setNombre(initialValue);
  }, [initialValue]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setError('El nombre de la categoría es obligatorio');
      return;
    }
    setError(null);
    try {
      await onSubmit(nombre);
    } catch (err) {
      setError(err.message || 'Error al guardar la categoría');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="categoria-form">
      {error && <div className="auth-error" style={{ marginBottom: '1rem' }}>{error}</div>}
      <FormInput
        label="Nombre de Categoría"
        name="nombre"
        placeholder="Ejm: Electrónicos, Frágil, Documentos..."
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <div className="confirm-actions" style={{ marginTop: '1.5rem' }}>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </Button>
        )}
        <Button type="submit" isLoading={isLoading}>
          Guardar Categoría
        </Button>
      </div>
    </form>
  );
}
export default CategoriaForm;
