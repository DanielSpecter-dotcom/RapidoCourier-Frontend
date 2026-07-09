import React from 'react';
import { Link } from 'react-router';
import { Truck } from 'lucide-react';
import { RegisterForm } from '../../features/auth/components/RegisterForm';

export function RegisterPage() {
  return (
    <div className="auth-card glass animate-fade-in">
      <div className="auth-card-header">
        <span className="auth-logo-icon"><Truck size={32} /></span>
        <h2 className="auth-title">Crear Cuenta</h2>
        <p className="text-muted">Únete a RapidoCourier y agiliza tus envíos</p>
      </div>

      <RegisterForm />

      <div className="auth-card-footer">
        <p className="text-muted">
          ¿Ya tienes cuenta? <Link to="/login" className="auth-link">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
