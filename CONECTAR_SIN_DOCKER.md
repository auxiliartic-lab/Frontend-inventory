# Conectar front y back sin Docker

Mientras instalas Docker, puedes desarrollar así:

---

## 1. Frontend (este proyecto)

En la terminal, en la carpeta del frontend:

```bash
cd "C:\Users\Jhon w\Desktop\inventory"
npm install
npm run dev
```

Abre el navegador en: **http://localhost:5173**

El frontend ya está configurado para llamar a la API en **http://127.0.0.1:8000/api**.

---

## 2. Backend (inventory-api)

En **otra terminal** (o en la pestaña de Cursor donde tengas inventory-api):

- Levanta tu API en el **puerto 8000**.
- Las rutas deben estar bajo **/api** (ej: `/api/login`, `/api/equipment`).

Ejemplos según tu stack:

| Stack        | Comando típico |
|-------------|----------------|
| Node/Express | `node server.js` o `npm run dev` (servidor en puerto 8000) |
| Laravel      | `php artisan serve --port=8000` |
| Django       | `python manage.py runserver 8000` |
| FastAPI      | `uvicorn main:app --reload --port 8000` |

---

## 3. CORS en la API (obligatorio)

El frontend corre en **http://localhost:5173**. La API debe permitir ese origen:

- **Orígenes permitidos:** `http://localhost:5173` y `http://127.0.0.1:5173`
- **Credenciales:** permitir (cookies / `Authorization`)

Sin esto el navegador bloqueará las peticiones.

---

## 4. Resumen

| Qué        | Dónde        | Acción                                      |
|-----------|--------------|---------------------------------------------|
| Frontend  | Esta carpeta | `npm install` y `npm run dev`               |
| Backend   | inventory-api| Servidor en puerto **8000**, rutas en **/api** |
| CORS      | inventory-api| Permitir origen `http://localhost:5173`     |

Con el front en **5173** y la API en **8000** (y CORS bien configurado), quedan conectados sin Docker.
