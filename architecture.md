# 🏛️ FGF WIKI — Guide d'Architecture Technique (Août 2026)

Bienvenue dans le document de référence d'architecture de **FGF WIKI** (`fgfwiki.com`), la plateforme communautaire et base de connaissances encyclopédique de référence mondiale pour le jeu *Foundation: Galactic Frontier*.

Ce document détaille l'organisation structurelle, le modèle de données, les flux d'authentification, la sécurité Firestore, le système d'internationalisation (23 langues), la stratégie de cache et les exigences de performance Web Vitals.

---

## 📑 Sommaire
1. [Vue d'Ensemble & Stack Technique](#1-vue-densemble--stack-technique)
2. [Arborescence & Responsabilités des Dossiers](#2-arborescence--responsabilités-des-dossiers)
3. [Architecture Frontend & Cycle de Vie React 19](#3-architecture-frontend--cycle-de-vie-react-19)
4. [Backend & Modèle de Données Firestore](#4-backend--modèle-de-données-firestore)
5. [Système de Sécurité & Rôles](#5-système-de-sécurité--rôles)
6. [Système d'Internationalisation (i18n — 23 Langues)](#6-système-dinternationalisation-i18n--23-langues)
7. [Design System "Asimov-Gold" & Accessibilité (WCAG 2.2 AA)](#7-design-system-asimov-gold--accessibilité-wcag-22-aa)
8. [SEO, GEO & Découvrabilité par les Agents IA](#8-seo-geo--découvrabilité-par-les-agents-ia)
9. [Pipeline de Build, CI/CD & Déploiement Edge](#9-pipeline-de-build-cicd--déploiement-edge)
10. [Caching, Service Worker & PWA](#10-caching-service-worker--pwa)

---

## 1. Vue d'Ensemble & Stack Technique

```mermaid
graph TD
    User([Navigateur Client / Agent IA]) --> Edge[Vercel Edge Network]
    Edge --> Middleware[middleware.js : Routage & 404 strict]
    Edge --> Static[Assets statiques / Locales / Images WebP]
    Edge --> SPA[React 19 SPA : App.jsx]
    SPA --> Auth[Firebase Auth : Google & Email]
    SPA --> AppCheck[Firebase App Check : reCAPTCHA v3]
    SPA --> Firestore[Cloud Firestore Database]
    SPA --> Analytics[Vercel Web Analytics]
```

### Technologies Principales (Août 2026)
- **Framework UI** : React 19.x (Hooks stricts, mode Concurrent, imports asynchrones `React.lazy`)
- **Bundler & Build Tool** : Vite 8.x avec moteur Rust **Rolldown** (`manualChunks` moderne)
- **Routage** : React Router v8 avec support du préfixe linguistique dynamique (`/fr/guides`, `/de/news/`, etc.)
- **Base de Données & Auth** : Firebase 12.x (Cloud Firestore temps réel + Google Authentication + App Check)
- **Internationalisation** : `i18next` + `react-i18next` avec **23 langues supportées à 100% de parité**
- **Iconographie** : `lucide-react`
- **Hébergement & CDN** : Vercel Edge Network avec middleware Edge natif
- **Qualité & Tests** : ESLint 10 (Flat Config) + TypeScript en mode `checkJs` sur la logique pure (`npm run typecheck`, sans migration `.ts`) + Vitest 4 (4 suites, 25 tests unitaires + 34 tests de règles Firestore sur émulateur) + GitHub Actions (`npm audit` bloquant en high/critical + Dependabot)

---

## 2. Arborescence & Responsabilités des Dossiers

```text
FGF WIKI/
├── architecture.md           # 📘 Ce document (bible technique)
├── agents.md                 # 🤖 Charte opérationnelle (13 commandements vibecoding)
├── DISCORD_CHANGELOG.md      # 📢 Annonce Discord unique (réécrite à chaque release)
├── firestore.rules           # 🛡️ Règles de sécurité Firestore (déployées via Firebase CLI)
├── firestore.indexes.json    # 🗂️ Index composites Firestore obligatoires (requêtes composées)
├── firebase.json             # 🔥 Point d'entrée Firebase CLI (rules + indexes)
├── vercel.json               # 🌐 Réécritures, headers de sécurité (CSP/HSTS) & cache
├── middleware.js             # ⚡ Middleware Edge pour la validation des routes & 404 stricts
├── vite.config.js            # ⚙️ Compilation Vite/Rolldown & découpage des chunks
├── eslint.config.js          # 🧹 Configuration ESLint 10 Flat Config
├── .env.example              # 🔑 Modèle documenté des variables d'environnement VITE_*
├── .nvmrc                    # 📌 Version Node.js requise (24.x, LTS actif) — lue aussi par Vercel
├── package.json
│
├── .github/
│   ├── dependabot.yml        # 🔍 Veille CVE npm (hebdo) + GitHub Actions (mensuel)
│   └── workflows/            # 🤖 Pipeline CI GitHub Actions
│       ├── ci.yml            # audit + lint + test + build sur chaque push/PR
│       └── update-videos.yml # Rafraîchissement automatisé des vidéos Mirandus
│
├── public/                   # 📦 Assets publics statiques distribués tels quels
│   ├── locales/              # 🌐 23 répertoires de langues (en, fr, de, es, zh, etc.)
│   ├── images/               # 🖼️ Images WebP optimisées (héros, vaisseaux, skins)
│   ├── assets/               # 🌌 Image hero LCP et icônes PWA
│   ├── robots.txt            # 🤖 Directives IA (GPTBot, ClaudeBot, PerplexityBot...)
│   ├── llms.txt / llms-full.txt # 📑 Base de connaissances standardisée pour LLMs
│   ├── sitemap.xml           # 🗺️ Sitemap multilingue (généré au build, git-ignoré)
│   ├── sw.js                 # ⚡ Service Worker v3 (voir section 10)
│   └── manifest.webmanifest  # 📱 Configuration Progressive Web App
│
├── src/
│   ├── main.jsx              # Point d'entrée React, StrictMode & enregistrement du SW
│   ├── App.jsx               # Routage React Router, Suspense, lazyWithRetry & Modales globales
│   ├── index.css             # Thème sombre Asimov-Gold, tokens CSS & typographie
│   ├── i18n.js               # Initialisation i18next, détection de langue & cache-buster
│   │
│   ├── context/              # Contextes React partagés
│   │   └── AuthContext.jsx   # État d'authentification Firebase & profils joueurs
│   │
│   ├── components/           # Composants d'interface classés par responsabilité
│   │   ├── layout/           # Squelette, navigation et structure globale
│   │   │   ├── Layout.jsx           # Conteneur principal & animation d'ambiance
│   │   │   ├── Header.jsx           # Barre supérieure, profil & sélecteur de langue
│   │   │   ├── Tabs.jsx             # Navigation par onglets (Desktop & Mobile Drawer)
│   │   │   ├── LanguageSwitcher.jsx # Sélecteur déroulant des 23 langues
│   │   │   └── ErrorBoundary.jsx    # Capture des erreurs d'affichage
│   │   │
│   │   ├── pages/            # Vues complètes (Routes applicatives)
│   │   │   ├── Hero.jsx             # Page d'accueil & présentation
│   │   │   ├── GameEvolutions.jsx   # Orchestrateur de l'espace propositions communautaires
│   │   │   ├── evolutions/          # Sous-composants des Game Evolutions
│   │   │   │   ├── DemandTimeline.jsx       # Frise de demande évolutive dynamique
│   │   │   │   ├── EvolutionCard.jsx        # Carte d'une proposition dans la liste
│   │   │   │   ├── CreateEvolutionModal.jsx # Formulaire de soumission accessible
│   │   │   │   └── EvolutionDetailModal.jsx # Détail d'un fil & commentaires temps réel
│   │   │   ├── News.jsx             # Actualités officielles & annonces
│   │   │   ├── Guides.jsx           # Orchestrateur : route détail/index + shell à onglets
│   │   │   ├── guides/              # Sous-composants des Guides
│   │   │   │   ├── GuideDetail.jsx        # Vue article d'un guide (props : tip, onBack)
│   │   │   │   ├── TechnologiesPanel.jsx  # Arbres tech — porte son état de branche/catégorie
│   │   │   │   └── CodexPanel.jsx         # Codex des mécaniques — porte sa recherche/filtre
│   │   │   ├── HeroTierList.jsx     # Tier list des champions & compositions au sol
│   │   │   ├── FlagshipGuide.jsx    # Guide des vaisseaux amiraux & decks méta
│   │   │   ├── EventGuide.jsx       # Calendrier et guides des événements
│   │   │   ├── CreatorsCorner.jsx   # Espace créateurs de contenu & vidéos
│   │   │   ├── GiftCodes.jsx        # Codes cadeaux actifs & archivés
│   │   │   ├── GuildTool.jsx        # Vitrine de l'outil de gestion de guilde (100% gratuit)
│   │   │   ├── Builder.jsx          # Portail des calculateurs du jeu
│   │   │   ├── Terms.jsx            # Conditions d'utilisation
│   │   │   ├── Privacy.jsx          # Politique de confidentialité (RGPD)
│   │   │   └── NotFound.jsx         # Page d'erreur 404 spatiale
│   │   │
│   │   ├── tools/            # Calculateurs de jeu modulaires
│   │   │   ├── BuildTimeCalculator.jsx       # Simulateur de temps de construction
│   │   │   ├── ChampionUpgradeCalculator.jsx # Coûts de montée de niveau des héros
│   │   │   ├── CombatCraftCalculator.jsx     # Calculateur de puissance d'artisanat
│   │   │   ├── GvGCalculator.jsx             # Simulateur de score & points GvG
│   │   │   ├── NexusCalculator.jsx           # Arbre d'amélioration du Nexus
│   │   │   ├── ToolUI.jsx                    # Primitives d'interface pour les calculateurs
│   │   │   └── tools.css                     # Styles spécifiques aux calculateurs
│   │   │
│   │   ├── modals/           # Fenêtres modales accessibles
│   │   │   ├── LoginModal.jsx        # Connexion Google / Magic Link / Email
│   │   │   ├── ProfileSetupModal.jsx # Configuration du pseudonyme et serveur
│   │   │   └── SearchModal.jsx       # Recherche Spotlight universelle (Cmd+K)
│   │   │
│   │   └── common/           # Composants atomiques réutilisables
│   │       ├── TipCard.jsx          # Carte de présentation d'un guide ou d'une actualité
│   │       ├── TeamDisplay.jsx      # Affichage graphique d'une escouade de héros
│   │       ├── CommentSection.jsx   # Espace commentaires temps réel Firestore
│   │       ├── TranslatableText.jsx # Composant de traduction automatique (Google Cloud)
│   │       ├── InstantGamingBanner.jsx # Bannière partenaire dynamique
│   │       ├── ConsentBanner.jsx    # Bandeau de consentement RGPD/ePrivacy
│   │       └── AmbientSignal.jsx    # Effet sonore d'ambiance et signal radio
│   │
│   ├── services/             # Couche d'accès aux données & API
│   │   ├── firebase.js       # Initialisation Firebase (App, Auth, Firestore, App Check lazy)
│   │   ├── firebaseUtils.js  # Requêtes Firestore optimisées & abonnements temps réel
│   │   └── translate.js      # Service de traduction Google Cloud avec cache local
│   │
│   ├── hooks/                # Custom React Hooks
│   │   ├── useSEO.js         # Injection dynamique des métadonnées, OpenGraph & JSON-LD
│   │   ├── useFavorites.js   # Gestion des favoris joueurs (champions, guides, decks)
│   │   └── useAmbientSignal.js # Gestion de l'audio synthétisé
│   │
│   ├── lib/                  # Logique pure de calcul (sans JSX ni dépendance DOM)
│   │   ├── consent.js        # Lecture/écriture du consentement + événement de réouverture
│   │   ├── constants.js      # URLs officielles + ADMIN_EMAILS (source unique côté client)
│   │   ├── evolutions.js     # Algorithme de scoring d'engagement, tiers & labels catégories
│   │   ├── championCost.js   # Tables et formules d'expérience des champions
│   │   ├── partnerUtils.js   # Logique partenaire Instant Gaming
│   │   ├── pdfExport.js      # Générateur de rapport PDF paysage A4 exécutif (Evolutions)
│   │   └── announcementPdf.js# Générateur du PDF officiel des annonces communautaires
│   │
│   └── data/                 # Données statiques encyclopédiques
│       ├── gameData.js       # Données des guides, actualités, tiers et decks
│       ├── builderData.js    # Données des bâtiments et modificateurs de vitesse
│       ├── nexusData.js      # Données des nœuds d'énergie du Nexus
│       ├── evolutionCategories.js # Métadonnées des catégories d'évolutions
│       └── mirandusVideos.json # Liste statique des vidéos YouTube de référence
│
├── tests/                    # Suites de tests automatisés Vitest (4 suites, 21 tests)
│   ├── calculators.test.js   # Validation des formules mathématiques des outils
│   ├── championCost.test.js  # Validation des paliers de coût des héros
│   ├── evolutions.test.js    # Validation de l'algorithme de scoring communautaire
│   └── seo.test.js           # Parité 100% des 23 langues, SEO & intégrité des métadonnées
│
└── scripts/                  # Scripts de maintenance & pipelines de build
    ├── generate-sitemap.js       # Générateur automatique de sitemap.xml
    ├── optimize-images.js        # Script de conversion et compression WebP (sharp)
    ├── sync-all-translations.js  # Outil historique de propagation des clés i18n
    └── update-videos.js          # Synchronisation des dernières vidéos de créateurs
```

---

## 3. Architecture Frontend & Cycle de Vie React 19

### Règles Clés React 19
1. **Séparation Stricte JSX / Fonctions Pures** :
   - Aucun export de fonctions utilitaires ou de calcul hors d'un composant dans un fichier `.jsx` (pour garantir le fonctionnement de Fast Refresh).
   - Toute fonction pure doit résider dans `src/lib/`.
2. **Effets et Immutabilité** :
   - Aucun appel `setState` synchrone dans le corps direct d'un `useEffect`.
   - L'état de chargement asynchrone doit être déclenché soit via les gestionnaires d'événements, soit à l'intérieur des callbacks de promesses avec un guard d'annulation (`isSubscribed = false`).
3. **Chargement Différé (`React.lazy` + `lazyWithRetry`)** :
   - Toutes les pages sont chargées à la demande via un wrapper `lazyWithRetry` qui recharge automatiquement la page si un chunk a été invalidé par un nouveau déploiement.
   - Budget : le bundle initial reste sous ~110 KB gzip ; les chunks lourds (Firebase, Firestore, jspdf, html2canvas) sont isolés par `manualChunks` ou import dynamique.

---

## 4. Backend & Modèle de Données Firestore

Cloud Firestore est utilisé en mode temps réel (avec listeners `onSnapshot`).

### Collections Firestore
| Collection | Description | Règles d'Écriture |
| :--- | :--- | :--- |
| `/users/{uid}` | Profil du joueur (`displayName`, `serverNumber`, sauvegardes des outils) | Propriétaire uniquement ; whitelist stricte des champs (`hasOnly`), bornes de taille |
| `/comments/{commentId}` | Commentaires sur les guides, actualités et événements | Authentifié ; whitelist des champs, `content ≤ 2000`, `createdAt == request.time`, immuables (`update: false`) |
| `/evolutions/{evolutionId}` | Suggestions communautaires de fonctionnalités | Création : authentifié, whitelist, tailles bornées, `status = pending` (sauf admin) ; Update : votes uniquement avec cohérence `votesCount == votes.size()` et delta max ±1 (ou Admin) ; Suppression : Auteur ou Admin |
| `/evolution_comments/{commentId}` | Commentaires sur les propositions d'évolution | Création : authentifié, whitelist, `content ≤ 2000`, `createdAt == request.time` ; immuables ; Suppression : Auteur ou Admin |

Tout le reste est **interdit par défaut** (`match /{document=**} { allow read, write: if false; }`).

### Index Composites (critique)
Toute requête combinant `where()` + `orderBy()` exige un index composite déclaré dans `firestore.indexes.json` :
- `comments` : `(type, itemId, createdAt)`
- `evolution_comments` : `(threadId, createdAt)`

Sans index déclaré, le listener `onSnapshot` échoue silencieusement et la section concernée affiche une liste vide. Règles et index se déploient ensemble :
```bash
firebase deploy --only firestore:rules,firestore:indexes
```

---

## 5. Système de Sécurité & Rôles

### Rôle Administrateur Strict
- Les comptes administrateurs officiels sont : **`fgfwiki@gmail.com`**, **`fgfwiki@google.com`**, **`fgfwiwi@gmail.com`**, **`vieira.andre@proton.me`**.
- **Règles Firestore** : La fonction serveur `isAdmin()` valide strictement l'email du token d'authentification (`request.auth.token.email`). C'est la seule source d'autorité.
- **Client React** : `isAdmin` provient de la source unique `ADMIN_EMAILS` / `isAdminEmail()` dans `src/lib/constants.js`, importée par `GameEvolutions.jsx` et `Header.jsx`. Elle est purement cosmétique (affichage des outils de modération). Aucune vérification par nom d'affichage (`displayName`) n'est autorisée.
- ⚠️ **Deux endroits à synchroniser** pour ajouter un admin : `src/lib/constants.js` (client) **et** `firestore.rules` (autorité serveur). Les règles Firestore ne peuvent pas importer de JS.

### Tests des Règles (garde-fou obligatoire)
Les règles étant l'unique couche d'autorisation, elles ont leur propre suite exécutée sur l'émulateur Firestore :
```bash
npm run test:rules   # démarre l'émulateur, joue 34 assertions, l'éteint
```
Prérequis : Java (`brew install openjdk`, puis préfixer avec `PATH="/opt/homebrew/opt/openjdk/bin:$PATH"`). La CI a son propre job `firestore-rules` : un échec là-bas signale une **régression d'autorisation**, pas un problème de build. Les tests marqués `regression:` rejouent des failles réellement exploitables avant l'audit de septembre 2026 — ils échouent contre l'ancienne règle et passent contre la nouvelle. Ne jamais les supprimer.

### Écritures Communautaires Strictement Bornées
La règle `evolutions.update` n'autorise un utilisateur non-admin qu'à deux choses, et rien d'autre :
- **Vote** : ajouter ou retirer **son propre** `uid` (un seul par écriture). Les `hasAll()` imposent que tous les autres votants soient préservés — un client ne peut donc pas remplacer la liste par des uid fabriqués de même longueur.
- **`commentCount`** : un delta strict de ±1, sans qu'aucun autre champ ne change.

### Consentement & RGPD
- `src/lib/consent.js` conserve la décision du visiteur (`fgfwiki_consent`) **uniquement en localStorage** ; elle n'est jamais envoyée à un serveur ni rattachée à un compte.
- **Vercel Web Analytics n'est monté qu'après opt-in explicite** (`App.jsx`). Aucune mesure ne démarre tant qu'aucune décision n'a été prise.
- Refuser est aussi simple qu'accepter (même taille, même proéminence), la fermeture ne vaut jamais consentement, et le choix est révocable depuis le footer ou `/privacy` via l'événement `CONSENT_OPEN_EVENT`.
- Bumper `CONSENT_VERSION` invalide les décisions antérieures et redemande le consentement : à faire dès que le périmètre des traitements change.
- **Toute nouvelle fonctionnalité qui collecte ou transmet des données doit être ajoutée à `Privacy.jsx`** (et à ses clés dans les 23 langues) avant d'être livrée.

### Défense en Profondeur
- **Firebase App Check (reCAPTCHA v3)** : initialisé dans `src/services/firebase.js` derrière la variable `VITE_FIREBASE_RECAPTCHA_SITE_KEY`, chargé par import dynamique pour ne pas alourdir le chunk critique. Protège Firestore et Auth contre les abus scriptés. ⚠️ **Le bloc est purement conditionnel : si la variable n'est pas définie côté Vercel au build, App Check ne s'initialise jamais, silencieusement.** Vérifier son activation réelle en production via la présence de `window.grecaptcha` et d'une requête vers `recaptcha` dans l'onglet réseau.
- **Content Security Policy** : définie dans `vercel.json` — `script-src` sans `'unsafe-inline'` (le bloc JSON-LD de `index.html` est autorisé par son hash SHA-256), `object-src 'none'`, `frame-ancestors 'none'`, `connect-src` restreint aux domaines nécessaires.
- **Headers de sécurité** : HSTS (`preload`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` restrictive.
- **Clés API** : aucune clé en dur dans le dépôt. La clé Google Translation est transmise via le header `x-goog-api-key` (jamais dans l'URL, pour éviter les fuites par referer/logs) et doit être restreinte par referrer dans la console Google Cloud.
- **Variables d'environnement** : exclusivement des `VITE_*` (documentées dans `.env.example`), publiques par conception — la sécurité réelle repose sur `firestore.rules` + App Check, pas sur le secret des clés web.

---

## 6. Système d'Internationalisation (i18n — 23 Langues)

FGF WIKI propose une expérience traduite dans 23 langues avec **100% de complétude** sur l'intégralité des **1 865 clés** :
`en` (référence), `ar`, `de`, `es`, `fi`, `fr`, `id`, `it`, `ja`, `ko`, `ms`, `nb`, `nl`, `pl`, `pt`, `ru`, `sv`, `th`, `tr`, `uk`, `vi`, `zh`, `zh-tw`.

### Principes Directeurs
1. **Fichier Unique par Langue** : `public/locales/{lang}/translation.json`.
2. **Routage Linguistique** : L'URL peut être préfixée (ex: `/es/news`, `/ja/guides`). Si aucun préfixe n'est présent, la langue mémorisée dans `localStorage` ou la langue du navigateur est utilisée.
3. **Parité Garantie par Tests** : Le test unitaire `tests/seo.test.js` valide à chaque commit (et en CI) qu'aucune clé ne manque dans aucune des 23 langues.
4. **Cache-Buster Obligatoire** : Le `loadPath` i18next porte un paramètre `?v=YYYYMMDD-N` (`src/i18n.js`). **Toute modification du contenu d'un fichier de traduction impose de bump ce paramètre**, sinon le Service Worker et les caches HTTP servent indéfiniment les anciens textes (incident Guild Tool du 23/08/2026).

---

## 7. Design System "Asimov-Gold" & Accessibilité (WCAG 2.2 AA)

### Palette de Couleurs Sémantiques (`src/index.css`)
- `--bg-void: #060710` : Fond cosmique profond
- `--bg-surface: #0E1015` : Surface principale
- `--bg-elevated: #151821` : Cartes et conteneurs surélevés
- `--gold: #C9A84C` : Or impérial (accentuation principale)
- `--text-primary: #E8E4D9` : Texte principal haute lisibilité
- `--text-secondary: #8A8778` : Texte secondaire descriptif
- `--text-dim: #5E5B50` : Texte tertiaire et métadonnées discrètes

### Normes d'Accessibilité
- Toutes les modales comportent `role="dialog"`, `aria-modal="true"`, `aria-labelledby` et s'échappent via la touche `Escape`.
- Les cartes interactives disposent de `role="button"`, `tabIndex={0}` et d'écouteurs clavier `Enter` / `Space`.
- L'image hero principale au-dessus de la ligne de flottaison est configurée en `loading="eager"` et `fetchPriority="high"` pour optimiser le LCP.

---

## 8. SEO, GEO & Découvrabilité par les Agents IA

1. **Métadonnées Dynamiques (`useSEO.js`)** : Titre canonique, description OpenGraph, image de partage (`og-image.png`) et balises Twitter Card générées par route et par langue.
2. **Données Structurées JSON-LD** : Graph multi-entités statique dans `index.html` (`WebSite`, `Organization`, `VideoGame`) + schémas dynamiques par page. ⚠️ Toute modification du bloc statique impose le recalcul du hash CSP (voir agents.md §13).
3. **Crawlers IA & GEO (Generative Engine Optimization)** :
   - `public/robots.txt` autorise explicitement les robots d'indexation IA (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot`).
   - `public/llms.txt` et `public/llms-full.txt` fournissent un résumé synthétique et exhaustif pour l'ingestion par les modèles de langage.
   - `public/sitemap.xml` multilingue, régénéré automatiquement à chaque build (`scripts/generate-sitemap.js`).

---

## 9. Pipeline de Build, CI/CD & Déploiement Edge

```bash
# Validation locale (obligatoire avant tout commit)
npm run lint       # ESLint : 0 erreur, 0 warning
npm run typecheck  # TypeScript checkJs sur src/lib + src/services : 0 erreur
npm test           # Vitest : 25 tests unitaires, 100% de succès
npm run build      # Génération du sitemap + compilation Vite/Rolldown propre
npm run test:rules # Si firestore.rules a changé (nécessite Java)
```

- **CI GitHub Actions (`.github/workflows/ci.yml`)** : Chaque push et chaque PR exécutent `npm ci` → `npm audit --audit-level=high` → lint → typecheck → test → build sur Node 24. Aucune fusion ne passe si l'une des étapes échoue (garantie zéro régression côté qualité et zéro CVE high/critical connue).
- **Version de Node** : le plancher réel de la chaîne de développement est fixé par `jsdom` (`^22.22.2 || ^24.15.0 || >=26`) et `undici` (`>=22.19`), d'où `engines: >=22.22.2`. Node 20 est en fin de vie depuis avril 2026 et ne peut plus faire tourner la suite de tests composants.
- **Dependabot (`.github/dependabot.yml`)** : PR hebdomadaires groupées pour npm (patch/minor), mensuelles pour les GitHub Actions épinglées.
- **Déploiement Continu** : Tout push sur `main` déclenche le déploiement automatique sur Vercel Edge. Le middleware (`middleware.js`) intercepte les requêtes pour exclure les assets statiques et renvoyer un véritable code HTTP 404 sur les URLs inexistantes.
- **Déploiement Firestore (manuel)** : Les modifications de `firestore.rules` et `firestore.indexes.json` ne sont **pas** déployées par Vercel :
  ```bash
  firebase deploy --only firestore:rules,firestore:indexes
  ```
- **Vérification post-déploiement** : Après chaque mise en production, confirmer que le nouveau bundle est servi (hash de chunk, cache-buster i18n) sur `fgfwiki.com`.

---

## 10. Caching, Service Worker & PWA

### Stratégie Service Worker v3 (`public/sw.js`)
Apprise de l'incident de cache du 23/08/2026, la stratégie est strictement séparée :
- **Navigations** : network-first avec fallback sur le cache (page hors-ligne).
- **`/assets/*`** : cache-first — ces fichiers sont hashés et immuables (`Cache-Control: immutable, 1 an` posé par `vercel.json`).
- **Tout le reste (locales, manifests, txt…)** : **network-first systématique** avec fallback cache — le contenu mutable n'est jamais servi périmé en ligne.
- Le nom de cache (`fgf-wiki-vN`) est bumpé à chaque changement de stratégie, purgeant les anciens caches à l'activation chez tous les visiteurs.

### Headers de Cache (`vercel.json`)
- `/assets/*` : `public, max-age=31536000, immutable`
- `/sw.js` : `no-cache, no-store, must-revalidate` (détection immédiate des mises à jour du worker)
- `/locales/*` : `no-cache` (revalidation systématique des traductions)

### PWA
`manifest.webmanifest` + icônes dédiées : le wiki est installable sur mobile et desktop avec expérience plein écran.
