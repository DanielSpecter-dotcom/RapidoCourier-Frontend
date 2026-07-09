import React from 'react';
import { NavLink } from 'react-router';
import { LayoutDashboard, Users, Package, Tag, Search } from 'lucide-react';

export function Sidebar({ open = false, onClose }) {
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
              <span className="sidebar-icon"><LayoutDashboard size={18} /></span>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/clientes"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span className="sidebar-icon"><Users size={18} /></span>
              Clientes
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/paquetes"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span className="sidebar-icon"><Package size={18} /></span>
              Paquetes
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/categorias"
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span className="sidebar-icon"><Tag size={18} /></span>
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
            <span className="sidebar-icon"><Search size={18} /></span>
            Rastreo Público
          </NavLink>
        </div>
      </aside>
    </>
  );
}
