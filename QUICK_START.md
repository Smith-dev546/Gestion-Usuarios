# 📋 Guía de Inicio Rápido

## 🚀 Quick Start

### 1. Prerequisitos
- Node.js 18+ instalado
- Backend Laravel corriendo en `http://127.0.0.1:8000`

### 2. Instalación
```bash
# Navegar al directorio
cd frontend-usuarios

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev
```

### 3. Acceso
- Frontend: http://localhost:5173
- Backend API: http://127.0.0.1:8000/api

### 4. Credenciales de Prueba
Si el backend tiene seeders:
```
Admin:
- Email: admin@example.com
- Password: password123

Usuario:
- Email: user@example.com  
- Password: password123
```

O crear cuenta nueva desde el registro.

## 📖 Funcionalidades Implementadas

### ✅ Autenticación
- [x] Login con email y password
- [x] Registro de nuevos usuarios
- [x] Logout
- [x] Auto-refresh de token (cada 4 minutos)
- [x] Protección de rutas
- [x] Redirección automática según estado

### ✅ Gestión de Usuarios
- [x] Listar todos los usuarios
- [x] Crear nuevo usuario
- [x] Editar usuario existente
- [x] Eliminar usuario
- [x] Búsqueda por nombre o email
- [x] Filtros en tiempo real

### ✅ Estadísticas
- [x] Estadísticas diarias
- [x] Estadísticas semanales
- [x] Estadísticas mensuales
- [x] Visualización clara de datos
- [x] Contador de activos/inactivos

### ✅ UI/UX
- [x] Diseño moderno y limpio
- [x] Totalmente responsivo
- [x] Loading states
- [x] Mensajes de error claros
- [x] Validación de formularios
- [x] Confirmaciones de acciones
- [x] Navegación intuitiva

## 🎯 Estructura Modular

```
src/
├── components/
│   ├── common/           # 7 componentes reutilizables
│   ├── layout/          # Navbar
│   └── users/           # UserForm
├── pages/               # 5 páginas completas
├── services/            # 4 servicios (API)
├── hooks/               # 3 hooks personalizados
├── context/             # AuthContext
├── routes/              # Sistema de rutas
├── utils/               # Validadores y helpers
└── config/              # Configuración API
```

## 🔧 Características Técnicas

### Hooks Personalizados
- **useAuth** - Gestión completa de autenticación
- **useApi** - Manejo de llamadas API con loading/error
- **useForm** - Gestión de formularios con validación

### Componentes Reutilizables
- **Button** - 7 variantes, loading state
- **Input** - Con validación, íconos, errores
- **Card** - Flexible con header/footer
- **Modal** - Accesible, con backdrop
- **Table** - Con loading, estados vacíos
- **Alert** - 4 tipos (success, error, warning, info)
- **Navbar** - Responsivo, con estado auth

### Servicios
- **authService** - Login, register, logout, refresh
- **userService** - CRUD completo de usuarios
- **statisticsService** - Estadísticas por período
- **axiosConfig** - Cliente HTTP configurado

## 📱 Rutas de la Aplicación

### Públicas (sin auth)
- `/` → Redirige a /login
- `/login` → Inicio de sesión
- `/register` → Registro

### Privadas (requieren auth)
- `/dashboard` → Panel principal
- `/users` → Gestión de usuarios
- `/statistics` → Estadísticas

## 🎨 Paleta de Colores

```css
Primary:   #4f46e5 (Índigo)
Success:   #10b981 (Verde)
Danger:    #ef4444 (Rojo)
Warning:   #f59e0b (Ámbar)
Info:      #3b82f6 (Azul)
```

## 📊 Breakpoints Responsivos

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔒 Seguridad

- Token Bearer en localStorage
- Tokens con expiración de 5 minutos
- Auto-refresh antes de expirar
- Limpieza automática en logout
- Validación client-side y server-side

## 🐛 Solución de Problemas Comunes

### Frontend no carga
```bash
# Limpiar caché
rm -rf node_modules
npm install
```

### Error de CORS
Verificar que el backend tenga configurado:
```php
// Laravel: config/cors.php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:5173'],
```

### Token expira
El sistema auto-refresca, pero si falla:
1. Cerrar sesión
2. Volver a iniciar sesión

## 📚 Recursos Adicionales

- `README.md` - Documentación general
- `ARCHITECTURE.md` - Arquitectura detallada
- Código comentado para facilitar comprensión

## 🎓 Aprendizaje

Este proyecto implementa:
- React Hooks avanzados
- Context API
- React Router v6
- Axios con interceptores
- Validación de formularios
- Manejo de errores
- Diseño responsivo
- Arquitectura escalable

## 🚀 Próximos Pasos

Para mejorar la aplicación:
1. Agregar tests (Vitest + RTL)
2. Implementar React Query
3. Agregar internacionalización (i18n)
4. Implementar dark mode
5. Agregar más estadísticas
6. Implementar paginación
7. Agregar filtros avanzados
8. Exportar datos a CSV/PDF

## 💡 Tips de Uso

1. **Crear Usuario**: Click en "Crear Usuario" desde /users
2. **Editar Usuario**: Click en ✏️ en la tabla
3. **Eliminar Usuario**: Click en 🗑️ (pide confirmación)
4. **Buscar Usuario**: Usar barra de búsqueda en /users
5. **Ver Stats**: Navegar a /statistics

## ✨ Demo

Para una demo completa:
1. Registrar nuevo usuario
2. Ver dashboard
3. Ir a usuarios
4. Crear/editar/eliminar usuarios
5. Ver estadísticas

¡Disfruta usando la aplicación! 🎉
