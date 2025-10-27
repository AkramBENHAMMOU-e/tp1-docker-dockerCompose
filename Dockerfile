FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .

# Image finale plus légère
FROM node:18-alpine
WORKDIR /app
COPY --from=build /app .
EXPOSE 3000

# Healthcheck ajouté
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["npm", "start"]
