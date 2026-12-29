# Adresses de l'ancien site et redirections

Inventaire relevé le 27 décembre 2026, complété le 29 avec 3 billets publiés entre-temps, dans le plan du site, l'API et les pages publiques de juliendelrio.fr.

**Principe :** les billets et les pages principales gardent leur adresse exacte. Une redirection 301 ne sert que pour ce qui change.

## Adresses conservées (aucune redirection)

| Adresse | Titre |
|---|---|
| `/` | Accueil |
| `/articles/` | Liste des billets |
| `/contact/` | Contact (renvoie vers LinkedIn) |
| `/2026/12/28/lia-cest-addictif-et-la-charge-mentale/` | L’IA, c’est addictif : et la charge mentale ? |
| `/2026/12/28/mes-automatisations-de-n8n-a-mon-agent-hermes/` | Mes automatisations : de n8n à mon agent Hermes |
| `/2026/12/28/lia-dans-ma-vie-perso-ce-que-jy-gagne-ce-que-je-risque/` | L’IA dans ma vie perso : ce que j’y gagne, ce que je risque |
| `/2026/12/27/dev-agentique-2-ans-dans-le-retro-du-chat-a-claude-code/` | Dev agentique : 2 ans dans le rétro, du chat à Claude Code |
| `/2025/11/20/transcrire-de-longs-fichiers-audio-avec-n8n/` | Transcrire de longs fichiers audio avec n8n |
| `/2025/10/26/developper-avec-lia-mon-premier-plugin-wordpress/` | Développer avec l'IA : mon premier plugin WordPress |
| `/2025/08/19/vibe-coding-retour-dexperience-avec-roo-code-et-wordpress/` | Vibe Coding : retour d'expérience avec Roo Code et WordPress |
| `/2025/02/20/jai-joue-avec-chatgpt-4-construire-une-liste-projets-open-source-avec-n8n-chatgpt-et-google-sheets/` | J'ai joué avec ChatGPT #4 |
| `/2024/12/26/jai-joue-avec-chatgpt-3-je-me-suis-enfin-lance-jai-cree-mes-propres-gpts/` | J'ai joué avec ChatGPT #3 |
| `/2024/09/20/budibase-un-bon-outil-pour-la-transformation-numerique-des-entreprises/` | Budibase, un bon outil pour la transformation numérique des entreprises |
| `/2024/01/03/jai-joue-avec-chatgpt-2-chatgpt-et-vulgariser-un-concept/` | J'ai joué avec ChatGPT #2 |
| `/2023/12/04/jai-joue-avec-chatgpt-1/` | J'ai joué avec ChatGPT #1 |
| `/2023/03/10/quel-contenu-trouver/` | Quel contenu trouver ? |

Soit **13 billets**, repris le 29 décembre 2026. Refaire l'inventaire juste avant la bascule.

## Redirections 301

| Ancienne adresse | Nouvelle adresse |
|---|---|
| `/category/blog/`, `/category/non-classe/` et leurs pages suivantes | `/articles/` |
| `/tag/…` (32 étiquettes, liste ci-dessous) | `/articles/` |
| `/author/…` | `/` |
| `/feed/` | Flux RSS du nouveau site |
| `<adresse d'un billet>/feed/` | Le billet |
| `/sitemap_index.xml`, `/wp-sitemap.xml` | `/sitemap.xml` |
| `/?p=…` : liens courts des 13 billets, de `/contact/` (97) et de `/articles/` (11) | La page correspondante |
| `/AAAA/`, `/AAAA/MM/`, `/AAAA/MM/JJ/` (archives par date) | `/articles/` |
| `/element_category/…`, `/fusion_tb_category/…` (pages techniques du thème WordPress) | `/` |
| `http://` et `www.` | `https://juliendelrio.fr`, en une seule redirection |

Google peut traiter comme des erreurs les redirections vers une page trop différente. C'est acceptable pour les étiquettes : 32 pour 10 billets, donc sans contenu propre. La Search Console le confirme : aucun clic sur une étiquette en 16 mois.

## Images

38 fichiers dans `/wp-content/uploads/`, plus leurs variantes redimensionnées. Celles des billets sont reprises. L'ancienne adresse de chaque image principale, et de ses variantes, redirige vers l'image de partage du billet (`<adresse du billet>partage.jpg`). Les autres (logos d'entreprises, essais) répondent 404.

## Points traités pendant la reprise

- Le billet « ChatGPT #2 » affiche quatre images hébergées sur `bonjour.mipih.net`. Les mêmes noms de fichier existent dans `/wp-content/uploads/2024/01/` (`Chat-1.jpg` à `Chat-4.jpg`) . Le billet a été corrigé dans WordPress, et la reprise utilise les copies locales.
- Aucun commentaire public dans l'API : rien à reprendre.
- Le 27 décembre 2026, plusieurs pages ont répondu en erreur 500, parfois de façon intermittente (`/articles/` en erreur, puis correcte).

## Constats de la Search Console

Consultée le 27 décembre 2026 (performances sur 16 mois, indexation, liens, exploration).

- **Inventaire confirmé** : aucun billet ni aucune page de contenu ne manquait. Seules les pages techniques du thème ont été ajoutées aux redirections.
- **Pages à protéger en priorité**, par nombre de clics : l'accueil, puis les billets n8n, Vibe Coding et plugin WordPress.
- **Indexation** : 4 billets sur les 9 d'alors sont indexés (n8n, plugin WordPress, Vibe Coding, ChatGPT #4). Les 5 autres gardent quand même leur adresse.
- **Liens externes** : tous pointent vers l'accueil.
- **Plan du site** : déclaré à l'adresse `/sitemap.xml`. Garder cette adresse et le soumettre à nouveau après la bascule.
- **Ancien site** : Google connaît déjà `site2023.juliendelrio.fr`. Quand ce sous-domaine servira l'ancien WordPress, le bloquer par un en-tête `X-Robots-Tag: noindex` ou un mot de passe, pour éviter le contenu en double.

## Contrôle

`tests/server/` vérifie chaque adresse sur un vrai Apache à chaque pull request, puis sur le serveur après chaque envoi. Les règles sont dans `static/.htaccess`.

## Étiquettes

`agent-autonome-de-programmation`, `api-rest-wordpress`, `automation`, `automation-developpement-logiciel`, `blog`, `chatgpt`, `claude-ai`, `claude-code`, `coder-avec-intelligence-artificielle`, `contenu`, `cout-developpement-avec-ia`, `creation-plugin-wordpress-avec-ia`, `custom-post-types-wordpress`, `developpement-avec-ia`, `generer-code-avec-ia`, `google-sheets`, `ia`, `ia-et-open-source`, `lowcode`, `n8n`, `nocode`, `open-source`, `plugin-wordpress`, `productivite-developpeurs-ia`, `retour-dexperience-vibe-coding`, `roo-code`, `roo-code-vs-chatgpt`, `roo-code-vscode`, `souverain`, `transfonum`, `transformationnumerique`, `vibe-coding`
