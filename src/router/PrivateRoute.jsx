import { Navigate } from 'react-router';
import { useAuthContext } from '../context/AuthContext';

export function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
