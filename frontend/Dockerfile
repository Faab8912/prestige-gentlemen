# =====================================================================
# Dockerfile — Frontend React
# Prestige Gentlemen — Build de production + service par nginx
# Multi-stage build : node pour compiler, nginx alpine pour servir
# =====================================================================

# Etape 1 : builder (compilation React)
FROM node:20.18-alpine AS builder

WORKDIR /app

# Cache Docker : dependencies avant code source
COPY package.json package-lock.json ./
RUN npm ci

# Copie du code source
COPY . .

# Variables de build (URL API de production). Injectees au moment du build,
# car React est compile statiquement (pas de variables d'env au runtime)
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# Compilation : produit le dossier build/ avec les fichiers statiques minifies
RUN npm run build

# =====================================================================
# Etape 2 : nginx (service des fichiers statiques)
# =====================================================================
FROM nginx:1.25-alpine

# Suppression de la config nginx par defaut
RUN rm -rf /usr/share/nginx/html/*

# Copie du build React depuis le builder
COPY --from=builder /app/build /usr/share/nginx/html

# Configuration nginx personnalisee (SPA : fallback vers index.html pour React Router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Port HTTP (le HTTPS est gere par un reverse proxy externe : Traefik / Caddy / Cloudflare)
EXPOSE 80

# Healthcheck : verifier que nginx sert bien la page d'accueil
# Notes techniques :
#   1) nginx:alpine utilise BusyBox wget qui ne supporte pas --spider (GNU-only)
#      -> on utilise `wget -q -O - > /dev/null`, compatible BusyBox et GNU wget
#   2) dans nginx:alpine, le hostname "localhost" n'est pas defini en IPv4
#      (/etc/hosts n'a que ::1 IPv6), alors que nginx bind sur 0.0.0.0:80.
#      -> on utilise 127.0.0.1 directement, plus fiable et sans dependance DNS.
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -q -O - http://127.0.0.1:80/ > /dev/null 2>&1 || exit 1

# nginx demarre automatiquement en foreground avec cette image
CMD ["nginx", "-g", "daemon off;"]
