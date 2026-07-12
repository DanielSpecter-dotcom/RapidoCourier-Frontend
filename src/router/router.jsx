import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout }   from '../common/layouts/AppLayout';
import { AuthLayout }  from '../common/layouts/AuthLayout';
import { PrivateRoute } from './PrivateRoute';

// Páginas
import { Dashboard }   from '../app/dashboard/dashboard';
import { LoginPage }   from '../app/auth/login';
import { RegisterPage } from '../app/auth/register';
import { ClientesPage } from '../app/clientes/clientes';
import { PaquetesPage } from '../app/paquetes/paquetes';
import { PaqueteDetallePage } from '../app/paquetes/paqueteDetalle';
import { RastreoPage }  from '../app/rastreo/rastreo';
import { CategoriasPage } from '../app/categorias/categorias';
import { NotFound }    from '../common/components/error/NotFound';

export const router = createBrowserRouter([
  // Rutas públicas
  {
    path: '/',
    Component: AuthLayout,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'login',    Component: LoginPage },
      { path: 'register', Component: RegisterPage },
      { path: 'rastreo',  Component: RastreoPage }, // Rastreo público
    ],
  },
  // Rutas protegidas
  {
    path: '/app',
    element: <PrivateRoute><AppLayout /></PrivateRoute>,
    children: [
      { index: true,         Component: Dashboard },
      { path: 'clientes',   Component: ClientesPage },
      { path: 'paquetes',   Component: PaquetesPage },
      { path: 'paquetes/:id', Component: PaqueteDetallePage },
      { path: 'categorias', Component: CategoriasPage },
    ],
  },
  { path: '*', Component: NotFound },
]);
