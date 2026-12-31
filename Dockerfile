#stage 1
FROM node:24-alpine AS builder

WORKDIR /builder

COPY package*.json .

RUN npm install

COPY . .

RUN npm run build

#stage 2

FROM node:24-alpine AS runner

WORKDIR /app

COPY --from=builder /builder/dist ./dist
COPY --from=builder /builder/package*.json .

RUN npm ci --omit=dev

CMD ["node","dist/server.js"]