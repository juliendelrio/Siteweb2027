# Timeline

Frise des expériences, horizontale sur ordinateur et verticale sur mobile.

- `ol.timeline` dans un `Panel`. Chaque `li` : `.timeline__year`, `.timeline__mark`, `.timeline__body`.
- `.cols-4` et `.cols-2` : quatre ou deux colonnes, pour le CV et le bénévolat. Les lignes suivantes se lisent dans le même ordre.
- Sur l’accueil, les trois derniers postes, le plus récent en premier : à gauche, ou en haut.
- Horizontale : point de 24px, trait de 4px, année en 34px, titre de poste en 22px.
- Verticale : point de 18px, trait de 3px, année en 25px, titre de poste en 19px. Le trait s’arrête au dernier point.
- Le changement est automatique quand le panneau offre moins de 720px.
- L’année est celle du début du poste. `.timeline__mark` est décoratif, avec `aria-hidden="true"`.
