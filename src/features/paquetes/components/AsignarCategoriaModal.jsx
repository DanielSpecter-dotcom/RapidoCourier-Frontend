import React, { useState, useEffect } from 'react';
import { Modal } from '../../../common/components/ui/Modal';
import { Button } from '../../../common/components/ui/Button';
import { listarCategorias } from '../../../services/categoriaService';

export function AsignarCategoriaModal({ isOpen, onClose, paquete, onAssign }) {
  const [categorias, setCategorias] = useState([]);
  const [selectedCatId, setSelectedCatId] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingCats, setLoadingCats] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      async function loadCats() {
        setLoadingCats(true);
        setError(null);
        try {
          const { data } = await listarCategorias();
          const list = data.data || [];
          setCategorias(list);
          if (list.length > 0) {
            setSelectedCatId(list[0].id);
          }
        } catch (err) {
          setError('Error al cargar la lista de categorías');
        } finally {
          setLoadingCats(false);
        }
      }
      loadCats();
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCatId) return;
    setLoading(true);
    setError(null);
    try {
      await onAssign(paquete.id, selectedCatId);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al asignar la categoría');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Asignar Categoría a Envío">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {error && <div className="auth-error">{error}</div>}
        
        <div>
          <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem' }}>Envío</span>
          <strong>{paquete?.codigoRastreo} — {paquete?.descripcion}</strong>
        </div>

        <div className="form-group">
          <label htmlFor="categoriaSelect" className="form-label">Categorías Disponibles</label>
          {loadingCats ? (
            <span className="text-muted">Cargando categorías...</span>
          ) : (
            <select
              id="categoriaSelect"
              value={selectedCatId}
              onChange={(e) => setSelectedCatId(e.target.value)}
              className="form-input"
              required
            >
              <option value="" disabled>Seleccione una categoría</option>
              {categorias.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="confirm-actions" style={{ marginTop: '0.5rem' }}>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={loading} disabled={!selectedCatId || loadingCats}>
            Asignar Categoría
          </Button>
        </div>
      </form>
    </Modal>
  );
}
export default AsignarCategoriaModal;
