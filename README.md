# PayNau Frontend

Una aplicación frontend moderna construida con Next.js 15, TypeScript, y Material UI para gestionar productos y órdenes, conectándose a un backend REST API en Go.

## 🚀 Características Principales

- **Next.js 15** con App Router y TypeScript
- **Material UI (MUI)** para componentes UI consistentes
- **Gestión de Productos** - CRUD completo con validación
- **Gestión de Órdenes** - Creación y seguimiento de órdenes
- **JWT Middleware** - Tokens automáticos para todas las requests
- **Diseño Responsivo** con enfoque mobile-first
- **Testing** con Jest y React Testing Library
- **Docker** ready para producción

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx              # Layout global con MUI theme
│   ├── page.tsx                # Página principal
│   ├── products/
│   │   └── page.tsx            # Gestión de productos
│   └── orders/
│       └── page.tsx            # Gestión de órdenes
├── components/
│   ├── Header.tsx              # Navegación principal
│   ├── ProductDialog.tsx       # Modal para crear/editar productos
│   ├── DeleteConfirmDialog.tsx # Confirmación de eliminación
│   └── JWTDebugPanel.tsx       # Panel de debug para JWT
├── contexts/
│   └── NotificationContext.tsx # Sistema de notificaciones
├── services/
│   ├── apiClient.ts            # Cliente Axios con interceptores
│   ├── productService.ts       # Servicios para productos
│   └── orderService.ts         # Servicios para órdenes
├── types/
│   └── api.ts                  # Interfaces TypeScript
└── utils/
    ├── theme.ts                # Configuración del tema MUI
    └── jwtManager.ts           # Gestión automática de JWT
```

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js 20 o superior
- npm o yarn
- Backend API ejecutándose en `http://localhost:8080`

### Instalación Local

1. **Clonar e instalar dependencias:**
   ```bash
   cd paynau-frontend
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

### Variables de Entorno

Crear un archivo `.env.local` (opcional):

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## 🐳 Ejecución con Docker

### Construir la imagen Docker

```bash
# Construir la imagen
docker build -t paynau-frontend .

# Ejecutar el contenedor
docker run -p 3000:3000 paynau-frontend
```

### Docker Compose (Recomendado)

Crear un archivo `docker-compose.yml`:

```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://backend:8080
    depends_on:
      - backend
  
  backend:
    # Configuración de tu backend Go
    image: your-backend-image
    ports:
      - "8080:8080"
```

Ejecutar con:
```bash
docker-compose up -d
```

## 🔧 Configuración del Backend

### Endpoints Requeridos

El frontend espera que el backend tenga los siguientes endpoints:

#### Productos
- `GET /api/v1/products` - Listar productos
- `POST /api/v1/products` - Crear producto
- `GET /api/v1/products/:id` - Obtener producto
- `PUT /api/v1/products/:id` - Actualizar producto
- `DELETE /api/v1/products/:id` - Eliminar producto
- `GET /api/v1/products/search` - Buscar productos

#### Órdenes
- `GET /api/v1/orders` - Listar órdenes
- `POST /api/v1/orders` - Crear orden
- `GET /api/v1/orders/:id` - Obtener orden
- `DELETE /api/v1/orders/:id` - Eliminar orden
- `GET /api/v1/orders/product/:id` - Órdenes por producto
- `GET /api/v1/orders/date-range` - Órdenes por rango de fechas

### Configuración CORS

El backend debe permitir requests desde `http://localhost:3000` (desarrollo) y tu dominio de producción:

```go
// Ejemplo para Gin
router.Use(cors.New(cors.Config{
    AllowOrigins:     []string{"http://localhost:3000", "https://tu-dominio.com"},
    AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
    AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
    AllowCredentials: true,
}))
```

## 🔐 Sistema JWT Automático

El frontend incluye un middleware JWT que:

- **Genera automáticamente** tokens temporales para requests sin autenticación
- **Expira tokens** cada 5 minutos con renovación automática
- **Inyecta automáticamente** el header `Authorization: Bearer <token>`
- **Maneja la expiración** y renovación transparente

### Configuración JWT

El JWT manager se puede configurar en `src/utils/jwtManager.ts`:

```typescript
private readonly SECRET_KEY = 'paynau-frontend-secret-key'; // Cambiar en producción
private readonly TOKEN_EXPIRY_MINUTES = 5; // Duración del token
```

## 🧪 Testing

### Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Generar reporte de cobertura
npm run test:coverage
```

### Tests Incluidos

- **Header Component** - Navegación y enlaces
- **JWT Manager** - Generación y gestión de tokens
- **API Client** - Interceptores y manejo de errores

### Agregar Nuevos Tests

Crear archivos `*.test.tsx` o `*.test.ts` en:
- `src/components/__tests__/`
- `src/utils/__tests__/`
- `src/services/__tests__/`

## 📱 Funcionalidades

### Gestión de Productos

- ✅ **Lista de productos** con búsqueda y filtros
- ✅ **Crear productos** con validación completa
- ✅ **Editar productos** con formulario pre-poblado
- ✅ **Eliminar productos** con confirmación
- ✅ **Feedback visual** con spinners y estados de carga

### Gestión de Órdenes

- ✅ **Crear órdenes** seleccionando productos disponibles
- ✅ **Validación de stock** antes de crear órdenes
- ✅ **Lista de órdenes** con información detallada
- ✅ **Filtros por producto** y rango de fechas
- ✅ **Actualización automática** del stock frontend

### Sistema de Notificaciones

- ✅ **Notificaciones de éxito** para operaciones completadas
- ✅ **Notificaciones de error** con mensajes claros
- ✅ **Auto-dismiss** después de 6 segundos
- ✅ **Posicionamiento** en esquina superior derecha

## 🎨 Personalización

### Tema Material UI

Modificar `src/utils/theme.ts` para personalizar:

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Tu color primario
    },
    secondary: {
      main: '#dc004e', // Tu color secundario
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});
```

### Componentes Personalizados

Todos los componentes están en `src/components/` y pueden ser modificados según tus necesidades.

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo con Turbopack
npm run build        # Build para producción
npm run start        # Servidor de producción

# Testing
npm test             # Ejecutar tests
npm run test:watch   # Tests en modo watch
npm run test:coverage # Reporte de cobertura

# Linting
npm run lint         # Ejecutar ESLint
```

## 🔄 CI/CD Pipeline

### **GitHub Actions Workflow**

El proyecto incluye un pipeline completo de CI/CD configurado en `.github/workflows/frontend.yml`:

#### **Triggers**
- ✅ **Push a main**: Ejecuta pipeline completo con deploy
- ✅ **Pull Request a main**: Ejecuta tests y build para validación

#### **Jobs del Pipeline**

1. **Test and Build**
   - Instala dependencias con `npm ci`
   - Ejecuta linting con ESLint
   - Corre tests con Jest y genera coverage
   - Construye la aplicación con `npm run build`
   - Cachea artefactos para optimización

2. **Security Checks**
   - Auditoría de seguridad con `npm audit`
   - Verificación de dependencias desactualizadas
   - Ejecuta en paralelo después del build

3. **Docker Build** (solo en push a main)
   - Construye imagen Docker optimizada
   - Usa cache de GitHub Actions
   - Etiqueta con SHA del commit

4. **Deploy to Staging** (solo en push a main)
   - Despliega automáticamente a staging
   - Ejecuta verificaciones post-deploy
   - Simula deployment real con logs detallados

5. **Deploy to Production** (manual)
   - Requiere aprobación manual
   - Despliega a producción después de staging
   - Incluye verificaciones adicionales

#### **Configuración del Workflow**

```yaml
# Ejemplo de configuración
on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

env:
  NODE_VERSION: '20'
```

#### **Ambientes Configurados**
- **Staging**: Deploy automático desde main
- **Production**: Deploy manual con aprobación

### **Uso del Pipeline**

1. **Para desarrollo**:
   ```bash
   # Crear feature branch
   git checkout -b feature/nueva-funcionalidad
   
   # Hacer cambios y commit
   git add .
   git commit -m "feat: nueva funcionalidad"
   
   # Push y crear PR
   git push origin feature/nueva-funcionalidad
   ```

2. **El pipeline automáticamente**:
   - Ejecuta tests en el PR
   - Valida el build
   - Ejecuta checks de seguridad
   - Proporciona feedback en el PR

3. **Al hacer merge a main**:
   - Ejecuta pipeline completo
   - Despliega a staging automáticamente
   - Queda listo para deploy a producción

### **Monitoreo del Pipeline**

- **GitHub Actions tab**: Ver estado de workflows
- **Pull Requests**: Ver checks automáticos
- **Environments**: Ver historial de deployments
- **Coverage reports**: Integración con Codecov (opcional)

## 🔧 Troubleshooting

### Problemas Comunes

1. **Error de conexión API:**
   - Verificar que el backend esté ejecutándose en `http://localhost:8080`
   - Revisar configuración CORS en el backend

2. **Problemas con JWT:**
   - Revisar la consola del navegador para logs del JWT manager
   - Usar el JWT Debug Panel en la página de productos

3. **Errores de build:**
   - Limpiar cache: `rm -rf .next node_modules && npm install`
   - Verificar versiones de Node.js (requiere 20+)

### Logs y Debug

- **JWT Debug Panel:** Disponible en `/products` para monitorear tokens
- **Console Logs:** El JWT manager registra todas las operaciones
- **Network Tab:** Verificar headers Authorization en requests

## 📦 Producción

### Build Optimizado

```bash
npm run build
npm start
```

### Docker en Producción

```bash
# Build multi-stage optimizado
docker build -t paynau-frontend:latest .

# Ejecutar en producción
docker run -d \
  --name paynau-frontend \
  -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.tu-dominio.com \
  paynau-frontend:latest
```

### Variables de Entorno de Producción

```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://api.tu-dominio.com
NEXT_TELEMETRY_DISABLED=1
```

## 🤝 Contribución

1. Seguir las mejores prácticas de TypeScript
2. Usar componentes Material UI cuando sea posible
3. Mantener principios de diseño responsivo
4. Agregar tests para nuevas funcionalidades
5. Documentar cambios importantes

## 📄 Licencia

Este proyecto es parte de la plataforma PayNau.

---

## 🆘 Soporte

Para problemas o preguntas:

1. Revisar la sección de Troubleshooting
2. Verificar logs en la consola del navegador
3. Comprobar que el backend esté funcionando correctamente
4. Usar el JWT Debug Panel para problemas de autenticación
