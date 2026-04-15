# API REST - Blog de Posts

Una API REST simple construida con Express.js y MongoDB para gestionar posts de un blog.

## Descripción del Proyecto

Esta API permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre posts. Cada post contiene un título, descripción y fecha de creación.

## Requisitos Previos

- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- npm 

## Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd apiRest
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```

## Configuración de Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# MongoDB - URI de conexión
# Ejemplo local: mongodb://localhost:27017/apirest
# Ejemplo Atlas: mongodb+srv://usuario:contraseña@cluster.mongodb.net/apirest
MONGODB_URI=mongodb://localhost:27017/apirest

# Puerto del servidor (opcional, por defecto es 3000)
PORT=3000

```

### Explicación de Variables

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `MONGODB_URI` | Cadena de conexión a MongoDB | `mongodb://localhost:27017/apirest` |
| `PORT` | Puerto donde se ejecutará el servidor | `3000` |


**Nota:** El archivo `.env` **NO se debe subir al repositorio**. Usa `.env.example` como plantilla.

## Scripts Disponibles

```bash
# Iniciar el servidor con nodemon (reinicia automáticamente en cambios)
npm start

# Ejecutar pruebas
npm test
```

## Estructura del Proyecto

```
apiRest/
├── app.js                 # Archivo principal de la aplicación
├── package.json           # Dependencias del proyecto
├── .env                   # Variables de entorno (NO subir al repo)
├── .env.example          # Plantilla de variables de entorno
├── .gitignore            # Configuración de Git
├── README.md             # Este archivo
├── models/
│   └── Post.js           # Esquema de datos de Post (MongoDB)
└── routes/
    └── post.js           # Rutas/endpoints de la API
```

## Endpoints de la API

### 1. Obtener todos los posts
```http
GET /api/posts
```

**Respuesta:**
```json
[
  {
    "_id": "65f8a9e1c3a2b4d5e6f7g8h9",
    "title": "Mi primer post",
    "description": "Contenido del post",
    "date": "2024-03-15T10:30:00.000Z"
  }
]
```

### 2. Obtener un post por ID
```http
GET /api/posts/:id
```

**Parámetros:**
- `id` - ID del post en MongoDB

### 3. Crear un nuevo post
```http
POST /api/posts
Content-Type: application/json

{
  "title": "Título del post",
  "description": "Descripción del post"
}
```

### 4. Actualizar un post
```http
PUT /api/posts/:id
Content-Type: application/json

{
  "title": "Nuevo título",
  "description": "Nueva descripción"
}
```

### 5. Eliminar un post
```http
DELETE /api/posts/:id
```

## Ejemplo de Uso con cURL

```bash
# Crear un post
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi Post","description":"Contenido"}'

# Obtener todos los posts
curl http://localhost:3000/api/posts

# Obtener un post específico
curl http://localhost:3000/api/posts/65f8a9e1c3a2b4d5e6f7g8h9

# Actualizar un post
curl -X PUT http://localhost:3000/api/posts/65f8a9e1c3a2b4d5e6f7g8h9 \
  -H "Content-Type: application/json" \
  -d '{"title":"Nuevo título","description":"Nuevo contenido"}'

# Eliminar un post
curl -X DELETE http://localhost:3000/api/posts/65f8a9e1c3a2b4d5e6f7g8h9
```

## Dependencias

- **express**: Framework web para Node.js
- **mongoose**: ODM para MongoDB
- **body-parser**: Middleware para procesar JSON
- **dotenv**: Cargar variables de entorno desde .env
- **nodemon**: Reiniciar automáticamente durante desarrollo

## Errores Comunes

### Error: "MONGODB_URI is not defined"
**Solución:** Asegúrate de tener el archivo `.env` en la raíz del proyecto con la variable `MONGODB_URI` configurada.

### Error: "Cannot connect to MongoDB"
**Solución:** 
- Verifica que MongoDB esté corriendo
- Comprueba la cadena de conexión en `MONGODB_URI`
- Si usas MongoDB Atlas, asegúrate de que tu IP está en la whitelist

### Puerto ya en uso
**Solución:** Cambia el puerto en la variable `PORT` del archivo `.env` o detén el proceso que lo ocupa.

## Desarrollo

Durante el desarrollo, el servidor se reinicia automáticamente cuando realizas cambios gracias a `nodemon`. Simplemente guarda los archivos y verifica la consola para confirmar que el servidor se reinició.

## Licencia

ISC

## Autor

DEV - ADSO
