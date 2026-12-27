# Archives Secrètes — Enquêtes Histoire & Science

**Archives Secrètes** est une application web progressive (**PWA**) mobile-first d'enquêtes historiques et scientifiques, jouable hors-ligne et installable directement sur **iPhone** et **Android**.

🔗 **Jouer en ligne :** https://ovarloud.github.io/archives-secretes/

## Concept

Inspiré des meilleurs jeux de déduction (*The Case of the Golden Idol*, *Murdle*, *Ace Attorney*, *Return of the Obra Dinn*), le jeu combine :
- un **bureau des indices** (documents, rapports de laboratoire, cartes, chronologies, pièces à conviction) avec épinglage des faits clés ;
- des **interrogatoires et confrontations** pour opposer une preuve à une affirmation et briser les alibis (« CONTRADICTION ! ») ;
- un **tableau d'intrigue à fils rouges** et une **grille de déduction** interactive ;
- une **aide progressive** sur 3 niveaux (pour ne jamais rester bloquée) ;
- une fiche **« Le Vrai dans l'Histoire & la Science »** à la fin de chaque enquête ;
- des **profils locaux** (100 % stockés sur l'appareil, aucun compte requis) et une carte de **partage sans spoiler**.

## Les 9 Enquêtes (3 univers × 3 niveaux)

### L'Académie des Alchimistes *(ambiance grimoires & sortilèges)*
1. **A-01 · Apprentie** — *Qui a saboté l'Élixir d'Or ?* (chimie, acides & eau régale)
2. **A-02 · Détective** — *Le Vol du Grimoire des Étoiles* (astronomie, phases lunaires & Galilée)
3. **A-03 · Maître** — *Pourquoi la Cité d'Émeraude a-t-elle décliné ?* (épidémiologie, pH acide & saturnisme)

### Secteur 83 : Labo de Montclair *(ambiance labo secret années 80)*
4. **S-01 · Apprentie** — *Qui a saboté le Réacteur Magnétique ?* (électromagnétisme & cage de Faraday)
5. **S-02 · Détective** — *Le Signal Fantôme de l'Automne 85* (acoustique ENF 50/60 Hz & chiffre de César)
6. **S-03 · Maître** — *Pourquoi Montclair se vide-t-elle ?* (hydrogéologie, biais d'échantillonnage & TCE)

### Opération Monnaie Royale *(ambiance braquage & stratagème)*
7. **M-01 · Apprentie** — *Qui a saboté les billets du Professeur ?* (papier coton, azurants & lampe UV)
8. **M-02 · Détective** — *L'Énigme du Coffre Submergé* (pression hydrostatique & principe de Pascal)
9. **M-03 · Maître** — *La Chute de la Cité Marchande de Valdor* (Archimède, masse volumique & loi de Gresham)

## Installer sur son téléphone

### iPhone / iPad (Safari)
1. Ouvre https://ovarloud.github.io/archives-secretes/ dans **Safari**.
2. Touche le bouton **Partager** (carré avec une flèche vers le haut).
3. Choisis **Sur l'écran d'accueil**, puis **Ajouter**.

### Android (Chrome)
1. Ouvre https://ovarloud.github.io/archives-secretes/ dans **Chrome**.
2. Touche le menu **⋮** (ou le bouton **Installer** dans l'application).
3. Sélectionne **Installer l'application** / **Ajouter à l'écran d'accueil**.

## Développement local

```bash
npm install
npm test        # Vérifie la cohérence logique des 9 enquêtes et du moteur de jeu
npm run dev     # Lance le serveur de développement
npm run build   # Compile TypeScript et génère le bundle PWA dans dist/
```
