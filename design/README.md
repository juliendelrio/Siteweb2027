# Design : maquettes et design system

Copie locale, non modifiée, de deux artefacts claude.ai privés. Récupérée le **27 décembre 2026**. Les maquettes sont complètes et validées.

**La référence pour l'accueil est `maquette/Accueil33.dc.html`.** Elle remplace `BleuGris`, même si le README du design system cite encore `BleuGris`.

## Sources

| Artefact | Lien | Slug | Version récupérée |
|---|---|---|---|
| Maquettes (« 10 styles de page d'accueil ») | https://claude.ai/artifact/UgqXmsSGf8zcVbk3BK45fR | `e036a8ac-7d94-4e36-a11c-11393d61dd1c` | `1798358981-6a5a` |
| Design system (« Julien Del Rio Design System ») | https://claude.ai/artifact/SSjmB29BCNbo17SDCNYjLM | `ce0c69dc-8c7d-4759-a47b-51123636a6d2` | `1798358983-a736` |

## Décisions

- **Accueil** : la référence est `Accueil33`.
- **Bénévolat tech** : présent sur l'accueil à toutes les largeurs. L'aperçu `PageAccueil` du design system ne le montre pas encore.
- **Expériences** : 3 postes sur l'accueil, liste complète sur la page CV.
- **Bouton secondaire** : texte en `#4a5f7e` (`accent`) partout.
- **Largeurs** :
  - passage de mobile à ordinateur à 768px ;
  - billets et frise en 3 colonnes quand le panneau offre 720px utiles ;
  - article élargi à partir de 1100px.
- **HTML** : le même à toutes les largeurs, sans JavaScript.
- **Styles à reprendre pour le site** : `design-system/tokens.css` et `design-system/components/bundle.css`. Le CSS inclus dans les maquettes est une copie adaptée au canevas : ne pas le reprendre.
- **Pagination** : indispensable sur la liste des billets, à prévoir dès le départ. Elle reste masquée tant qu'il n'y a qu'une page.
- **Colonnes dans un article** : pouvoir mettre 1, 2 ou 3 colonnes selon les sections d'un même article. Ni les maquettes ni le design system ne le prévoient encore : `.prose` n'a qu'une colonne de texte, plus `.wide` pour les éléments larges.

## Reste à fournir

- [ ] Le vrai texte du billet d'exemple (`Billet33`) : la citation et le code sont fictifs.
- [ ] L'adresse du post LinkedIn de chaque billet, à prévoir comme champ dans Hugo. Dans la maquette, « Réagir sur LinkedIn » mène au profil.
- [ ] Les passages entre crochets des mentions légales (`Mentions33`) : hébergeur, adresse, téléphone, conditions de réutilisation, mesure d'audience et cookies, durée de conservation des journaux, date de mise à jour.
- [ ] La police Archivo (400, 500, 600 et 700), à héberger avec le site plutôt que chez Google.
- [ ] Les originaux WordPress des six images en basse définition (voir plus bas).

## Fichiers

### `maquette/` (depuis `project/declinaisons/`)

Tous les noms se terminent par `.dc.html`.

| Page | Ordinateur (1280px) | Tablette (768px) | Mobile (390px) |
|---|---|---|---|
| Accueil | `Accueil33` | `Accueil33Tablette` | `Accueil33Mobile` |
| Billet | `Billet33` | `Billet33Tablette` | `Billet33Mobile` |
| Liste des billets | `Billets33` | | `Billets33Mobile` |
| CV | `Cv33` | | `Cv33Mobile` |
| Contact | `Contact33` | | `Contact33Mobile` |
| Erreur 404 | `E40433` | | `E40433Mobile` |
| Mentions légales | `Mentions33` | | `Mentions33Mobile` |
| Focus et page courante | `Etats33` | | |

`maquette/anciennes/` garde les quatre maquettes remplacées : `BleuGris`, `CvBleuGris`, `Mobile33` et `MobileCv33`. Ne plus s'en servir.

### `maquette/images/`

| Fichier local | `/_blob/` dans les maquettes | `/_blob/` dans le design system | Taille |
|---|---|---|---|
| `portrait-detoure.png` | `1d9e21775f49280f29b4826ff17d5e20` | `f31bd1a2b3002864a3e7d25fefb5bcc6` | 609 × 750 |
| `billet-n8n.jpg` | `dad21a2dac956d3bfa76014ac48eb49e` | `02778d445ca9cf623a931888a9189699` (`transcrire-audio-n8n.jpg`) | 1024 × 678 |
| `billet-plugin-wordpress.jpg` | `b5a114a9c9862a70f59ac0d4c417d46f` | `737d130450572ecae3711e3a4be6a65e` (`plugin-wordpress.jpg`) | 1024 × 678 |
| `billet-vibe-coding.jpg` | `cbe7b7434fcdc4bde7590f61338f1026` | `9338203058cb220e2346b0fc89864b4b` (`vibe-coding.jpg`) | 1024 × 678 |
| `billet-chatgpt-4.jpg` | `7f5499ef97814fd9af32cf0a88d51460` | absente | 543 × 362, **capture** |
| `billet-chatgpt-3.jpg` | `2cbc8b8d04af8ba75a6c8a62603b5f18` | absente | 543 × 362, **capture** |
| `billet-budibase.jpg` | `0e6c3574c2092a19e88b48b2a342b8bd` | absente | 543 × 362, **capture** |
| `billet-chatgpt-2.jpg` | `6692e186f9cbf2be7d71d33a4b6f81d6` | absente | 543 × 362, **capture** |
| `billet-chatgpt-1.jpg` | `bd57c2b0e055d24744becb60046ced47` | absente | 543 × 362, **capture** |
| `billet-quel-contenu.jpg` | `0c0ac3fb09ae35c46a1f11fdc19b01a8` | absente | 543 × 362, **capture** |

Les six captures en basse définition ne servent qu'aux maquettes : sur le site, utiliser les originaux de WordPress. Les quatre autres images sont identiques dans les deux artefacts (même sha256).

### `design-system/` (depuis `project/`)

- `README.md`, `tokens.json`, `tokens.css`, `design-system.json`
- `components/bundle.css`
- `components/Cover/preview.html` (pas de README dans l'artefact)
- `README.md` et `preview.html` pour chacun de ces composants : `Article`, `Button`, `Hero`, `Link`, `PageAccueil`, `PageAccueilMobile`, `PageBillet`, `PageBilletMobile`, `Pagination`, `Panel`, `PostCard`, `PostNav`, `SiteFooter`, `SiteHeader`, `SkipLink`, `SocialBand`, `Timeline`

Exclus volontairement (ancien style) : `archived/`, `site-actuel.md`, `assets/Site-actuel/`, `components/SiteActuelIdentite` et `components/SiteActuelPages`. Le README et `design-system.json` du design system en mentionnent encore certains.

Non copiés, car hors de la demande : `assets/Billets/README.md`, `assets/Photos/README.md` et `assets/notes/`.

## Ouvrir ces fichiers en local

Les fichiers sont conservés tels quels, donc ils ne s'affichent pas complètement hors de claude.ai :

- les images pointent vers `/_blob/<id>` (voir la correspondance ci-dessus) ;
- les maquettes appellent `./support.js`, fourni par claude.ai et absent ici ;
- les aperçus de composants ne chargent ni `tokens.css` ni `bundle.css` eux-mêmes.

## Écarts relevés

Relevés en comparant le code, sans comparaison visuelle. Rien n'a été corrigé.

### Entre maquettes et design system

Le CSS est le même, règle pour règle. Seules changent les adaptations au canevas : `cqi` au lieu de `vw`, `@container cadre` au lieu de `@media`, hauteur minimale fixe de `.page`, classe `.cadre` en plus. Les maquettes n'ont pas non plus les classes typographiques de `tokens.css` (`.heading-1`, `.lead`, etc.).

| Sujet | Maquettes | Design system |
|---|---|---|
| Référence de l'accueil | `Accueil33` | Le README cite encore `BleuGris` et dit qu'« elle a raison » |
| Bénévolat tech sur l'accueil | Présent | Absent des aperçus `PageAccueil` et `PageAccueilMobile`, et de l'ordre des sections décrit dans `PageAccueil` |
| Pages liste, CV, contact, 404 et mentions légales | Une maquette par page | Aucun aperçu de page |
| Titre de page (`.page-head`) et introduction de panneau (`.panel__intro`) | Utilisés | Présents dans `bundle.css`, mais dans aucun guide |
| Titre des mentions légales | Marge de 20px sous le `h1`, écrite dans le HTML | Aucune règle équivalente |
| Six images de billets | Présentes | Absentes |

Le HTML des aperçus `PageBillet` et `PageBilletMobile` est identique à celui des maquettes, hors adresses des liens et des images.

### Entre les décisions et le CSS (maquettes et design system)

- **Billets en 3 colonnes dès 720px utiles** : décision confirmée le 27 décembre 2026, mais le CSS ne le fait pas. `.posts` demande 260px au moins par colonne, donc 828px utiles pour trois colonnes. Entre 720 et 827px utiles (page d'environ 890 à 1020px), les billets passent sur 2 colonnes. **À corriger dans les styles du site** : `grid-template-columns: repeat(3, minmax(0, 1fr))` sur `.posts`, comme pour la frise. La règle existante sous 720px reste valable.
- **Archivo hébergée avec le site** : `bundle.css` commence par un `@import` de Google Fonts, à retirer en reprenant le fichier.
- **Pagination** : `Billets33` et `Billets33Mobile` montrent une page 2 pour l'exemple, alors que les 9 billets tiennent sur une page.
- **Frises à 4 colonnes** (bénévolat, CV) : elles passent à 2 colonnes entre 720 et 959px utiles, pas à 3.
