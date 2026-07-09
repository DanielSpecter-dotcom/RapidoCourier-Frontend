import React from 'react';
import { Menu, Truck } from 'lucide-react';
import { useAuthContext } from '../../../context/AuthContext';
import { useAuth } from '../../../features/auth/hooks/useAuth';

export function Navbar({ onMenuClick }) {
  const { userEmail, userRole } = useAuthContext();
  const { handleLogout } = useAuth();

  return (
    <nav className="navbar glass">
      <div className="navbar-brand">
        <button
          type="button"
          className="lg:hidden mr-1 text-2xl leading-none text-text"
          onClick={onMenuClick}
          aria-label="Abrir menú"
        >
          <Menu size={24} />
        </button>
        <span className="navbar-logo-icon"><Truck size={26} /></span>
        <span className="navbar-title font-extrabold">RapidoCourier</span>
      </div>
      <div className="navbar-user">
        <div className="user-info">
          <span className="navbar-email">{userEmail}</span>
          <span className="navbar-role">{userRole ? userRole.replace('ROLE_', '') : ''}</span>
        </div>
        <button className="navbar-logout-btn clickable" onClick={handleLogout}>
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
}
