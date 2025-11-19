# Plan de Construcción - Toolbox Challenge

Este documento describe el plan de implementación seguido para construir el proyecto Toolbox Challenge.

## Objetivo

Crear una aplicación full-stack que consuma una API externa de archivos CSV, valide y procese los datos, y los presente en una interfaz React moderna.

## Stack Tecnológico Seleccionado

### Backend
- **Node.js 16** + **Express.js 4**
- **Axios** (cliente HTTP con retry automático)
- **Mocha + Chai** (testing)
- **Morgan** (logging)
- **Helmet** (seguridad)
- **CORS**

### Frontend
- **React 18** (Hooks: useState, useEffect, useCallback)
- **Webpack 5** (configuración manual, sin create-react-app)
- **Bootstrap 5.3.2** (UI/UX)
- **Babel 7** (transpilación)

### DevOps
- **Docker** (multi-stage builds)
- **Nginx** (reverse proxy y servidor estático)
- **Docker Compose** (orquestación)

## Fases de Implementación

### Fase 1: Configuración del Proyecto
✅ Estructura de carpetas
✅ Inicialización de package.json para backend y frontend
✅ Configuración de dependencias

### Fase 2: Backend - API REST

#### 2.1 Utilidades Base
✅ HTTP Client con retry automático y backoff exponencial
✅ Parser CSV robusto
✅ Validadores de formato CSV

#### 2.2 Servicios
✅ Servicio de consumo de API externa
✅ Servicio de procesamiento CSV
✅ Servicio de gestión de archivos

#### 2.3 API Endpoints
✅ `GET /health` - Health check
✅ `GET /files/list` - Lista de archivos disponibles
✅ `GET /files/data` - Datos de todos los archivos
✅ `GET /files/data?fileName=X` - Datos de archivo específico

#### 2.4 Middlewares
✅ Logger de requests (Morgan)
✅ Manejador global de errores
✅ CORS y seguridad (Helmet)

#### 2.5 Testing
✅ 54 tests (unitarios + integración)
✅ Mocking de API externa con nock
✅ Cobertura completa de servicios

### Fase 3: Frontend - React Application

#### 3.1 Configuración Webpack
✅ Webpack 5 manual (sin create-react-app)
✅ Babel para JSX y ES6+
✅ CSS loader + Style loader
✅ HtmlWebpackPlugin
✅ Dev server con hot reload
✅ Proxy a API en desarrollo

#### 3.2 Componentes React
✅ App.js (componente principal)
✅ FilesTable.js (tabla de datos)
✅ FileFilter.js (filtro y controles)

#### 3.3 Custom Hooks
✅ useFilesData (gestión de estado y API calls)

#### 3.4 Servicios
✅ API client con Fetch
✅ Manejo de errores

### Fase 4: Docker y Despliegue

#### 4.1 Dockerfiles
✅ Backend: Node 16 Alpine con dependencias de producción
✅ Frontend: Multi-stage build (build + nginx)

#### 4.2 Configuración Nginx
✅ Servidor de archivos estáticos
✅ Reverse proxy a API
✅ SPA routing support

#### 4.3 Docker Compose
✅ Orquestación de servicios
✅ Networking privado
✅ Variables de entorno
✅ Health checks

### Fase 5: Documentación
✅ README.md principal
✅ README.md del backend
✅ README.md del frontend
✅ PLAN.md (este archivo)

## Decisiones de Arquitectura

### 1. Validación Estricta de CSV
**Decisión**: Filtrar líneas inválidas en lugar de fallar completamente

**Razón**: La API externa retorna archivos con datos inconsistentes. Filtrar permite mostrar datos válidos sin romper la aplicación.

**Reglas de validación**:
- Exactamente 4 campos por línea
- Campo `number` debe ser numérico
- Campo `hex` debe tener exactamente 32 caracteres hexadecimales

### 2. Retry Automático con Backoff Exponencial
**Decisión**: Implementar reintentos automáticos con delays crecientes

**Razón**: La API externa puede ser intermitente. El retry mejora la resiliencia.

**Configuración**:
- Máximo 3 reintentos
- Delay: 1s, 2s, 4s
- Timeout: 10 segundos

### 3. Webpack Manual (No create-react-app)
**Decisión**: Configurar Webpack manualmente

**Razón**:
- Requisito explícito del challenge
- Mayor control sobre la configuración
- Aprendizaje profundo de tooling

### 4. Bootstrap para UI
**Decisión**: Usar Bootstrap 5 en lugar de CSS custom

**Razón**:
- Desarrollo rápido
- Componentes probados y accesibles
- Responsive por defecto
- Profesional sin configuración compleja

### 5. Custom Hooks Pattern
**Decisión**: Separar lógica de estado en custom hooks

**Razón**:
- Reutilización de lógica
- Separación de concerns
- Código más testeable
- Mejores prácticas de React

### 6. Docker Multi-stage Builds
**Decisión**: Usar builds multi-stage para frontend

**Razón**:
- Imagen final más pequeña (solo nginx + build)
- Separación entre build-time y runtime
- Optimización de recursos

### 7. Sin Comentarios en el Código
**Decisión**: Eliminar todos los comentarios del código

**Razón**: Requisito específico del usuario para mantener código limpio y auto-documentado

## Estructura Final del Proyecto

```
toolbox-challenge/
├── api/                        # Backend Node.js
│   ├── src/
│   │   ├── config/            # Constantes y configuración
│   │   ├── controllers/       # Lógica de endpoints
│   │   ├── middlewares/       # Express middlewares
│   │   ├── routes/            # Definición de rutas
│   │   ├── services/          # Lógica de negocio
│   │   ├── utils/             # Utilidades (HTTP, CSV parser)
│   │   └── validators/        # Validadores de datos
│   ├── tests/                 # Tests unitarios e integración
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── README.md
├── frontend/                   # Frontend React
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   ├── hooks/             # Custom hooks
│   │   ├── services/          # Cliente API
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js      # Configuración Webpack manual
│   ├── nginx.conf             # Config Nginx para producción
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── README.md
├── docker-compose.yml          # Orquestación
├── .gitignore
├── README.md                   # Documentación principal
└── PLAN.md                     # Este archivo

```

## Métricas del Proyecto

### Backend
- **Tests**: 54 (100% pasando)
- **Endpoints**: 4
- **Servicios**: 3
- **Utilidades**: 2
- **Validadores**: 1
- **Middlewares**: 2

### Frontend
- **Componentes**: 3
- **Custom Hooks**: 1
- **Servicios**: 1
- **Bundle Size**: ~383 KB (producción)

### Docker
- **Imágenes**: 2 (api, frontend)
- **Servicios**: 2
- **Networks**: 1 (privada)

## Comandos de Desarrollo

### Desarrollo Local
```bash
# Backend
cd api && npm install && npm start

# Frontend
cd frontend && npm install && npm run dev
```

### Docker
```bash
# Build y start
docker compose up -d

# Detener
docker compose down

# Logs
docker compose logs -f

# Rebuild
docker compose build
```

### Testing
```bash
cd api && npm test
```

## Validación Final

### Backend ✅
- [x] Consume API externa correctamente
- [x] Valida formato CSV
- [x] Filtra líneas inválidas
- [x] Expone endpoints REST
- [x] Maneja errores robustamente
- [x] 54 tests pasando
- [x] Logging implementado

### Frontend ✅
- [x] React 18 con Hooks
- [x] Webpack manual configurado
- [x] Bootstrap 5 integrado
- [x] Tabla de datos funcional
- [x] Filtrado por archivo
- [x] Botón reload
- [x] Manejo de loading y errores
- [x] Responsive design

### Docker ✅
- [x] Dockerfile backend optimizado
- [x] Dockerfile frontend multi-stage
- [x] Nginx configurado correctamente
- [x] Docker Compose funcional
- [x] Networking configurado
- [x] Variables de entorno

### Documentación ✅
- [x] README principal completo
- [x] README backend detallado
- [x] README frontend detallado
- [x] PLAN.md (arquitectura y decisiones)
- [x] Comentarios eliminados del código

## Conclusión

El proyecto Toolbox Challenge se completó exitosamente siguiendo todas las especificaciones:
- ✅ Backend robusto con validación y testing
- ✅ Frontend React moderno sin create-react-app
- ✅ Despliegue Docker completo
- ✅ Documentación exhaustiva
- ✅ Sin comentarios en el código
- ✅ Código limpio y mantenible

El resultado es una aplicación full-stack lista para producción que demuestra:
- Arquitectura limpia y escalable
- Buenas prácticas de desarrollo
- Testing completo
- Despliegue containerizado
- Documentación profesional
