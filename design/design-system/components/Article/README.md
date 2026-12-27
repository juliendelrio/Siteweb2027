# Article

Texte long : un billet, ou une page comme les mentions légales.

- `article.panel.prose` dans `.reading`, lui-même dans `.stack.wrap`. Le panneau a la même largeur que sur les autres pages.
- À partir de 1100px : colonne `measure-large` de 720px, texte en 20px. En dessous : `measure` de 640px, texte en 18px. Soit environ 80 caractères par ligne.
- Ajouter `.wide` à une image, un tableau ou un bloc de code pour dépasser la colonne, jusqu’à `article-wide` (920px).
- Billet : `.prose__date`, `h1`, `.prose__cover`, le contenu, puis `.react` avec le bouton « Réagir sur LinkedIn ».
- Tableau : dans un `div.scroll` avec `role="region"`, `aria-labelledby` et `tabindex="0"`. Code : `pre.scroll` avec `role="region"`, `aria-label` et `tabindex="0"`. Ils défilent dans leur cadre, jamais la page.
- Citation sur `accent-tint`, sans filet. Une ligne de tableau sur deux sur `accent-tint`, sans bordure.
- Code en ligne et blocs dans la police à chasse fixe du système, `font-mono`. Pas de coloration syntaxique.
- Les liens du texte sont toujours soulignés.
