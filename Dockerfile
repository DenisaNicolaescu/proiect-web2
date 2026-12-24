# Production image: the Fastify server, which also serves the client built by Vite.
# Node 26 runs the TypeScript sources of server/ and shared/ directly (no build step).

FROM node:26-slim AS client
WORKDIR /app
COPY package.json package-lock.json ./
COPY shared/package.json shared/
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci
COPY tsconfig.base.json ./
COPY shared/ shared/
COPY client/ client/
RUN npm run build -w client

FROM node:26-slim
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
COPY shared/package.json shared/
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci --omit=dev -w server -w shared && npm cache clean --force
COPY shared/src/ shared/src/
COPY server/src/ server/src/
COPY server/migrations/ server/migrations/
COPY --from=client /app/client/dist/ client/dist/
USER node
EXPOSE 3000
CMD ["node", "server/src/index.ts"]
