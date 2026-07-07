import React from 'react';
import { Outlet } from 'react-router';
import { ToastContainer } from '../components/ui/Toast';

export function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-card-container">
        <Outlet />
      </div>
      <ToastContainer />
    </div>
  );
}
