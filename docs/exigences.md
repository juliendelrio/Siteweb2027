# Exigences du site

**Brouillon à valider.** Complète `contraintes-hebergement.md` (ce que l'hébergement impose) et `decisions.md`.

Chaque exigence porte son mode de contrôle : **[auto]** bloque la pull request ou le déploiement, **[manuel]** à vérifier avant la mise en ligne puis de temps en temps, **[suivi]** surveillé une fois en ligne.

En cas de conflit, priorité dans cet ordre : sécurité et vie privée, accessibilité, fidélité à la maquette, performance, confort de développement.

## 1. Performance

- Sur mobile : LCP sous 2,5 s, CLS sous 0,1, INP sous 200 ms. [suivi]
- Score Lighthouse mobile d'au moins 95 en performance sur l'accueil, un billet et le CV. [auto]
- Accueil : 300 Ko au plus au premier affichage, images différées exclues. [auto]
- Aucun JavaScript par défaut. Seule exception prévue : le script de mesure d'audience, chargé sans bloquer l'affichage. [auto]
- Images en AVIF ou WebP, en plusieurs tailles, dimensions déclarées. Chargement différé, sauf pour l'image principale. [auto]
- Le portrait (331 Ko en PNG) et les images de billets sont recompressés à la génération. [auto]
- Police Archivo servie par le site, en WOFF2, limitée aux caractères et graisses utiles. [auto]
- Cache long pour les fichiers dont le nom contient une empreinte, court pour les pages. Compression activée. [manuel]

## 2. Mobile

- Conception à partir de 320px de large, sans défilement horizontal. [auto]
- Les maquettes mobiles font foi à 390px, les maquettes ordinateur à 1280px. [manuel]
- Une seule page HTML par adresse, adaptée par le CSS : pas de version mobile séparée. [manuel]
- Zones tactiles de 44px de haut au moins pour le menu, les boutons et les liens isolés. [manuel]
- Zoom jamais bloqué, texte lisible à 200 %. [manuel]
- Essais sur un vrai Android et un vrai iPhone avant la bascule. [manuel]

## 3. Référencement (SEO)

- Adresses des billets inchangées, redirections 301 pour les autres : voir `redirections.md`. [auto]
- Une seule adresse par page : HTTPS, sans `www`, barre oblique finale, balise canonique. [auto]
- Titre et description propres à chaque page, un seul `h1`. [auto]
- `sitemap.xml`, `robots.txt` et flux RSS, à l'adresse du flux actuel ou redirigés depuis elle. [auto]
- Données structurées : `Person` pour l'accueil, `BlogPosting` pour les billets. [auto]
- Balises de partage Open Graph, avec image, pour LinkedIn et les autres réseaux. [auto]
- Ancien site et préproduction exclus de l'indexation. [manuel]
- Aucun lien interne cassé. [auto]
- Suivi de l'indexation après la bascule dans la Search Console, qui n'ajoute rien aux pages. [suivi]

## 4. Résilience

- Le contenu et la navigation fonctionnent sans JavaScript. Sans CSS, la page reste lisible dans le bon ordre. [manuel]
- Aucune ressource tierce nécessaire à l'affichage. Une panne d'Umami ne se voit pas. [auto]
- Un échec de génération ou de contrôle ne touche jamais au site en ligne. [auto]
- Une panne pendant l'envoi ne laisse pas un site incohérent : fichiers d'abord, pages ensuite, suppressions à la fin. [manuel]
- Retour à la version précédente en moins de 15 minutes, procédure écrite et testée avant la bascule. [manuel]
- Le site entier peut être régénéré à partir du dépôt seul, et hébergé ailleurs sans modification du contenu. [manuel]
- Versions figées : Hugo et actions GitHub. [auto]
- Une copie du dépôt existe hors de GitHub. [manuel]
- Page 404 utile. Surveillance externe de la disponibilité et de l'expiration du certificat. [suivi]

## 5. Sécurité

- Aucun code exécuté sur le serveur pour le nouveau site. [auto]
- En-têtes HTTP : `Content-Security-Policy` stricte sans `unsafe-inline`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, interdiction d'affichage dans une iframe. [auto]
- HSTS activé après vérification du HTTPS. Sans `includeSubDomains` tant que tous les sous-domaines n'ont pas de certificat valide. [manuel]
- Listage des dossiers désactivé, fichiers cachés inaccessibles. [auto]
- Accès SFTP dans les secrets GitHub, réservés au déploiement depuis `main` et inaccessibles aux pull requests. Clé d'hôte du serveur vérifiée. [manuel]
- Actions GitHub limitées aux droits nécessaires et figées par empreinte de commit. [auto]
- `main` protégée : passage par pull request, contrôles réussis obligatoires. Double authentification sur GitHub et chez l'hébergeur. [manuel]
- Détection de secrets active sur le dépôt. [auto]
- `/.well-known/security.txt` pour signaler une faille, avec le signalement privé de GitHub comme contact, sans e-mail publié. [auto]
- L'ancien WordPress est temporaire, mais partage l'espace du nouveau site : à jour, accès protégé par mot de passe, puis supprimé, base comprise, après une sauvegarde dont la restauration a été testée. [manuel]

## 6. Accessibilité

- Objectif : WCAG 2.2 niveau AA. [auto] et [manuel], car les outils automatiques ne détectent qu'une partie des problèmes.
- Navigation complète au clavier, focus toujours visible, lien d'évitement vers le contenu. [manuel]
- Contraste de 4,5:1 au moins pour le texte. Couples de la maquette mesurés entre 4,96 et 14,95 : conformes. [auto]
- Focus blanc dans le bandeau réseaux : celui de la maquette y a un contraste de 1:1, donc invisible. **Écart assumé avec la maquette.** [manuel]
- Texte alternatif obligatoire pour les images de billet, vide si l'image est décorative. [auto]
- Langue de la page déclarée, titres hiérarchisés, zones de page identifiées. [auto]
- Page courante du menu signalée visuellement, et pas seulement par `aria-current`. [manuel]
- Respect des réglages de mouvement réduit et de contraste forcé. [manuel]
- Essai avec un lecteur d'écran (NVDA et VoiceOver) sur l'accueil, un billet et le CV. [manuel]

## 7. Vie privée, dès la conception et par défaut

- Aucun cookie, aucun stockage local, aucun traceur : **pas de bandeau de consentement**. [auto]
- Aucune requête vers un tiers à l'affichage, hors notre propre serveur Umami. Les maquettes chargent Archivo depuis Google Fonts : **la police sera servie par le site**. [auto]
- Pas de contenu intégré (vidéo, message de réseau social) : un lien ou une image à la place. [auto]
- Réseaux sociaux en simples liens, sans bouton de partage actif. [auto]
- Mesure d'audience avec Umami : hébergé par nos soins, sur un sous-domaine, sans cookie, limité aux pages vues et à la provenance. Réglage « Ne pas me pister » du navigateur respecté, durée de conservation limitée, conditions d'exemption de consentement de la CNIL à vérifier avant l'activation. [manuel]
- Aucune autre donnée collectée : pas de formulaire, pas de compte. [auto]
- Métadonnées des images (GPS, appareil, auteur) retirées à la génération. [auto]
- Page « Mentions légales et vie privée » : hébergeur, journaux techniques conservés par celui-ci, droits et contact. [manuel]
- Données de l'ancien WordPress (commentaires, messages de formulaire, comptes) : inventaire, puis suppression de ce qui n'est plus utile. [manuel]

## 8. Contenu et publication

- Un billet sans titre, date, description, image ou texte alternatif est refusé. [auto]
- Aucune publication sans relecture humaine de la pull request. [manuel]
- Le dépôt étant public, un brouillon poussé est visible de tous. [à garder en tête]
- Règles d'écriture du design system appliquées : typographie française, dates en toutes lettres, pas de superlatifs. [manuel]

## 9. Sobriété et entretien

- Une dépendance n'est ajoutée que si elle évite plus de travail qu'elle n'en crée. [manuel]
- Mise à jour de Hugo choisie, jamais subie : une ou deux fois par an, ou en cas de faille. [manuel]
- Coût d'hébergement inchangé. [manuel]

## Choix faits le 27 décembre 2026

1. **Contact** : renvoi vers LinkedIn. Ni adresse e-mail publiée, ni formulaire.
2. **Mesure d'audience** : Umami, hébergé par nos soins.
3. **Commentaires** : abandonnés, renvoi vers LinkedIn.
4. **Ancien site** : WordPress gardé tel quel quelques semaines, puis sauvegardé ailleurs et supprimé.
5. **Langue** : français seul pour commencer.

Reste à décider : les écarts internes à la maquette, voir `design/README.md`.

## Pages sans maquette

Billet, liste des billets, contact, page 404, mentions légales.
