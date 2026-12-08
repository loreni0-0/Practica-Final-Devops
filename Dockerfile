FROM node:22-alpine

WORKDIR /app

# Copiar manifiestos e instalar solo dependencias de produccion
COPY package*.json ./
RUN npm ci --omit=dev

# Copiar codigo fuente de la aplicacion
COPY src ./src

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "src/server.js"]
