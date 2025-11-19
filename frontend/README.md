# Frontend - Toolbox Challenge

Aplicación React que consume la API de archivos CSV y presenta los datos en una tabla interactiva con funcionalidad de filtrado.

## Características

- React 18 con Hooks (useState, useEffect, useCallback)
- Webpack 5 configurado manualmente (sin create-react-app)
- Bootstrap 5 para estilos
- Custom hooks para gestión de estado
- Filtrado de archivos en tiempo real
- Diseño responsive
- Build optimizado para producción

## Tecnologías

- React 18.2.0
- Bootstrap 5.3.2
- Webpack 5
- Babel 7
- Nginx (producción)

## Estructura

```
frontend/
├── src/
│   ├── components/
│   │   ├── App.js           # Componente principal
│   │   ├── FilesTable.js    # Tabla de datos CSV
│   │   └── FileFilter.js    # Filtro de archivos
│   ├── hooks/
│   │   └── useFilesData.js  # Custom hook para datos
│   ├── services/
│   │   └── api.js           # Cliente API
│   └── index.js             # Entry point
├── public/
│   └── index.html           # Template HTML
├── webpack.config.js        # Configuración Webpack
├── nginx.conf               # Configuración Nginx
├── Dockerfile               # Multi-stage build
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

Abre http://localhost:8080

### Producción

```bash
npm run build
```

Genera el bundle optimizado en `/dist`

## Componentes

### App.js

Componente raíz que orquesta la aplicación:
- Utiliza el custom hook `useFilesData`
- Renderiza tabla y filtros
- Maneja estados de loading y error

```javascript
export function App () {
  const { data, loading, error, selectedFile, handleFileFilter, reload } = useFilesData()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <FileFilter selectedFile={selectedFile} onFilterChange={handleFileFilter} onReload={reload} />
      <FilesTable data={data} />
    </div>
  )
}
```

### FilesTable.js

Componente de tabla que muestra los datos CSV:
- Utiliza Bootstrap para estilos
- FlatMaps archivos y líneas en una sola tabla
- Muestra columnas: File Name, Text, Number, Hex

### FileFilter.js

Componente de filtros y controles:
- Dropdown para seleccionar archivo específico
- Botón de recarga
- Integración con Bootstrap

## Custom Hooks

### useFilesData.js

Hook personalizado para gestión de estado:

```javascript
export function useFilesData () {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFile, setSelectedFile] = useState('')

  const fetchData = useCallback(async (fileName = null) => {
    // Lógica de fetch
  }, [])

  useEffect(() => {
    fetchData(selectedFile || null)
  }, [selectedFile, fetchData])

  return { data, loading, error, selectedFile, handleFileFilter, reload }
}
```

## API Service

### api.js

Cliente API con Fetch:

```javascript
export const filesAPI = {
  async getFilesData(fileName = null) {
    const url = fileName
      ? `${API_BASE_URL}/files/data?fileName=${fileName}`
      : `${API_BASE_URL}/files/data`

    const response = await fetch(url)
    return await response.json()
  },

  async getFilesList() {
    const response = await fetch(`${API_BASE_URL}/files/list`)
    const data = await response.json()
    return data.files || []
  }
}
```

## Configuración Webpack

### webpack.config.js

Características:
- Entry point: `src/index.js`
- Output con hash de contenido
- Babel loader para JSX y ES6+
- CSS loader con style-loader
- HtmlWebpackPlugin para template
- Dev server con hot reload
- Proxy a API en desarrollo

```javascript
module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js',
    clean: true
  },
  devServer: {
    port: 8080,
    hot: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        pathRewrite: { '^/api': '' }
      }
    }
  }
}
```

## Nginx

### nginx.conf

Configuración para producción:
- Sirve archivos estáticos desde `/usr/share/nginx/html`
- SPA routing con `try_files`
- Reverse proxy a API en `/files` y `/health`
- Headers de proxy correctos

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /files {
        proxy_pass http://api:3000;
    }
}
```

## Docker

### Multi-stage Build

**Stage 1: Build**
- Node 16 Alpine
- Instala dependencias
- Ejecuta build de Webpack

**Stage 2: Runtime**
- Nginx Alpine
- Copia build desde stage 1
- Configura nginx

### Construir Imagen

```bash
docker build -t toolbox-frontend .
```

### Ejecutar Contenedor

```bash
docker run -p 80:80 toolbox-frontend
```

## Scripts

- `npm run dev` - Inicia dev server en modo desarrollo
- `npm run build` - Crea build de producción
- `npm start` - Inicia dev server (alias de dev)

## Variables de Entorno

`NODE_ENV`:
- `development` - Usa `http://localhost:3000` como API base
- `production` - Usa URL relativa (nginx proxy)

## Optimizaciones

- **Code splitting**: Webpack genera bundle con hash
- **Tree shaking**: Eliminación de código no usado
- **Minificación**: CSS y JS minificados en producción
- **Caching**: Content hash en nombres de archivos
- **Gzip**: Nginx comprime respuestas

## Estructura de Datos

### Formato de Datos de Archivos

```json
[
  {
    "file": "test1.csv",
    "lines": [
      {
        "text": "ejemplo texto",
        "number": 12345,
        "hex": "abc123def456789012345678901234"
      }
    ]
  }
]
```

### Formato de Lista de Archivos

```json
{
  "files": [
    "test1.csv",
    "test2.csv",
    "test3.csv"
  ]
}
```

## Responsive Design

La aplicación es completamente responsive gracias a Bootstrap:
- Grid system responsive
- Tablas con scroll horizontal en móviles
- Navbar responsive
- Controles adaptados a pantallas pequeñas

## Licencia

MIT
