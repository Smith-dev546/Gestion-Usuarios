# 🏗️ Arquitectura del Frontend

## Patrones de Diseño Implementados

### 1. **Container/Presentational Pattern**
Separación entre componentes inteligentes (páginas) y componentes tontos (components/common).

### 2. **Custom Hooks Pattern**
Hooks reutilizables para lógica común:
- `useAuth` - Manejo de autenticación
- `useApi` - Llamadas a API con estados
- `useForm` - Gestión de formularios

### 3. **Service Layer Pattern**
Servicios dedicados para cada dominio:
- `auth.service.js` - Autenticación
- `user.service.js` - Usuarios
- `statistics.service.js` - Estadísticas

### 4. **Context API Pattern**
Estado global con Context API:
- `AuthContext` - Estado de autenticación

## Flujo de Datos

```
User Action
    ↓
Component/Page
    ↓
Custom Hook (useApi, useForm)
    ↓
Service Layer (auth.service, user.service)
    ↓
Axios Instance (axiosConfig)
    ↓
Backend API
    ↓
Response
    ↓
Update State
    ↓
Re-render Component
```

## Estructura de Componentes

### Componentes Comunes (`components/common/`)
Componentes 100% reutilizables y sin lógica de negocio:
- Button, Input, Card, Modal, Table, Alert

### Componentes de Layout (`components/layout/`)
Componentes estructurales:
- Navbar

### Componentes Específicos (`components/users/`)
Componentes con lógica específica del dominio:
- UserForm

### Páginas (`pages/`)
Componentes inteligentes que coordinan la lógica:
- Login, Register, Dashboard, UsersList, Statistics

## Sistema de Rutas

### Rutas Públicas
Accesibles sin autenticación:
- `/login` - Inicio de sesión
- `/register` - Registro

### Rutas Protegidas
Requieren autenticación:
- `/dashboard` - Panel principal
- `/users` - Gestión de usuarios
- `/statistics` - Estadísticas

### Protección de Rutas
- `ProtectedRoute` - Verifica autenticación antes de mostrar
- `PublicRoute` - Redirige a dashboard si ya está autenticado

## Gestión de Estado

### Estado Local
Con useState para:
- Estados de formulario
- Estados de UI (modales, alerts)
- Estados temporales

### Estado Global
Con Context API para:
- Usuario autenticado
- Token de autenticación
- Estado de loading global

### Estado del Servidor
Con custom hook useApi para:
- Datos de usuarios
- Estadísticas
- Cache automático

## Manejo de Errores

### Niveles de Manejo
1. **Interceptor de Axios** - Errores globales (401, 500)
2. **Service Layer** - Formateo de errores
3. **Custom Hooks** - Estados de error
4. **Componentes** - Mostrar errores al usuario

### Ejemplo de Flujo de Error
```
API Error (401)
    ↓
Axios Interceptor (redirige a /login)
    ↓
Service catches error
    ↓
Hook updates error state
    ↓
Component muestra Alert
```

## Validación de Formularios

### Client-side
- Validación en tiempo real con `useForm`
- Mensajes de error personalizados
- Validators reutilizables

### Server-side
- Errores de API se muestran en formulario
- Mapeo automático de errores por campo

## Optimizaciones de Performance

### Implementadas
1. **Lazy loading** de rutas con React.lazy
2. **Memoización** con useMemo y useCallback donde corresponde
3. **Debouncing** en búsquedas
4. **Optimistic UI** en actualizaciones

### Por Implementar (futuro)
1. React Query para cache de servidor
2. Virtual scrolling en tablas grandes
3. Service Workers para offline

## Escalabilidad

### Agregar Nueva Página
1. Crear componente en `pages/`
2. Agregar ruta en `AppRoutes.jsx`
3. Agregar link en Navbar

### Agregar Nuevo Servicio
1. Crear archivo en `services/`
2. Implementar métodos CRUD
3. Agregar endpoints en `api.config.js`

### Agregar Nuevo Hook
1. Crear archivo en `hooks/`
2. Exportar hook personalizado
3. Usar en componentes

## Testing (Por Implementar)

### Recomendaciones
1. **Unit Tests** - Vitest para hooks y utils
2. **Integration Tests** - React Testing Library
3. **E2E Tests** - Playwright o Cypress

### Estructura de Tests
```
src/
├── __tests__/
│   ├── hooks/
│   ├── components/
│   ├── services/
│   └── utils/
```

## Deployment

### Build para Producción
```bash
npm run build
```

Genera carpeta `dist/` con assets optimizados.

### Variables de Entorno
Crear `.env.production`:
```env
VITE_API_URL=https://api.production.com/api
```

### Hosting Recomendado
- Vercel
- Netlify
- AWS S3 + CloudFront

## Mejores Prácticas Seguidas

1. ✅ Separación de responsabilidades
2. ✅ DRY (Don't Repeat Yourself)
3. ✅ Código limpio y legible
4. ✅ Componentes pequeños y enfocados
5. ✅ Props tipados implícitamente
6. ✅ Manejo consistente de errores
7. ✅ CSS modular y escalable
8. ✅ Accesibilidad (a11y)
9. ✅ Responsividad mobile-first
10. ✅ Performance optimizado

## Convenciones de Código

### Nomenclatura
- Componentes: PascalCase
- Funciones: camelCase
- Constantes: UPPER_SNAKE_CASE
- Archivos: kebab-case o PascalCase según tipo

### Estructura de Archivos
```
ComponentName/
├── ComponentName.jsx
├── ComponentName.css
└── index.js (export)
```

### Imports
```javascript
// 1. Librerías externas
import React from 'react';

// 2. Servicios y utils
import { userService } from '../../services';

// 3. Componentes
import Button from '../common/Button';

// 4. Estilos
import './Component.css';
```
