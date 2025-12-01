# 👥 Usuarios App - Frontend

Aplicación React moderna para la gestión de usuarios, construida con las mejores prácticas de desarrollo.

## 🚀 Características

- ✅ **Autenticación completa** - Login, registro y gestión de sesiones con tokens
- 👥 **CRUD de usuarios** - Crear, leer, actualizar y eliminar usuarios
- 📊 **Estadísticas** - Visualización de registros diarios, semanales y mensuales
- 🎨 **UI/UX moderna** - Interfaz responsiva y atractiva
- 🔒 **Rutas protegidas** - Sistema de autenticación y autorización
- ⚡ **Hooks personalizados** - useAuth, useApi, useForm para lógica reutilizable
- 📱 **Diseño responsivo** - Funciona perfectamente en móvil, tablet y desktop
- 🎯 **Arquitectura escalable** - Código modular y bien organizado

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── common/         # Botones, inputs, cards, modales, etc.
│   ├── layout/         # Navbar y layouts
│   └── users/          # Componentes específicos de usuarios
├── pages/              # Páginas de la aplicación
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── UsersList.jsx
│   └── Statistics.jsx
├── services/           # Servicios para comunicación con API
│   ├── axiosConfig.js
│   ├── auth.service.js
│   ├── user.service.js
│   └── statistics.service.js
├── hooks/              # Hooks personalizados
│   ├── useAuth.js
│   ├── useApi.js
│   └── useForm.js
├── context/            # Context API para estado global
│   └── AuthContext.jsx
├── routes/             # Configuración de rutas
│   ├── AppRoutes.jsx
│   ├── ProtectedRoute.jsx
│   └── PublicRoute.jsx
├── utils/              # Utilidades y helpers
│   ├── validators.js
│   └── helpers.js
└── config/             # Configuraciones
    └── api.config.js
```

## 🛠️ Tecnologías Utilizadas

- **React 19** - Librería de UI
- **React Router DOM** - Navegación y rutas
- **Axios** - Cliente HTTP para API
- **Vite** - Build tool y dev server
- **CSS Modules** - Estilos modulares y aislados

## 📦 Instalación

1. **Instalar dependencias**
```bash
npm install
```

2. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Editar `.env` y configurar:
```env
VITE_API_URL=http://127.0.0.1:8000/api
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏃‍♂️ Scripts Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa de build de producción
- `npm run lint` - Ejecutar linter

## 🎨 Componentes Principales

### Componentes Reutilizables
- **Button** - Múltiples variantes (primary, secondary, success, danger, etc.)
- **Input** - Con validación, iconos y estados de error
- **Card** - Contenedor flexible con header y footer
- **Modal** - Diálogos modales accesibles
- **Table** - Tablas con loading y estados vacíos
- **Alert** - Notificaciones con diferentes tipos
- **Navbar** - Navegación responsiva

### Páginas
- **Login** - Inicio de sesión
- **Register** - Registro de nuevos usuarios
- **Dashboard** - Panel principal con resumen
- **UsersList** - Gestión completa de usuarios (CRUD)
- **Statistics** - Estadísticas de registros

## 🔐 Autenticación

El sistema implementa:
- Token Bearer en localStorage
- Expiración de token a 5 minutos
- Auto-refresh 1 minuto antes de expirar
- Protección de rutas privadas
- Redirección automática al login cuando el token expira

## 📱 Responsividad

La aplicación está optimizada para:
- 📱 Móviles (< 640px)
- 📱 Tablets (640px - 1024px)
- 💻 Desktop (> 1024px)

## 📝 Buenas Prácticas Implementadas

1. **Separación de responsabilidades** - Cada módulo tiene una responsabilidad única
2. **DRY (Don't Repeat Yourself)** - Componentes y hooks reutilizables
3. **Código limpio** - Nombres descriptivos y comentarios útiles
4. **Manejo de errores** - Try-catch y feedback al usuario
5. **Validación de formularios** - Cliente y servidor
6. **Accesibilidad** - Labels, ARIA attributes
7. **Performance** - Optimizaciones de React

## 🐛 Troubleshooting

### Error de CORS
Asegúrate de que el backend Laravel tenga configurado CORS correctamente.

### Token expira muy rápido
El token está configurado para 5 minutos. El sistema auto-refresca 1 minuto antes.

### No se conecta a la API
Verifica que:
1. La API Laravel esté corriendo en `http://127.0.0.1:8000`
2. La variable `VITE_API_URL` esté configurada correctamente en `.env`
3. No haya problemas de CORS

## 👨‍💻 Desarrollo

Desarrollado siguiendo las mejores prácticas de React y arquitectura escalable.
