FROM node:24-bookworm-slim AS build

WORKDIR /workspace

COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY index.html tsconfig.json vite.config.ts ./
COPY src/ src/
COPY public/ public/

RUN VITE_USE_MOCK_API=false VITE_API_BASE_URL= npm run build \
    && rm -f dist/mockServiceWorker.js

FROM caddy:2.11.9-alpine AS tls-runtime

RUN addgroup -S -g 10002 edameh \
    && adduser -S -D -H -u 10002 -G edameh edameh \
    && chown -R 10002:10002 /data /config

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /workspace/dist/ /srv/

USER 10002:10002

EXPOSE 8443


FROM ghcr.io/nginx/nginx-unprivileged:stable-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/dist/ /usr/share/nginx/html/

EXPOSE 8088