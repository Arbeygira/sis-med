import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/NuevaHistoria.css';

function NuevaHistoria() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    paciente: {
      nombre: '',
      cédula: '',
      edad: '',
      sexo: '',
      teléfono: '',
      dirección: '',
      eps: ''
    },
    acompañante: {
      nombre: '',
      cédula: '',
      parentesco: '',
      teléfono: ''
    },
    atención: {
      horaAtención: new Date().toISOString().slice(0, 16),
      motivoConsulta: '',
      enfermedadActual: '',
      antecedentes: {
        patológicos: '',
        quirúrgicos: '',
        traumáticos: '',
        alérgicos: '',
        tóxicos: '',
        familiares: ''
      },
      signosVitales: {
        frecuenciaCardíaca: '',
        frecuenciaRespiratoria: '',
        presiónArterial: '',
        saturación: '',
        temperatura: ''
      },
      revistaSystemas: '',
      atenciónRealizada: '',
      diagnóstico: '',
      códigoCIE10: '',
      trasladoAmbulancia: false,
      destinoTraslado: ''
    },
    profesional: {
      nombre: '',
      cargo: '',
      registroProfesional: ''
    }
  });

  const handleInputChange = (e, path) => {
    const { name, value, type, checked } = e.target;
    const keys = path.split('.');
    
    setFormData(prev => {
      const newData = JSON.parse(JSON.stringify(prev));
      let current = newData;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      
      current[keys[keys.length - 1]] = type === 'checkbox' ? checked : value;
      return newData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/historias', formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      alert('Historia clínica guardada exitosamente');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar la historia');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nueva-historia">
      <div className="form-container">
        <h1>Nueva Historia Clínica</h1>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          {/* Datos del Paciente */}
          <fieldset>
            <legend>Datos del Paciente</legend>
            
            <div className="form-row">
              <div className="form-group">
                <label>Nombre Completo *</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.paciente.nombre}
                  onChange={(e) => handleInputChange(e, 'paciente.nombre')}
                  required
                />
              </div>
              <div className="form-group">
                <label>Documento de Identidad *</label>
                <input
                  type="text"
                  name="cédula"
                  value={formData.paciente.cédula}
                  onChange={(e) => handleInputChange(e, 'paciente.cédula')}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Edad</label>
                <input
                  type="number"
                  name="edad"
                  value={formData.paciente.edad}
                  onChange={(e) => handleInputChange(e, 'paciente.edad')}
                />
              </div>
              <div className="form-group">
                <label>Sexo</label>
                <select
                  name="sexo"
                  value={formData.paciente.sexo}
                  onChange={(e) => handleInputChange(e, 'paciente.sexo')}
                >
                  <option value="">Seleccionar</option>
                  <option value="M">Masculino</option>
                  <option value="F">Femenino</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="tel"
                  name="teléfono"
                  value={formData.paciente.teléfono}
                  onChange={(e) => handleInputChange(e, 'paciente.teléfono')}
                />
              </div>
              <div className="form-group">
                <label>EPS</label>
                <input
                  type="text"
                  name="eps"
                  value={formData.paciente.eps}
                  onChange={(e) => handleInputChange(e, 'paciente.eps')}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Dirección</label>
              <input
                type="text"
                name="dirección"
                value={formData.paciente.dirección}
                onChange={(e) => handleInputChange(e, 'paciente.dirección')}
              />
            </div>
          </fieldset>

          {/* Datos de Atención */}
          <fieldset>
            <legend>Datos de la Atención</legend>
            
            <div className="form-group">
              <label>Hora de Atención *</label>
              <input
                type="datetime-local"
                name="horaAtención"
                value={formData.atención.horaAtención}
                onChange={(e) => handleInputChange(e, 'atención.horaAtención')}
                required
              />
            </div>

            <div className="form-group">
              <label>Motivo de Consulta *</label>
              <textarea
                name="motivoConsulta"
                value={formData.atención.motivoConsulta}
                onChange={(e) => handleInputChange(e, 'atención.motivoConsulta')}
                required
              />
            </div>

            <div className="form-group">
              <label>Enfermedad Actual</label>
              <textarea
                name="enfermedadActual"
                value={formData.atención.enfermedadActual}
                onChange={(e) => handleInputChange(e, 'atención.enfermedadActual')}
              />
            </div>
          </fieldset>

          {/* Signos Vitales */}
          <fieldset>
            <legend>Signos Vitales</legend>
            
            <div className="form-row">
              <div className="form-group">
                <label>Frecuencia Cardíaca (bpm)</label>
                <input
                  type="number"
                  name="frecuenciaCardíaca"
                  value={formData.atención.signosVitales.frecuenciaCardíaca}
                  onChange={(e) => handleInputChange(e, 'atención.signosVitales.frecuenciaCardíaca')}
                />
              </div>
              <div className="form-group">
                <label>Frecuencia Respiratoria (rpm)</label>
                <input
                  type="number"
                  name="frecuenciaRespiratoria"
                  value={formData.atención.signosVitales.frecuenciaRespiratoria}
                  onChange={(e) => handleInputChange(e, 'atención.signosVitales.frecuenciaRespiratoria')}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Presión Arterial</label>
                <input
                  type="text"
                  name="presiónArterial"
                  placeholder="120/80"
                  value={formData.atención.signosVitales.presiónArterial}
                  onChange={(e) => handleInputChange(e, 'atención.signosVitales.presiónArterial')}
                />
              </div>
              <div className="form-group">
                <label>Saturación de Oxígeno (%)</label>
                <input
                  type="number"
                  name="saturación"
                  min="0"
                  max="100"
                  value={formData.atención.signosVitales.saturación}
                  onChange={(e) => handleInputChange(e, 'atención.signosVitales.saturación')}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Temperatura (°C)</label>
              <input
                type="number"
                name="temperatura"
                step="0.1"
                value={formData.atención.signosVitales.temperatura}
                onChange={(e) => handleInputChange(e, 'atención.signosVitales.temperatura')}
              />
            </div>
          </fieldset>

          {/* Diagnóstico y Traslado */}
          <fieldset>
            <legend>Diagnóstico y Traslado</legend>
            
            <div className="form-group">
              <label>Diagnóstico</label>
              <textarea
                name="diagnóstico"
                value={formData.atención.diagnóstico}
                onChange={(e) => handleInputChange(e, 'atención.diagnóstico')}
              />
            </div>

            <div className="form-group">
              <label>Código CIE-10</label>
              <input
                type="text"
                name="códigoCIE10"
                value={formData.atención.códigoCIE10}
                onChange={(e) => handleInputChange(e, 'atención.códigoCIE10')}
              />
            </div>

            <div className="form-group checkbox">
              <input
                type="checkbox"
                name="trasladoAmbulancia"
                checked={formData.atención.trasladoAmbulancia}
                onChange={(e) => handleInputChange(e, 'atención.trasladoAmbulancia')}
              />
              <label>¿Fue trasladado en ambulancia?</label>
            </div>

            {formData.atención.trasladoAmbulancia && (
              <div className="form-group">
                <label>Destino del Traslado</label>
                <input
                  type="text"
                  name="destinoTraslado"
                  value={formData.atención.destinoTraslado}
                  onChange={(e) => handleInputChange(e, 'atención.destinoTraslado')}
                />
              </div>
            )}
          </fieldset>

          {/* Datos del Profesional */}
          <fieldset>
            <legend>Profesional Responsable</legend>
            
            <div className="form-row">
              <div className="form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.profesional.nombre}
                  onChange={(e) => handleInputChange(e, 'profesional.nombre')}
                  required
                />
              </div>
              <div className="form-group">
                <label>Cargo *</label>
                <input
                  type="text"
                  name="cargo"
                  value={formData.profesional.cargo}
                  onChange={(e) => handleInputChange(e, 'profesional.cargo')}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Registro Profesional</label>
              <input
                type="text"
                name="registroProfesional"
                value={formData.profesional.registroProfesional}
                onChange={(e) => handleInputChange(e, 'profesional.registroProfesional')}
              />
            </div>
          </fieldset>

          {/* Botones */}
          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Guardando...' : 'Guardar Historia'}
            </button>
            <button type="button" onClick={() => navigate('/')} className="btn-cancel">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NuevaHistoria;
