# Design : maquette et design system

Copie locale, non modifiée, de deux artefacts claude.ai privés. Récupérée le **26 décembre 2026**.

**En cas de doute, la maquette a raison.** La référence est `maquette/BleuGris.dc.html`.

## Sources

| Artefact | Lien | Slug | Version récupérée |
|---|---|---|---|
| Maquette (« 10 styles de page d'accueil ») | https://claude.ai/artifact/UgqXmsSGf8zcVbk3BK45fR | `e036a8ac-7d94-4e36-a11c-11393d61dd1c` | `1798295187-bc9e` |
| Design system (« Julien Del Rio Design System ») | https://claude.ai/artifact/SSjmB29BCNbo17SDCNYjLM | `ce0c69dc-8c7d-4759-a47b-51123636a6d2` | `1798299905-80f3` |

## Fichiers

### `maquette/` (depuis `project/declinaisons/`)

| Fichier | Rôle |
|---|---|
| `BleuGris.dc.html` | Accueil ordinateur, version validée : **la référence** |
| `Mobile33.dc.html` | Accueil mobile (390px) |
| `MobileCv33.dc.html` | Page CV mobile (390px) |
| `CvBleuGris.dc.html` | Page CV ordinateur : **mise en page seulement, contenu pas à jour** |

### `maquette/images/`

Les mêmes images existent dans les deux artefacts (sha256 identiques), sous des identifiants et parfois des noms différents.

| Fichier local | `/_blob/` dans la maquette | `/_blob/` dans le design system | Nom dans le design system |
|---|---|---|---|
| `portrait-detoure.png` | `1d9e21775f49280f29b4826ff17d5e20` | `f31bd1a2b3002864a3e7d25fefb5bcc6` | `portrait-detoure.png` |
| `billet-n8n.jpg` | `dad21a2dac956d3bfa76014ac48eb49e` | `02778d445ca9cf623a931888a9189699` | `transcrire-audio-n8n.jpg` |
| `billet-plugin-wordpress.jpg` | `b5a114a9c9862a70f59ac0d4c417d46f` | `737d130450572ecae3711e3a4be6a65e` | `plugin-wordpress.jpg` |
| `billet-vibe-coding.jpg` | `cbe7b7434fcdc4bde7590f61338f1026` | `9338203058cb220e2346b0fc89864b4b` | `vibe-coding.jpg` |

### `design-system/` (depuis `project/`)

- `README.md`, `tokens.json`, `tokens.css`, `design-system.json`
- `components/bundle.css`
- `components/Cover/preview.html` (pas de README dans l'artefact)
- `README.md` et `preview.html` pour chacun de ces composants : `Button`, `Hero`, `Link`, `PageAccueil`, `PageAccueilMobile`, `Panel`, `PostCard`, `SiteFooter`, `SiteHeader`, `SocialBand`, `Timeline`

Exclus volontairement (ancien style) : `archived/`, `site-actuel.md`, `assets/Site-actuel/`, `components/SiteActuelIdentite`, `components/SiteActuelPages`. Le README et `design-system.json` du design system en mentionnent encore certains.

Non copiés, car hors de la demande : `assets/Billets/README.md`, `assets/Photos/README.md` et `assets/notes/`.

## Ouvrir ces fichiers en local

Les fichiers sont conservés tels quels, donc ils ne s'affichent pas complètement hors de claude.ai :

- les images pointent vers `/_blob/<id>` (voir la correspondance ci-dessus) ;
- les maquettes appellent `./support.js`, fourni par claude.ai et absent ici ;
- les aperçus de composants ne chargent ni `tokens.css` ni `bundle.css` eux-mêmes.

## Écarts entre la maquette et le design system

Relevés à la lecture du code, sans comparaison visuelle. Rien n'a été corrigé.

### Accueil ordinateur (`BleuGris`)

Couleurs, tailles, rayons et espacements concordent. Restent :

| Sujet | Maquette | Design system |
|---|---|---|
| Frise, largeurs intermédiaires | Colonnes automatiques de 240px minimum : passe à 2 puis 1 colonne, points toujours horizontaux | 3 colonnes fixes, puis frise verticale sous 720px de largeur utile |
| Focus dans le bandeau réseaux | Anneau `#4a5f7e`, invisible sur le fond de même couleur | Anneau blanc |
| Interligne du titre « Expériences » | 1.15 | 1.2 dans le token `heading-2`, 1.15 dans `bundle.css` (`.with-button`) |
| Police de secours | `sans-serif` | `Arial, sans-serif` |

Le focus est le seul point où suivre la maquette à la lettre poserait un problème d'accessibilité.

### Accueil mobile (`Mobile33`) : l'écart principal

Le design system affirme que le balisage de l'ordinateur suffit sur mobile (« Rien à ajouter »). La maquette mobile a pourtant sa propre composition et ses propres tailles, sans token correspondant.

| Sujet | Maquette mobile | Design system à 390px |
|---|---|---|
| Marges | 20px, et 12px autour des panneaux | 24px partout |
| Texte courant | 17px / 1.5 | 18px / 1.6 |
| Nom | 19px, lien vers l'accueil | 20px, texte simple |
| Photo | 132px, 6px de marge haute | 240px, 10px de marge haute |
| `h1` | 38px | 40px |
| Introduction | 19px / 1.5 | 21px / 1.6 |
| `h2` des panneaux | 28px / 1.15 | 38px / 1.2 |
| `h2` du bandeau | 28px / 1.15 | 30px / 1.2 |
| Panneaux | Rayon 24px, padding 26px 20px, 14px entre eux | Rayon 28px, padding 24px, 24px entre eux |
| Sous le dernier panneau | 36px | 72px |
| Boutons | 48px de haut au moins, padding 10px 20px, étirés sur la largeur | Padding 12px 24px, largeur du texte |
| Texte du bouton secondaire | `#2c3b52` (`accent-2`) | `#4a5f7e` (`accent`) |
| Zones tactiles des liens | 44px de haut au moins | Non prévu |
| Billets | Le premier en grand, les deux autres en ligne avec une vignette carrée de 116px, rayon 14px | Trois billets identiques en 3:2, rayon 16px |
| Titre de billet | 21px / 1.3, puis 17px / 1.3 | 21px / 1.35 |
| Date de billet | 15px | 16px |
| « Tous les billets » | Bouton secondaire en bas du panneau | Lien dans l'en-tête du panneau |
| « Voir mon CV » | Bouton en bas du panneau | Bouton dans l'en-tête du panneau |
| Frise | 4 postes (jusqu'à 2017) | « Les trois derniers postes » |
| Section « Bénévolat tech » | Présente | Absente |
| Bandeau réseaux | Padding vertical 36px | 52px |
| Pied de page | Padding 14px 20px 18px | 28px |

Les dimensions de la frise verticale, elles, concordent (points de 18px, trait de 3px, année en 25px, poste en 19px).

### Pages CV

Le design system ne décrit aucune page CV : ni composant, ni aperçu.

| Sujet | Maquette | Design system |
|---|---|---|
| Menu | « Accueil » remplace « Mes billets » ; page courante marquée par `aria-current`, sans style visible | Un seul menu, pas d'état courant |
| Nom | Lien, 21px sur ordinateur et 19px sur mobile | Texte simple, 20px |
| Pied de page | « Retour à l'accueil » ; padding 24px puis 32px sur ordinateur | « Contact » ; 28px |
| `h1` « Mon CV » | 38px sur les deux formats, dans le panneau sur ordinateur, au-dessus sur mobile | 40 à 62px |
| Points des diplômes (ordinateur) | Cercles creux à bordure de 6px, avec une légende | Points pleins seulement, « aucune bordure » |
| Frise ordinateur | Année 30px, titre 20px, texte 17px / 1.5, colonnes de 190px minimum | 34px, 22px, 18px / 1.6, 3 colonnes |
| Ordre (ordinateur) | Du plus ancien au plus récent | Du plus récent au plus ancien |
| Nombre d'entrées | 5 sur ordinateur ; 8 postes, 4 engagements et 2 diplômes sur mobile | 3 |

## Écarts internes à la maquette

À trancher avant l'implémentation, car « la maquette a raison » n'y répond pas :

- **Bénévolat tech** : présent sur les deux pages mobiles, absent des deux pages ordinateur.
- **Nombre de postes à l'accueil** : 3 sur ordinateur, 4 sur mobile.
- **Texte du bouton secondaire** : `#4a5f7e` sur ordinateur, `#2c3b52` sur mobile.
- **Page CV** : une seule frise mêlant diplômes et postes, en ordre chronologique, sur ordinateur ; trois panneaux séparés, le plus récent en premier, sur mobile.
- **Contenu du CV ordinateur** : périmé, comme prévu (le poste au Mipih y court encore « à aujourd'hui »). Le contenu à jour est dans `MobileCv33.dc.html`.
- **Passage d'un format à l'autre** : aucune largeur de bascule n'est indiquée entre les maquettes ordinateur (1280px) et mobile (390px).
