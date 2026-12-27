# PostCard

Billet : image, date, titre et lien.

- `.posts` contient des `.post` : image, `.post__date`, `h3`, lien « Lire le billet ».
- Image au format 3:2, rayon `r-image`, avec un texte alternatif.
- Date en toutes lettres, 16px, en `ink-2` : « 20 novembre 2025 ».
- Trois colonnes sur ordinateur. Quand le panneau offre moins de 720px : une ligne par billet, image de 240px à gauche.
- Sur mobile : le premier billet en grand, les suivants avec une vignette carrée de 116px, rayon `r-thumb`.
- Titre en `h3` sur l’accueil, en `h2.post__title` sur la page de liste.
- Pas de fond ni de bordure autour d’un billet : le panneau suffit.
