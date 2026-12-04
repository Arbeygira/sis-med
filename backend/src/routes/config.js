import express from 'express';
import multer from 'multer';
import { 
  obtenerConfiguracion, 
  actualizarConfiguracion, 
  subirLogo, 
  subirFavicon 
} from '../controllers/empresaConfig.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Obtener configuración de empresa
router.get('/', obtenerConfiguracion);

// Actualizar configuración de empresa
router.put('/', actualizarConfiguracion);

// Subir logo
router.post('/logo', upload.single('logo'), subirLogo);

// Subir favicon
router.post('/favicon', upload.single('favicon'), subirFavicon);

export default router;
