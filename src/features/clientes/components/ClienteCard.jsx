import React from 'react';
import { Mail, Phone } from 'lucide-react';

export function ClienteCard({ cliente }) {
  if (!cliente) return null;

  return (
    <div className="card glass animate-fade-in" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 className="font-bold" style={{ color: 'var(--color-primary)', margin: 0 }}>
          {cliente.nombre} {cliente.apellidoPaterno} {cliente.apellidoMaterno}
        </h3>
        <span className="text-muted" style={{ fontSize: '0.85rem' }}>DNI: {cliente.dni}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Mail size={16} /> <strong>Correo:</strong> {cliente.email}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={16} /> <strong>Teléfono:</strong> {cliente.telefono}</div>
        {cliente.createdAt && (
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Registrado el: {new Date(cliente.createdAt).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
}
export default ClienteCard;
