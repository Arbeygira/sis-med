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

## 🛠️ Tecnologías

### Backend
- Node.js + Express
- MongoDB (Atlas)
- JWT para autenticación
- Bcrypt para encriptación de contraseñas

### Frontend
- React 18
- Vite
- React Router
- Axios
- Chart.js (gráficos)

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/sis-med.git
cd sis-med
```

### 2. Instalar dependencias

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 3. Configurar variables de entorno

#### Backend (.env)
```
MONGODB_URI=mongodb+srv://arbeygira_db_user:tu_contraseña@sis-med.9e5usgy.mongodb.net/sis-med
JWT_SECRET=tu_clave_secreta_aqui
PORT=5000
```

#### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

## 📱 Uso

### Iniciar en desarrollo

Desde la raíz del proyecto:

```bash
npm run dev
```

Esto iniciará:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

### Crear cuenta de usuario
1. Ve a http://localhost:5173/login
2. Haz clic en "Regístrate"
3. Completa los datos del formulario
4. Inicia sesión con tus credenciales

### Crear una historia clínica
1. Después de iniciar sesión, haz clic en "Nueva Historia"
2. Completa todos los campos requeridos (*)
3. Haz clic en "Guardar Historia"

### Ver reportes
1. Ve a la sección "Reportes"
2. Verás gráficos de:
   - Atenciones por día
   - Signos vitales promedio
   - Tabla detallada de atenciones

## 📊 Funcionalidades

### 1. Autenticación
- Registro e inicio de sesión
- JWT tokens
- Contraseñas encriptadas

### 2. Historia Clínica
Captura completa de:
- Datos del paciente
- Datos del acompañante
- Hora y motivo de consulta
- Antecedentes médicos
- Signos vitales
- Diagnóstico
- Información del profesional responsable

### 3. Reportes
- Gráfico de atenciones por día
- Gráfico de signos vitales promedio
- Tabla filtrable de atenciones
- Estadísticas generales

### 4. Interfaz
- Animación de ambulancia
- Gráfico de EKG
- Diseño responsivo
- Interfaz moderna y profesional

## 🗄️ Estructura de base de datos

### Colección: usuarios
```json
{
  "nombre": "string",
  "email": "string",
  "password": "hashed",
  "rol": "doctor|paramedico|admin",
  "cédula": "string",
  "teléfono": "string",
  "createdAt": "date"
}
```

### Colección: historiasclinicas
```json
{
  "paciente": {
    "nombre": "string",
    "cédula": "string",
    "edad": "number",
    "sexo": "string",
    "teléfono": "string",
    "dirección": "string",
    "eps": "string"
  },
  "atención": {
    "fecha": "date",
    "motivoConsulta": "string",
    "signosVitales": {
      "frecuenciaCardíaca": "number",
      "frecuenciaRespiratoria": "number",
      "presiónArterial": "string",
      "saturación": "number",
      "temperatura": "number"
    },
    "diagnóstico": "string",
    "trasladoAmbulancia": "boolean"
  },
  "profesional": {
    "nombre": "string",
    "cargo": "string",
    "registroProfesional": "string"
  }
}
```

## 🔗 API Endpoints

### Autenticación
- `POST /api/auth/registro` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Historias Clínicas
- `GET /api/historias` - Obtener todas
- `POST /api/historias` - Crear nueva
- `GET /api/historias/:id` - Obtener por ID
- `PUT /api/historias/:id` - Actualizar
- `DELETE /api/historias/:id` - Eliminar

### Reportes
- `GET /api/reportes` - Obtener todos los reportes
- `GET /api/reportes/:id` - Obtener reporte específico

## 📝 Notas de desarrollo

- Las contraseñas se almacenan encriptadas con bcrypt
- Los tokens JWT expiran después de 24 horas
- MongoDB Atlas requiere whitelist de IP para conexión
- El frontend utiliza localStorage para guardar el token
- Los gráficos se generan dinámicamente con Chart.js

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Arbeygira**

## 📧 Contacto

Para preguntas o sugerencias, contacta a [arbey@example.com]

---

**Versión:** 1.0.0  
**Última actualización:** Diciembre 2026
