import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/auth.js';
import historiasRouter from './routes/historias.js';
import reportesRouter from './routes/reportes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb+srv://arbeygira_db_user:arbeygira123@sis-med.9e5usgy.mongodb.net/sis-med?retryWrites=true&w=majority';
    await mongoose.connect(mongoURI);
    console.log('✓ Conectado a MongoDB');
  } catch (error) {
    console.error('✗ Error conectando a MongoDB:', error.message);
    process.exit(1);
  }
};

connectDB();

// Rutas
app.use('/api/auth', authRouter);
app.use('/api/historias', historiasRouter);
app.use('/api/reportes', reportesRouter);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor corriendo' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log('📱 Acceso a frontend: http://localhost:5173\n');
});
