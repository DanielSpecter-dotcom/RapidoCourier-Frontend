import React from 'react';
import { FileText, MapPin, ArrowRight, Scale, DollarSign, Banknote, Tag } from 'lucide-react';
import { Badge } from '../../../common/components/ui/Badge';

export function PaqueteCard({ paquete }) {
  if (!paquete) return null;

  return (
    <div className="card glass animate-fade-in" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 className="font-bold" style={{ color: 'var(--color-primary)', margin: 0 }}>
          Código: {paquete.codigoRastreo}
        </h3>
        <Badge value={paquete.estadoActual} type="status" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FileText size={16} /> <strong>Descripción:</strong> {paquete.descripcion || 'Sin descripción'}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={16} /> <strong>Ruta:</strong> {paquete.sucursalOrigen} <ArrowRight size={14} /> {paquete.sucursalDestino}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Scale size={16} /> <strong>Peso:</strong> {paquete.pesoKg} Kg</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><DollarSign size={16} /> <strong>Valor Declarado:</strong> S/. {paquete.valorDeclarado?.toFixed(2)}</div>
        {paquete.tarifa !== undefined && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-secondary)', fontWeight: 600 }}>
            <Banknote size={16} /> Tarifa: S/. {paquete.tarifa?.toFixed(2)}
          </div>
        )}
        {paquete.categorias && paquete.categorias.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <Tag size={16} /> <strong>Categorías:</strong>
            {paquete.categorias.map((cat) => (
              <span
                key={cat.id}
                style={{
                  background: 'rgba(139, 92, 246, 0.1)',
                  color: 'var(--color-accent)',
                  padding: '0.15rem 0.4rem',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                {cat.nombre}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default PaqueteCard;
