# Mettre le nouveau site en ligne

La bascule consiste à remplacer un seul fichier, `www/.htaccess`. WordPress n'est ni déplacé ni modifié : revenir en arrière, c'est remettre le fichier d'avant.

| Adresse | Aujourd'hui | Après la préparation | Après la bascule |
|---|---|---|---|
| `juliendelrio.fr` | WordPress | WordPress | **Nouveau site** |
| `site2023.juliendelrio.fr` | Renvoie vers `juliendelrio.fr` | WordPress, avec mot de passe | WordPress, avec mot de passe |
| `preprod.juliendelrio.fr` | Préproduction | Préproduction | Préproduction |

Les deux versions du fichier se composent du bloc `hosting/routing-before.htaccess` ou `hosting/routing-after.htaccess`, où `SFTP_USER` est remplacé par l'identifiant SFTP, suivi des règles actuelles de WordPress. Ne jamais publier ces fichiers complétés.

## 1. Préparation

Rien ne change pour les visiteurs. À faire dans cet ordre, quelques jours avant.

### Sauvegarder WordPress

- [ ] Fichiers : télécharger tout `www` par SFTP, sauf `_preprod` et `_site`.
- [ ] Base de données : l'exporter depuis l'espace client de l'hébergeur ou phpMyAdmin.
- [ ] Garder les deux hors de l'hébergement et hors de ce dépôt public : ils contiennent des mots de passe et des données personnelles.
- [ ] Essayer la restauration, par exemple avec Docker sur un PC. Une sauvegarde jamais restaurée n'est pas sûre.

### Certificat et mentions légales

- [ ] Ajouter `www.juliendelrio.fr` au certificat SSL, puis vérifier que `https://www.juliendelrio.fr` s'ouvre sans alerte.
- [ ] Ajouter le téléphone de l'hébergeur dans `content/mentions-legales.md`.
- [ ] Mesure d'audience : vérifier sur le serveur Umami que la suppression après 24 mois est active et que le proxy ne garde pas les adresses IP. La page des mentions légales l'annonce.

### Donner son adresse à l'ancien site

1. Par SFTP, remplacer `www/.htaccess` par la version « avant » : elle protège `site2023` par le mot de passe de la préproduction et l'exclut des moteurs de recherche.
2. Vérifier aussitôt `juliendelrio.fr` et un billet. En cas d'erreur, remettre le fichier précédent.
3. Vérifier que `site2023.juliendelrio.fr` demande un mot de passe.
4. Dans `www/wp-config.php`, après en avoir gardé une copie, ajouter ces lignes au-dessus de « C'est tout, ne touchez pas à ce qui suit » (ou « That's all, stop editing »). Si `WP_HOME` ou `WP_SITEURL` y figure déjà, s'arrêter et adapter.

   ```php
   if ( isset( $_SERVER['HTTP_HOST'] ) && 'site2023.juliendelrio.fr' === strtolower( $_SERVER['HTTP_HOST'] ) ) {
       define( 'WP_HOME', 'https://site2023.juliendelrio.fr' );
       define( 'WP_SITEURL', 'https://site2023.juliendelrio.fr' );
   }
   ```

5. Dans une fenêtre privée, vérifier `juliendelrio.fr`, puis `site2023.juliendelrio.fr` et sa page `/wp-admin/`.

Limite connue : après la bascule, des images manqueront dans l'ancien site, car ses textes les appellent sur `juliendelrio.fr`. Les fichiers restent sur le serveur, et les billets repris ont déjà les leurs.

### Envoyer le nouveau site, encore caché

1. Dans *Settings > Environments*, créer l'environnement `production` :
   - limité à la branche `main` ;
   - avec *Required reviewers* : toi. Chaque mise en ligne attendra ton clic, après un coup d'œil à la préproduction.
2. Saisir ses secrets, les mêmes que pour la préproduction, sans `BASIC_USER` ni `BASIC_PASSWORD` :

   ```sh
   gh secret set SFTP_HOST --env production
   gh secret set SFTP_USER --env production
   gh secret set SFTP_PASSWORD --env production
   gh secret set SFTP_KNOWN_HOSTS --env production < known_hosts
   ```

   Le fichier `known_hosts` s'obtient avec `ssh-keyscan <serveur SFTP> > known_hosts`.
3. Créer la variable de dépôt `PRODUCTION` avec la valeur `send`.
4. Onglet *Actions*, *Check and deploy*, *Run workflow*, puis approuver l'envoi. Le site arrive dans `www/_site`, inaccessible aux visiteurs.

### Relecture de fond par Julien

**Bloquante : pas de jour J sans l'accord de Julien après cette relecture.** Elle se fait sur `preprod.juliendelrio.fr`, une fois le nouveau site au niveau de l'ancien.

- [ ] Julien est prévenu que le site est prêt à relire.
- [ ] Accueil, CV, contact, mentions légales et vie privée.
- [ ] Les 13 billets : texte, images, légendes, descriptions, passages datés.
- [ ] Corrections faites, puis revues en préproduction.
- [ ] Accord de Julien pour la mise en ligne. Tout changement de contenu ensuite lui est signalé.

## 2. Jour J

Compter 30 minutes, à un moment calme.

- [ ] Aucun billet ajouté ou modifié sur WordPress depuis le 29 décembre 2026. Sinon, le reprendre d'abord.
- [ ] Relecture de fond terminée, et accord de Julien donné.
- [ ] Préparation terminée, dernier envoi réussi, version « avant » du fichier sous la main.

1. Par SFTP, remplacer `www/.htaccess` par la version « après ».
2. Dans une fenêtre privée, ouvrir l'accueil, un billet, le CV et `site2023.juliendelrio.fr`. **Au moindre doute, revenir en arrière d'abord, chercher ensuite.**
3. Passer la variable `PRODUCTION` à `online`, puis relancer *Run workflow* et approuver. Toutes les anciennes adresses sont alors contrôlées sur `juliendelrio.fr`.
4. Ouvrir une page du site, puis vérifier dans Umami, *Temps réel*, que la visite apparaît avec le bon pays.
5. Dans la Search Console, soumettre à nouveau `/sitemap.xml`.
6. Vérifier l'aperçu d'un billet dans le [Post Inspector](https://www.linkedin.com/post-inspector/) de LinkedIn.
7. Publier la version `1.0.0`.

## Revenir à WordPress

1. Remettre la version « avant » de `www/.htaccess` par SFTP. L'effet est immédiat.
2. Vérifier `juliendelrio.fr` dans une fenêtre privée.
3. Repasser la variable `PRODUCTION` à `send`.

Les navigateurs peuvent garder quelque temps les redirections des étiquettes et des archives. Les billets et les pages principales ne sont pas concernés : leur adresse est la même dans les deux sites.

## 3. Les semaines suivantes

- [ ] Suivre les erreurs 404 et l'indexation dans la Search Console.
- [ ] Activer HSTS une fois le HTTPS vérifié, `www` compris.
- [ ] Mettre à jour WordPress et ses extensions à la main : derrière un mot de passe, les mises à jour automatiques peuvent ne plus se lancer.
- [ ] Une fois l'ancien site inutile, vérifier la sauvegarde, puis supprimer ses fichiers et sa base. Garder `www/.htaccess`, `www/_site` et `www/_preprod`.
