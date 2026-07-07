import React, { useState } from 'react';
import { Button } from '../../../common/components/ui/Button';

export function PaqueteFilters({ onFilter }) {
  const [texto, setTexto] = useState('');
  const [sucursal, setSucursal] = useState('');
  const [estado, setEstado] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({ texto, sucursal, estado });
  };

  const handleClear = () => {
    setTexto('');
    setSucursal('');
    setEstado('');
    onFilter({ texto: '', sucursal: '', estado: '' });
  };

  return (
    <form className="filters-container-premium animate-fade-in" onSubmit={handleSubmit}>
      <div className="filters-grid-premium">
        <div className="filter-item">
          <label className="filter-label" htmlFor="filter-search-input">Buscar</label>
          <input
            id="filter-search-input"
            type="text"
            placeholder="Buscar por código, descripción..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            className="form-input"
            style={{ width: '100%', margin: 0 }}
          />
        </div>
        
        <div className="filter-item">
          <label className="filter-label" htmlFor="filter-sucursal-select">Sucursal</label>
          <select
            id="filter-sucursal-select"
            value={sucursal}
            onChange={(e) => setSucursal(e.target.value)}
            className="form-input"
            style={{ width: '100%', margin: 0 }}
          >
            <option value="">Todas las sucursales</option>
            <option value="Lima">Lima</option>
            <option value="Arequipa">Arequipa</option>
            <option value="Trujillo">Trujillo</option>
            <option value="Cusco">Cusco</option>
            <option value="Chiclayo">Chiclayo</option>
          </select>
        </div>

        <div className="filter-item">
          <label className="filter-label" htmlFor="filter-estado-select">Estado Actual</label>
          <select
            id="filter-estado-select"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="form-input"
            style={{ width: '100%', margin: 0 }}
          >
            <option value="">Todos los estados</option>
            <option value="REGISTRADO">Registrado</option>
            <option value="EN_TRANSITO">En Tránsito</option>
            <option value="ENTREGADO">Entregado</option>
          </select>
        </div>

        <div className="filter-actions">
          <Button id="btn-submit-filter" type="submit">
            Filtrar
          </Button>
          <Button id="btn-clear-filter" variant="secondary" onClick={handleClear}>
            Limpiar
          </Button>
        </div>
      </div>
    </form>
  );
}
export default PaqueteFilters;
