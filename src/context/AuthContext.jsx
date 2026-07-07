import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken]     = useState(() => localStorage.getItem('rc_token'));
  const [userRole, setUserRole] = useState(() => localStorage.getItem('rc_role'));
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('rc_email'));

  const login = useCallback((jwt, role, email) => {
    localStorage.setItem('rc_token', jwt);
    localStorage.setItem('rc_role', role);
    localStorage.setItem('rc_email', email);
    setToken(jwt);
    setUserRole(role);
    setUserEmail(email);
  }, []);

  const logout = useCallback(() => {
    localStorage.clear();
    setToken(null);
    setUserRole(null);
    setUserEmail(null);
  }, []);

  const isAuthenticated = Boolean(token);

  // Helpers de rol
  const isAdmin    = userRole === 'ROLE_ADMIN';
  const isOperador = userRole === 'ROLE_OPERADOR';
  const isCliente  = userRole === 'ROLE_CLIENTE';

  return (
    <AuthContext.Provider value={{ token, userRole, userEmail, login, logout,
      isAuthenticated, isAdmin, isOperador, isCliente }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
