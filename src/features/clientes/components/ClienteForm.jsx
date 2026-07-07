import React from 'react';
import { useClienteForm } from '../hooks/useClienteForm';
import { FormInput } from '../../../common/components/ui/FormInput';
import { Button } from '../../../common/components/ui/Button';

export function ClienteForm({ onSuccess, onCancel }) {
  const { formData, handleChange, handleSubmit, loading, error } = useClienteForm(onSuccess);

  return (
    <form onSubmit={handleSubmit} className="cliente-form">
      {error && <div className="auth-error" style={{ marginBottom: '1rem' }}>{error}</div>}
      
      <FormInput
        label="DNI"
        name="dni"
        placeholder="8 dígitos numéricos"
        value={formData.dni}
        onChange={handleChange}
        required
        maxLength={8}
      />

      <div className="grid grid-cols-2 gap-md">
        <FormInput
          label="Correo Electrónico"
          name="email"
          type="email"
          placeholder="correo@ejemplo.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <FormInput
          label="Teléfono"
          name="telefono"
          placeholder="9 dígitos"
          value={formData.telefono}
          onChange={handleChange}
          required
        />
      </div>

      <div className="confirm-actions" style={{ marginTop: '1.5rem' }}>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancelar
          </Button>
        )}
        <Button type="submit" isLoading={loading}>
          Guardar Cliente
        </Button>
      </div>
    </form>
  );
}
export default ClienteForm;
