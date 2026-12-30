# Écrire un billet

Pour les étapes, de l’écriture à la mise en ligne : `publier.md`.

Un billet est un dossier dans `content/articles/`, avec un fichier `index.md` et ses images. Le nom du dossier termine l'adresse : `content/articles/mon-billet/` daté du 5 janvier 2027 donne `/2027/01/05/mon-billet/`. Une fois le billet en ligne, ne changer ni le dossier ni la date.

## En-tête

```yaml
---
title: "Titre du billet"
searchTitle: "Titre pour Google, si celui du billet est long ou peu explicite"
date: 2027-01-05
description: "Une ou deux phrases, pour Google et le flux RSS."
cover: cover.jpg
coverAlt: "Ce que montre l’image principale"
linkedin: https://www.linkedin.com/posts/…
---
```

Tout est obligatoire, sauf `searchTitle` et `linkedin`. Sans `linkedin`, « Réagir sur LinkedIn » mène au profil. S'il manque un champ, une image ou un texte alternatif, le site n'est pas généré et le message indique le fichier.

Un billet daté dans le futur n'apparaît qu'au premier déploiement après cette date.

## Référencement

- `searchTitle` remplace le titre du billet dans les résultats de Google et l'onglet du navigateur. Le titre affiché sur la page et dans les partages ne change pas. Viser 60 caractères au plus, avec le sujet au début, dans les mots qu'un lecteur taperait.
- `description` : 160 caractères au plus. Dire ce que le lecteur va trouver, avec un chiffre ou un résultat s'il y en a un.
- Relier le billet à un ou deux anciens billets du même sujet, et ajouter dans l'un d'eux un lien vers le nouveau.
- Le texte d'un lien annonce sa destination : ni adresse brute, ni « cliquez ici ».

## Contenu

| Élément | Écriture |
|---|---|
| Titres | `##` puis `###`. Le `#` est réservé au titre du billet |
| Image et légende | `![Texte alternatif](image.jpg "Légende facultative")` |
| Image décorative | `![](image.jpg)`, puis `{decorative=true}` sur la ligne suivante |
| Tableau | Tableau Markdown, puis `{caption="Titre du tableau"}` sur la ligne suivante. La première colonne nomme chaque ligne |
| Code | Bloc ouvert par ` ```bash {label="Ce que montre le code"} ` |
| Citation | `> Texte`, puis `{source="Auteur"}` sur la ligne suivante |

- Images en JPEG, PNG, WebP, AVIF ou GIF, idéalement larges de 1840px. Le site crée les tailles utiles et retire les métadonnées. **Le fichier d'origine reste public dans le dépôt, avec les siennes** : retirer la position GPS d'une photo avant de l'ajouter.
- L'image principale est recadrée au format 3:2. Une image au format de partage (1200×630) est montrée entière, car elle contient souvent du texte.
- L'image de partage pour les réseaux sociaux est créée à partir de l'image principale, à l'adresse `<adresse du billet>partage.jpg`. Si le format est trop différent, l'image est montrée entière sur le fond gris clair du site.
- Deux billets le même jour : ajouter l'heure à la date (`2027-01-05T14:30:00`) pour fixer leur ordre.
- Les espaces insécables devant `? ! : ;` et dans les guillemets « » sont ajoutés automatiquement.

## Sections en 2 ou 3 colonnes

Séparer les colonnes par une ligne `---`. Le nombre de parties donne le nombre de colonnes.

```markdown
{{< columns >}}
### Première colonne

Texte.

---

### Deuxième colonne

Texte.
{{< /columns >}}
```

Les colonnes passent l'une sous l'autre quand la place manque : toujours sur mobile, et aussi sur tablette pour 3 colonnes. Ne pas y mettre de code contenant une ligne `---`.
