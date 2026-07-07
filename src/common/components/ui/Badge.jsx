import React from 'react';

export function Badge({ value, type = 'status' }) {
  const normalized = String(value).toUpperCase().trim();

  let className = 'badge ';
  let label = value;

  if (type === 'status') {
    if (normalized === 'REGISTRADO') {
      className += 'badge-registrado';
      label = 'Registrado';
    } else if (normalized === 'EN_TRANSITO' || normalized === 'EN TRANSITO') {
      className += 'badge-transito';
      label = 'En Tránsito';
    } else if (normalized === 'ENTREGADO') {
      className += 'badge-entregado';
      label = 'Entregado';
    } else {
      className += 'badge-default';
    }
  } else if (type === 'role') {
    if (normalized === 'ROLE_ADMIN') {
      className += 'badge-role-admin';
      label = 'Administrador';
    } else if (normalized === 'ROLE_OPERADOR') {
      className += 'badge-role-operador';
      label = 'Operador';
    } else if (normalized === 'ROLE_CLIENTE') {
      className += 'badge-role-cliente';
      label = 'Cliente';
    } else {
      className += 'badge-default';
    }
  } else {
    className += 'badge-default';
  }

  return <span className={className}>{label}</span>;
}
