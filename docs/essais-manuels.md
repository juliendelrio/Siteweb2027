# Essais à la main

Ce que les contrôles automatiques ne voient pas. À faire sur `preprod.juliendelrio.fr` avant la mise en ligne, puis après chaque changement important de gabarit.

Pages à essayer : accueil, un billet avec tableau ou code, liste des billets, CV.

## Déjà vérifié sur un PC, le 30 décembre 2026

Avec Chrome, y compris en simulant des téléphones, et avec Firefox 153.

- [x] Zones tactiles de 44px de haut au moins : menu, boutons, liens isolés, pied de page.
- [x] Contraste forcé : textes, liens et page courante du menu visibles.
- [x] Sans CSS : page lisible, dans le bon ordre.
- [x] Aucune animation dans les styles : rien à réduire.
- [x] Clavier : « Aller au contenu » apparaît à la première touche Tab, et Entrée saute le menu.
- [x] Clavier : un tableau large défile avec les flèches une fois atteint avec Tab.
- [x] Téléphones simulés (Pixel, Galaxy, iPhone), en portrait et en paysage : aucun défilement horizontal, zoom autorisé.
- [x] Firefox, à 390 et 1280px : mise en page, police et images correctes.
- [x] Informations transmises aux lecteurs d'écran : langue, zones, titres dans l'ordre, liens « Lire le billet » avec le titre du billet, images décrites, cadres nommés.

## Lecteur d'écran

Le navigateur transmet les bonnes informations, mais seule l'écoute dit si le résultat est agréable. NVDA avec Firefox ou Chrome sous Windows, VoiceOver avec Safari sur Mac.

- [ ] Parcourir l'accueil, un billet et le CV : la lecture est claire, en français, sans répétition gênante.
- [ ] Dans un tableau, les en-têtes de ligne et de colonne sont lus.

## Vrais téléphones

Safari sur iPhone n'a pas le même moteur que Chrome : la simulation ne le remplace pas.

- [ ] iPhone avec Safari : accueil, un billet, CV.
- [ ] Android avec Chrome : accueil, un billet, CV.
- [ ] Texte agrandi dans les réglages du téléphone : rien n'est coupé.
- [ ] Un tableau large défile au doigt dans son cadre.
- [ ] Icône correcte après « Ajouter à l'écran d'accueil ».

## Safari sur ordinateur

- [ ] Accueil et un billet.

## Une fois le site public

- [ ] Aperçu d'un billet dans LinkedIn, avec le [Post Inspector](https://www.linkedin.com/post-inspector/).
