# UX / Design — Ganesha Battleship

## Direction visuelle
- Thème **naval / bataille navale** sur fond océan animé.
- Ambiance sombre-bleue avec accents blancs, jaune et rouge pour les états de jeu.
- Design fait main (assets SVG dédiés) : conserver le style existant, éviter d'introduire une autre charte.

## Palette & ambiance
- Fond principal : dégradé vertical animé `#00B0FF` -> `#033048` (animation `gradientShift`, 6s).
- Texte principal : blanc / noir selon contexte ; fond sombre océan.
- Accent action/boutons : bleu profond `#03425E` (bouton primaire), bordure blanche, rayon `2rem`.
- Accent secondaire (toggle orientation) : `#018FD0` (actif/hover `#03425E`).
- Accent victoire/repère : jaune `#FFE100`.
- Accent danger/défaite/navire : rouge `#FF0000` / `red`.
- Grille : cellules 30x30px, bordure blanche ; en-têtes de coordonnées en blanc translucide.

## Typographie & UI
- Police : **ABeeZee** (Google Fonts).
- Icônes : **Bootstrap Icons** (CDN).
- Layout/utilitaires : **Bootstrap 5** (CDN) pour la grille responsive et les boutons.
- Boutons arrondis (`border-radius: 2rem`), bordure blanche, léger scale au hover/active.

## Assets (dans `public/img/`)
- `logo_battlefield.svg` : logo affiché dans le header.
- `target_warship.svg` : cible animée sur l'écran d'accueil.
- `icon_ship.svg` : visuel de navire (découpé sur les cellules via `background-size/position` + `--ship-size`).
- `icon_star.svg` : icône victoire.
- `icon_plus.svg` : icône défaite.
- `battleship.svg` / `favicon.ico` : favicons.

## Écrans & parcours
1. **Accueil (`/welcome`)**
   - Logo + cible animée (flou/focus + scale en boucle).
   - Actions : `Play` (vers placement) et `Help`.

2. **Instructions (`/instruction`)**
   - Rappel des règles Battleship (objectif, flotte, déroulé, hit/miss, victoire/défaite).
   - Action : `New` (vers placement).

3. **Placement des navires (`/ship-placement`)**
   - Grille 10x10 cliquable.
   - Choix d'orientation horizontal/vertical (toggle avec icône navire).
   - Placement séquentiel des 5 navires, message d'erreur si placement invalide.
   - Actions : `Ready` (démarre la partie, désactivé tant que tous les navires ne sont pas placés) / `Reset`.
   - Navires affichés directement sur la grille (SVG ship découpé par segments).

4. **Partie (`/game`)**
   - Deux grilles côte à côte :
     - **Grid to play / Computer** : cliquable, affiche les tirs du joueur (hit/miss) et les navires coulés révélés.
     - **Your Grid / Human** : non cliquable, affiche les navires du joueur et les tirs de l'ordinateur.
   - Bandeau de message (hit/miss, tir ordinateur).
   - Liste des navires par camp avec état `hits/size` et mention `(Sunk!)`.
   - Action : `Stop` (retour accueil).

5. **Fin de partie**
   - Victoire : "Well done! You win!" + étoile jaune.
   - Défaite : "Sorry! You loose!" + icône plus rouge.
   - Action : `Restart` (retour accueil).

## Composants visuels clés
- **Grille (`app-grid`)** : rendu 10x10 avec en-têtes 1-10, gestion classes `ship-start/middle/end`, `horizontal/vertical`, `hit` (miss). Le SVG navire est étiré sur la longueur du navire pour un rendu continu.
- **Message bar** : panneau translucide pour le feedback de tir.
- **Ship status list** : nom du navire + compteur de touches.

## Responsive / comportement
- Layout basé sur Bootstrap (`container`, `row`, `col`) pour placer les deux grilles.
- Grille à taille fixe de cellule (30px) ; prévoir un scroll/empilement naturel sur petits écrans.
- Les animations sont décoratives (fond océan, cible accueil) et ne bloquent pas le gameplay.

## À préserver
- L'identité "Ganesha Battleship" (logo, palette océan, icônes SVG, ABeeZee).
- La lisibilité immédiate des états : navire placé, touché, manqué, coulé, victoire/défaite.
- Le flux simple : accueil -> placement -> jeu -> fin.
