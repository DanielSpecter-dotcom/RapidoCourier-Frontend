import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { register } from '../../../services/authService';
import { FormInput } from '../../../common/components/ui/FormInput';
import { Button } from '../../../common/components/ui/Button';
import { useToast } from '../../../common/hooks/useToast';

export function RegisterForm() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ROLE_CLIENTE');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await register(nombre, email, password, role);
      showToast('Registro exitoso. Inicia sesión.', 'success');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrar usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {error && <div className="auth-error">{error}</div>}
      <FormInput
        label="Nombre Completo"
        name="nombre"
        type="text"
        placeholder="Juan Pérez"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <FormInput
        label="Correo Electrónico"
        name="email"
        type="email"
        placeholder="correo@ejemplo.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <FormInput
        label="Contraseña"
        name="password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <div className="form-group">
        <label htmlFor="role" className="form-label">Rol del Usuario</label>
        <select
          id="role"
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="form-input"
          required
        >
          <option value="ROLE_CLIENTE">Cliente</option>
          <option value="ROLE_OPERADOR">Operador</option>
          <option value="ROLE_ADMIN">Administrador</option>
        </select>
      </div>
      <Button type="submit" isLoading={loading} style={{ width: '100%', marginTop: '1rem' }}>
        Registrar Usuario
      </Button>
    </form>
  );
}
