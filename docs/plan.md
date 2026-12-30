# Plan de réalisation

**À valider avant d'écrire du code.** S'appuie sur `exigences.md`, `contraintes-hebergement.md`, `redirections.md` et `design/README.md`.

Chaque lot donne une pull request, relue avant fusion. Le WordPress actuel reste en ligne, inchangé, jusqu'au lot 7.

## Lots

### 1. Socle

- Projet Hugo à version figée, sans thème externe ni dépendance npm pour générer le site.
- Styles repris de `tokens.css` et `bundle.css`, avec les deux corrections prévues : 3 colonnes dès 720px, pas d'import Google.
- Police Archivo servie par le site, avec sa licence (issue n° 1).
- Gabarit commun : lien d'évitement, menu, pied de page.
- Contrôle GitHub Actions à chaque pull request : génération du site, HTML valide, liens internes.

**Terminé quand** une page vide au gabarit du site se génère sans erreur, en local et sur GitHub.

### 2. Essai de l'hébergement

Fait tôt, car c'est l'inconnue principale.

- Préproduction sur `preprod.juliendelrio.fr`, dans un sous-dossier de `www`, avec aiguillage par `.htaccess`, un mot de passe et `noindex`.
- Envoi par SFTP depuis GitHub Actions, avec vérification de la clé du serveur.
- Essai du `.htaccess` : redirections, en-têtes de sécurité, cache, compression, page 404.
- Vérifier que le pare-feu laisse passer les contrôles lancés depuis GitHub. Sinon, contrôler le site généré avant l'envoi.

**Terminé quand** le socle est visible en préproduction, envoyé sans intervention manuelle.

### 3. Billets

- Page de billet, liste paginée, billet précédent et suivant, flux RSS.
- Images en plusieurs tailles, en AVIF ou WebP, sans métadonnées.
- Code et tableaux défilants, citations, légendes.
- Sections en 2 ou 3 colonnes : proposition à valider sur un exemple.
- Contrôle des champs obligatoires de chaque billet.

**Terminé quand** un billet d'essai est conforme à `Billet33` à 390, 768 et 1280px.

### 4. Reprise des contenus

- Les 13 billets convertis en Markdown, avec leurs images d'origine, à la même adresse.
- Texte repris sans réécriture. Fautes ou liens morts signalés, pas corrigés d'office.
- Redirections de `redirections.md` et test automatique de chaque ancienne adresse.

**Terminé quand** les 13 billets sont relus et que toutes les anciennes adresses aboutissent.

### 5. Autres pages

- Accueil, CV, contact, 404, mentions légales.
- Expériences et bénévolat dans un seul fichier de données, commun à l'accueil et au CV.
- Redirection des anciennes images principales vers les images de partage.
- Balises de partage, données structurées, plan du site, `robots.txt`, `security.txt`.

**Terminé quand** chaque page est conforme à sa maquette.

### 6. Qualité et publication

- Contrôles bloquants : accessibilité, Lighthouse, poids des pages, aucune requête vers un tiers, en-têtes de sécurité.
- Protection de `main`, secrets réservés au déploiement.
- Umami, une fois le serveur prêt et les conditions de la CNIL vérifiées. Mettre à jour les mentions légales en même temps. Non bloquant pour la mise en ligne.
- Guide de publication d'un billet avec l'IA et le MCP GitHub, essayé sur un vrai brouillon.
- Essais manuels : clavier, lecteur d'écran, un vrai Android et un vrai iPhone.

**Terminé quand** toutes les exigences [auto] passent et que les [manuel] sont cochées.

### 7. Bascule

1. Sauvegarder WordPress (fichiers et base) et tester la restauration.
2. Ajouter `www` au certificat, et compléter les mentions légales : téléphone de l'hébergeur.
3. Rendre l'ancien site accessible à son adresse provisoire, avec mot de passe et `noindex`.
4. Envoyer le nouveau site dans `www/_site`, puis remplacer l'aiguillage de `www/.htaccess` par `hosting/routing-after.htaccess`. Le retour en arrière se fait en remettant `routing-before`, sans déplacer de fichiers.
5. Vérifier qu'aucun billet n'a été publié sur WordPress depuis la reprise, puis tester toutes les adresses de `redirections.md`.
6. Soumettre à nouveau `/sitemap.xml` dans la Search Console.

**Retour arrière** : procédure écrite et essayée au lot 2, en moins de 15 minutes.

### 8. Après la bascule

- Suivi de la Search Console et des erreurs 404 pendant quelques semaines.
- HSTS activé une fois le HTTPS vérifié.
- Ancien WordPress sauvegardé ailleurs puis supprimé, base comprise.

## Choix techniques proposés

| Sujet | Proposition | Raison |
|---|---|---|
| Billets | Un dossier par billet : `index.md` et ses images | Tout est au même endroit |
| Billets par page | 12 | Lignes complètes en 3 colonnes ; la seconde page commence au 13e billet |
| Colonnes | Un raccourci Hugo autour des sections concernées, une colonne par défaut (voir `billets.md`) | Reste lisible en Markdown |
| Images | WebP seul, en 3 à 5 tailles | Lu par tous les navigateurs récents, une seule balise comme dans la maquette |
| Coloration du code | Aucune au départ | Absente des maquettes, et évite des styles en ligne interdits par la politique de sécurité |
| Outils de contrôle | npm autorisé dans les contrôles seulement | Le site se génère avec Hugo seul |

## Risques

| Risque | Parade |
|---|---|
| L'offre bloque un second dossier racine (confirmé) | Aiguillage par `.htaccess`, testé avant et après bascule |
| Une erreur dans `www/.htaccess` coupe le site actuel | Lignes testées sur un vrai Apache, copie du fichier d'origine gardée |
| Le pare-feu refuse les tests automatiques | Essai au lot 2, contrôle avant envoi |
| Le MCP GitHub n'envoie que du texte, pas les images | Image ajoutée à la main dans la pull request, ou depuis le poste local. À trancher au lot 6 |
| Perte de référencement | Adresses inchangées, redirections testées, retour arrière possible |

## Ce que Julien doit fournir

| Pour le lot | Élément |
|---|---|
| 2 | Sous-domaine de préproduction rattaché au site existant, aiguillage collé dans `www/.htaccess`, accès SFTP saisis directement dans les secrets GitHub |
| 4 | Originaux des images s'ils ne sont pas en ligne, adresses des posts LinkedIn |
| 5 | Conditions de réutilisation des contenus, informations sur l'hébergeur pour les mentions légales |
| 6 | Adresse du serveur Umami |
| 7 | `www` dans le certificat, sauvegarde de WordPress |
