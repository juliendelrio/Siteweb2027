# Exigences du site

**Brouillon à valider.** Complète `contraintes-hebergement.md` (ce que l'hébergement impose) et `decisions.md`.

Chaque exigence porte son mode de contrôle : **[auto]** bloque la pull request ou le déploiement, **[manuel]** à vérifier avant la mise en ligne puis de temps en temps, **[suivi]** surveillé une fois en ligne.

En cas de conflit, priorité dans cet ordre : sécurité et vie privée, accessibilité, fidélité à la maquette, performance, confort de développement.

## 1. Performance

- Sur mobile : LCP sous 2,5 s, CLS sous 0,1, INP sous 200 ms. [suivi]
- Score Lighthouse mobile d'au moins 95 en performance sur l'accueil, un billet et le CV. [auto]
- Chaque page : 300 Ko au plus au premier affichage, images différées exclues. [auto]
- Aucun JavaScript par défaut. Deux exceptions : le script de mesure d'audience, chargé sans bloquer l'affichage, et le bouton pour la refuser, sur la page des mentions légales. [auto]
- Images en AVIF ou WebP, en plusieurs tailles, dimensions déclarées. Chargement différé, sauf pour l'image principale. [auto]
- Le portrait (331 Ko en PNG) et les images de billets sont recompressés à la génération. [auto]
- Police Archivo servie par le site, en WOFF2, limitée aux caractères et graisses utiles. [auto]
- Cache long pour les fichiers dont le nom contient une empreinte, court pour les pages. Compression activée. [manuel]

## 2. Mobile

- Conception à partir de 320px de large, sans défilement horizontal. [auto]
- Les maquettes font foi à 390px (mobile), 768px (tablette, pour l'accueil et le billet) et 1280px (ordinateur). Accueil de référence : `Accueil33`. [manuel]
- Passage de mobile à ordinateur à 768px, article élargi dès 1100px. [manuel]
- Billets et frise en 3 colonnes dès que le panneau offre 720px utiles. Le CSS du design system ne le fait qu'à 828px pour les billets : **à corriger dans les styles du site**. Rendu à contrôler entre 890 et 1020px de large. [auto]
- Une seule page HTML par adresse, adaptée par le CSS : pas de version mobile séparée. [manuel]
- Zones tactiles de 44px de haut au moins pour le menu, les boutons et les liens isolés. [manuel]
- Zoom jamais bloqué, texte lisible à 200 %. [auto] et [manuel]
- Essais sur un vrai Android et un vrai iPhone avant la bascule. [manuel]

## 3. Référencement (SEO)

- Adresses des billets inchangées, redirections 301 pour les autres : voir `redirections.md`. [auto]
- Une seule adresse par page : HTTPS, sans `www`, barre oblique finale, balise canonique. [auto]
- Titre et description propres à chaque page, un seul `h1`. [auto]
- `sitemap.xml`, `robots.txt` et flux RSS, à l'adresse du flux actuel ou redirigés depuis elle. [auto]
- Données structurées : `Person` pour l'accueil, `BlogPosting` et fil d'Ariane (`BreadcrumbList`) pour les billets. [auto]
- Grandes images autorisées dans les résultats (`max-image-preview:large`). [auto]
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
- Navigation complète au clavier, focus toujours visible, lien d'évitement vers le contenu. [auto] et [manuel]
- Contraste de 4,5:1 au moins pour le texte. Couples de la maquette mesurés entre 4,96 et 14,95 : conformes. [auto]
- Focus blanc dans le bandeau réseaux, comme dans le design system. [manuel]
- Code et tableaux larges : ils défilent dans leur cadre, accessible au clavier, jamais la page entière. [auto]
- Texte alternatif obligatoire pour les images de billet, vide si l'image est décorative. [auto]
- Langue de la page déclarée, titres hiérarchisés, zones de page identifiées. [auto]
- Page courante du menu signalée visuellement, et pas seulement par `aria-current`. [manuel]
- Respect des réglages de mouvement réduit et de contraste forcé. [manuel]
- Essai avec un lecteur d'écran (NVDA et VoiceOver) sur l'accueil, un billet et le CV. [manuel]

## 7. Vie privée, dès la conception et par défaut

- Aucun cookie, aucun stockage local (sauf le refus de la mesure d'audience, à la demande du visiteur), aucun traceur publicitaire : **pas de bandeau de consentement**. [auto]
- Aucune requête vers un tiers à l'affichage, hors notre propre serveur Umami. Le design system charge Archivo depuis Google Fonts : **la police sera servie par le site** (issue n° 1). [auto]
- Pas de contenu intégré (vidéo, message de réseau social) : un lien ou une image à la place. [auto]
- Réseaux sociaux en simples liens, sans bouton de partage actif. [auto]
- Mesure d'audience avec Umami : hébergé par nos soins, sur un sous-domaine, sans cookie, sans paramètres d'adresse ni identification des visiteurs. Réglage « Ne pas me pister » du navigateur respecté, bouton de refus, conservation limitée à 24 mois (la CNIL recommande 25 mois au plus). Rien n'est compté en préproduction. [manuel]
- Aucune autre donnée collectée : pas de formulaire, pas de compte. [auto]
- Métadonnées des images (GPS, appareil, auteur) retirées à la génération. [auto]
- Page « Mentions légales et vie privée » : hébergeur, journaux techniques conservés par celui-ci, droits et contact. [manuel]
- Données de l'ancien WordPress (commentaires, messages de formulaire, comptes) : inventaire, puis suppression de ce qui n'est plus utile. [manuel]

## 8. Contenu et publication

- Un billet sans titre, date, description, image ou texte alternatif est refusé. [auto]
- Adresse du post LinkedIn : champ facultatif de chaque billet. Sans elle, « Réagir sur LinkedIn » mène au profil. [auto]
- Liste des billets paginée dès le départ, pagination masquée tant qu'il n'y a qu'une page. [auto]
- Dans un même billet, chaque section peut s'afficher en 1, 2 ou 3 colonnes. Sur mobile, toujours une seule colonne, dans l'ordre de lecture. Pas encore maquetté. [manuel]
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

6. **Maquettes** : complètes et validées, décisions et écarts dans `design/README.md`.

## Reste à fournir

- Mentions légales : hébergeur, conditions de réutilisation, mesure d'audience, durée de conservation des journaux.
- Adresses des posts LinkedIn des billets.
- Rendu des sections en 2 et 3 colonnes, à valider sur une proposition.
