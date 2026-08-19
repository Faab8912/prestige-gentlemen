# =====================================================================
# Dockerfile — Backend Node.js / Express
# Prestige Gentlemen — API REST securisee
# Image de base LTS Alpine (poids reduit, patchs securite reguliers)
# =====================================================================

# Etape 1 : builder (installation des dependances de production uniquement)
FROM node:20.18-alpine AS builder

WORKDIR /app

# Copie des fichiers de manifeste en premier pour beneficier du cache Docker
COPY package.json package-lock.json ./

# Installation reproductible : `npm ci` echoue si package-lock.json diverge
# --only=production evite les devDependencies (nodemon, tests)
RUN npm ci --only=production

# Copie du code source apres les dependances (change plus souvent, cache-friendly)
COPY . .

# =====================================================================
# Etape 2 : runtime (image finale minimale)
# =====================================================================
FROM node:20.18-alpine

# Utilisateur non-root pour reduire la surface d'attaque
RUN addgroup -S nodegroup && adduser -S nodeuser -G nodegroup

WORKDIR /app

# Copie depuis le builder (uniquement ce qui est necessaire au runtime)
COPY --from=builder --chown=nodeuser:nodegroup /app /app

# Basculement en utilisateur non-privilegie
USER nodeuser

# Port applicatif (interne au reseau Docker uniquement, pas expose vers l'exterieur)
EXPOSE 8000

# Variables d'environnement de production (les secrets viennent de .env externe)
ENV NODE_ENV=production
ENV PORT=8000

# Point d'entree : demarrage direct par node (pas de npm start pour eviter le PID 1 issue)
CMD ["node", "server.js"]
