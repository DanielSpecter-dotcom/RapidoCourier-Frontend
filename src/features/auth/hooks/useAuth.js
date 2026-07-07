import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuthContext } from '../../../context/AuthContext';
import * as authService from '../../../services/authService';
import { decodeJwt } from '../../../utils/jwtUtils';

export function useAuth() {
  const { login, logout } = useAuthContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const handleLogin = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await authService.login(email, password);
      const token = data.data.token;
      const decoded = decodeJwt(token); // extrae rol y sub del payload (sub/email y rol)
      if (decoded) {
        login(token, decoded.rol, decoded.sub);
        navigate('/app');
      } else {
        setError('Error al decodificar token de acceso');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return { handleLogin, handleLogout, loading, error };
}
