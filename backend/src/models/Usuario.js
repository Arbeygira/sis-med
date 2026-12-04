import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ['doctor', 'paramedico', 'admin'], default: 'paramedico' },
  cédula: String,
  teléfono: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Usuario', usuarioSchema);
