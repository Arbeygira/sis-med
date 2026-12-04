import mongoose from 'mongoose';

const historiaClinicaSchema = new mongoose.Schema({
  paciente: {
    nombre: { type: String, required: true },
    cédula: { type: String, required: true },
    edad: Number,
    sexo: String,
    teléfono: String,
    dirección: String,
    eps: String
  },
  acompañante: {
    nombre: String,
    cédula: String,
    parentesco: String,
    teléfono: String
  },
  atención: {
    fecha: { type: Date, default: Date.now },
    horaAtención: Date,
    motivoConsulta: { type: String, required: true },
    enfermedadActual: String,
    antecedentes: {
      patológicos: String,
      quirúrgicos: String,
      traumáticos: String,
      alérgicos: String,
      tóxicos: String,
      familiares: String
    },
    signosVitales: {
      frecuenciaCardíaca: Number,
      frecuenciaRespiratoria: Number,
      presiónArterial: String,
      saturación: Number,
      temperatura: Number
    },
    revistaSystemas: String,
    atenciónRealizada: String,
    diagnóstico: String,
    códigoCIE10: String,
    trasladoAmbulancia: Boolean,
    destinoTraslado: String
  },
  profesional: {
    nombre: { type: String, required: true },
    cargo: { type: String, required: true },
    registroProfesional: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('HistoriaClínica', historiaClinicaSchema);
