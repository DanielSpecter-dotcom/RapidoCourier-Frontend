import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Modal } from '../../../common/components/ui/Modal';
import { Button } from '../../../common/components/ui/Button';
import { Badge } from '../../../common/components/ui/Badge';

export function UpdateEstadoModal({ isOpen, onClose, paquete, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!paquete) return null;

  const current = paquete.estadoActual;
  let nextState = null;
  let actionLabel = '';

  if (current === 'REGISTRADO') {
    nextState = 'EN_TRANSITO';
    actionLabel = 'Enviar a Ruta (EN_TRANSITO)';
  } else if (current === 'EN_TRANSITO') {
    nextState = 'ENTREGADO';
    actionLabel = 'Marcar como Entregado (ENTREGADO)';
  }

  const handleTransition = async () => {
    if (!nextState) return;
    setLoading(true);
    setError(null);
    try {
      await onUpdate(paquete.id, nextState);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cambiar estado del paquete');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Actualizar Estado del Envío`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {error && <div className="auth-error">{error}</div>}
        
        <div>
          <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem' }}>Código de Paquete</span>
          <strong style={{ fontSize: '1.1rem' }}>{paquete.codigoRastreo}</strong>
        </div>

        <div>
          <span className="text-muted" style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Estado Actual</span>
          <Badge value={current} type="status" />
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
          {nextState ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ fontSize: '0.9rem' }}>
                ¿Deseas iniciar la transición al siguiente estado regulado?
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Badge value={current} type="status" />
                <ArrowRight size={16} />
                <Badge value={nextState} type="status" />
              </div>
              <div className="confirm-actions" style={{ marginTop: '0.5rem' }}>
                <Button variant="secondary" onClick={onClose} disabled={loading}>
                  Cancelar
                </Button>
                <Button onClick={handleTransition} isLoading={loading}>
                  {actionLabel}
                </Button>
              </div>
            </div>
          ) : (
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem', color: 'var(--estado-entregado)', fontWeight: 600 }}>
              <CheckCircle2 size={18} /> Este paquete ya se encuentra en su estado final (ENTREGADO).
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
export default UpdateEstadoModal;
