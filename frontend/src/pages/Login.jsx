import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AmbulanciaAnimation from '../components/AmbulanciaAnimation';
import '../styles/Login.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegistro, setIsRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/auth/login', {
        email,
        password
      });

      onLogin(response.data.token, response.data.usuario);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const handleRegistro = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/auth/registro', {
        nombre,
        email,
        password
      });

      const loginResponse = await axios.post('/api/auth/login', {
        email,
        password
      });

      onLogin(loginResponse.data.token, loginResponse.data.usuario);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <AmbulanciaAnimation />
      
      <div className="login-form-container">
        <div className="login-card">
          <div className="login-header">
            <div className="logo">🚑</div>
            <h1>SIS-MED</h1>
            <p>Sistema de Gestión Prehospitalaria</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={isRegistro ? handleRegistro : handleLogin}>
            {isRegistro && (
              <div className="form-group">
                <label htmlFor="nombre">Nombre Completo</label>
                <input
                  id="nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Tu nombre"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-login">
              {loading ? 'Procesando...' : (isRegistro ? 'Registrarse' : 'Iniciar Sesión')}
            </button>
          </form>

          <div className="toggle-auth">
            {isRegistro ? (
              <p>¿Ya tienes cuenta? <button onClick={() => setIsRegistro(false)}>Inicia sesión</button></p>
            ) : (
              <p>¿No tienes cuenta? <button onClick={() => setIsRegistro(true)}>Regístrate</button></p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
