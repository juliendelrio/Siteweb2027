# Déploiement

GitHub Actions génère le site, le contrôle, puis l'envoie par SFTP. Seule la préproduction existe pour l'instant.

## Mise en place de la préproduction

1. **Hébergeur** : ajouter le sous-domaine `preprod.juliendelrio.fr`, avec `preprod` comme dossier racine et un certificat SSL. Ce dossier doit être vide.
2. **GitHub** : dans *Settings > Environments*, créer l'environnement `preproduction`, limité à la branche `main`, avec ces secrets :

| Secret | Valeur |
|---|---|
| `SFTP_HOST` | Serveur SFTP indiqué par l'hébergeur |
| `SFTP_USER` | Identifiant SFTP |
| `SFTP_PASSWORD` | Mot de passe SFTP |
| `SFTP_KNOWN_HOSTS` | Résultat de `ssh-keyscan <serveur SFTP>` |
| `BASIC_USER` | Identifiant au choix, pour voir la préproduction |
| `BASIC_PASSWORD` | Mot de passe au choix, différent des autres |

3. **Activation** : dans *Settings > Secrets and variables > Actions > Variables*, créer la variable de dépôt `PREPROD_ENABLED` avec la valeur `true`.
4. **Premier envoi** : onglet *Actions*, *Check and deploy*, *Run workflow*. Ensuite, chaque fusion dans `main` est envoyée.

Le dépôt est public : ne jamais écrire ces valeurs dans un fichier, une issue ou une pull request.

## Protections

- Un dossier distant non vide est refusé s'il ne contient pas le fichier `.deploy-target` posé par notre premier envoi. L'ancien WordPress ne peut donc pas être effacé par erreur.
- La clé du serveur est vérifiée à chaque connexion.
- Ordre d'envoi : configuration, styles et images, pages, puis suppression des fichiers inutiles.
- Rien n'est envoyé si un contrôle échoue.

## Revenir à une version précédente

Annuler la fusion fautive avec le bouton *Revert* de sa pull request, puis fusionner : le site précédent est régénéré et renvoyé. À essayer et à chronométrer sur la préproduction.
