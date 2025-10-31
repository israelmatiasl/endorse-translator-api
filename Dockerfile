# ---------------------------
# Etapa 1: Build de TypeScript
# ---------------------------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

# ---------------------------
# Etapa 2: Imagen final
# ---------------------------
FROM node:20-alpine

WORKDIR /app

# Copiamos solo lo necesario del build
COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

# Variables de entorno
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/server.js"]