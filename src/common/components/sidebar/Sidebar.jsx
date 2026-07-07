import React from 'react';
import { NavLink } from 'react-router';
import { useAuthContext } from '../../../context/AuthContext';

export function Sidebar() {
  const { userRole, isAdmin, isOperador } = useAuthContext();

  return (
    <aside className="sidebar glass">
      <ul className="sidebar-nav">
        <li>
          <NavLink
            to="/app"
            end
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-icon">📊</span>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/app/clientes"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-icon">👥</span>
            Clientes
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/app/paquetes"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-icon">📦</span>
            Paquetes
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/app/categorias"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-icon">🏷️</span>
            Categorías
          </NavLink>
        </li>
      </ul>
      <div className="sidebar-footer">
        <NavLink to="/rastreo" className="sidebar-link public-link">
          <span className="sidebar-icon">🔍</span>
          Rastreo Público
        </NavLink>
      </div>
    </aside>
  );
}
