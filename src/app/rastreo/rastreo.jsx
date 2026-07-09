import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search } from 'lucide-react';
import { useRastreo } from '../../features/paquetes/hooks/useRastreo';
import { FormInput } from '../../common/components/ui/FormInput';
import { Button } from '../../common/components/ui/Button';
import { Spinner } from '../../common/components/ui/Spinner';
import { PaqueteCard } from '../../features/paquetes/components/PaqueteCard';
import { EstadoTimeline } from '../../features/paquetes/components/EstadoTimeline';

export function RastreoPage() {
  const [codigo, setCodigo] = useState('');
  const { paquete, historial, loading, error, rastrear } = useRastreo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (codigo.trim()) {
      rastrear(codigo.trim());
    }
  };

  return (
    <div className="auth-card glass animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="auth-card-header">
        <span className="auth-logo-icon"><Search size={32} /></span>
        <h2 className="auth-title">Rastreo de Envíos</h2>
        <p className="text-muted">Consulta el estado en tiempo real de tu paquete con el código de rastreo</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', margin: '1rem 0' }}>
        <div style={{ flex: 1, margin: 0 }}>
          <input
            type="text"
            placeholder="Ej: RC-12345678"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="form-input"
            required
            style={{ width: '100%', margin: 0 }}
          />
        </div>
        <Button type="submit" isLoading={loading} style={{ height: '42px' }}>
          Consultar
        </Button>
      </form>

      {error && <div className="auth-error" style={{ marginBottom: '1.5rem' }}>{error}</div>}

      {loading && <Spinner size="md" />}

      {paquete && (
        <div className="rastreo-resultados animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
          <div>
            <h3 className="font-bold" style={{ marginBottom: '0.75rem', color: 'var(--color-secondary)' }}>Detalle del Paquete</h3>
            <PaqueteCard paquete={paquete} />
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <h3 className="font-bold" style={{ marginBottom: '1rem', color: 'var(--color-secondary)' }}>Línea de Trazabilidad</h3>
            <EstadoTimeline historial={historial} />
          </div>
        </div>
      )}

      <div className="auth-card-footer" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
        <p className="text-muted">
          ¿Eres empleado o cliente registrado? <Link to="/login" className="auth-link">Inicia sesión aquí</Link>
        </p>
      </div>
    </div>
  );
}
export default RastreoPage;
