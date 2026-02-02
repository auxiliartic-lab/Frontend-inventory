# Configuración de la API para conectar con este frontend

Copia o aplica esto en tu proyecto **inventory-api** (la otra pestaña de Cursor).

---

## 1. URL donde debe responder la API

El frontend llama a la API en:

- **Base URL:** `http://127.0.0.1:8000/api` (o `http://localhost:8000/api`)
- **Puerto:** `8000`
- **Prefijo de rutas:** `/api` (todas las rutas del frontend empiezan por `/api`, por ejemplo `/api/login`, `/api/equipment`, etc.)

Tu API debe estar escuchando en el puerto **8000** y las rutas deben estar bajo **/api**.

---

## 2. CORS (obligatorio)

El frontend corre en `http://localhost:5173` (Vite). La API debe permitir ese origen y credenciales.

**Ejemplo en Express (Node):**
```js
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
```

**Ejemplo en Laravel (PHP):**  
En `config/cors.php` (o el archivo CORS que uses), permitir:
- `allowed_origins`: `['http://localhost:5173', 'http://127.0.0.1:5173']`
- `supports_credentials`: `true`

**Ejemplo en Django (Python):**
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
CORS_ALLOW_CREDENTIALS = True
```

---

## 3. Cabeceras que envía el frontend

- `Content-Type: application/json`
- `Accept: application/json`
- `Authorization: Bearer <token>` (cuando el usuario está logueado; el token viene de `localStorage`)
- Cookies (si usas sesión): `withCredentials: true`

La API debe aceptar JSON en el cuerpo y devolver JSON, y debe leer el token del header `Authorization: Bearer ...` para las rutas protegidas.

---

## 4. Rutas que usa el frontend (referencia)

| Método | Ruta | Uso |
|--------|------|-----|
| POST   | `/api/login`        | Login (email, password) |
| POST   | `/api/logout`       | Cerrar sesión |
| GET    | `/api/user`         | Usuario actual |
| GET    | `/api/equipment`    | Listar equipos |
| GET    | `/api/equipment/:id`| Detalle equipo |
| POST   | `/api/equipment`    | Crear equipo |
| PUT    | `/api/equipment/:id`| Actualizar equipo |
| DELETE | `/api/equipment/:id`| Eliminar equipo |
| GET    | `/api/collaborators`| Listar colaboradores |
| POST   | `/api/collaborators`| Crear colaborador |
| PUT    | `/api/collaborators/:id` | Actualizar |
| DELETE | `/api/collaborators/:id` | Eliminar |
| PATCH  | `/api/collaborators/:id/toggle-status` | Activar/desactivar |
| GET    | `/api/licenses`    | Licencias |
| POST   | `/api/licenses`     | Crear licencia |
| PUT    | `/api/licenses/:id` | Actualizar |
| DELETE | `/api/licenses/:id`| Eliminar |
| GET    | `/api/maintenance`  | Mantenimientos |
| POST   | `/api/maintenance` | Crear |
| PUT    | `/api/maintenance/:id` | Resolver/actualizar |
| GET    | `/api/credentials` | Credenciales |
| POST   | `/api/credentials` | Crear |
| PUT    | `/api/credentials/:id` | Actualizar |
| DELETE | `/api/credentials/:id` | Eliminar |
| GET    | `/api/users`       | Usuarios (admin) |
| POST   | `/api/users`       | Crear usuario |
| PUT    | `/api/users/:id`   | Actualizar |
| DELETE | `/api/users/:id`   | Eliminar |

No es obligatorio implementar todas; el frontend puede mostrar error en las que no existan. Lo mínimo para entrar es **POST /api/login** y **GET /api/user**.

---

## 5. Resumen para pegar en la API

- Escuchar en **puerto 8000**.
- Prefijo de rutas **/api**.
- CORS: orígenes `http://localhost:5173` y `http://127.0.0.1:5173`, con **credentials: true**.
- Aceptar **JSON** (Content-Type/Accept) y **Authorization: Bearer &lt;token&gt;** en rutas protegidas.

Con eso la API quedará conectada a este frontend.
