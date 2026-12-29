---
title: "Développer avec l’IA : mon premier plugin WordPress"
date: 2025-10-26
description: "Retour sur WP CPT REST API, mon premier plugin WordPress, développé avec l’aide de l’IA."
cover: cover.jpg
coverAlt: "Une personne développe un plugin WordPress sur un grand écran"
---

<!-- Trial post: text of the Billet33 mockup, replaced by the real one in step 4. -->

J’ai mis en ligne mon premier plugin WordPress, WP CPT REST API. Je l’ai développé avec l’aide de l’IA, dans la suite de [mes essais de vibe coding avec Roo Code](/2025/08/19/vibe-coding-retour-dexperience-avec-roo-code-et-wordpress/).

## Le besoin de départ

Ouvrir les contenus d’un site WordPress à d’autres outils demande beaucoup de tâches répétitives :

- créer les points d’accès de l’API ;
- gérer l’authentification et la sécurité ;
- écrire puis tenir à jour la documentation.

Le plugin s’en charge depuis l’administration du site, sans une ligne de code. La documentation est servie à l’adresse `/openapi`.

### Ce que contient le plugin

| Fonction | À quoi elle sert | Statut |
|---|---|---|
| API REST | Lire, créer, modifier et supprimer des contenus | Incluse |
| Clés d’API | Autoriser chaque application séparément | Incluses |
| Documentation | Décrire l’API au format OpenAPI 3.0.3 | Automatique |
| Toolset | Prendre en charge les champs créés avec Toolset | En option |
{caption="Fonctions du plugin"}

### Un appel, en pratique

Une application envoie sa clé dans l’en-tête `Authorization` et reçoit du JSON :

```bash {label="Exemple d’appel à l’API"}
# Exemple provisoire : adresse, contenu et clé à remplacer
curl "https://exemple.fr/wp-json/mon-espace/v1/conferenciers?per_page=20&page=1" \
  --header "Authorization: Bearer VOTRE_CLE_API" \
  --header "Accept: application/json"

{
  "id": 42,
  "type": "conferencier",
  "title": "Prénom Nom",
  "fields": { "societe": "Exemple", "session": "Titre de la conférence" }
}
```

## Un cas concret : le DevFest Toulouse

Le plugin gère les conférenciers, les conférences et les sponsors du site. L’import se fait en trois temps :

1. les conférences sont préparées dans Sessionize ;
2. un workflow n8n récupère les données ;
3. le plugin les enregistre dans WordPress.

> « Citation provisoire : un court passage à mettre en avant, sur deux ou trois lignes au maximum. »
{source="Source de la citation"}

## Développer avec l’IA

J’ai commencé avec Roo Code, puis je suis passé à Claude Code. Le code est ouvert, sur [le dépôt GitHub du plugin](https://github.com/JulienDelRio/wp-cpt-rest-api).

![Illustration : Vibe Coding, retour d’expérience avec Roo Code et WordPress](vibe-coding.jpg "L’illustration de mon billet précédent, consacré au vibe coding.")
