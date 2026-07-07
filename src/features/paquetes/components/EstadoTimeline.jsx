import React from 'react';
import { Badge } from '../../../common/components/ui/Badge';

export function EstadoTimeline({ historial = [] }) {
  if (!historial || historial.length === 0) {
    return <p className="text-muted text-center">No se ha registrado historial de transiciones para este paquete.</p>;
  }

  return (
    <div className="timeline-container">
      {historial.map((item, idx) => (
        <div key={item.id || idx} className="timeline-item">
          <div className="timeline-marker">
            <span className="timeline-dot"></span>
            {idx < historial.length - 1 && <span className="timeline-line"></span>}
          </div>
          <div className="timeline-content glass">
            <div className="timeline-meta">
              <span className="timeline-date">
                {new Date(item.fechaCambio || item.createdAt || Date.now()).toLocaleString()}
              </span>
              <span className="timeline-user">
                👤 {item.emailResponsable || item.usuarioResponsable || 'Operador'}
              </span>
            </div>
            <div className="timeline-transition">
              <Badge value={item.estadoAnterior || 'REGISTRADO'} type="status" />
              <span className="timeline-arrow">➔</span>
              <Badge value={item.estadoNuevo || 'EN_TRANSITO'} type="status" />
            </div>
            {item.observacion && (
              <p className="timeline-obs">
                <em>Observación: {item.observacion}</em>
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
export default EstadoTimeline;
