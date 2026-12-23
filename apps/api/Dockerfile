# API — build (tsc + prisma client) lalu runtime ringan dengan migrate deploy saat start
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/
COPY apps/api/prisma ./apps/api/prisma
RUN npm ci --workspace apps/api
COPY apps/api/tsconfig.json apps/api/tsconfig.json
COPY apps/api/src ./apps/api/src
RUN npm run build --workspace apps/api && npm run prisma:generate --workspace apps/api

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/
COPY apps/api/prisma ./apps/api/prisma
RUN npm ci --workspace apps/api
COPY --from=build /app/apps/api/dist ./apps/api/dist
COPY --from=build /app/apps/api/dist ./apps/api/dist
COPY --from=build /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=build /app/node_modules/@prisma/client ./node_modules/@prisma/client
EXPOSE 3001
# migrate deploy lalu jalankan server (idempotent, aman dipanggil berulang)
CMD ["sh", "-c", "cd apps/api && npx prisma migrate deploy && npx prisma db seed && node dist/index.js"]