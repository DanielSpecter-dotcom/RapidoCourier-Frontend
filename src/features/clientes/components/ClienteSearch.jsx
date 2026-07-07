import React, { useState } from 'react';
import { Button } from '../../../common/components/ui/Button';

export function ClienteSearch({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="search-bar flex gap-md" onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
      <input
        type="text"
        placeholder="Buscar por DNI, nombres, apellidos o correo..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="form-input"
        style={{ margin: 0, flex: 1 }}
      />
      <Button type="submit">Buscar</Button>
    </form>
  );
}
export default ClienteSearch;
