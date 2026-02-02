# Ejemplos de Dockerfile para inventory-api

Para que el backend refleje **cambios en tiempo real** dentro de Docker, usa un Dockerfile que ejecute el servidor en **modo desarrollo**.

1. Elige el que coincida con tu API (Node o Python).
2. Copia el contenido a tu proyecto **inventory-api** (`C:\xampp\htdocs\inventory-api`) como archivo **`Dockerfile`**.
3. Ajusta si hace falta (nombre del archivo principal, puerto, comando).
4. En la raíz del **frontend** (este proyecto) ejecuta: `docker compose up --build`.

- **Dockerfile.node** – Node/Express con `npm run dev` (necesitas nodemon en package.json).
- **Dockerfile.python** – Django o FastAPI con recarga automática.

Si tu API es PHP/Laravel, crea un Dockerfile que use `php artisan serve` y monta el código con el volumen que ya define `docker-compose`.
