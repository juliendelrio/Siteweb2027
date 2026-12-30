---
title: "J’ai refait mon site avec l’IA : adieu WordPress"
date: 2027-01-05
description: "Mon site quitte WordPress pour des pages statiques, construites avec l’IA et relues une par une. Ce qui change, et ce que je garde en main."
cover: cover.png
coverAlt: "Page d’accueil du nouveau site de Julien Del Rio, avec son portrait et ses derniers billets"
---

Brouillon d’essai, écrit par l’IA pour tester la publication.

Mon site tournait sous WordPress. Pour quelques pages et treize billets, c’était beaucoup : une base de données, un thème, des mises à jour. Je l’ai remplacé par des pages toutes prêtes, générées avec [Hugo](https://gohugo.io/).

## Ce qui change

| | Avant | Maintenant |
|---|---|---|
| Moteur | WordPress | Hugo |
| Écriture | Éditeur en ligne | Fichiers Markdown |
| Relecture | Aucune étape imposée | Pull request obligatoire |
| Retour en arrière | Restaurer une sauvegarde | Annuler la fusion |
{caption="Le site avant et après"}

Le site n’a ni cookie, ni JavaScript, ni bandeau de consentement. La page la plus lourde pèse 136 Ko au premier affichage.

## Qui fait quoi

{{< columns >}}
### L’IA

Elle écrit le code, lance les contrôles et prépare chaque modification.

---

### Moi

Je choisis, je relis, et rien ne part en ligne sans mon accord.
{{< /columns >}}

## Des contrôles à chaque modification

Avant chaque fusion, toutes les pages sont ouvertes dans un navigateur : accessibilité, clavier, petits écrans, poids. Une seule erreur bloque tout.

```bash {label="Lancer les contrôles"}
hugo --panicOnWarning
npm run check
npm run check:browser
```

## Les adresses n’ont pas bougé

Les treize billets gardent la même adresse. Les autres anciennes pages redirigent vers la bonne, pour ne perdre personne en route.
