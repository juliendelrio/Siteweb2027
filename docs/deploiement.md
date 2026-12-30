# Déploiement

GitHub Actions génère le site, le contrôle, puis l'envoie par SFTP. Seule la préproduction existe pour l'instant.

## Mise en place de la préproduction

L'offre n'autorise qu'un site et un dossier racine, `www`, où se trouve WordPress. Le nouveau site va donc dans un sous-dossier, et quelques lignes en haut de `www/.htaccess` choisissent le site selon l'adresse demandée :

| Adresse | Avant la bascule | Après la bascule |
|---|---|---|
| `preprod.juliendelrio.fr` | `www/_preprod` | `www/_preprod` |
| `juliendelrio.fr` et `www` | WordPress | `www/_site` |
| `site2023.juliendelrio.fr` | WordPress | WordPress |

1. **Hébergeur** :
   - rattacher le domaine `preprod.juliendelrio.fr` au site existant, avec un certificat SSL, sans créer de nouveau site ;
   - télécharger `www/.htaccess` par SFTP et en garder une copie intacte ;
   - coller le contenu de `hosting/routing-before.htaccess` tout en haut, sans rien changer d'autre, puis renvoyer le fichier ;
   - vérifier aussitôt que `juliendelrio.fr` et un billet s'affichent. Sinon, remettre la copie.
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
- L'envoi n'accepte qu'un sous-dossier comme `www/_preprod`, jamais `www`.
- La clé du serveur est vérifiée à chaque connexion.
- Ordre d'envoi : configuration, styles et images, pages, puis suppression des fichiers inutiles.
- Rien n'est envoyé si un contrôle échoue.

### Protection de `main`

Dans *Settings > Rules > Rulesets*, une règle sur la branche par défaut :

- pull request obligatoire, sans approbation exigée : GitHub ne permet pas d'approuver sa propre pull request ;
- contrôle `check` réussi obligatoire ;
- suppression et réécriture de l'historique interdites ;
- aucune exception.

## Revenir à une version précédente

Annuler la fusion fautive avec le bouton *Revert* de sa pull request, puis fusionner : le site précédent est régénéré et renvoyé. Essayé sur la préproduction le 29 décembre 2026 : 3 min 14, contrôles compris.

Pour la bascule, remplacer dans `www/.htaccess` le bloc `routing-before` par `routing-after`. Pour revenir à WordPress, faire l'inverse : aucun fichier n'est déplacé.
