# Frontend - desarrollo con hot reload
FROM node:20-alpine

WORKDIR /app

# Copiar solo archivos de dependencias para aprovechar caché de capas
COPY package.json package-lock.json* ./

RUN npm install

# El código se monta por volumen; no copiamos todo el proyecto aquí
COPY . .

EXPOSE 5173

# Modo desarrollo para ver cambios en vivo
CMD ["npm", "run", "dev"]
