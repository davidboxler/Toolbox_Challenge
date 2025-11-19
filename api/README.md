# API - Toolbox Challenge

API REST construida con Node.js y Express que consume archivos CSV de una API externa, los valida, procesa y expone endpoints para consultar los datos.

## Características

- Consumo de API externa con retry automático y backoff exponencial
- Validación estricta de formato CSV
- Parseo y transformación de datos CSV
- Endpoints RESTful
- Logging de requests
- Manejo robusto de errores
- CORS y seguridad con Helmet
- Tests unitarios e integración (54 tests)

## Tecnologías

- Node.js 16
- Express.js 4
- Axios (cliente HTTP con retry)
- Mocha + Chai (testing)
- Morgan (logging)
- Helmet (seguridad)
- CORS

## Estructura

```
api/
├── src/
│   ├── config/
│   │   └── constants.js         # Configuración y constantes
│   ├── controllers/
│   │   └── files.controller.js  # Controladores de endpoints
│   ├── middlewares/
│   │   ├── errorHandler.js      # Middleware de errores
│   │   └── requestLogger.js     # Logging de requests
│   ├── routes/
│   │   └── files.routes.js      # Definición de rutas
│   ├── services/
│   │   ├── csv.service.js       # Lógica de negocio CSV
│   │   ├── externalApi.service.js # Consumo API externa
│   │   └── files.service.js     # Servicio de archivos
│   ├── utils/
│   │   ├── csvParser.js         # Parser CSV
│   │   └── httpClient.js        # Cliente HTTP con retry
│   └── validators/
│       └── csv.validator.js     # Validadores CSV
├── tests/
│   ├── integration/
│   │   └── api.test.js          # Tests de integración
│   └── unit/
│       └── csv.service.test.js  # Tests unitarios
├── app.js                        # Configuración Express
├── server.js                     # Entry point
└── package.json

```

## Instalación

```bash
npm install
```

## Uso

### Desarrollo

```bash
npm run dev
```

### Producción

```bash
npm start
```

### Tests

```bash
npm test
```

## Endpoints

### Health Check

```
GET /health
```

Respuesta:
```json
{
  "status": "ok",
  "timestamp": "2025-11-19T17:35:53.801Z"
}
```

### Listar Archivos

```
GET /files/list
```

Respuesta:
```json
{
  "files": [
    "test1.csv",
    "test2.csv",
    "test3.csv"
  ]
}
```

### Obtener Datos de Archivos

Todos los archivos:
```
GET /files/data
```

Archivo específico:
```
GET /files/data?fileName=test1.csv
```

Respuesta:
```json
[
  {
    "file": "test1.csv",
    "lines": [
      {
        "text": "ejemplo",
        "number": 123,
        "hex": "abc123def456"
      }
    ]
  }
]
```

## Variables de Entorno

- `NODE_ENV` - Entorno (development/production) - default: development
- `PORT` - Puerto del servidor - default: 3000
- `EXTERNAL_API_URL` - URL de la API externa - default: https://echo-serv.tbxnet.com
- `API_KEY` - Clave de autorización para la API externa - default: aSuperSecretKey
- `REQUEST_TIMEOUT` - Timeout para requests en ms - default: 10000
- `MAX_RETRIES` - Número máximo de reintentos - default: 3

## Arquitectura

### HTTP Client (utils/httpClient.js)

Cliente HTTP basado en Axios con:
- Retry automático con backoff exponencial
- Timeout configurable
- Interceptores de request/response
- Manejo de errores HTTP

### CSV Parser (utils/csvParser.js)

Parser CSV robusto que:
- Valida formato de líneas
- Transforma datos a objetos
- Maneja errores de formato

### Validadores (validators/csv.validator.js)

Validación estricta de:
- Formato CSV (4 campos por línea)
- Tipos de datos (text, number, hex)
- Formato hexadecimal (32 caracteres)

### Servicios

**externalApi.service.js**
- Consume la API externa
- Obtiene lista de archivos
- Descarga contenido CSV

**csv.service.js**
- Parsea y valida archivos CSV
- Transforma datos
- Filtra líneas inválidas

**files.service.js**
- Orquesta operaciones de archivos
- Combina datos de múltiples archivos
- Aplica filtros

### Middlewares

**requestLogger.js**
- Logging de todas las requests con Morgan
- Formato de logs personalizado

**errorHandler.js**
- Captura errores de toda la aplicación
- Formatea respuestas de error
- Logging de errores

## Testing

### Ejecutar Tests

```bash
npm test
```

### Cobertura

- **54 tests** en total
- Tests unitarios del servicio CSV
- Tests de integración de endpoints
- Mocking de API externa con nock
- Assertions con Chai

### Estructura de Tests

```javascript
describe('CSV Service', () => {
  it('debe parsear CSV válido correctamente', async () => {
    // Test unitario
  })
})

describe('API Endpoints', () => {
  it('GET /files/list debe retornar lista de archivos', async () => {
    // Test de integración
  })
})
```

## Docker

### Construir Imagen

```bash
docker build -t toolbox-api .
```

### Ejecutar Contenedor

```bash
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e EXTERNAL_API_URL=https://echo-serv.tbxnet.com \
  -e API_KEY=aSuperSecretKey \
  toolbox-api
```

## Manejo de Errores

La API maneja los siguientes tipos de errores:

- **400 Bad Request** - Parámetros inválidos
- **404 Not Found** - Archivo no encontrado
- **500 Internal Server Error** - Errores del servidor
- **503 Service Unavailable** - API externa no disponible

## Licencia

MIT
