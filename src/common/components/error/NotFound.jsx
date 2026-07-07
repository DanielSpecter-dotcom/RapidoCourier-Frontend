import React from 'react';
import { useNavigate } from 'react-router';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found-content glass animate-fade-in">
        <h1 className="not-found-title">404</h1>
        <h2>Página no encontrada</h2>
        <p className="text-muted">La ruta solicitada no existe o no tienes permisos para verla.</p>
        <button className="btn btn-primary m-t-md" onClick={() => navigate('/')}>
          Ir al Inicio
        </button>
      </div>
    </div>
  );
}
export default NotFound;
