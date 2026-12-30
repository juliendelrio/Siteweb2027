# Publier un billet avec l'IA

Le billet est écrit avec une IA reliée à GitHub (connecteur GitHub de Claude, par exemple), relu dans une pull request, puis fusionné. Le format des billets est décrit dans `billets.md`.

**Le dépôt est public : un brouillon envoyé est lisible par tous**, même sans fusion, et reste dans l'historique. Garder le texte dans la conversation tant qu'il n'est pas montrable.

## 1. Écrire le texte

Dans la conversation, sans rien envoyer sur GitHub. Une fois le texte validé, donner cette consigne :

```text
Dépose ce billet dans le dépôt GitHub juliendelrio/Siteweb2027.

1. Lis docs/billets.md et suis son format. Prends le dernier billet de content/articles/ comme exemple.
2. Crée une branche post/<nom-du-billet> depuis main.
3. Ajoute un seul fichier : content/articles/<nom-du-billet>/index.md. Ne modifie rien d'autre.
4. Reprends mon texte sans le réécrire. Signale-moi les fautes et les liens douteux, sans les corriger d'office.
5. Propose un `searchTitle`, une description, des liens vers les anciens billets du même sujet et le texte alternatif de chaque image. Donne-moi la liste des images à ajouter, avec leur nom de fichier.
6. Ouvre une pull request vers main. Ne la fusionne pas.

Nom du billet, qui termine son adresse : …
Date de publication : …
```

Le nom du billet est en minuscules, sans accent, avec des tirets.

## 2. Ajouter les images

Le connecteur n'envoie que du texte. Pour ajouter les images à la main :

1. Retirer la position GPS des photos : le fichier d'origine sera public.
2. Dans la pull request, cliquer sur le nom de la branche, puis ouvrir `content/articles/<nom-du-billet>/`.
3. *Add file > Upload files*, déposer les images avec les noms prévus, puis *Commit changes* sur cette même branche.

Tant que l'image principale manque, le contrôle échoue : c'est normal.

## 3. Relire

- Onglet *Files changed* : relire le texte. L'icône de document, à droite du nom du fichier, montre le texte mis en forme.
- Vérifier la date, le nom du dossier (l'adresse ne changera plus), la description et les textes alternatifs.
- Attendre que le contrôle `check` soit vert. S'il est rouge, *Details* donne le fichier et le problème. L'IA peut le corriger sur la même branche.

## 4. Fusionner

*Merge pull request*. Le billet arrive quelques minutes plus tard sur `preprod.juliendelrio.fr`. Une fois le nouveau site en ligne, le relire là, puis approuver l'envoi vers `juliendelrio.fr` : onglet *Actions*, *Review deployments*. Un billet daté dans le futur n'apparaît qu'au premier déploiement après cette date : le jour venu, onglet *Actions*, *Check and deploy*, *Run workflow* sur `main`.

## 5. Relier le post LinkedIn

L'adresse du post n'existe qu'après sa publication sur LinkedIn. L'ajouter ensuite au champ `linkedin` du billet, par une seconde pull request. En attendant, « Réagir sur LinkedIn » mène au profil.

## Corriger ou retirer un billet

Même chemin : une branche, une pull request, une fusion. Pour annuler une publication, bouton *Revert* de la pull request fusionnée.
