# Maquettes Figma — Prestige Gentlemen

Documentation complète des **13 maquettes Figma** (7 Desktop + 6 Mobile) et du **prototype interactif** conçus en amont du développement React.

---

## Accès au fichier Figma en ligne

Les maquettes interactives sont accessibles publiquement sur Figma :

- **Vue Desktop** (1440 × 900 px) : https://www.figma.com/design/uJGLmdW8LmDR1jCmllK5VK/Untitled?node-id=0-1
- **Vue Mobile** (390 × 844 px, iPhone 13/14) : https://www.figma.com/design/uJGLmdW8LmDR1jCmllK5VK/Untitled?node-id=37-295

Pour expérimenter le prototype interactif (navigation entre écrans via clics) :
1. Ouvrir l'une des URLs ci-dessus
2. Sélectionner une frame (ex. Accueil Desktop)
3. Cliquer sur le bouton **« Présenter »** ▷ en haut à droite
4. Naviguer dans le prototype comme dans un vrai site

---

## Charte graphique appliquée

| Élément | Valeur |
|---|---|
| Couleur principale | Bleu marine `#1E3A5F` / `#00497c` (header, footer) |
| Couleur d'accent | Doré `#C9A961` (badges « Recommandé », filets) |
| Couleur secondaire | Bleu vif `#0074c7` (titres hero, boutons CTA) |
| Fond principal | Blanc `#FFFFFF` |
| Texte principal | Quasi-noir `#111827` |
| Typographie titres | Georgia (style serif élégant) |
| Typographie corps | Inter / Sans-serif moderne |

---

## Les 7 maquettes Desktop (1440 × 900 px)

### 1. Accueil — `maquette-desktop-accueil.png`

Page d'entrée du site. Hero avec dégradé multi-stop sombre vers transparent superposé à une photo de costume, titre « Prestige Gentlemen » en bleu vif, accroche « L'élégance pour votre jour parfait », bouton CTA « Découvrir la collection ». Section « Produits mis en avant » avec 3 cartes produits.

![Maquette Accueil Desktop](maquettes/maquette-desktop-accueil.png)

### 2. Produits / Catalogue — `maquette-desktop-produits.png`

Page « Notre Collection » listant 8 produits avec filtre de catégorie en haut, cartes produits en grille 4 colonnes, badges « Recommandé » en doré sur les produits mis en avant, notes étoiles et nombre d'avis.

![Maquette Produits Desktop](maquettes/maquette-desktop-produits.png)

### 3. Détail produit — `maquette-desktop-detail-produit.png`

Vue détaillée d'un produit avec image grande à gauche, sélecteurs de taille et couleur à droite, indicateur de stock disponible, quantité, bouton « Ajouter au panier », section avis clients.

![Maquette Détail produit Desktop](maquettes/maquette-desktop-detail-produit.png)

### 4. Panier — `maquette-desktop-panier.png`

Tableau récapitulatif des articles avec colonnes Produit / Taille / Couleur / Prix / Quantité / Total. Bloc « Récapitulatif » à droite, formulaire d'informations de livraison, bouton « Valider la commande ».

![Maquette Panier Desktop](maquettes/maquette-desktop-panier.png)

### 5. Panier vide — `maquette-desktop-panier-vide.png`

État vide du panier avec message d'invitation à parcourir le catalogue et bouton retour vers la page Produits.

![Maquette Panier vide Desktop](maquettes/maquette-desktop-panier-vide.png)

### 6. Connexion — `maquette-desktop-connexion.png`

Formulaire de connexion centré avec champs email + mot de passe, bouton « Se connecter », lien « Pas encore de compte ? » vers la page Inscription. Message d'erreur générique si identifiants invalides (anti-énumération).

![Maquette Connexion Desktop](maquettes/maquette-desktop-connexion.png)

### 7. Inscription — `maquette-desktop-inscription.png`

Formulaire d'inscription avec prénom, nom, email, téléphone, mot de passe, confirmation. Validations côté client + côté serveur. Bouton « Créer mon compte ».

![Maquette Inscription Desktop](maquettes/maquette-desktop-inscription.png)

---

## Les 6 maquettes Mobile (390 × 844 px — iPhone 13/14)

Adaptation responsive des écrans Desktop. Le menu de navigation est transformé en bouton hamburger (pattern `navbar-toggler` Bootstrap 5), la grille produits passe à une colonne (`col-12`), les formulaires s'étirent sur la largeur.

### 1. Accueil Mobile — `maquette-mobile-accueil.png`

![Maquette Accueil Mobile](maquettes/maquette-mobile-accueil.png)

### 2. Produits Mobile — `maquette-mobile-produits.png`

![Maquette Produits Mobile](maquettes/maquette-mobile-produits.png)

### 3. Détail produit Mobile — `maquette-mobile-detail-produit.png`

![Maquette Détail produit Mobile](maquettes/maquette-mobile-detail-produit.png)

### 4. Panier Mobile — `maquette-mobile-panier.png`

![Maquette Panier Mobile](maquettes/maquette-mobile-panier.png)

### 5. Connexion Mobile — `maquette-mobile-connexion.png`

![Maquette Connexion Mobile](maquettes/maquette-mobile-connexion.png)

### 6. Inscription Mobile — `maquette-mobile-inscription.png`

![Maquette Inscription Mobile](maquettes/maquette-mobile-inscription.png)

---

## Prototype interactif Figma

Au-delà des maquettes statiques, **toutes les frames ont été reliées entre elles par des flèches de liaison** dans Figma (onglet Prototype). Chaque bouton ou élément cliquable (logo, lien navigation, CTA, cartes produits, boutons d'action, liens d'inscription/connexion) déclenche une navigation vers la frame de destination en mode « Présenter ».

### Captures du prototype Desktop

**Vue Design Desktop — les flèches de liaison** (`prototype/prototype-desktop-1.png`)

Vue d'ensemble des 4 frames principales (Accueil, Produits, Détail produit, Panier) avec les flèches bleues du prototype qui matérialisent toutes les interactions cliquables.

![Prototype Desktop Vue Design](prototype/prototype-desktop-1.png)

**Mode Présenter Desktop — Accueil** (`prototype/prototype-desktop-2.png`)

Le prototype en cours d'exécution dans une fenêtre dédiée. L'utilisateur peut cliquer sur les boutons et liens pour naviguer entre les écrans, comme sur un vrai site.

![Prototype Desktop Mode Présenter](prototype/prototype-desktop-2.png)

### Captures du prototype Mobile

**Vue Design Mobile — les flèches de liaison** (`prototype/prototype-mobile-1.png`)

Vue d'ensemble des 4 frames Mobile reliées par les flèches bleues du prototype. Le panneau « Prototype settings » est configuré sur iPhone 14 avec fond Midnight.

![Prototype Mobile Vue Design](prototype/prototype-mobile-1.png)

**Mode Présenter Mobile — iPhone 14** (`prototype/prototype-mobile-2.png`)

Le prototype Mobile rendu dans un cadre iPhone 14 réaliste, fond Midnight. Permet de juger l'ergonomie et la lisibilité sur petit écran avant le développement React responsive.

![Prototype Mobile Mode Présenter](prototype/prototype-mobile-2.png)

### Liaisons configurées dans le prototype

| Source | Élément cliquable | Destination |
|---|---|---|
| Accueil | Bouton « Découvrir la collection » | Produits |
| Accueil | Carte produit « Voir détails » | Détail produit |
| Produits | Carte produit « Voir détails » | Détail produit |
| Détail produit | Bouton « Ajouter au panier » | Panier |
| Panier | Bouton « Valider la commande » | Connexion (si non authentifié) |
| Connexion | Lien « Pas encore de compte ? » | Inscription |
| Header (toutes pages) | Logo et liens de navigation | Page correspondante |

---

## Captures supplémentaires — Interface Figma

Pour attester du travail de conception dans Figma (panneau Layers, structure des frames, charte graphique appliquée), trois captures de l'interface Figma sont disponibles :

- `prototype/figma-interface-desktop-1.png` — Pages Desktop Panier, Connexion, Inscription
- `prototype/figma-interface-desktop-2.png` — Pages Desktop Accueil, Produits, Détail produit
- `prototype/figma-interface-mobile.png` — Vue d'ensemble des 6 frames Mobile

---

## Cohérence maquettes / site livré

Le site React développé respecte fidèlement les maquettes Figma sur l'ensemble des points suivants :

- ✓ **Charte graphique** : palette bleu marine + or + blanc tenue sur toutes les pages
- ✓ **Typographie** : hiérarchie et tailles respectées
- ✓ **Layout responsive** : grille Bootstrap 5 adaptée Desktop/Tablet/Mobile
- ✓ **Hero avec dégradé multi-stop** : implémenté en CSS-in-JS (voir `frontend/src/pages/HomePage.js`)
- ✓ **Tunnel d'achat** : Accueil → Produits → Détail → Panier → Connexion → Validation
- ✓ **Affichage conditionnel Header** : selon présence du token JWT en localStorage
- ✓ **États vides** : panier vide, recherche sans résultat, etc.

---

*Documentation rédigée le 23 mai 2026 — MANHO Fabrice — Projet de fin de formation DWWM 2025-2026 (CEF).*
