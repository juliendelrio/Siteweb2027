# Décisions

| Date | Décision | Raisons principales |
|---|---|---|
| 2026-12-27 | Générer le site avec **Hugo**, à version figée | Fichiers statiques adaptés à l'hébergement, peu d'entretien, images, RSS et plan du site intégrés, projet communautaire. Écartés : Astro (dépendances npm, versions majeures fréquentes), générateur maison (entretien à notre charge), Next.js, WordPress |
| 2026-12-27 | Écrire les billets en **Markdown dans ce dépôt**, et les relire par **pull request** avant publication | Rédaction avec l'IA par le MCP GitHub, relecture humaine, historique et retour arrière |
| 2026-12-27 | Numéroter les évolutions du site en **`MAJEURE.MINEURE.CORRECTIF`** | Repères clairs pour suivre le projet et revenir en arrière. Règles ci-dessous |

## Numéros de version

Le numéro suit ce que voit le visiteur, pas le code.

| Nombre | Quand l'augmenter |
|---|---|
| Majeure | Refonte visuelle, ou changement de structure ou d'adresses |
| Mineure | Nouveauté visible : page, fonction, langue |
| Correctif | Rien de nouveau pour le visiteur : bug, style corrigé, mise à jour de Hugo |

- Ne changent pas la version : les billets, les corrections de texte, les mises à jour du CV, et ce qui ne touche que `docs/` ou `design/`.
- Avant la mise en ligne, chaque lot terminé de `plan.md` donne une version mineure : `0.1.0` pour le socle, jusqu'à `0.6.0`. La bascule donne `1.0.0`.
- Seule source du numéro : une étiquette Git `vX.Y.Z` sur `main`, posée après la fusion, avec une release GitHub en français.
- Le numéro est proposé dans chaque pull request et validé à la relecture.
- Toute fusion dans `main` est déployée, avec ou sans nouvelle version.
- Le numéro n'est pas affiché sur le site.
