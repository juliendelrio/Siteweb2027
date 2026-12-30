---
title: "Mes automatisations : de n8n à mon agent Hermes"
date: 2026-12-28T14:03:33
description: "Ce que l’IA a changé dans mes automatisations : des workflows n8n créés par Claude, et Hermes, un agent disponible 24 h sur 24."
cover: cover.webp
coverAlt: "Titre de l’article et quatre repères : 5 300 projets listés, 8 outils connectés à Claude, un agent disponible 24 h sur 24, et le contrôle que je garde"
---

Troisième article de ma série de fin d’année sur ce que l’IA a changé pour moi. Lundi, c’était [le code](/2026/12/27/dev-agentique-2-ans-dans-le-retro-du-chat-a-claude-code/). Hier, [ma vie perso](/2026/12/28/lia-dans-ma-vie-perso-ce-que-jy-gagne-ce-que-je-risque/). Aujourd’hui, mes automatisations. Et demain, le côté addictif et la charge mentale.

L’automatisation, j’en fais depuis pas mal d’années, grâce à [n8n](https://n8n.io/). Avec l’IA, j’accélère. Et je m’habitue à ne plus tout faire moi-même.

## De l’IA dans mes workflows

Début 2025, je tombais souvent sur des listes de projets open source incomplètes. J’ai donc construit [la mienne avec n8n](/2025/02/20/jai-joue-avec-chatgpt-4-construire-une-liste-projets-open-source-avec-n8n-chatgpt-et-google-sheets/). Le workflow récupérait les infos des dépôts, et GPT-3.5 les classait. Bon, il me sortait parfois des catégories que je ne lui avais jamais données.

J’en étais à plus de 5 300 projets. Mais j’ai stoppé les workflows dont je n’exploitais pas les résultats. Trop d’automatisation tue l’automatisation.

Par contre, j’ajoute toujours des nœuds d’IA dans mes workflows, pour qualifier, relire ou analyser.

## Claude fait mes workflows mieux que moi

En novembre 2025, j’ai publié [un workflow pour transcrire de longs fichiers audio](/2025/11/20/transcrire-de-longs-fichiers-audio-avec-n8n/). Claude et ChatGPT m’aidaient déjà, mais aucun workflow généré ne marchait tel quel. J’y ai passé plusieurs semaines et des dizaines d’itérations. Je pense que maintenant, je pourrais faire la même chose en quelques heures…

Aujourd’hui, je confie à Claude la réalisation de mes workflows. Et je me suis vite rendu compte qu’il était meilleur que moi là-dessus. Il faut dire que le MCP de n8n, le connecteur qui lui permet de les créer directement, est vraiment bien conçu.

## Pourquoi je garde n8n

Je garde n8n pour toutes les automatisations où je veux du déterminisme : les mêmes étapes, dans le même ordre, à chaque fois. C’est vraiment l’intérêt de la plateforme. Et je la trouve toujours magnifique.

## Claude, branché un peu partout

Depuis quelque temps, je fais aussi des semi-automatisations directement depuis Claude. Je lui ai connecté Gmail, Google Agenda, GitHub, Google Drive, Slack, mon site perso, mon NocoDB pour manipuler quelques données, et même le site du DevFest Toulouse.

Grâce à ça, il m’aide à rédiger des articles, à produire des données ou à prospecter des sponsors pour le DevFest.

## Hermes, mon agent disponible 24 h sur 24

Depuis quelques semaines, j’accélère encore avec [un agent Hermes](https://hermes-agent.nousresearch.com/), installé sur mon serveur. Il est disponible 24 heures sur 24 et se déclenche au bon moment, sans que j’aie à le lancer.

J’ai commencé petit : il me notifie de mes rendez-vous du jour et du lendemain. Il peut aussi aller piocher dans mes mails, pour vérifier que je n’ai pas oublié d’infos.

Et maintenant, il s’occupe de ma veille. Toutes les 6 heures, il récupère les tweets que j’ai mis en signets. Il qualifie leur contenu, les enregistre dans mon NocoDB pour que j’aie l’historique, puis me notifie dans Slack. X représente 90 % de ma veille, et je ne rate plus ce que j’y vois d’intéressant. C’est une hyper accélération pour moi.

Pour ça, j’ai mis 5 $ sur la plateforme d’API de X. Ça coûte quelques centimes par jour : j’en ai pour longtemps avant de les écouler.

## La suite : lui confier mes correctifs

J’ai encore plein de pistes, mais tout ça prend du temps. Dans l’ordre, j’aimerais qu’il puisse :

- patcher automatiquement mon serveur, qui tourne avec Coolify ;
- corriger les dépendances signalées par Dependabot sur GitHub ;
- corriger des bugs sur certains projets.

Je pense que tout ça pourrait être automatisé à 100 %.

## Accepter de perdre un peu le contrôle

J’ai encore besoin de garder la main sur le développement fonctionnel de mes projets. Mais sur les corrections de bugs pures, je me dis qu’il y a moyen.

Petit à petit, je me fais à l’idée de perdre un peu le contrôle, au bénéfice des agents que je mets en place. En échange, je gagne énormément de temps, et parfois de la qualité. Je vois donc ce schéma grandir dans les semaines et les mois à venir.

C’était le troisième article de ma série de fin d’année sur ce que l’IA a changé pour moi. Après le code, ma vie perso et mes automatisations, on termine demain avec le revers : [le côté addictif et la charge mentale](/2026/12/28/lia-cest-addictif-et-la-charge-mentale/).
