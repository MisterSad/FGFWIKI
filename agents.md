# AGENTS.md — Règles d'Intervention Wiki

## Stack & Contexte
- Wiki communautaire avec rendu Markdown / HTML sécurisé.
- TypeScript strict activé.

## Commandes de Validation (Quality Gate)
- Lint & Type-check : npm run type-check (tsc --noEmit)
- Tests unitaires : npm test (vitest)
- Build : npm run build

## Règles de Sécurité Inviolables
1. Tout contenu HTML/Markdown externe ou issu de la DB DOIT être assaini avec DOMPurify / sanitize-html avant insertion dans le DOM (pas de dangerouslySetInnerHTML sans sanitization formelle).
2. Tout import d'image ou asset par URL doit valider l'URL via une fonction anti-SSRF (rejet des IP privées et réservées RFC 1918 / RFC 3927).
3. Ne jamais charger de fichiers entiers de plus de 300 lignes si une modification ciblée suffit.

## Format de Réponse des Agents
- Présenter le plan de modification en 3 à 5 puces.
- Appliquer les modifications chirurgicales.
- Exécuter la suite de tests et afficher le compte-rendu (tests au vert, 0 erreur TS).