import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminUsuarios.css';

function AdminUsuarios({ usuario, token }) {
  const [usuarios, setUsuarios] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    rol: 'paramedico',
    cedula: '',
    telefono: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Verificar que sea admin
  useEffect(() => {
    if (usuario?.rol !== 'admin') {
      navigate('/');
    }
    cargarUsuarios();
  }, [usuario, navigate]);

  const cargarUsuarios = async () => {
    try {
      const response = await axios.get('/api/auth/usuarios', {
        headers: { 'x-user-role': usuario?.rol }
      });
      setUsuarios(response.data);
    } catch (err) {
      console.error('Error al cargar usuarios:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCrearUsuario = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axios.post('/api/auth/crear-usuario', formData, {
        headers: { 'x-user-role': usuario?.rol }
      });

      setSuccess('Usuario creado exitosamente');
      setFormData({
        nombre: '',
        email: '',
        password: '',
        rol: 'paramedico',
        cedula: '',
        telefono: ''
      });
      
      // Recargar lista de usuarios
      setTimeout(() => cargarUsuarios(), 500);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-usuarios">
      <div className="admin-header">
        <h1>Gestión de Usuarios</h1>
        <p>Crear y administrar usuarios del sistema</p>
      </div>

      <div className="admin-content">
        {/* Panel de creación */}
        <div className="admin-section create-section">
          <h2>Crear Nuevo Usuario</h2>
          
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleCrearUsuario} className="admin-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre">Nombre Completo *</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Dr. Juan Pérez"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="cedula">Cédula</label>
                <input
                  id="cedula"
                  type="text"
                  name="cedula"
                  value={formData.cedula}
                  onChange={handleInputChange}
                  placeholder="1234567890"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="usuario@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  id="telefono"
                  type="text"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  placeholder="3001234567"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Contraseña *</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="rol">Rol *</label>
                <select
                  id="rol"
                  name="rol"
                  value={formData.rol}
                  onChange={handleInputChange}
                >
                  <option value="paramedico">Paramédico</option>
                  <option value="doctor">Doctor</option>
                  <option value="enfermero">Enfermero</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-crear"
            >
              {loading ? 'Creando usuario...' : '+ Crear Usuario'}
            </button>
          </form>
        </div>

        {/* Lista de usuarios */}
        <div className="admin-section users-section">
          <h2>Usuarios del Sistema</h2>
          
          {usuarios.length === 0 ? (
            <p className="no-data">No hay usuarios registrados</p>
          ) : (
            <div className="usuarios-table-container">
              <table className="usuarios-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Cédula</th>
                    <th>Teléfono</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map(user => (
                    <tr key={user.id}>
                      <td><strong>{user.nombre}</strong></td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`badge badge-${user.rol}`}>
                          {user.rol.charAt(0).toUpperCase() + user.rol.slice(1)}
                        </span>
                      </td>
                      <td>{user.cedula || '-'}</td>
                      <td>{user.telefono || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminUsuarios;
