import React from 'react';
import { usePaqueteForm } from '../hooks/usePaqueteForm';
import { FormInput } from '../../../common/components/ui/FormInput';
import { Button } from '../../../common/components/ui/Button';

export function PaqueteForm({ onSuccess, onCancel }) {
  const { formData, handleChange, handleSubmit, loading, error } = usePaqueteForm(onSuccess);

  return (
    <form onSubmit={handleSubmit} className="paquete-form">
      {error && <div className="auth-error" style={{ marginBottom: '1rem' }}>{error}</div>}
      
      <div className="grid grid-cols-2 gap-md">
        <FormInput
          label="DNI Remitente"
          name="dniRemitente"
          placeholder="8 dígitos"
          value={formData.dniRemitente}
          onChange={handleChange}
          required
          maxLength={8}
        />
        <FormInput
          label="DNI Destinatario"
          name="dniDestinatario"
          placeholder="8 dígitos"
          value={formData.dniDestinatario}
          onChange={handleChange}
          required
          maxLength={8}
        />
      </div>

      <div className="grid grid-cols-2 gap-md">
        <FormInput
          label="Peso (Kg)"
          name="pesoKg"
          type="number"
          step="0.01"
          placeholder="Ej: 2.5"
          value={formData.pesoKg}
          onChange={handleChange}
          required
        />
        <FormInput
          label="Valor Declarado (S/.)"
          name="valorDeclarado"
          type="number"
          step="0.01"
          placeholder="Ej: 150.00"
          value={formData.valorDeclarado}
          onChange={handleChange}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-md">
        <div className="form-group">
          <label htmlFor="sucursalOrigen" className="form-label">Sucursal Origen</label>
          <select
            id="sucursalOrigen"
            name="sucursalOrigen"
            value={formData.sucursalOrigen}
            onChange={handleChange}
            className="form-input"
            required
          >
            <option value="Lima">Lima</option>
            <option value="Arequipa">Arequipa</option>
            <option value="Trujillo">Trujillo</option>
            <option value="Cusco">Cusco</option>
            <option value="Chiclayo">Chiclayo</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="sucursalDestino" className="form-label">Sucursal Destino</label>
          <select
            id="sucursalDestino"
            name="sucursalDestino"
            value={formData.sucursalDestino}
            onChange={handleChange}
            className="form-input"
            required
          >
            <option value="Lima">Lima</option>
            <option value="Arequipa">Arequipa</option>
            <option value="Trujillo">Trujillo</option>
            <option value="Cusco">Cusco</option>
            <option value="Chiclayo">Chiclayo</option>
          </select>
        </div>
      </div>

      <FormInput
        label="Descripción del Paquete"
        name="descripcion"
        placeholder="Ej: Laptop, Ropa, Libros..."
        value={formData.descripcion}
        onChange={handleChange}
        required
      />

      <div className="confirm-actions" style={{ marginTop: '1.5rem' }}>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={loading}>
            Cancelar
          </Button>
        )}
        <Button type="submit" isLoading={loading}>
          Registrar Envío
        </Button>
      </div>
    </form>
  );
}
export default PaqueteForm;
