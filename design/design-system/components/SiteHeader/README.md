# SiteHeader

Barre du haut : le nom à gauche, trois liens à droite.

- `.site-header.wrap`, avec `.site-header__name` puis un `nav`.
- Le nom s’écrit en texte simple, style `site-name`, et mène à l’accueil. Pas de logo ni de point.
- Page courante : `aria-current="page"`, affichée en `ink`, graisse 600 et soulignement de 3px. Un billet met `aria-current="true"` sur « Mes billets ».
- Sur mobile, le nom passe au-dessus du menu et chaque lien fait 44px de haut. Pas de menu déroulant.
- Liens sans soulignement, en `accent`. Pas de filet sous la barre.
