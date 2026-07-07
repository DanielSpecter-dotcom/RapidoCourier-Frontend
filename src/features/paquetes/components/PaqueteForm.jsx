import React, { useState } from 'react';
import { usePaqueteForm } from '../hooks/usePaqueteForm';
import { useSucursales } from '../hooks/useSucursales';
import { FormInput } from '../../../common/components/ui/FormInput';
import { Button } from '../../../common/components/ui/Button';

const OTRA_SUCURSAL = '__otra__';

export function PaqueteForm({ onSuccess, onCancel }) {
  const { formData, handleChange, handleSubmit, loading, error } = usePaqueteForm(onSuccess);
  const { sucursales } = useSucursales();
  const [origenEsNueva, setOrigenEsNueva] = useState(false);
  const [destinoEsNueva, setDestinoEsNueva] = useState(false);

  const handleSucursalSelect = (e, setEsNueva) => {
    if (e.target.value === OTRA_SUCURSAL) {
      setEsNueva(true);
      handleChange({ target: { name: e.target.name, value: '' } });
    } else {
      setEsNueva(false);
      handleChange(e);
    }
  };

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
          {origenEsNueva ? (
            <input
              id="sucursalOrigen"
              name="sucursalOrigen"
              type="text"
              placeholder="Escribe la nueva sucursal"
              value={formData.sucursalOrigen}
              onChange={handleChange}
              className="form-input"
              minLength={2}
              maxLength={50}
              required
            />
          ) : (
            <select
              id="sucursalOrigen"
              name="sucursalOrigen"
              value={formData.sucursalOrigen}
              onChange={(e) => handleSucursalSelect(e, setOrigenEsNueva)}
              className="form-input"
              required
            >
              {sucursales.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
              <option value={OTRA_SUCURSAL}>Otra (especificar)…</option>
            </select>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="sucursalDestino" className="form-label">Sucursal Destino</label>
          {destinoEsNueva ? (
            <input
              id="sucursalDestino"
              name="sucursalDestino"
              type="text"
              placeholder="Escribe la nueva sucursal"
              value={formData.sucursalDestino}
              onChange={handleChange}
              className="form-input"
              minLength={2}
              maxLength={50}
              required
            />
          ) : (
            <select
              id="sucursalDestino"
              name="sucursalDestino"
              value={formData.sucursalDestino}
              onChange={(e) => handleSucursalSelect(e, setDestinoEsNueva)}
              className="form-input"
              required
            >
              {sucursales.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
              <option value={OTRA_SUCURSAL}>Otra (especificar)…</option>
            </select>
          )}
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
