import React from 'react';
import { Link } from 'react-router';
import { Truck } from 'lucide-react';
import { LoginForm } from '../../features/auth/components/LoginForm';

export function LoginPage() {
  return (
    <div className="auth-card glass animate-fade-in">
      <div className="auth-card-header">
        <span className="auth-logo-icon"><Truck size={32} /></span>
        <h2 className="auth-title">RapidoCourier</h2>
        <p className="text-muted">Inicia sesión para gestionar tus envíos</p>
      </div>
      
      <LoginForm />
      
      <div className="auth-card-footer">
        <p className="text-muted">
          ¿No tienes una cuenta? <Link to="/register" className="auth-link">Regístrate</Link>
        </p>
        <p className="text-muted" style={{ marginTop: '0.5rem' }}>
          <Link to="/rastreo" className="auth-link-secondary">Rastreo público de paquetes</Link>
        </p>
      </div>
    </div>
  );
}
