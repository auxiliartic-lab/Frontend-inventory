# Backend - desarrollo con nodemon (recarga en vivo)
FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

# El código se monta por volumen
COPY . .

EXPOSE 8000

CMD ["npm", "run", "dev"]
