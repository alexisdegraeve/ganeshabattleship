# Ganesha Battleship

## Aperçu
- Jeu de **combat naval (Battleship)** en solo contre l'ordinateur.
- Le joueur place ses 5 navires sur une grille 10x10, puis attaque la grille ennemie tour par tour.
- Design réalisé par l'auteur du projet : conserver l'identité visuelle existante (voir `ux.md`).

## Stack & contraintes
- **100 % frontend** : Angular 21 (standalone, sans NgModules), TypeScript strict, SCSS.
- Pas d'Angular Material. UI basée sur Bootstrap 5 (CDN) + Bootstrap Icons (CDN) + styles SCSS du projet.
- Police : ABeeZee (Google Fonts, chargée dans `src/index.html`).
- État de partie en mémoire uniquement (la grille/les navires du joueur sont transmis via `history.state` lors de la navigation). Pas de backend, pas de persistance.
- Garder le code court, lisible et cohérent avec la structure existante.

## Structure du projet
- `src/app/` : shell applicatif (`App`, routes, config).
- `src/welcome/` : écran d'accueil (Play / Help).
- `src/instruction/` : règles du jeu.
- `src/ship-placement/` : placement manuel des navires du joueur.
- `src/game/` : partie en cours (tour par tour joueur vs ordinateur) + écrans de fin.
- `src/grid/` : composant grille réutilisable (affichage, hits/misses, rendu des navires).
- `src/header/` : en-tête avec logo.
- `src/services/game.ts` : logique de grille/placement/génération aléatoire (`GameService`).
- `src/models/batteship.ts` : interfaces `Ship` / `ShipStatus` (nom de fichier historique conservé).
- `public/img/` : assets SVG/PNG (logo, cible, icônes navire/étoile/plus).

## Règles du jeu (Battleship)
- Grille : **10 x 10**.
- Flotte (5 navires) :
  - Aircraft Carrier (5 cases)
  - Battleship (4 cases)
  - Cruiser (3 cases)
  - Submarine (3 cases)
  - Destroyer (2 cases)
- Placement joueur : clic sur la grille, orientation horizontal/vertical, pas de chevauchement ni de sortie de grille.
- L'ordinateur place sa flotte aléatoirement.
- Tour par tour : le joueur clique une case ennemie ; le résultat est `Hit!` ou `Miss!`. L'ordinateur joue ensuite.
- IA ordinateur : tir aléatoire, avec file de cases adjacentes à cibler après un hit (hunt/target simple).
- Un navire est coulé quand toutes ses cases sont touchées.
- Victoire : tous les navires ennemis coulés. Défaite : tous les navires du joueur coulés.

## Conventions code
- Composants standalone Angular, fichiers séparés `*.ts` / `*.html` / `*.scss`.
- Sélecteur préfixe `app-` (voir `angular.json`).
- Utiliser les control flow templates Angular (`@if`, `@for`) comme dans le code existant.
- Préférer des ajouts simples et ciblés ; ne pas introduire de sur-architecture.
- Ne pas renommer/migrer massivement les fichiers existants sans raison (ex. `batteship.ts`, suffixes de classes).

## Commandes
Lancer depuis le dossier du projet Angular (`ganeshabattleship/ganeshabattleship`) :
- `npm install` : installer les dépendances.
- `npm start` (ou `ng serve`) : serveur de dev sur `http://localhost:4200/`.
- `npm run build` : build de production (sortie `dist/`).
- `npm test` : tests unitaires (Vitest via `@angular/build:unit-test`).

## Vérifications minimales
- `npm run build` doit passer.
- `npm test` doit passer.
- Vérifier manuellement le flux principal : accueil -> placement des 5 navires -> partie -> victoire/défaite -> restart.
