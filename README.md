# PRESTIGE GENTLEMEN

Site e-commerce de costumes de mariage et accessoires pour hommes.

Projet réalisé dans le cadre de la formation **Titre Professionnel Développeur Web et Web Mobile** (RNCP 37674) dispensée par le Centre Européen de Formation.

---

## LIVRABLES D'EXAMEN

Les documents d'examen sont dans le dossier [`livrables/`](livrables/) :

- [Dossier de projet (PDF)](livrables/Dossier_Projet_Prestige_Gentlemen_MANHO_Fabrice.pdf)
- [Support de présentation (PDF)](livrables/Diaporama_Prestige_Gentlemen_MANHO_Fabrice.pdf)
- [Support de présentation (PowerPoint)](livrables/Diaporama_Prestige_Gentlemen_MANHO_Fabrice.pptx)

---

## TABLE DES MATIÈRES

- [Description](#description)
- [Fonctionnalités](#fonctionnalites)
- [Technologies utilisées](#technologies-utilisees)
- [Architecture](#architecture)
- [Structure du projet](#structure-du-projet)
- [Prérequis](#prerequis)
- [Lancement avec Docker Compose (recommandé)](#docker)
- [Installation native](#installation)
- [Configuration](#configuration)
- [Démarrage](#demarrage)
- [Utilisation](#utilisation)
- [API REST](#api-rest)
- [Base de données](#base-de-donnees)
- [Sécurité](#securite)
- [Tests](#tests)
- [Design](#design)
- [Compétences DWWM](#competences-dwwm)
- [Auteur](#auteur)

---

## DESCRIPTION

Prestige Gentlemen est une application web full-stack de vente en ligne spécialisée dans les costumes de mariage haut de gamme et accessoires pour hommes.

L'application permet aux utilisateurs de consulter un catalogue de produits, de sélectionner des articles avec leurs variantes (taille, couleur), de gérer un panier d'achat et de passer des commandes en ligne après authentification.

---

## FONCTIONNALITÉS

### Espace client

- Consultation du catalogue de produits (12 produits en base initiale, extensible)
- Filtrage par catégorie (Costumes 3 pièces, Smokings, Costumes casual chic, Chemises, Accessoires, Chaussures)
- Fiche produit détaillée avec :
  - Image du produit
  - Description complète
  - Sélection de variantes (taille, couleur)
  - Indication du stock disponible
  - Prix
  - Avis clients (stockés en MongoDB)
- Gestion du panier :
  - Ajout / modification / suppression d'articles
  - Calcul automatique du total
  - Persistance dans `localStorage`
- Authentification :
  - Inscription (prénom, nom, email, mot de passe, téléphone)
  - Connexion
  - Gestion de session par token JWT (24h)
- Passation de commande avec adresse de livraison, création en base via transaction SQL atomique
- Consultation de l'historique personnel des commandes (`/orders`)
- Édition du profil personnel (`/profile`)
- Interface responsive (mobile, tablette, desktop)

### Rôle administrateur (V1)

Le rôle `admin` est présent dans la base MySQL (colonne `role` de la table `users`, ENUM `'client' | 'admin'`) et un middleware `adminMiddleware.js` est prêt côté back-end. Un utilitaire de ligne de commande `backend/utils/setFeaturedProduct.js` permet la mise en avant de produits.

**L'interface graphique d'administration (back-office) est planifiée comme évolution V2.** En V1, les interventions administrateur (changement de statut d'une commande, modération d'avis) se font via requêtes SQL directes ou via le script utilitaire.

### Fonctionnalités techniques

- API REST complète (Express)
- Authentification stateless par token JWT signé
- Architecture MVC côté serveur
- Gestion d'état globale côté React (Context API)
- Routage côté client avec React Router
- Requêtes HTTP asynchrones avec Axios : intercepteur de requête (injection du token) et intercepteur de réponse (déconnexion automatique sur 401)
- Hachage des mots de passe avec bcrypt (salt rounds 10)
- Base de données hybride (MySQL relationnel + MongoDB documents)
- Tests unitaires Jest sur les fonctions utilitaires du back-end

---

## TECHNOLOGIES UTILISÉES

### Frontend

| Technologie      | Version installée | Usage                                      |
| ---------------- | ----------------- | ------------------------------------------ |
| React            | 19.2              | Bibliothèque UI                            |
| React DOM        | 19.2              | Rendu React dans le navigateur             |
| React Router DOM | 7.13              | Routage côté client (SPA)                  |
| React Bootstrap  | 2.10              | Composants UI React fondés sur Bootstrap 5 |
| Bootstrap        | 5.3               | Framework CSS responsive                   |
| Axios            | 1.13              | Client HTTP                                |
| Context API      | natif React       | Gestion d'état global (panier)             |

Versions constatées dans `frontend/package.json`. Le versionnage sémantique (`^`) autorise les mises à jour mineures.

### Backend

| Technologie    | Rôle                                            |
| -------------- | ----------------------------------------------- |
| Node.js        | Environnement d'exécution JavaScript serveur    |
| Express.js     | Framework web                                   |
| mysql2/promise | Driver MySQL (avec API Promise)                 |
| mongoose       | ODM pour MongoDB (schémas `Review`, `Log`, ...) |
| jsonwebtoken   | Génération et validation de tokens JWT          |
| bcrypt         | Hachage des mots de passe                       |
| cors           | Gestion des requêtes cross-origin               |
| dotenv         | Chargement des variables d'environnement        |
| jest (dev)     | Tests unitaires                                 |

### Outils de développement

- Visual Studio Code
- Git / GitHub
- MySQL (phpMyAdmin ou DBeaver)
- MongoDB Compass
- Postman (tests d'API)
- Jest (tests unitaires)
- Docker Desktop / Docker Compose
- Figma (maquettes UI)
- npm

---

## ARCHITECTURE

Architecture client-serveur avec API REST et séparation stricte des responsabilités.

**Frontend (port 3000 en développement)**

- Single Page Application React
- Communication avec le backend via API REST
- Gestion d'état avec Context API pour le panier
- Routage côté client avec React Router

**Backend (port 8000 en développement)**

- Serveur Express suivant le pattern MVC
- API REST pour toutes les opérations CRUD
- Authentification stateless par JWT
- Connexion aux deux bases de données

**Persistance**

- MySQL 8 : données relationnelles (utilisateurs, catégories, produits, variantes, commandes, lignes de commande)
- MongoDB : documents flexibles (collection `reviews` pour les avis clients). Les schémas `CartSession` et `Log` sont préparés pour une évolution, mais ne sont pas utilisés en V1.

---

## STRUCTURE DU PROJET

```
prestige-gentlemen/
├── frontend/                              APPLICATION REACT
│   ├── public/
│   │   ├── images/                        Images des produits + hero + logo
│   │   ├── favicon.ico
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js                  Navbar responsive avec état connecté
│   │   │   └── Footer.js
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.js                Bandeau hero + produits mis en avant
│   │   │   ├── ProductsPage.js            Catalogue avec filtre par catégorie
│   │   │   ├── ProductDetailPage.js       Fiche produit + variantes + avis
│   │   │   ├── CartPage.js                Panier
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── OrdersPage.js              Historique client "Mes commandes"
│   │   │   └── ProfilePage.js             Édition du profil client
│   │   │
│   │   ├── context/
│   │   │   └── CartContext.js             Context API + persistance localStorage
│   │   │
│   │   ├── services/
│   │   │   └── api.js                     Configuration Axios + intercepteur JWT
│   │   │                                  productAPI, authAPI, orderAPI, reviewAPI
│   │   │
│   │   ├── App.js                         Racine + routage
│   │   ├── index.js
│   │   └── index.css
│   │
│   ├── Dockerfile                         Build multi-stage (node → nginx)
│   ├── nginx.conf                         Configuration du serveur nginx
│   └── package.json
│
├── backend/                               SERVEUR EXPRESS
│   ├── config/
│   │   ├── database.js                    Pool MySQL (mysql2/promise)
│   │   └── mongodb.js                     Connexion Mongoose
│   │
│   ├── models/                            Modèles SQL
│   │   ├── ProductModel.js
│   │   ├── OrderModel.js
│   │   └── UserModel.js
│   │
│   ├── schemas/                           Schémas Mongoose (NoSQL)
│   │   ├── Review.js
│   │   ├── CartSession.js
│   │   └── Log.js
│   │
│   ├── controllers/
│   │   ├── ProductController.js
│   │   ├── OrderController.js
│   │   ├── AuthController.js
│   │   └── ReviewController.js
│   │
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── OrderRoutes.js
│   │   ├── authRoutes.js
│   │   └── reviewRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js              Vérification JWT
│   │   └── adminMiddleware.js             Vérification rôle admin
│   │
│   ├── scripts/                           Scripts de seed (avis MongoDB)
│   ├── utils/
│   │   ├── validators.js                  isValidEmail (utilisé à l'inscription)
│   │   ├── passwordHasher.js              hashPassword (bcrypt, utilisé par UserModel)
│   │   ├── orderCalculator.js             calculateOrderTotal (utilisé par OrderController)
│   │   ├── *.test.js                      Tests unitaires Jest (3 fichiers)
│   │   └── setFeaturedProduct.js          Utilitaire CLI (mise en avant)
│   │
│   ├── server.js                          Point d'entrée
│   ├── Dockerfile                         Image Node non-root
│   ├── package.json
│   └── .env                               (non versionné)
│
├── database/
│   └── schema.sql                         Script de création + jeu de données
│
├── docs/
│   ├── MCD.md
│   └── MLD.md
│
├── documentation/
│   ├── MCD.md
│   ├── MLD.txt
│   └── figma/
│       ├── maquettes.md
│       ├── maquettes/                     13 PNG (7 Desktop + 6 Mobile)
│       └── prototype/                     Captures du prototype Figma
│
├── livrables/                             Dossier de projet + support de présentation
├── docker-compose.yml                     Orchestration des 4 services
├── .env.example                           Modèle des variables d'environnement
├── README.md
└── .gitignore
```

---

## PRÉREQUIS

Deux options possibles pour exécuter le projet.

### Option A — Docker Desktop (recommandée)

Un seul prérequis :

- **Docker Desktop** 4.x ou supérieur ([télécharger](https://www.docker.com/products/docker-desktop/))
- **Git**

Aucune installation de Node, MySQL ou MongoDB requise : tout est fourni par les conteneurs.

### Option B — Installation native

- **Node.js** 20.x ou supérieur
- **npm** 10.x ou supérieur
- **MySQL** 8.x
- **MongoDB** 6.x ou supérieur
- **Git**

Vérification rapide :

```bash
node --version
npm --version
mysql --version
mongod --version
```

---

## LANCEMENT AVEC DOCKER COMPOSE (recommandé)

Cette méthode est la plus rapide pour évaluer le projet : elle démarre l'ensemble de la stack (frontend, backend, MySQL, MongoDB) en une seule commande, sans installation locale d'aucune base de données.

### 1. Cloner le dépôt

```bash
git clone https://github.com/Faab8912/prestige-gentlemen.git
cd prestige-gentlemen
```

### 2. Créer le fichier `.env` à la racine

Copier le modèle `.env.example` et ajuster les valeurs si besoin :

```bash
cp .env.example .env
```

Le fichier `.env` contient les credentials MySQL, MongoDB et le secret JWT. Les valeurs par défaut fonctionnent pour un usage local.

### 3. Démarrer les quatre services

```bash
docker compose up -d --build
```

Les quatre conteneurs se lancent dans l'ordre : `mysql` et `mongodb` d'abord, puis `backend` (une fois les bases healthy), puis `frontend` (nginx).

Compter 40 à 60 secondes au premier démarrage. Les healthchecks garantissent que le backend n'essaie pas de se connecter avant que les bases soient prêtes.

### 4. Vérifier que les quatre conteneurs sont healthy

```bash
docker compose ps
```

Résultat attendu :

```
NAME                STATUS
prestige_frontend   Up (healthy)
prestige_backend    Up (healthy)
prestige_mysql      Up (healthy)
prestige_mongodb    Up (healthy)
```

### 5. Peupler les avis clients dans MongoDB

Le catalogue des 12 produits est initialisé automatiquement par MySQL au premier démarrage (via `schema.sql`). Pour peupler également les avis clients (26 avis fictifs répartis sur les 12 produits) :

```bash
docker exec prestige_backend node scripts/seedAllReviewsV2.js
```

### 6. Ouvrir l'application

- Frontend : [http://localhost:8080](http://localhost:8080)
- API back-end : [http://localhost:8000/api](http://localhost:8000/api)

### 7. Arrêt et suppression

```bash
# Arrêter les conteneurs (les données MySQL/MongoDB sont conservées)
docker compose down

# Arrêter ET supprimer les volumes (BDD réinitialisée au prochain démarrage)
docker compose down -v
```

### Architecture des 4 services

| Service | Image | Ports exposés | Rôle |
|---|---|:---:|---|
| **frontend** | `nginx:1.25-alpine` (multi-stage build depuis `node:20.18-alpine`) | `8080:80` | Sert le build React statique |
| **backend** | `node:20.18-alpine` (utilisateur non-root) | `8000:8000` | API REST Express |
| **mysql** | `mysql:8.0.35` | `3306` interne | BDD relationnelle (users, catalog, orders) |
| **mongodb** | `mongo:6.0.13` | `27017` interne | Collection `reviews` (avis clients) |

Chaque service dispose d'un **healthcheck** dédié (wget BusyBox pour nginx/backend, `mysqladmin ping` pour MySQL, `mongosh` pour MongoDB). Les dépendances de démarrage sont gérées par `depends_on: condition: service_healthy`.

---

## INSTALLATION NATIVE

### 1. Cloner le dépôt

```bash
git clone https://github.com/Faab8912/prestige-gentlemen.git
cd prestige-gentlemen
```

### 2. Installer les dépendances backend

```bash
cd backend
npm install
```

### 3. Installer les dépendances frontend

```bash
cd ../frontend
npm install
```

### 4. Créer la base MySQL et charger le schéma

```bash
mysql -u root -p
```

Puis dans la session MySQL :

```sql
SOURCE database/schema.sql;
```

Le script :

- crée la base `prestige_gentlemen`
- crée les 6 tables (`users`, `categories`, `products`, `variants`, `orders`, `order_items`)
- insère 6 catégories, 12 produits, leurs variantes, 1 compte admin et 3 comptes clients pour la démo (peuplent les avis MongoDB)

### 5. MongoDB

Démarrer le service :

```bash
mongod
```

La collection `reviews` est créée automatiquement au premier lancement du backend. Pour la peupler d'exemples, exécuter :

```bash
cd backend
node scripts/seedAllReviewsV2.js
```

---

## CONFIGURATION

### Backend — `backend/.env`

```env
# MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=prestige_gentlemen

# MongoDB
MONGO_URI=mongodb://localhost:27017/prestige_gentlemen

# JWT
JWT_SECRET=une_chaine_aleatoire_longue_et_secrete

# Serveur
PORT=8000
```

### Frontend

L'URL de l'API est définie dans `frontend/src/services/api.js` (`http://localhost:8000/api`). Aucun fichier `.env` n'est nécessaire côté front-end en développement.

---

## DÉMARRAGE

### Backend

```bash
cd backend
npm start
```

Attendu :

```
Serveur Prestige Gentlemen sur http://localhost:8000
Connexion MySQL réussie
Connexion MongoDB réussie
```

### Frontend

Dans un second terminal :

```bash
cd frontend
npm start
```

L'application s'ouvre sur `http://localhost:3000`.

---

## UTILISATION

### URLs

- Front-end : `http://localhost:3000`
- API back-end : `http://localhost:8000/api`

### Compte de démonstration

> Ce compte est fourni pour l'évaluation du projet. Le dépôt GitHub sera repassé en privé après la correction.

**Compte administrateur** :

- Email : `admin@prestige-gentlemen.com`
- Mot de passe : `PrestigeAdmin2026!`
- Rôle : `admin`

Mot de passe conforme aux recommandations CNIL / ANSSI (18 caractères, majuscules, minuscules, chiffres, caractère spécial).

Pour tester le parcours client, il est recommandé de créer un compte via le formulaire `/register` (permet de valider l'inscription, le hachage bcrypt et l'émission automatique du token JWT).

### Parcours de test

1. Inscription via `/register` (prénom, nom, email, mot de passe, téléphone facultatif)
2. Navigation dans le catalogue `/products`
3. Sélection d'un produit, choix taille + couleur, ajout au panier
4. Validation de la commande depuis `/cart` (saisie de l'adresse, méthode de paiement)
5. Consultation dans `/orders`
6. Édition du profil dans `/profile`

---

## API REST

### Produits

| Méthode | Endpoint                       | Auth | Description                  |
| ------- | ------------------------------ | ---- | ---------------------------- |
| GET     | `/api/products`                | Non  | Liste tous les produits      |
| GET     | `/api/products?featured=true`  | Non  | Produits mis en avant        |
| GET     | `/api/products?categoryId=:id` | Non  | Produits d'une catégorie     |
| GET     | `/api/products/:id`            | Non  | Détail d'un produit par id   |
| GET     | `/api/products/slug/:slug`     | Non  | Détail d'un produit par slug |

### Authentification

| Méthode | Endpoint             | Auth | Description    |
| ------- | -------------------- | ---- | -------------- |
| POST    | `/api/auth/register` | Non  | Inscription    |
| POST    | `/api/auth/login`    | Non  | Connexion      |
| GET     | `/api/auth/profile`  | Oui  | Profil courant |
| PUT     | `/api/auth/profile`  | Oui  | Édition profil |

**Corps de requête `POST /api/auth/register`** :

```json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean.dupont@email.com",
  "password": "MotDePasseFort2026",
  "phone": "0612345678"
}
```

**Corps de requête `POST /api/auth/login`** :

```json
{
  "email": "jean.dupont@email.com",
  "password": "MotDePasseFort2026"
}
```

**Réponse `POST /api/auth/login`** :

```json
{
  "message": "Connexion réussie",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "firstName": "Jean",
    "lastName": "Dupont",
    "email": "jean.dupont@email.com",
    "phone": "0612345678",
    "role": "client"
  }
}
```

### Commandes

| Méthode | Endpoint                | Auth      | Description                  |
| ------- | ----------------------- | --------- | ---------------------------- |
| POST    | `/api/orders`           | Oui (JWT) | Création d'une commande      |
| GET     | `/api/orders/my-orders` | Oui (JWT) | Historique du client courant |
| GET     | `/api/orders/:id`       | Oui (JWT) | Détail d'une commande        |
| GET     | `/api/orders`           | Admin     | Liste de toutes les commandes |
| GET     | `/api/orders/stats`     | Admin     | Statistiques des commandes   |
| PUT     | `/api/orders/:id/status`| Admin     | Mise à jour du statut        |

### Avis clients (MongoDB)

| Méthode | Endpoint                          | Auth      | Description                      |
| ------- | --------------------------------- | --------- | -------------------------------- |
| POST    | `/api/reviews`                    | Oui (JWT) | Dépose un avis                   |
| GET     | `/api/reviews/product/:productId` | Non       | Liste les avis d'un produit      |
| GET     | `/api/reviews/stats`              | Non       | Statistiques (moyennes, comptes) |
| DELETE  | `/api/reviews/:id`                | Oui (JWT) | Suppression d'un avis            |
| GET     | `/api/reviews`                    | Admin     | Liste de tous les avis           |

---

## BASE DE DONNÉES

### MySQL — Tables

**users**

| Champ      | Type                         | Description     |
| ---------- | ---------------------------- | --------------- |
| id         | INT PK AUTO_INCREMENT        |                 |
| first_name | VARCHAR(100) NOT NULL        |                 |
| last_name  | VARCHAR(100) NOT NULL        |                 |
| email      | VARCHAR(150) NOT NULL UNIQUE |                 |
| password   | VARCHAR(255) NOT NULL        | Haché bcrypt    |
| phone      | VARCHAR(20)                  |                 |
| role       | ENUM('client', 'admin')      | Défaut `client` |
| created_at | TIMESTAMP                    |                 |
| updated_at | TIMESTAMP                    |                 |

**categories**

| Champ         | Type                         |
| ------------- | ---------------------------- |
| id            | INT PK                       |
| name          | VARCHAR(100) NOT NULL UNIQUE |
| slug          | VARCHAR(100) NOT NULL UNIQUE |
| description   | TEXT                         |
| image_url     | VARCHAR(255)                 |
| display_order | INT DEFAULT 0                |

**products**

| Champ       | Type                              |
| ----------- | --------------------------------- |
| id          | INT PK                            |
| category_id | INT NOT NULL FK -> categories(id) |
| name        | VARCHAR(200) NOT NULL             |
| slug        | VARCHAR(200) NOT NULL UNIQUE      |
| description | TEXT                              |
| base_price  | DECIMAL(10, 2) NOT NULL           |
| image_url   | VARCHAR(255)                      |
| is_featured | BOOLEAN                           |
| is_active   | BOOLEAN                           |

**variants**

| Champ          | Type                                              |
| -------------- | ------------------------------------------------- |
| id             | INT PK                                            |
| product_id     | INT NOT NULL FK -> products(id) ON DELETE CASCADE |
| size           | VARCHAR(10) NOT NULL                              |
| color          | VARCHAR(50) NOT NULL                              |
| stock_quantity | INT NOT NULL DEFAULT 0, CHECK >= 0                |
| price_modifier | DECIMAL(10, 2) DEFAULT 0                          |
| sku            | VARCHAR(100) UNIQUE                               |

Contrainte : `UNIQUE (product_id, size, color)`.

**orders**

| Champ                | Type                                                              |
| -------------------- | ----------------------------------------------------------------- |
| id                   | INT PK                                                            |
| user_id              | INT NOT NULL FK -> users(id) ON DELETE CASCADE                    |
| order_number         | VARCHAR(50) NOT NULL UNIQUE                                       |
| total_amount         | DECIMAL(10, 2) NOT NULL                                           |
| status               | ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') |
| shipping_address     | TEXT NOT NULL                                                     |
| shipping_city        | VARCHAR(100) NOT NULL                                             |
| shipping_postal_code | VARCHAR(20) NOT NULL                                              |
| shipping_country     | VARCHAR(100) DEFAULT 'France'                                     |
| payment_method       | VARCHAR(50)                                                       |
| payment_status       | ENUM('pending', 'completed', 'failed')                            |
| notes                | TEXT                                                              |

**order_items**

| Champ        | Type                                               |
| ------------ | -------------------------------------------------- |
| id           | INT PK                                             |
| order_id     | INT NOT NULL FK -> orders(id) ON DELETE CASCADE    |
| variant_id   | INT NOT NULL FK -> variants(id) ON DELETE RESTRICT |
| product_name | VARCHAR(200) NOT NULL                              |
| size         | VARCHAR(10) NOT NULL                               |
| color        | VARCHAR(50) NOT NULL                               |
| quantity     | INT NOT NULL, CHECK > 0                            |
| unit_price   | DECIMAL(10, 2) NOT NULL                            |
| subtotal     | DECIMAL(10, 2) NOT NULL                            |

### MongoDB — Collection `reviews`

```javascript
{
  productId: Number (indexé),
  userId: Number,
  userName: String,
  rating: Number (1-5),
  comment: String (max 1000 caractères),
  verified: Boolean,
  createdAt: Date
}
```

Index composé : `{ productId: 1, createdAt: -1 }` pour lister les avis d'un produit triés du plus récent au plus ancien.

---

## SÉCURITÉ

### Authentification JWT

- Génération de token à la connexion (`AuthController.login`)
- Durée : 24 heures (`expiresIn: "24h"`)
- Stockage côté client : `localStorage`
- Vérification par `authMiddleware.js` sur toutes les routes protégées
- Format d'envoi : `Authorization: Bearer <token>`

### Mots de passe

- Hachage bcrypt avec salt rounds 10 (fonction `hashPassword` de `utils/passwordHasher.js`, appelée par `UserModel.create`)
- Comparaison en temps constant via `bcrypt.compare` (`UserModel.comparePassword`)
- Aucun stockage en clair
- Validation côté serveur : champs obligatoires, longueur minimale 8 caractères, format d'email (`isValidEmail`)

### Requêtes SQL

- Requêtes préparées systématiques (`?` + tableau de valeurs) via `mysql2/promise`
- Aucune concaténation de valeur utilisateur dans une chaîne SQL

### Divers

- Anti-énumération de comptes : même message d'erreur pour email inconnu et mot de passe incorrect
- Codes HTTP sémantiques : 400 (validation), 401 (non authentifié), 403 (non autorisé), 409 (conflit), 500 (erreur serveur)
- Variables sensibles dans `.env` (listé dans `.gitignore`)
- CORS ouvert en développement (`app.use(cors())`) ; à restreindre au domaine front-end en production
- Intercepteur Axios : sur une réponse 401 (token expiré ou invalide), le token est supprimé et l'utilisateur est redirigé vers `/login`
- Protection XSS naturelle par échappement JSX de React
- Pas de CSRF possible sur l'API (token en header, pas en cookie)

---

## TESTS

Tests unitaires Jest sur les fonctions utilitaires du back-end (validation d'email, hachage bcrypt, calcul du total de commande). Ces fonctions sont celles réellement utilisées par l'application.

```bash
cd backend
npm test
```

Résultat attendu : 3 suites, 8 tests réussis.

Les tests d'intégration des routes (Supertest) et les tests de composants React (React Testing Library) sont prévus en évolution.

---

## DESIGN

### Maquettes Figma

Conception préalable au développement : **13 maquettes** (7 Desktop + 6 Mobile) et un prototype interactif reliant les frames.

- Fichier Figma Desktop : https://www.figma.com/design/uJGLmdW8LmDR1jCmllK5VK/Untitled?node-id=0-1
- Fichier Figma Mobile : https://www.figma.com/design/uJGLmdW8LmDR1jCmllK5VK/Untitled?node-id=37-295
- Documentation : [`documentation/figma/maquettes.md`](documentation/figma/maquettes.md)

Formats standards : Desktop 1440 × 900 px, Mobile portrait 390 × 844 px (iPhone 13/14).

Les maquettes locales sont dans `documentation/figma/maquettes/` (7 Desktop + 6 Mobile) et les captures du prototype dans `documentation/figma/prototype/`.

### Charte graphique

**Palette** :

- Bleu marine : `#00497c` (header, boutons secondaires)
- Bleu clair : `#0074c7` (hero, boutons primaires)
- Noir : `#000000` (texte, prix)
- Blanc : `#FFFFFF` (fond, texte sur fond sombre)
- Or : `#D4AF37` (badges "Recommandé")
- Gris clair : `#f8f9fa` (fond neutre)

**Typographie** : sans-serif système (via Bootstrap), tailles responsive.

### Responsive design

Approche mobile-first, breakpoints Bootstrap :

- xs (< 576 px) : mobile portrait, cartes empilées
- sm (>= 576 px) : mobile paysage, 2 cartes par ligne
- md (>= 768 px) : tablette, 3 cartes par ligne
- lg (>= 992 px) : desktop, 4 cartes par ligne

---

## COMPÉTENCES DWWM

Ce projet couvre les 8 compétences du référentiel DWWM (RNCP 37674).

### CCP 1 — Front-end sécurisé

1. **Installer et configurer son environnement de travail** — Node.js, npm, VS Code, Git.
2. **Maquetter des interfaces utilisateur** — Figma (13 écrans, prototype interactif).
3. **Réaliser des interfaces utilisateur statiques** — HTML5 sémantique, CSS3, Bootstrap 5, composants React.
4. **Développer la partie dynamique** — hooks React (`useState`, `useEffect`, `useContext`), Context API, React Router, appels Axios.

### CCP 2 — Back-end sécurisé

5. **Mettre en place une base de données relationnelle** — MCD / MLD / MPD (démarche Merise), 6 tables MySQL, contraintes d'intégrité, index.
6. **Développer des composants d'accès aux données SQL et NoSQL** — `mysql2/promise` (requêtes préparées), Mongoose (schéma `Review` + agrégation `$group`).
7. **Développer des composants métier côté serveur** — Architecture MVC, API REST, transaction SQL atomique (`OrderModel.create`), authentification JWT + bcrypt, middleware d'authentification.
8. **Documenter le déploiement d'une application** — Conteneurisation Docker Compose (4 services : nginx + node + mysql + mongodb), Dockerfiles multi-stage, healthchecks sur les 4 services, procédure de lancement en une commande (`docker compose up -d`), README complet, script SQL versionné, configuration `.env` documentée.

---

## AUTEUR

**Fabrice Manho** — Titre Professionnel Développeur Web et Web Mobile
CEF — Centre Européen de Formation — Promotion Avril 2025 - 2026

---

## LICENCE

Projet pédagogique - CEF 2026.
Images : Pexels.com, Unsplash.com.
