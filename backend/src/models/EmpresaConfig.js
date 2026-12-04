import mongoose from 'mongoose';

const empresaConfigSchema = new mongoose.Schema({
  nombre: {
    type: String,
    default: 'SIS-MED',
    required: true
  },
  logo: {
    type: String,
    default: null
  },
  favicon: {
    type: String,
    default: null
  },
  descripcion: {
    type: String,
    default: 'Sistema de Gestión Prehospitalaria'
  },
  personaAutorizada: {
    type: String,
    default: 'Administrador'
  },
  telefonoEmergencia: {
    type: String,
    default: ''
  },
  direccion: {
    type: String,
    default: ''
  },
  email: {
    type: String,
    default: ''
  },
  colorPrimario: {
    type: String,
    default: '#5a7e8a'
  },
  colorSecundario: {
    type: String,
    default: '#7a9eb8'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('EmpresaConfig', empresaConfigSchema);
