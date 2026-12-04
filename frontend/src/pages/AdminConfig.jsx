import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminConfig.css';

function AdminConfig({ usuario, token }) {
  const navigate = useNavigate();
  const [config, setConfig] = useState({
    nombre: '',
    logo: null,
    favicon: null,
    descripcion: '',
    personaAutorizada: '',
    telefonoEmergencia: '',
    direccion: '',
    email: '',
    colorPrimario: '#5a7e8a',
    colorSecundario: '#7a9eb8'
  });

  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [logoPreview, setLogoPreview] = useState(null);
  const [faviconPreview, setFaviconPreview] = useState(null);

  useEffect(() => {
    if (!usuario || usuario.rol !== 'admin') {
      navigate('/');
      return;
    }
    cargarConfiguracion();
  }, [usuario, navigate]);

  const cargarConfiguracion = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/config');
      const data = await response.json();
      setConfig(data);
      if (data.logo) setLogoPreview(data.logo);
      if (data.favicon) setFaviconPreview(data.favicon);
      setCargando(false);
    } catch (err) {
      console.error('Error al cargar configuración:', err);
      setCargando(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleColorChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        setConfig(prev => ({
          ...prev,
          logo: file
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFaviconChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFaviconPreview(reader.result);
        setConfig(prev => ({
          ...prev,
          favicon: file
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');
    setError('');

    try {
      // Actualizar configuración básica
      const configData = {
        nombre: config.nombre,
        descripcion: config.descripcion,
        personaAutorizada: config.personaAutorizada,
        telefonoEmergencia: config.telefonoEmergencia,
        direccion: config.direccion,
        email: config.email,
        colorPrimario: config.colorPrimario,
        colorSecundario: config.colorSecundario
      };

      const response = await fetch('http://localhost:5000/api/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': usuario.rol
        },
        body: JSON.stringify(configData)
      });

      if (!response.ok) {
        throw new Error('Error al actualizar configuración');
      }

      // Subir logo si cambió
      if (config.logo instanceof File) {
        const formData = new FormData();
        formData.append('logo', config.logo);
        await fetch('http://localhost:5000/api/config/logo', {
          method: 'POST',
          headers: {
            'x-user-role': usuario.rol
          },
          body: formData
        });
      }

      // Subir favicon si cambió
      if (config.favicon instanceof File) {
        const formData = new FormData();
        formData.append('favicon', config.favicon);
        await fetch('http://localhost:5000/api/config/favicon', {
          method: 'POST',
          headers: {
            'x-user-role': usuario.rol
          },
          body: formData
        });
      }

      setMensaje('Configuración actualizada exitosamente');
      setTimeout(() => cargarConfiguracion(), 1000);
    } catch (err) {
      setError(err.message || 'Error al guardar la configuración');
    }
  };

  if (cargando) {
    return <div className="admin-config-container"><p>Cargando configuración...</p></div>;
  }

  return (
    <div className="admin-config-container">
      <div className="admin-config-card">
        <h1>⚙️ Configuración de Empresa</h1>

        {mensaje && <div className="success-message">{mensaje}</div>}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="config-form">
          {/* Nombre y Descripción */}
          <div className="form-section">
            <h2>Información General</h2>
            
            <div className="form-group">
              <label>Nombre de la Empresa *</label>
              <input
                type="text"
                name="nombre"
                value={config.nombre}
                onChange={handleInputChange}
                placeholder="Nombre de la empresa"
                required
              />
            </div>

            <div className="form-group">
              <label>Descripción</label>
              <textarea
                name="descripcion"
                value={config.descripcion}
                onChange={handleInputChange}
                placeholder="Descripción breve de la empresa"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Persona Autorizada *</label>
              <input
                type="text"
                name="personaAutorizada"
                value={config.personaAutorizada}
                onChange={handleInputChange}
                placeholder="Nombre de la persona autorizada"
                required
              />
            </div>
          </div>

          {/* Logo y Favicon */}
          <div className="form-section">
            <h2>Logo e Icono</h2>
            
            <div className="logo-section">
              <div className="form-group">
                <label>Logo de la Empresa</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                />
                {logoPreview && (
                  <div className="preview-container">
                    <img src={logoPreview} alt="Logo preview" className="logo-preview" />
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Favicon</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFaviconChange}
                />
                {faviconPreview && (
                  <div className="preview-container">
                    <img src={faviconPreview} alt="Favicon preview" className="favicon-preview" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Colores */}
          <div className="form-section">
            <h2>Colores</h2>
            
            <div className="colors-section">
              <div className="form-group">
                <label>Color Primario</label>
                <div className="color-input-wrapper">
                  <input
                    type="color"
                    name="colorPrimario"
                    value={config.colorPrimario}
                    onChange={handleColorChange}
                  />
                  <input
                    type="text"
                    value={config.colorPrimario}
                    onChange={handleColorChange}
                    name="colorPrimario"
                    className="color-hex"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Color Secundario</label>
                <div className="color-input-wrapper">
                  <input
                    type="color"
                    name="colorSecundario"
                    value={config.colorSecundario}
                    onChange={handleColorChange}
                  />
                  <input
                    type="text"
                    value={config.colorSecundario}
                    onChange={handleColorChange}
                    name="colorSecundario"
                    className="color-hex"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contacto */}
          <div className="form-section">
            <h2>Información de Contacto</h2>
            
            <div className="form-group">
              <label>Teléfono de Emergencia</label>
              <input
                type="tel"
                name="telefonoEmergencia"
                value={config.telefonoEmergencia}
                onChange={handleInputChange}
                placeholder="Teléfono de emergencia"
              />
            </div>

            <div className="form-group">
              <label>Dirección</label>
              <input
                type="text"
                name="direccion"
                value={config.direccion}
                onChange={handleInputChange}
                placeholder="Dirección de la empresa"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={config.email}
                onChange={handleInputChange}
                placeholder="Email de contacto"
              />
            </div>
          </div>

          <button type="submit" className="save-button">
            💾 Guardar Configuración
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminConfig;
