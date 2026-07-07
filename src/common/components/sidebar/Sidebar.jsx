import React from 'react';
import { NavLink } from 'react-router';
import { useAuthContext } from '../../../context/AuthContext';

export function Sidebar({ open = false, onClose }) {
  const { userRole, isAdmin, isOperador } = useAuthContext();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 top-16 z-40 bg-black/50 lg:hidden"
          onClick={() => onClose?.()}
        />
      )}
      <aside className={`sidebar glass ${open ? 'sidebar-open' : ''}`}>
        <ul className="sidebar-nav" onClick={() => onClose?.()}>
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
          <NavLink
            to="/rastreo"
            className="sidebar-link public-link"
            onClick={() => onClose?.()}
          >
            <span className="sidebar-icon">🔍</span>
            Rastreo Público
          </NavLink>
        </div>
      </aside>
    </>
  );
}
