<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1cIdUeaka1x9e4RE3bLHq4g35ppONJLfY

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Run with Docker (front + back, cambios en tiempo real)

**Prerequisites:** Docker y Docker Compose

1. Asegúrate de que **inventory-api** tenga un `Dockerfile` en modo desarrollo (ver [docker-backend-ejemplos/](docker-backend-ejemplos/) si no tienes uno).
2. Levantar front y back:
   ```bash
   docker compose up --build
   ```
3. Abrir en el navegador:
   - **Frontend:** http://localhost:5173
   - **Backend API:** http://localhost:8000/api

**Cambios en tiempo real:** el frontend (Vite) y el backend (si usa nodemon/runserver/--reload) recargan al guardar. Detalles en [DOCKER_CAMBIOS_TIEMPO_REAL.md](DOCKER_CAMBIOS_TIEMPO_REAL.md).
