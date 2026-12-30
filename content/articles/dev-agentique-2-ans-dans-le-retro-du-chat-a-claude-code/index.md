---
title: "Dev agentique : 2 ans dans le rétro, du chat à Claude Code"
date: 2026-12-27T16:00:00
description: "33 jours de code en 2025, 210 en 2026. Du chat de ChatGPT à Claude Code et AIDD, comment mes pratiques de dev agentique ont changé, et ce qui a cassé."
cover: cover.webp
coverAlt: "Titre de l’article et trois étapes : je fais la spec, l’IA développe et teste, je fais la recette"
---

Pour finir l’année, je regarde ce que l’IA a changé pour moi. C’est une mini-série de quatre articles, un par jour : le code aujourd’hui, ma vie perso mardi, mes automatisations mercredi, et jeudi le côté addictif et la charge mentale.

En 2025, j’ai codé 33 jours sur mes projets perso et associatifs. En 2026, 210. J’ai compté les jours où j’ai au moins un commit sur GitHub, sans le boulot.

Entre les deux, j’ai changé d’outils plusieurs fois. Mais ce qui a le plus changé, c’est mon organisation.

## Du chat à Claude Code

Au départ, fin 2023, je testais dans [le chat de ChatGPT](/2023/12/04/jai-joue-avec-chatgpt-1/) : une page HTML, du code pour l’API de WordPress.

À l’été 2025, j’ai [essayé Roo Code pour développer un plugin WordPress](/2025/08/19/vibe-coding-retour-dexperience-avec-roo-code-et-wordpress/). L’IA travaillait directement dans mon éditeur, et je payais à l’usage. J’ai rechargé mon compte cinq fois en dix jours, ce qui pouvait coûter cher à la longue. Cette période me paraît tellement lointaine… Et c’est amusant de voir que, parmi les outils qui faisaient le buzz à ce moment-là, peu ont perduré en tant que tels. Mais ils ont alimenté l’écosystème.

En septembre 2025, j’ai pris mon premier abonnement Claude, pour utiliser Claude Code. Début 2026, je suis passé au forfait supérieur parce que l’abonnement de base était trop vite limité.

Je codais beaucoup plus. Mais ça manquait de structure. Je refaisais pas mal de choses d’un projet à l’autre, sans cohérence ni méthodologie.

## Le déclic : une méthode

En septembre dernier, j’ai découvert [AIDD (AI-Driven Dev)](https://github.com/ai-driven-dev/framework), un framework de développement avec l’IA, pendant une formation de deux jours donnée par [Baptiste Lafourcade](https://www.linkedin.com/in/baptistelafourcade/). C’est là que j’ai compris ce qu’est le software development life cycle (SDLC), le cycle de vie d’un développement, et pourquoi il compte autant quand ce sont des agents qui codent.

Aujourd’hui, une fonctionnalité se passe comme ça :

- Je travaille bien la spec et le résultat attendu.
- L’IA développe. Des sous-agents font les tests.
- Je fais la recette : je vérifie moi-même que ça fait ce que j’ai demandé.

Au milieu, je ne regarde plus. Si le fonctionnel est là, que la couverture de tests et l’audit de sécurité sont bons, je considère que c’est prêt pour la prod.

Parmi mes nombreux side projects pour 2027, je compte adapter mon propre SDLC. L’objectif n’est pas de proposer une alternative, mais de monter en compétence en réfléchissant aux détails de ce type d’outils.

## Coder sans être devant le PC

Depuis cette formation, j’ai aussi découvert [Orca](https://github.com/stablyai/orca), un environnement de développement open source pensé pour les agents de code. J’y fais tourner Claude Code.

Quelques semaines après, j’ai activé Orca Mobile, pour piloter depuis mon téléphone la session qui tourne à la maison. Et depuis quelques semaines, je le fais aussi de PC à PC, à travers mon VPN. Le PC reste allumé à la maison, et je continue à le faire coder à distance.

Pour mes projets perso, ça décuple ma présence devant l’ordi. Virtuellement, en tout cas.

## L’épreuve du DevFest

Le nouveau [site du DevFest Toulouse](https://devfesttoulouse.fr) a été développé avec Claude Code, et les deux derniers mois avec cette méthode. L’événement avait lieu le 19 novembre, et tout s’est accéléré juste avant : 30 commits en septembre, 311 en octobre.

Un mois avant, Claude a préparé un test de charge. Sur notre version de test, le site plafonnait à environ 16 pages par seconde, parce que chaque page était recalculée à chaque visite. Après correction, on est monté à environ 50. Le test a aussi montré que notre serveur était fatigué : 101 jours sans redémarrage.

Moins d’un mois avant l’événement, l’équipe ne savait pas encore comment gérer la distribution des badges, un moment compliqué chaque année. On s’est mis à quatre pour réfléchir au concept. J’ai codé avec Claude, Arnaud a fait les supports de badges en impression 3D, Lionel et Sébastien ont testé. On a mis en place un système un peu comme chez McDo : un écran affiche les badges à venir, et chacun peut suivre l’avancement. Ça a tellement bien marché que certains participants, en arrivant à la borne, ont été surpris qu’un bénévole leur tende leur badge.

Le jour J, notre petit VPS a très bien tenu le pic.

Est-ce que tout a été parfait ? Non. La mise en cache ajoutée après le test de charge a cassé la page des offres d’emploi de nos partenaires, qui est restée en erreur du 25 octobre au 3 novembre.

Un raté, pour moi, c’est un gros bug qui bloque quelque chose le jour de l’événement, ou qui empêche le site de fonctionner avant. On n’a pas eu ça. On a eu des détails, et des problèmes détectés assez tôt pour les corriger dans les temps.

## Partout, mais petit à petit

Il y a une limite que j’assume : les tests et l’audit de sécurité sont aussi faits par Claude. C’est Claude qui contrôle Claude. C’est pour ça que la recette, je la garde.

Et pour l’instant, j’ai surtout travaillé comme ça sur des petits projets, souvent nouveaux, avec 2 à 3 VM au maximum. Au boulot, je vais le faire sur des projets un peu plus compliqués.

Je pense qu’il faut commencer par des petits bouts de code, puis par des petites parties d’un gros projet, avant de généraliser. Je suis convaincu que ce qui marche sur les petits projets marchera sur les gros. Mais je ne l’ai pas encore prouvé, alors j’y vais petit à petit.

## Et en 2027 ?

J’ai donné trois fois cette année [une conférence sur l’IA souveraine](https://www.linkedin.com/feed/update/urn:li:activity:7534519549589794816/). Et je n’ai encore aucun projet perso développé avec un modèle souverain.

C’est mon autre chantier de 2027 : accélérer les tests de développement avec ces modèles. J’ai une méthode. Il me reste à voir si elle tient sans Claude.

C’était le premier article de ma série de fin d’année sur ce que l’IA a changé pour moi. Mardi, je sors du code : [l’IA dans ma vie perso](/2026/12/28/lia-dans-ma-vie-perso-ce-que-jy-gagne-ce-que-je-risque/), ce que j’y gagne et ce que je risque avec mes données. Mercredi, [mes automatisations](/2026/12/28/mes-automatisations-de-n8n-a-mon-agent-hermes/). Et jeudi, [le côté addictif et la charge mentale](/2026/12/28/lia-cest-addictif-et-la-charge-mentale/).
