# Toolbox Challenge

Aplicación full-stack que consume una API externa de archivos CSV, valida y procesa los datos, y los presenta en una interfaz React.

## Arquitectura

- **Backend (API)**: Node.js + Express.js con validación de CSV y reintentos automáticos
- **Frontend**: React 18 + Webpack 5 + Bootstrap 5
- **Despliegue**: Docker con docker-compose

## Estructura del Proyecto

```
toolbox-challenge/
├── api/                    # Backend Node.js
│   ├── src/
│   │   ├── config/        # Configuración y constantes
│   │   ├── controllers/   # Controladores de rutas
│   │   ├── middlewares/   # Middlewares (logging, errores)
│   │   ├── routes/        # Definición de rutas
│   │   ├── services/      # Lógica de negocio
│   │   ├── utils/         # Utilidades (HTTP client, CSV parser)
│   │   └── validators/    # Validadores de datos
│   ├── tests/             # Tests unitarios e integración
│   ├── Dockerfile
│   └── package.json
├── frontend/              # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── hooks/         # Custom hooks
│   │   └── services/      # Servicios API
│   ├── public/
│   ├── webpack.config.js  # Configuración Webpack
│   ├── nginx.conf         # Configuración Nginx
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml     # Orquestación de servicios

```

## Requisitos Previos

- Node.js 16 o superior
- npm 7 o superior
- Docker y Docker Compose (para despliegue en contenedores)

## Inicio Rápido

### Opción 1: Docker (Recomendado)

```bash
docker compose up -d
```

La aplicación estará disponible en:
- Frontend: http://localhost
- API: http://localhost:3000

### Opción 2: Desarrollo Local

#### Backend

```bash
cd api
npm install
npm start
```

El servidor API estará en http://localhost:3000

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará en http://localhost:8080

## Endpoints API

- `GET /health` - Estado del servidor
- `GET /files/list` - Lista de archivos CSV disponibles
- `GET /files/data` - Datos procesados de todos los archivos
- `GET /files/data?fileName=test1.csv` - Datos de un archivo específico

## Testing

### Backend

```bash
cd api
npm test
```

Se ejecutan 54 tests (unitarios + integración) con Mocha y Chai.

## Características Técnicas

### Backend
- Retry automático con backoff exponencial
- Validación estricta de formato CSV
- Manejo robusto de errores
- Logging de requests
- CORS y seguridad con Helmet
- 54 tests (cobertura completa)

### Frontend
- React 18 con Hooks (useState, useEffect, useCallback)
- Webpack 5 configurado manualmente (sin create-react-app)
- Bootstrap 5 para UI
- Custom hooks para gestión de estado
- Filtrado de archivos
- Responsive design

### Docker
- Multi-stage builds para optimización
- Nginx como reverse proxy
- Networking privado entre servicios
- Variables de entorno configurables
- Imágenes optimizadas con Alpine Linux

## Comandos Docker

```bash
docker compose up -d        # Iniciar servicios en background
docker compose down         # Detener servicios
docker compose logs -f      # Ver logs en tiempo real
docker compose ps           # Ver estado de servicios
docker compose build        # Reconstruir imágenes
```

## Variables de Entorno (API)

- `NODE_ENV` - Entorno (development/production)
- `PORT` - Puerto del servidor (default: 3000)
- `EXTERNAL_API_URL` - URL de la API externa
- `API_KEY` - Clave para la API externa
- `REQUEST_TIMEOUT` - Timeout en ms (default: 10000)
- `MAX_RETRIES` - Número de reintentos (default: 3)

