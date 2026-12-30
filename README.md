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
bash tests/posts.test.sh
```

Les mêmes contrôles sont lancés sur chaque pull request : HTML valide, liens internes, aucune ressource tierce, aucun style ni script en ligne, images sans métadonnées, champs obligatoires des billets.

## Dossiers

| Dossier | Contenu |
|---|---|
| `content/` | Pages et billets, en Markdown |
| `data/cv.yaml` | Expériences, bénévolat et diplômes, communs à l'accueil et au CV |
| `layouts/` | Gabarits HTML |
| `assets/css/` | Styles, repris du design system |
| `assets/images/` | Portrait, image de partage par défaut et logo (icône du site) |
| `static/` | Fichiers copiés tels quels, dont la police |
| `tools/` | Contrôles du site généré et envoi SFTP |
| `tests/` | Tests de l’envoi et de la configuration Apache |
| `design/` | Maquettes et design system de référence, à ne pas modifier |
| `docs/` | Exigences, contraintes, décisions, redirections et plan |

## Mettre en ligne

Voir `docs/deploiement.md`.

## Écrire un billet

Voir `docs/billets.md`.

## Changer de version de Hugo

Mettre à jour `.hugo-version`, `HUGO_SHA256` dans `.github/workflows/check.yml` et la version minimale dans `hugo.toml`.
