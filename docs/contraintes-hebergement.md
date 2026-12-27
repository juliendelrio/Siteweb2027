# Contraintes techniques d'hébergement

Le site remplace le WordPress de juliendelrio.fr, **sur le même hébergement mutualisé d'entrée de gamme**.

Niveaux de preuve : **[client]** relevé dans l'espace client ou le DNS public le 27 décembre 2026, **[doc]** documentation de l'hébergeur, **[web]** résumé de recherche, à confirmer, **[choix]** décision de conception déduite du reste.

## Exécution

- Serveur web Apache mutualisé, `.htaccess` et réécriture d'URL disponibles. [doc]
- Aucun processus permanent : pas de serveur Node.js, pas de conteneur, pas de rendu côté serveur en JavaScript. [choix]
- PHP est le seul langage serveur à envisager. Version active : 8.4. [client] Elle se règle dans l'espace client ou `.ovhconfig`, pas dans `.htaccess` ; `php.ini` non modifiable. [doc]
- Pas d'accès SSH : aucune commande à lancer sur le serveur (ni `npm`, ni `composer`, ni migration). [doc]
- Tâches planifiées : une fois par heure au plus. À éviter. [doc]
- Pas de CDN : le poids des pages et le cache du navigateur comptent d'autant plus. [client] [choix]
- Pare-feu applicatif actif : il peut refuser certaines requêtes automatisées (un test avec `curl` reçoit une erreur 403, un autre outil lit la page). En tenir compte pour les tests après déploiement et un éventuel formulaire. [client]

**Conséquence : le site est généré avant l'envoi, et le serveur ne distribue que des fichiers statiques.** PHP reste réservé à un besoin précis, comme un formulaire de contact.

## Ressources

- Stockage de 1 000 Mo, dont environ la moitié déjà utilisée : il reste près de 500 Mo tant que WordPress est en place. [client]
- Viser moins de 300 Mo pour le site publié, afin que les deux tiennent ensemble pendant la bascule ; images redimensionnées et compressées à la génération. [choix]
- Une seule base de données (MySQL 8.0, 256 Mo), déjà prise par WordPress. [client] Le nouveau site n'en utilise pas. [choix]
- Un seul site configuré aujourd'hui, avec `www` pour dossier racine. Tous les domaines associés, dont `site2023.juliendelrio.fr`, affichent ce même dossier. [client]
- Une préproduction semble possible : un sous-domaine avec son propre dossier, protégé par mot de passe et non indexé. À tester. [client] [choix]

## Déploiement

- Construire hors du serveur (poste local ou GitHub Actions), puis envoyer uniquement le résultat. [choix]
- Envoi par SFTP, disponible sur l'hébergement. [client]
- L'intégration Git de l'hébergeur (GitHub seulement) est une alternative, mais elle demanderait une branche contenant le site déjà généré. [doc] [choix]
- Identifiants uniquement dans les secrets GitHub, jamais dans ce dépôt public. [choix]
- Ne pas publier `design/`, `docs/` ni les sources. [choix]

## Remplacement du WordPress

- Conserver les adresses existantes, sinon prévoir des redirections 301 : `/AAAA/MM/JJ/titre/` pour les billets, `/articles/`, `/contact/`. Liste complète dans `redirections.md`. [choix]
- Exporter les billets, les pages et les médias, et sauvegarder fichiers et base **avant** toute suppression. [choix]
- Remplacer le `.htaccess` de WordPress, dont les règles renverraient les adresses vers `index.php`. [choix]
- Dans la zone DNS, ne pas toucher aux enregistrements de messagerie (MX, SPF, etc.). [choix]

### Ancien site conservé sur `site2023.juliendelrio.fr`

L'ancien WordPress reste en place quelques semaines à cette adresse, sans modification de contenu. Une fois le nouveau site jugé satisfaisant, il est sauvegardé ailleurs puis supprimé, base comprise. [choix]

- WordPress et sa base restent donc en place : le nouveau site dispose d'environ 500 Mo. [client]
- Il faut deux dossiers distincts, alors que tous les domaines partagent `www` aujourd'hui. [client] Le formulaire d'ajout d'un site permet de choisir un sous-domaine et son dossier racine. [client] Comme `site2023` est déjà rattaché à `www`, il faudrait d'abord l'en détacher, ce qui peut être bloqué sur cette offre. [doc] Dans ce cas, utiliser un nouveau sous-domaine.
- Autre solution de repli : une règle `.htaccess` dans `www` qui envoie les requêtes de `site2023` vers un sous-dossier contenant WordPress. [choix]
- Changer l'adresse du site dans WordPress, sinon ses liens renverront vers `juliendelrio.fr`. [choix]
- Ajouter `site2023` au certificat, qui ne le couvre pas. [client]
- Empêcher son indexation, pour ne pas concurrencer le nouveau site. [choix]
- Le maintenir à jour et protéger l'accès par mot de passe tant qu'il est en ligne. [choix]

## HTTPS

- HTTPS obligatoire, avec redirection depuis HTTP. [choix]
- Le certificat ne couvre que `juliendelrio.fr`. [client]
- `www.juliendelrio.fr` pointe vers le seul hébergement depuis le 27 décembre 2026. [client]
- Reste à ajouter `www` au certificat, puis à rediriger `www` vers `juliendelrio.fr`. La redirection seule ne suffit pas, car l'erreur de certificat survient avant elle. [choix]

## À confirmer dans l'espace client

- Possibilité de détacher `site2023` du site actuel, pour le rajouter avec son propre dossier.
