# Docker: cambios en tiempo real (front + back)

## Cómo ejecutar

En la raíz de este proyecto (frontend):

```bash
docker compose up --build
```

- **Frontend:** http://localhost:5173  
- **Backend API:** http://localhost:8000/api  

---

## Cómo funciona el hot reload

### Frontend (este proyecto)

- El código se monta con un volumen (`.:/app`).
- Vite corre en modo desarrollo (`npm run dev`) con `usePolling: true`.
- **Cualquier cambio** que hagas en archivos del frontend (React, TS, CSS, etc.) **se ve al instante** en el navegador.

### Backend (inventory-api)

- El código de la API se monta desde `C:\xampp\htdocs\inventory-api` al contenedor.
- Para que **los cambios en la API se vean en tiempo real**, el **Dockerfile de inventory-api** debe levantar el servidor en **modo desarrollo** (no producción):

| Tipo de API | Comando desarrollo (ejemplo) |
|-------------|-----------------------------|
| **Node/Express** | `nodemon server.js` o `npm run dev` (con nodemon) |
| **Django** | `python manage.py runserver 0.0.0.0:8000` |
| **Laravel** | `php artisan serve --host=0.0.0.0` |
| **FastAPI** | `uvicorn main:app --reload --host 0.0.0.0` |

Si el Dockerfile de inventory-api usa uno de estos (o similar con recarga automática), al guardar cambios en la API el servidor se reinicia o recarga y ves el resultado al instante.

---

## Si inventory-api no tiene Dockerfile

Copia en **inventory-api** (en `C:\xampp\htdocs\inventory-api`) uno de los ejemplos que están en este proyecto en la carpeta **`docker-backend-ejemplos/`** (Node o Python), o crea un `Dockerfile` que:

1. Use la imagen base adecuada (Node, Python, PHP, etc.).
2. Copie solo `package.json` / `requirements.txt` y instale dependencias.
3. Monte el código con volumen (ya lo hace `docker-compose`).
4. Ejecute el **servidor de desarrollo** (nodemon, runserver, artisan serve, uvicorn --reload, etc.) escuchando en **0.0.0.0:8000**.

---

## Resumen

| Qué | Dónde | Cambios en tiempo real |
|-----|--------|-------------------------|
| Frontend | Este repo | ✅ Vite + volumen |
| Backend | C:\xampp\htdocs\inventory-api | ✅ Si el Dockerfile usa servidor con recarga (nodemon, runserver, etc.) |

Una vez el backend tenga un Dockerfile en modo desarrollo, con `docker compose up --build` tendrás front y back conectados y con cambios en tiempo real.
