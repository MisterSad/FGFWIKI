# 🤖 Directives & Guidelines pour les Agents IA — FGF WIKI (Août 2026)

Ce document constitue la **charte opérationnelle obligatoire** pour tout agent d'intelligence artificielle (Antigravity, Claude, Cursor, Copilot, etc.) ou développeur travaillant en mode *Vibecoding* sur le projet **FGF WIKI**.

Toute intervention sur ce dépôt doit se conformer strictement aux **13 commandements fondamentaux** ci-dessous.

---

## ⚡ Les 13 Commandements du Vibecoding sur FGF WIKI

```mermaid
flowchart TD
    Step1[1. Demande Utilisateur] --> Step2[2. Phase de Brainstorming Détaillé]
    Step2 --> Step3[3. Attente du Code 3112]
    Step3 --> Step4[4. Implémentation Respectueuse de l'Architecture]
    Step4 --> Step5[5. Validation : Tests + Lint + Build]
    Step5 --> Step6[6. Déploiement Infrastructure si impacté : règles/index Firestore]
    Step6 --> Step7[7. Mise à Jour DISCORD_CHANGELOG.md]
    Step7 --> Step8[8. Commit Sémantique & Push sur origin/main]
    Step8 --> Step9[9. Vérification Production Post-Déploiement]
```

### 1. 🧠 Toujours Brainstormer d'Abord (Ne Rien Coder Immédiatement)
À chaque nouvelle demande ou tâche :
- Présenter d'abord un diagnostic clair et un plan d'action détaillé (ce qui doit et va être fait).
- Lister les fichiers impactés et la justification des choix techniques.
- **Ne modifier aucun fichier source du projet tant que l'utilisateur n'a pas validé.**

### 2. 🔐 Règle du Code de Validation Explicite `3112`
- **Rien ne doit être validé, modifié ou exécuté sans l'accord explicite de l'utilisateur sous la forme du code `3112` envoyé dans le chat.**
- Si l'utilisateur répond avec des questions ou des ajustements, adapter la proposition et redemander confirmation.

### 3. 🚀 Push Systématique sur `origin/main`
- Une fois les changements implémentés, testés et vérifiés avec succès, **effectuer systématiquement un push sur la branche `main` de GitHub** :
  ```bash
  git add .
  git commit -m "type(scope): description claire"
  git push origin main
  ```

### 4. 🛡️ Intégrité du Code & Préservation du Contexte
- Préserver systématiquement les commentaires techniques, docstrings et contextes existants.
- Ne jamais supprimer de code fonctionnel sans raison explicite validée dans le plan.
- Respecter le typage implicite et les conventions de style du projet.

### 5. 🧱 Respect de l'Arborescence & Découpage Modulaire
Tout nouveau fichier doit être placé dans le bon sous-dossier selon sa responsabilité :
- **Vues / Pages complètes** ➡️ `src/components/pages/`
- **Éléments de structure globale** ➡️ `src/components/layout/`
- **Fenêtres modales accessibles** ➡️ `src/components/modals/`
- **Calculateurs & outils interactifs** ➡️ `src/components/tools/`
- **Composants UI partagés / atomiques** ➡️ `src/components/common/`
- **Sous-composants d'une page lourde** ➡️ `src/components/pages/<page>/` (voir `evolutions/`, `guides/`). Dès qu'un panneau porte son propre état, il devient un composant : l'état descend avec lui, et une frappe au clavier cesse de re-rendre la page entière.
- **Logique pure, algorithmes & calculs** ➡️ `src/lib/` *(impératif : aucun JSX ici)*
- **Requêtes Firestore & services externes** ➡️ `src/services/`
- **Custom Hooks React** ➡️ `src/hooks/`
- **Données encyclopédiques statiques** ➡️ `src/data/`

### 6. ⚛️ Conformité React 19 & Fast Refresh
- **Exports stricts** : Les fichiers `.jsx` ne doivent exporter que des composants React (règle `react-refresh/only-export-components`). Les fonctions utilitaires doivent être logées dans `src/lib/`.
- **Hooks & Effets** : Interdiction formelle d'appeler `setState` de manière synchrone dans le corps direct d'un `useEffect`. Utiliser la dérivation d'état, les callbacks d'événements, ou des promesses asynchrones avec guard d'annulation (`isSubscribed = false`).

### 7. 🔒 Sécurité Firestore & Authentification Admin
- **Compte Administrateur Officiel** : Les emails administrateurs stricts sont **`fgfwiki@gmail.com`**, **`fgfwiki@google.com`**, **`fgfwiwi@gmail.com`**, et **`vieira.andre@proton.me`**.
- **Source unique côté client** : la liste vit dans `ADMIN_EMAILS` / `isAdminEmail()` (`src/lib/constants.js`). Ne jamais recopier la liste dans un composant. Ajouter un admin impose de modifier **deux** endroits, et seulement deux : `src/lib/constants.js` (cosmétique) et `firestore.rules` (autorité réelle).
- Ne jamais utiliser le pseudonyme (`displayName`) pour octroyer des privilèges administrateur (faille d'usurpation).
- Toute modification des structures de données Firestore doit s'accompagner de la mise à jour des règles dans `firestore.rules` (whitelists de champs `hasOnly`, bornes de taille, immutabilité des commentaires).
- **Borner le contenu, pas seulement la taille** : une règle qui ne contrôle que `size()` d'un tableau laisse un client en remplacer intégralement le contenu. Pour toute liste modifiable par un utilisateur (votes, membres…), imposer `hasAll()` sur l'état précédent et vérifier que l'élément ajouté ou retiré est bien `request.auth.uid`. Pour un compteur, imposer un delta strict de ±1.

### 8. 🌐 Parité Absolue des 23 Langues (i18n)
- Toute nouvelle clé de traduction ajoutée dans `public/locales/en/translation.json` **DOIT être obligatoirement propagée dans les 22 autres langues** :
  `ar`, `de`, `es`, `fi`, `fr`, `id`, `it`, `ja`, `ko`, `ms`, `nb`, `nl`, `pl`, `pt`, `ru`, `sv`, `th`, `tr`, `uk`, `vi`, `zh`, `zh-tw`.
- Le test `npm test` vérifie cette complétude automatiquement (`tests/seo.test.js`).
- **⚠️ Cache-Buster Obligatoire** : Toute modification du **contenu** d'un ou plusieurs fichiers `translation.json` (pas seulement l'ajout de clés) impose de bump le paramètre `?v=YYYYMMDD-N` du `loadPath` dans `src/i18n.js`. Sans cela, le Service Worker et les caches HTTP continuent de servir les anciennes traductions de façon invisible (incident Guild Tool du 23/08/2026).

### 8bis. 🔏 Confidentialité & Consentement (RGPD)
- **Toute fonctionnalité qui collecte, stocke ou transmet une donnée à un tiers doit être documentée dans `src/components/pages/Privacy.jsx`** avant livraison, avec ses clés propagées dans les 23 langues.
- **Aucune mesure d'audience ni appel tiers non essentiel ne doit démarrer sans opt-in explicite.** Vercel Analytics n'est monté que si `consent.analytics === true` (`App.jsx`) ; tout nouveau traceur suit la même règle.
- Refuser doit rester aussi simple qu'accepter (même taille, même proéminence) et la fermeture du bandeau ne vaut jamais consentement.
- Si le périmètre des traitements change, bumper `CONSENT_VERSION` dans `src/lib/consent.js` : les décisions antérieures sont invalidées et le consentement est redemandé.

### 9. 🎨 Accessibilité (WCAG 2.2 AA) & Design System
- Utiliser systématiquement les variables du thème Asimov-Gold (`--gold`, `--text-primary`, `--text-secondary`, `--text-dim: #5E5B50`, `--bg-void`, `--bg-surface`, `--bg-elevated`).
- Tout élément cliquable personnalisé doit comporter `role="button"`, `tabIndex={0}`, `aria-label`, et un gestionnaire clavier pour les touches `Enter` et `Space`.
- Toute modale doit intégrer `role="dialog"`, `aria-modal="true"`, un identifiant de titre `aria-labelledby`, et un écouteur de fermeture sur la touche `Escape`.
- **Standard des Badges de Cartes (Interdiction des Rubans Diagonaux)** : Tout statut ou mise en avant sur une carte/tuile (`isNew`, `isUpdate`, `isExclusive`, `isLimited`) doit **obligatoirement** être affiché sous la forme du badge supérieur gauche Asimov-Gold (`top: 0; left: 0; background: linear-gradient(135deg, var(--gold) 0%, #b8860b 100%); color: var(--bg-void); border-radius: 0 0 6px 0; font-size: 0.75rem; font-weight: bold; letter-spacing: 1px; padding: 0.3rem 0.8rem; display: flex; align-items: center; gap: 0.3rem; z-index: 5; box-shadow: 0 2px 8px rgba(0,0,0,0.3);`) avec l'icône étoile `<Star size={12} fill="currentColor" />`. Les anciens rubans diagonaux (`rotate(45deg)`) sont strictement proscrits sur l'ensemble du site.

### 10. 🧪 La Triade de Validation Obligatoire Avant Commit
Aucun commit ni push ne peut être effectué si l'une des trois commandes suivantes échoue :
```bash
npm test           # 1. Tous les tests Vitest doivent passer (100%)
npm run lint       # 2. 0 erreur et 0 warning ESLint
npm run typecheck  # 3. TypeScript checkJs sur src/lib + src/services : 0 erreur
npm run build      # 4. Compilation Vite propre sans erreur ni warning
```
Le `typecheck` n'exige **aucune** migration vers TypeScript : il vérifie les annotations JSDoc déjà présentes. Quand tu ajoutes une fonction dans `src/lib/` ou `src/services/`, annote ses paramètres et son retour — c'est ce qui rend la vérification utile plutôt que décorative.
**Quatrième commande, obligatoire dès que `firestore.rules` est touché** (nécessite Java) :
```bash
npm run test:rules   # 34 assertions d'autorisation sur l'émulateur Firestore
```
Toute nouvelle règle permissive doit s'accompagner d'un test du chemin de **refus** : prouver qu'un autre utilisateur ne peut pas en abuser vaut mieux que prouver que le cas nominal fonctionne.

### 11. 📢 Maintenance Systématique du `DISCORD_CHANGELOG.md`
- Toute mise à jour ou évolution du site doit **obligatoirement s'accompagner de la réécriture intégrale du fichier `DISCORD_CHANGELOG.md`**.
- **Règle de Remplacement Exclusif (Zéro Accumulation d'Historique)** : L'ancien changelog doit être **systématiquement effacé** lors de chaque nouvelle mise à jour. Le fichier ne doit contenir **que l'annonce unique la plus récente**, afin de permettre à l'utilisateur de faire un simple `Cmd+A` ➔ `Cmd+C` ➔ `Cmd+V` dans ses salons Discord d'annonces.
- **Langue & Ton** : Anglais naturel, humain et authentique (style développeur/joueur passionné, sans aucun biais d'écriture ou tournure robotique d'IA).
- **Formatage Discord Prêt au Partage** : Structure pensée pour un simple copier/coller dans Discord (titres `##`, listes à puces claires, emojis pertinents, mise en avant immédiate des bénéfices pour les joueurs).

### 12. 🧬 Zéro Régression à Chaque Mise à Jour
Chaque changement livré doit garantir qu'aucune fonctionnalité existante ne casse :
- **Tout fix de bug doit s'accompagner d'un garde-fou durable** : test unitaire si la logique est pure (`src/lib/`), correction de la cause racine (jamais de contournement symptomatique), et/ou règle structurelle (index, header, règle Firestore).
- **Périmètre minimal** : Ne toucher que les fichiers nécessaires à la tâche validée. Vérifier `git status`/`git diff` avant commit et ne jamais commiter de fichiers parasites (`.DS_Store`, artefacts de build, fichiers temporaires).
- **Compatibilité des données** : Toute évolution des règles Firestore ou des structures de données doit rester compatible avec les documents déjà en production (pas de champ requis rétroactivement, pas de whitelist qui rejette des documents existants légitimes).
- **Vérification post-déploiement** : Après chaque push, vérifier que le changement est réellement actif en production (nouveau bundle servi, contenu attendu visible sur `fgfwiki.com`). Un déploiement non vérifié n'est pas terminé.
- **Secrets** : Aucun secret ne doit être commité. Les clés passent exclusivement par les variables d'environnement (`VITE_*`, documentées dans `.env.example`). Les clés `VITE_*` sont publiques par conception : la sécurité réelle repose sur `firestore.rules` + App Check.

### 13. 🏗️ Infrastructure & Déploiements (Firestore, CSP, Service Worker)
Les modifications d'infrastructure suivent des protocoles stricts, appris des incidents de production :
- **Règles & Index Firestore** : `firestore.rules` et `firestore.indexes.json` sont versionnés dans le dépôt mais **ne sont pas déployés automatiquement par Vercel**. Après toute modification de l'un des deux, exécuter :
  ```bash
  firebase deploy --only firestore:rules,firestore:indexes
  ```
- **Requêtes composées** : Toute nouvelle requête Firestore combinant `where()` + `orderBy()` (ou plusieurs `where()`) **exige un index composite** dans `firestore.indexes.json`, sans quoi le listener échoue silencieusement (incident commentaires du 24/08/2026).
- **Content Security Policy** : Le bloc JSON-LD inline de `index.html` est autorisé via son hash SHA-256 dans `vercel.json` (`script-src 'sha256-...'`). **Toute modification du bloc JSON-LD impose de recalculer le hash** :
  ```bash
  node -e "const fs=require('fs'),c=require('crypto');const m=fs.readFileSync('index.html','utf8').match(/<script type=\"application\/ld\+json\">([\s\S]*?)<\/script>/);console.log('sha256-'+c.createHash('sha256').update(m[1],'utf8').digest('base64'))"
  ```
- **Service Worker** : `public/sw.js` applique la stratégie v3 (cache-first uniquement pour `/assets/*` hashés, network-first pour tout le reste). En cas de changement de stratégie ou de correction de cache, **bump le nom de cache `fgf-wiki-vN`** pour purger les anciens caches chez tous les visiteurs. Ne jamais remettre de cache-first sur du contenu mutable (locales, HTML, txt).
- **Headers de sécurité** : `vercel.json` porte la CSP, HSTS, X-Frame-Options, Permissions-Policy. Ne jamais affaiblir ces headers (pas de `'unsafe-inline'` dans `script-src`, pas d'élargissement de `connect-src` sans justification).
- **SEO & GEO générés au build (interdit d'éditer à la main)** : `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt` et les 1 196 pages HTML pré-rendues (`dist/{lang}/{route}.html`) sont régénérés automatiquement par le pipeline `npm run build` depuis une source de vérité unique (`src/data/gameData.js` + traductions + `src/lib/seoMeta.js` + `scripts/lib/seoRoutes.js`). **Toute évolution de contenu met donc automatiquement à jour le SEO/GEO.** Ne jamais modifier ces artefacts à la main ; pour changer le comportement SEO, modifier `src/lib/seoMeta.js` (cerveau partagé entre le runtime `useSEO.js` et les générateurs statiques) ou les scripts `scripts/generate-*.js`, puis vérifier les tests `tests/seo.test.js`.

---

## 📋 Checklist d'Auto-Évaluation pour l'Agent avant de Conclure

- [ ] Ai-je brainstormé et attendu le code `3112` de l'utilisateur ?
- [ ] Mes fichiers sont-ils rangés dans les sous-dossiers adéquats (`pages/`, `layout/`, `modals/`, `tools/`, `common/`, `lib/`, `services/`) ?
- [ ] Les fonctions pures sont-elles dans `src/lib/` sans violer Fast Refresh ?
- [ ] Toutes les nouvelles clés de traduction sont-elles présentes dans les 23 fichiers de langue ?
- [ ] Ai-je bump le cache-buster `?v=` de `src/i18n.js` si le contenu des traductions a changé ?
- [ ] Les règles Firestore sont-elles à jour et sécurisées pour `fgfwiwi@gmail.com` ?
- [ ] Une nouvelle liste ou un compteur modifiable est-il borné en **contenu** (`hasAll` + `request.auth.uid`), pas seulement en taille ?
- [ ] Toute nouvelle collecte de données est-elle documentée dans `Privacy.jsx` et soumise au consentement si elle n'est pas essentielle ?
- [ ] Ai-je déployé règles/index Firestore (`firebase deploy --only firestore:rules,firestore:indexes`) si impactés ?
- [ ] Toute nouvelle requête `where + orderBy` a-t-elle son index composite ?
- [ ] Ai-je recalculé le hash CSP si le JSON-LD de `index.html` a changé ?
- [ ] Ai-je laissé le pipeline SEO/GEO (sitemap, llms.txt, pages pré-rendues) généré au build sans éditer ses artefacts à la main ?
- [ ] Le fichier `DISCORD_CHANGELOG.md` a-t-il été actualisé en anglais humain et prêt pour Discord ?
- [ ] La commande `npm test` passe-t-elle avec 100% de succès ?
- [ ] La commande `npm run lint` affiche-t-elle 0 erreur et 0 warning ?
- [ ] La commande `npm run build` compile-t-elle sans warning ?
- [ ] Aucun secret commité, aucun fichier parasite dans le diff ?
- [ ] Le push sur `origin/main` a-t-il été effectué **et vérifié en production** ?
