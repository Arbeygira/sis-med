# SIS-MED - Sistema de Gestión de Historia Clínica y Reportes de Atención Prehospitalaria

## 🚑 Descripción
Sistema web completo para la gestión de historias clínicas y reportes de atención médica prehospitalaria con:

- 📊 Dashboard interactivo
- 📝 Formulario completo de historia clínica
- 📋 Generación de reportes con gráficos
- 🚑 Animación de ambulancia en la pantalla de login
- 📈 Gráfico de EKG (electrocardiograma)
- 🔐 Sistema de autenticación seguro
- 🗄️ Base de datos MongoDB
- ✅ Almacenamiento en memoria como fallback cuando MongoDB no está disponible

## 🛠️ Tecnologías

### Backend
- **Node.js** + Express.js
- **MongoDB** (Atlas) - Conexión remota
- **JWT** para autenticación
- **Bcrypt** para encriptación de contraseñas
- **Nodemon** para desarrollo

### Frontend
- **React** 18.2
- **Vite** (bundler)
- **React Router DOM** (navegación)
- **Axios** (cliente HTTP)
- **Chart.js** (gráficos)
- **CSS3** (estilos responsivos)

## 🚀 Instalación Rápida

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/sis-med.git
cd sis-med
```

### 2. Instalar dependencias

```bash
# Backend
cd backend && npm install

# Frontend (en otra terminal)
cd frontend && npm install
```

### 3. Configurar variables de entorno

#### Backend (backend/.env)
```
MONGODB_URI=mongodb+srv://arbey261_db_user:4LJdE0AAGTLn9RTW@sis-med.7j7lwca.mongodb.net/sis-med?retryWrites=true&w=majority
JWT_SECRET=tu_clave_secreta_aqui
PORT=5000
```

## 📱 Uso

### Iniciar en desarrollo

#### Desde terminal 1 (Backend)
```bash
cd backend
npm run dev
```
Acceso: http://localhost:5000

#### Desde terminal 2 (Frontend)
```bash
cd frontend
npm run dev
```
Acceso: http://localhost:5173

### Crear usuario de prueba
1. Ve a http://localhost:5173/login
2. Haz clic en **"Regístrate"**
3. Completa los datos:
   - **Nombre:** Dr. Carlos Pérez (o tu nombre)
   - **Email:** doctor@sis-med.com (o tu email)
   - **Contraseña:** Password123 (o tu contraseña)
4. Haz clic en **"Registrarse"**
5. ¡Automáticamente inicia sesión y llegas al Dashboard!

## 📊 Funcionalidades Implementadas

### 1. ✅ Autenticación
- Registro e inicio de sesión
- JWT tokens con expiración de 24 horas
- Contraseñas encriptadas con bcrypt
- Almacenamiento en localStorage

### 2. ✅ Historia Clínica
Captura completa de información médica:
- **Datos del paciente:** Nombre, cédula, edad, sexo, teléfono, dirección, EPS
- **Datos del acompañante:** Nombre, cédula, parentesco, teléfono (opcional)
- **Atención:** Fecha, hora, motivo de consulta, enfermedad actual
- **Antecedentes:** Patológicos, quirúrgicos, traumáticos, alérgicos, tóxicos, familiares
- **Signos vitales:** Frecuencia cardíaca, respiratoria, presión arterial, saturación O2, temperatura
- **Diagnóstico:** Descripción, código CIE-10, traslado en ambulancia, destino
- **Profesional responsable:** Nombre, cargo, registro profesional

### 3. ✅ Dashboard
- Bienvenida personalizada con nombre de usuario
- Resumen de historias clínicas recientes
- Estadísticas (Total de historias, Atenciones hoy)
- Interfaz sidebar con navegación

### 4. ✅ Reportes
- Tabla filtrable de atenciones
- Estadísticas generales
- Gráficos de atenciones por día
- Gráficos de signos vitales promedio
- Búsqueda por nombre o cédula

### 5. ✅ Interfaz Visual
- **Login:** Animación de ambulancia en movimiento
- **EKG:** Gráfico de electrocardiograma con animación de pulso
- **Diseño responsivo** para dispositivos móviles y escritorio
- **Colores profesionales** para ambiente médico
- **Interfaz intuitiva** y fácil de usar

## 🗄️ Estructura de Base de Datos

### Colección: usuarios
```json
{
  "id": 1,
  "nombre": "string",
  "email": "string",
  "password": "hashed",
  "rol": "admin|doctor|paramedico",
  "cédula": "string",
  "teléfono": "string",
  "createdAt": "date"
}
```

### Colección: historiasclinicas
```json
{
  "_id": 1,
  "paciente": {
    "nombre": "Juan Rodríguez López",
    "cédula": "1234567890",
    "edad": 45,
    "sexo": "M",
    "teléfono": "3001234567",
    "dirección": "Calle 15 #22-50",
    "eps": "EPS Salud Total"
  },
  "atención": {
    "fecha": "2026-12-04T20:49:00",
    "motivoConsulta": "Dolor toráxico",
    "signosVitales": {
      "frecuenciaCardíaca": 95,
      "frecuenciaRespiratoria": 22,
      "presiónArterial": "140/90",
      "saturación": 94,
      "temperatura": 36.5
    },
    "diagnóstico": "Probable isquemia miocárdica",
    "códigoCIE10": "R07.9",
    "trasladoAmbulancia": false
  },
  "profesional": {
    "nombre": "Dr. Carlos Pérez",
    "cargo": "Médico Prehospitalario",
    "registroProfesional": "RM-2024-5678"
  },
  "createdAt": "2026-12-04T20:49:00",
  "updatedAt": "2026-12-04T20:49:00"
}
```

## 🔗 API Endpoints

### Autenticación
- `POST /api/auth/registro` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Historias Clínicas
- `GET /api/historias` - Obtener todas las historias
- `POST /api/historias` - Crear nueva historia
- `GET /api/historias/:id` - Obtener historia por ID
- `PUT /api/historias/:id` - Actualizar historia
- `DELETE /api/historias/:id` - Eliminar historia

### Reportes
- `GET /api/reportes` - Obtener todos los reportes
- `GET /api/reportes/:id` - Obtener reporte específico

## 📸 Capturas de Pantalla

### 1. Pantalla de Login
- Animación de ambulancia en movimiento
- Gráfico de EKG animado
- Formulario de login/registro
- Diseño moderno con gradiente

### 2. Dashboard
- Bienvenida personalizada
- Sidebar de navegación
- Resumen de historias
- Estadísticas en tarjetas coloridas

### 3. Formulario de Historia Clínica
- Campos organizados en secciones (fieldsets)
- Validación de campos requeridos
- Formulario completamente responsivo
- Botones de guardar y cancelar

### 4. Página de Reportes
- Tabla filtrable
- Estadísticas visuales
- Gráficos con Chart.js
- Búsqueda por nombre o cédula

## 🛡️ Características de Seguridad

- ✅ Contraseñas encriptadas con bcrypt
- ✅ Tokens JWT con expiración
- ✅ Validación en cliente y servidor
- ✅ CORS habilitado para comunicación frontal-backend
- ✅ Rutas protegidas que requieren autenticación
- ✅ Almacenamiento seguro en localStorage

## 📝 Notas de Desarrollo

- Las contraseñas se almacenan encriptadas (nunca en texto plano)
- Los tokens JWT expiran después de 24 horas
- MongoDB Atlas requiere whitelist de IP para conexión remota
- El frontend utiliza localStorage para guardar token y datos de usuario
- Los gráficos se generan dinámicamente con Chart.js
- La aplicación funciona con almacenamiento en memoria cuando MongoDB no está disponible

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaFuncion`)
3. Commit tus cambios (`git commit -m 'Agregar nueva función'`)
4. Push a la rama (`git push origin feature/NuevaFuncion`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Arbeygira**  
GitHub: https://github.com/Arbeygira

## 📧 Contacto

Para preguntas o sugerencias, contacta a través de issues en GitHub o envía un correo electrónico.

---

**Versión:** 1.0.0  
**Última actualización:** Diciembre 2026  
**Estado:** ✅ En producción

## ⚡ Próximas Mejoras Planeadas
- [ ] Exportar reportes a PDF
- [ ] Integración con sistema de imagenología
- [ ] Notificaciones en tiempo real
- [ ] Móvil app nativa
- [ ] Sistema de auditoría completo
- [ ] Integración con otros sistemas de salud

