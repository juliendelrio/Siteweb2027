# Essais à la main

Ce que les contrôles automatiques ne voient pas. À faire sur `preprod.juliendelrio.fr` avant la mise en ligne, puis après chaque changement important de gabarit.

Pages à essayer : accueil, un billet avec tableau ou code, liste des billets, CV.

## Déjà vérifié dans Chrome, le 30 décembre 2026

- [x] Zones tactiles de 44px de haut au moins : menu, boutons, liens isolés, pied de page.
- [x] Contraste forcé : textes, liens et page courante du menu visibles.
- [x] Sans CSS : page lisible, dans le bon ordre.
- [x] Aucune animation dans les styles : rien à réduire.

## Clavier

L'ordre et la visibilité du focus sont contrôlés à chaque pull request. Reste à juger :

- [ ] Première touche Tab : « Aller au contenu » apparaît, et Entrée saute bien le menu.
- [ ] Un tableau ou un bloc de code large défile avec les flèches une fois atteint avec Tab.

## Lecteur d'écran

NVDA avec Firefox ou Chrome sous Windows, VoiceOver avec Safari sur Mac.

- [ ] La voix est en français.
- [ ] La liste des titres donne le plan de la page, sans doublon.
- [ ] Les zones sont annoncées : navigation principale, contenu, pied de page.
- [ ] Dans la liste des billets, chaque lien s'entend avec le titre de son billet.
- [ ] La page courante du menu est annoncée.
- [ ] Les images utiles sont décrites, les images décoratives sont ignorées.
- [ ] Dans un tableau, les en-têtes de ligne et de colonne sont lus.

## Vrais téléphones

Un Android avec Chrome, un iPhone avec Safari.

- [ ] Aucun défilement horizontal, en portrait et en paysage.
- [ ] Texte lisible sans zoomer, et zoom à deux doigts possible.
- [ ] Texte agrandi dans les réglages du téléphone : rien n'est coupé.
- [ ] Menu, boutons et cartes faciles à toucher.
- [ ] Un tableau ou un bloc de code large défile dans son cadre.
- [ ] Icône correcte après « Ajouter à l'écran d'accueil ».

## Autres navigateurs

- [ ] Firefox et Safari sur ordinateur : accueil et un billet.

## Une fois le site public

- [ ] Aperçu d'un billet dans LinkedIn, avec le [Post Inspector](https://www.linkedin.com/post-inspector/).
