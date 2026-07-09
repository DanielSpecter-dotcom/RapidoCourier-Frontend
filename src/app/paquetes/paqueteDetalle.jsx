import React from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { usePaqueteDetalle } from '../../features/paquetes/hooks/usePaqueteDetalle';
import { PaqueteCard } from '../../features/paquetes/components/PaqueteCard';
import { EstadoTimeline } from '../../features/paquetes/components/EstadoTimeline';
import { Spinner } from '../../common/components/ui/Spinner';
import { Button } from '../../common/components/ui/Button';

export function PaqueteDetallePage() {
  const { id } = useParams();
  const { paquete, historial, loading, error } = usePaqueteDetalle(id);

  return (
    <div className="paquete-detalle-page animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-extrabold" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>Detalle del Envío</h1>
          <p className="text-muted">Información completa y trazabilidad del paquete</p>
        </div>
        <Link to="/app/paquetes">
          <Button variant="secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><ArrowLeft size={16} /> Volver a Paquetes</Button>
        </Link>
      </div>

      {loading && <Spinner size="lg" />}

      {error && <div className="auth-error">{error}</div>}

      {!loading && paquete && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <PaqueteCard paquete={paquete} />

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h3 className="font-bold" style={{ marginBottom: '1rem', color: 'var(--color-secondary)' }}>Línea de Trazabilidad</h3>
            <EstadoTimeline historial={historial} />
          </div>
        </div>
      )}
    </div>
  );
}
export default PaqueteDetallePage;
