# juliendelrio.fr

Sources du site personnel de Julien Del Rio, généré avec [Hugo](https://gohugo.io/).

## Travailler en local

1. Installer Hugo, à la version indiquée dans `.hugo-version`.
2. Lancer `hugo server`, puis ouvrir http://localhost:1313.

## Contrôler le site

Node.js 24 ne sert qu'aux contrôles, pas à la génération.

```sh
npm ci --ignore-scripts
hugo --panicOnWarning --cleanDestinationDir
npm run check
npm run check:browser
npm run check:lighthouse
bash tests/posts.test.sh
```

Les mêmes contrôles sont lancés sur chaque pull request : HTML valide, liens internes, aucune ressource tierce hors mesure d'audience, aucun style ni script en ligne, images sans métadonnées, champs obligatoires des billets.

Deux contrôles ouvrent les pages dans le Chrome installé sur la machine (`CHROME_PATH` s'il n'est pas trouvé) :

- `check:browser`, sur toutes les pages : accessibilité (axe, WCAG 2.2 AA), parcours au clavier, débordement de 320 à 1280px et avec un zoom de 200 %, requêtes vers des tiers, cookies, refus de la mesure d'audience, 300 Ko au plus au premier affichage.
- `check:lighthouse`, sur l'accueil, le dernier billet et le CV : au moins 95 en performance sur mobile, 100 ailleurs.

Ce que les outils ne voient pas est dans `docs/essais-manuels.md`.

## Dossiers

| Dossier | Contenu |
|---|---|
| `content/` | Pages et billets, en Markdown |
| `data/cv.yaml` | Expériences, bénévolat et diplômes, communs à l'accueil et au CV |
| `data/conferences.yaml` | Conférences : résumé, liens et chaque passage ; `archived: true` pour celles qui ne sont plus données. Images dans `assets/images/talks/` |
| `layouts/` | Gabarits HTML |
| `assets/css/` | Styles, repris du design system |
| `assets/images/` | Portrait, image de partage par défaut et logo (icône du site) |
| `static/` | Fichiers copiés tels quels, dont la police |
| `tools/` | Contrôles du site généré et envoi SFTP |
| `tests/` | Tests de l’envoi et de la configuration Apache |
| `design/` | Maquettes et design system de référence, à ne pas modifier |
| `docs/` | Exigences, contraintes, décisions, redirections et plan |

## Mettre en ligne

Voir `docs/deploiement.md`, et `docs/bascule.md` pour remplacer WordPress.

## Écrire un billet

Voir `docs/publier.md` pour les étapes, avec ou sans IA, et `docs/billets.md` pour le format.

## Changer de version de Hugo

Mettre à jour `.hugo-version`, `HUGO_SHA256` dans `.github/workflows/check.yml` et la version minimale dans `hugo.toml`.
