FROM node:24-bookworm-slim AS build

WORKDIR /workspace

COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY index.html tsconfig.json vite.config.ts ./
COPY src/ src/
COPY public/ public/

# Verwendet ausschliesslich die echte Same-Origin-API.
RUN VITE_USE_MOCK_API=false VITE_API_BASE_URL= npm run build \
    && rm -f dist/mockServiceWorker.js

FROM ghcr.io/nginx/nginx-unprivileged:stable-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/dist/ /usr/share/nginx/html/

EXPOSE 8088