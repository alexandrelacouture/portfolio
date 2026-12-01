# Alexandre Lacouture — e-Portfolio (CAM L3 FISA)

Thème : une descente dans un royaume souterrain (ambiance metroidvania). Un écran titre avec menu,
puis six zones — une par onglet de la grille CAM (Welcome, Projects, Career, Mobility, Passions,
Civic Engagement) — chacune avec sa couleur, son décor en parallaxe et son titre de zone.
Touche M : la carte. Tout en bas, un mur se brise en trois coups.

## Remplir le contenu
Tout le texte est dans **`data/portfolio.json`**. Toute valeur qui commence par `TODO:` s'affiche
comme une inscription dorée « Unwritten », est comptée en bas de page (« Draft: N items to complete »),
dans le menu et sur la carte. Le bouton disparaît quand le compteur arrive à zéro.
**Objectif : zéro avant le jeudi 3 décembre 2026, 18 h.**

- Photos : `assets/photos/`, puis le chemin dans le champ `photo` / `src`.
- Documents : `cv-en.pdf`, `cv-fr.pdf`, `cover-letter-en.pdf`, `lettre-fr.pdf`, `job-ad.pdf` dans `assets/docs/`.
- Vidéo du pitch : lien Google Drive partagé « Tous les utilisateurs disposant du lien », dans `welcome.pitch.video`.

## Deux langues (EN / FR)
L'anglais est la version notée et la langue par défaut. La liste déroulante **EN ▾** en haut à droite
bascule le site en français ; le choix est mémorisé dans le navigateur, et `?lang=fr` ouvre directement
la version française.

- `data/portfolio.json` : le contenu anglais, la **source** (c'est lui que compte le brouillon).
- `data/portfolio.fr.json` : seulement les traductions, avec la même structure. Un texte absent ou vide ici
  s'affiche en anglais ; un texte encore `TODO:` en anglais reste à écrire, même en français.
- `documents` est remplacé en entier en français (CV FR et lettre FR en premier).
- Les libellés de l'interface (Map/Carte, Unwritten/Non écrit…) sont dans `I18N` en haut de `js/main.js`.

## Mode clair (palais d'ivoire)
L'interrupteur **Dark | Light** (Sombre | Clair en français), à côté de la liste des langues, passe le site en mode clair :
pierre ivoire, ornements dorés, encre gris-violet. Le mode sombre reste le mode par défaut ; le choix est mémorisé.
Toutes les couleurs du mode clair sont dans `css/style.css` (bloc `html[data-theme="light"]`) ; les teintes
claires de chaque zone sont dans `ZONES` (`lz1`, `lz2`, `lglow`) en haut de `js/main.js`.

## Lancer en local
    python3 -m http.server 8000   # puis http://localhost:8000

## Avant le rendu (grille CAM)
- [ ] Compteur « Draft » à zéro (anglais).
- [ ] Version FR relue (`data/portfolio.fr.json`).
- [ ] Career : offre réelle + CV + lettre adaptés, EN et FR ; LinkedIn à jour ; deux entretiens My Job Glasses.
- [ ] Mobility : trois projets (destination, raisons, lien avec l'employeur).
- [ ] Ses propres photos, la première personne, la même proposition de valeur partout.
- [ ] Chaque lien testé depuis un autre appareil.

## Déploiement (GitHub Pages)
Pousser le dépôt, Settings → Pages → branche `main`, dossier `/ (root)`.
