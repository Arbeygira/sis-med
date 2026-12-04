import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [config, setConfig] = useState({
    nombre: 'SIS-MED',
    descripcion: 'Sistema de Gestión Prehospitalaria',
    logo: null,
    personaAutorizada: 'Personal Autorizado'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Cargar configuración de empresa
    fetch('http://localhost:5000/api/config')
      .then(res => res.json())
      .then(data => {
        setConfig(data);
        // Actualizar favicon dinámicamente
        if (data.favicon) {
          const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
          link.rel = 'icon';
          link.href = data.favicon;
          document.head.appendChild(link);
        }
      })
      .catch(err => console.log('Error cargando config:', err));
  }, []);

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

  return (
    <div className="login-container">
      <div className="login-form-container">
        <div className="login-card">
          <div className="login-header">
            {config.logo ? (
              <img src={config.logo} alt="Logo" className="company-logo" />
            ) : (
              <div className="logo">🏥</div>
            )}
            <h1>{config.nombre}</h1>
            <p>{config.descripcion}</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@example.com"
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
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="login-info">
            <p>✓ Acceso restringido a {config.personaAutorizada}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
