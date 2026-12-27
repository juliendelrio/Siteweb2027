# Julien Del Rio, Design System

Design system personnel de **Julien Del Rio**, consultant IA chez Numih France (Toulouse). Il sert au site personnel et aux supports qui en découlent.

Direction : des panneaux blancs arrondis sur un fond gris bleuté, une seule police, un seul accent bleu gris. Clair, calme, facile à lire.

## Source

- Maquette de référence, validée le 26 décembre 2026 : [33. Bleu gris](https://claude.ai/artifact/UgqXmsSGf8zcVbk3BK45fR#artboard-declinaisons/BleuGris.dc.html). En cas de doute, elle a raison.
- Les autres pages (billet, liste, CV, contact, 404, mentions légales) sont sur la page [33. Site complet](https://claude.ai/artifact/UgqXmsSGf8zcVbk3BK45fR#page-site33).
- La page complète est reproduite dans `components/PageAccueil/preview.html`.
- L’ancien site est documenté comme archive dans `site-actuel.md` : ne pas en reprendre les couleurs, le logo ni les mises en page.

## Contenu et voix

- **Première personne**, calme, technique, sans jargon marketing.
- **Français par défaut**, anglais possible pour le CV et les réseaux.
- **Vouvoiement** dans les contextes pros, **tutoiement** acceptable dans les billets tech décontractés.
- **Pas de superlatifs** : « révolutionnaire », « incroyable » et « game-changer » sont bannis.
- **Direct et précis** : « Consultant IA, Numih France » plutôt que « Passionné de tech et d’innovation ».
- **Casse de phrase partout**, boutons compris. Pas de capitales espacées ni de numéros de section.
- **Dates en toutes lettres** : « 20 novembre 2025 », « Août 2026 à aujourd’hui ».
- **Ponctuation française** : espace insécable avant `:` `;` `?` `!`, apostrophe typographique `’`.
- **Pas de tiret cadratin**, pas d’emoji dans l’interface.

| Préférer | Éviter |
|---|---|
| « Au menu » | « Découvrez » |
| « Billets » | « Articles » (sauf dans la navigation) |
| « Retour d’expérience » | « Use case » |

### Accroche

- Pour les réseaux sociaux : **« Intelligence artificielle et souveraineté »**. L’écrire telle quelle, sans abréger en « IA ».
- Sur une bannière, elle est le texte principal, sur deux lignes : « Intelligence artificielle » puis « et souveraineté ».
- Sous le nom (titre LinkedIn, CV), la faire précéder du métier : « Consultant IA · Intelligence artificielle et souveraineté ».

## Couleurs

- Poser la page sur `bg` et chaque section sur un `panel` blanc.
- Écrire en `ink`. Garder `ink-2` pour les dates et les périodes.
- `accent` est la seule couleur : liens, bouton principal, frise, bandeau réseaux. Ne pas en ajouter une autre.
- `accent-2` sert au survol des liens, `accent-tint` au bouton secondaire.
- Tous ces couples texte et fond dépassent 4,5:1.
- Le système ne définit pas de couleurs d’état (succès, erreur) ni de thème sombre.

## Typographie

- **Archivo** en 400, 500, 600 et 700, depuis Google Fonts. Pas d’italique.
- Seule exception : le code, dans la police à chasse fixe du système (`font-mono`). Aucun fichier de police à charger.
- Texte en `text-body` (18px, interligne 1.6), introduction en `lead` (21px), dates en `post-date` (16px).
- Titres en 700 : `h1` de 40 à 62px avec `text-h1`, `heading-2` (38px), `heading-band` (30px) dans le bandeau.
- `post-title` (21px), `job-title` (22px) et `year` (34px), en 700 aussi.
- Article à partir de 1100px : `heading-post` (48px), `heading-prose-2` (32px), `heading-prose-3` (24px) et `text-article` (20px).
- Article sous 1100px : 44, 30, 22 et 18px.
- 500 pour les boutons, 600 pour le nom dans la barre du haut.

## Formes et mise en page

- Rayons : `r-panel` 28px, `r-photo` 24px, `r-image` 16px, `r-button` 8px.
- **Aucune ombre**, aucun filet, aucune bordure. Les surfaces se séparent par la couleur de fond.
- Largeur maximale `content` (1280px), marges `gutter` de 24 à 80px.
- 24px entre deux panneaux, padding `panel-pad` de 24 à 44px.
- Texte aligné à gauche.
- Texte long : colonne `measure` de 640px, puis `measure-large` de 720px à partir de 1100px. Environ 80 caractères par ligne.
- Point de rupture de page : **768px**. En dessous, les tailles mobiles s’appliquent. Les articles en ont un second, à **1100px**.
- La frise et les billets suivent la largeur de leur panneau : trois colonnes à partir de 720px utiles, soit une page d’environ 890px.

### Sous 768px

| Élément | Ordinateur | Mobile |
|---|---|---|
| Texte courant | 18px, interligne 1.6 | 17px, interligne 1.5 |
| Titre de page | 40 à 62px | 38px |
| Titre de panneau | 38px | 28px |
| Titre d’article | 44px, 48px dès 1100px | 32px |
| Texte d’article | 18px, 20px dès 1100px | 17px |
| Marge de page | 24 à 80px | 20px, 12px autour des panneaux |
| Padding de panneau | 24 à 44px | 26px et 20px |
| Entre deux panneaux | 24px | 14px |
| Rayon de panneau | 28px | 24px |
| Photo | 240px | 132px |
| Bouton | padding de 12 et 24px | 48px de haut au moins |

## Images

- Portrait détouré, `assets/Photos/portrait-detoure.png`, toujours sur un carré blanc.
- Images de billet au format 3:2, coins de 16px, dans `assets/Billets/`.
- Pas de dégradé ni de motif en fond.

## Interaction

- Liens : `accent`, puis `accent-2` au survol.
- Focus visible obligatoire : anneau de 3px en `accent`, écart de 3px, blanc sur le bandeau réseaux.
- Pas d’animation. Aucun composant n’a besoin de JavaScript.
- Premier élément de la page : `SkipLink`, « Aller au contenu ».
- Page courante du menu : graisse, soulignement épais et `ink`, jamais la couleur seule.
- Zones tactiles de 44px de haut au moins sur mobile (`touch-min`), sauf les liens au milieu d’une phrase.

## Logo et icônes

- Pas de logo : écrire « Julien Del Rio » en Archivo 600.
- La maquette n’utilise pas d’icônes. Ne pas en ajouter pour décorer.

## Index

| Fichier | Rôle |
|---|---|
| `tokens.json`, `tokens.css` | Couleurs, typographie, espacements, rayons, mise en page, frise |
| `components/bundle.css` | Styles de tous les composants |
| `components/PageAccueil`, `components/PageAccueilMobile` | Page d’accueil complète |
| `components/PageBillet`, `components/PageBilletMobile` | Page complète d’un billet |
| `components/SiteHeader`, `Hero`, `Panel`, `PostCard`, `Timeline`, `SocialBand`, `SiteFooter`, `Button`, `Link`, `SkipLink`, `Article`, `Pagination`, `PostNav` | Un aperçu et un guide par composant |
| `assets/Photos`, `assets/Billets` | Portrait détouré et images de billet |
| `site-actuel.md`, `assets/Site-actuel/` | Archive du site actuel, à ne pas réutiliser |

---

## Consuming this system (generated — do not edit)

- **Slides deck:** take colours, type sizes, spacing and radii from `project/tokens.json`. The one family, Archivo, loads from Google Fonts: the system holds no font file.
- **Design canvas:** load `project/tokens.css`, then `project/components/bundle.css`. Values are in `project/tokens.json`.
- **Components:** plain HTML with the classes of `project/components/bundle.css`; there is no script to load. Copy the markup from `project/components/<Name>/preview.html` and read `project/components/<Name>/README.md`.
- **Pictures:** the portrait and the post images are uploads named in `project/design-system.json`, under `assetGroups`.
- **Archive:** `project/site-actuel.md`, `project/components/SiteActuelIdentite` and `project/components/SiteActuelPages` describe the previous site. Do not build from them.
