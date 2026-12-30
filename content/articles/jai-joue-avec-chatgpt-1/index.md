---
title: "J’ai joué avec ChatGPT #1"
searchTitle: "ChatGPT : 3 essais concrets, du code au plan de com"
date: 2023-12-04T22:55:11
description: "Une page HTML, une API WordPress et un plan de communication : mes trois premiers essais avec ChatGPT."
cover: cover.webp
coverAlt: "Logo de ChatGPT"
---

Bien que je sois un peu en retard, je me suis récemment plongé dans l’univers de ChatGPT. Les inscriptions sont désormais closes, mais je me demande sérieusement s’il est judicieux de [tester ChatGPT+](/2024/01/03/jai-joue-avec-chatgpt-2-chatgpt-et-vulgariser-un-concept/). En effet, son utilisation permet de réaliser des gains de temps considérables.

Concrètement, qu’ai-je expérimenté ?

## 1. Création d’un squelette de page HTML

Je devais préparer un atelier pratique au travail pour tester une procédure de connexion Open ID Connect avec notre service Cerbere, développé par Mikaël POLLET et son équipe.

J’avais mis en place un petit workflow avec l’outil d’automatisation n8n (que j’apprécie particulièrement), avec l’aide de Mathieu Passenaud.

Cependant, il manquait une interface simple et efficace pour accueillir les participants. En quelques prompts, ChatGPT a réglé le problème et a correctement structuré le tout avec Bootstrap. Il a créé une zone dépliable et les boutons nécessaires, en générant même le JavaScript correspondant à mes attentes.

## 2. Création d’une API Rest dans WordPress

J’affectionne WordPress (oui, je fais des déclarations polémiques et je n’ai même pas peur). J’utilise le thème Avada pour simplifier la création de la structure visuelle et le plugin Toolset pour ajouter des données personnalisées. Je l’utilise notamment pour le site de l’association des parents d’élèves de Plaisance du Touch, alpe-plaisance.org, dont j’ai fait le site web.

Toolset présente cependant un défaut majeur en étant mal intégré à l’API Rest de WordPress. N’ayant pas envie de plonger dans le code WordPress, dont je ne maîtrise pas les mécanismes, j’avais du mal à récupérer une liste d’adhésions sous forme de fichier Excel pour les autres membres du bureau de l’association.

C’est là que m’est venue l’idée de voir si ChatGPT pouvait créer une API Rest avec WordPress. Et bien sûr, il le peut. En lui décrivant le format du endpoint, l’emplacement des données dans les tables WordPress et la manière dont je voulais les afficher dans le JSON, ChatGPT a fait le reste. Il a même sécurisé les méthodes pour les administrateurs et a mis en place un mécanisme de gestion du préfixe des tables.

Et là aussi, j’ai pu récupérer ça dans mon instance n8n pour générer le fichier Excel qui va bien.

## 3. Préparation d’un plan de communication interne

Dans le cadre d’un atelier pratique au travail, visant à préparer le déploiement d’un changement impactant tous les collègues du jour au lendemain, la communication joue un rôle crucial.

Étant conscient que la communication n’est pas vraiment ma compétence principale, j’ai rédigé un prompt expliquant ce que je souhaitais communiquer : un plan d’action pour faciliter le lancement d’un changement dans un outil pour les collaborateurs. J’ai indiqué les canaux que je souhaitais utiliser et exprimé le désir de prévoir des ateliers pratiques en visio. ChatGPT a généré une base de plan de communication détaillée avec une proposition de timing en semaines, que j’ai ensuite enrichie de détails.

Je vais pouvoir le présenter à notre chargée de communication interne (Amélie LEMOINE) pour le challenger… quelle pression 😱

En conclusion, ChatGPT est véritablement un outil exceptionnel. Cependant, je trouve que son utilisation n’est pas aussi intuitive que je l’imaginais. Il est nécessaire de creuser davantage, et je vous recommande également de le faire de votre côté. Ces compétences deviendront cruciales dans le futur (je ne fais que rappeler l’évidence).

Si cet article vous a plu, n’hésitez pas à me le faire savoir afin que je puisse vous proposer d’autres cas d’usage.

P.S. : Cet article a également été relu et reformulé par ChatGPT. On dit que j’écris comme je parle… J’espère que cette version est plus lisible. Alors, qu’en pensez-vous ?
