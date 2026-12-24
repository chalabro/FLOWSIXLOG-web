# FLOWSIXLOG-web — État du projet vitrine (`flowsixlog.com`)

Dernière mise à jour : **23 déc. 2026** (par Gemini / Antigravity).

## Où en est le projet
- **Dossier local** : `C:\Users\Sammy Wey\Projets\FLOWSIXLOG-web` (séparé de l'app PWA `FLOWSIXLOG-gemini` pour ne toucher aucune branche ni la CI).
- **Git / GitHub** : **`https://github.com/chalabro/FLOWSIXLOG-web`** (public, branche `main`, déploiement automatique Vercel depuis `main` ; modifications préparées sur `feat/visual-polish` puis fusionnées dans `main`). Champ *Website* mis à jour sur `https://flowsixlog.com`, description + topics ajoutés.
- **Déploiement Vercel** : projet séparé **`flowsixlog-web`** (équipe `chalabro`, preset `Vite`, variables `RESEND_API_KEY` + `MAIL_FROM` en Production/Preview).
- **En ligne** : **`https://flowsixlog.com`** (Production, HTTPS vérifié HTTP 200) · **`www.flowsixlog.com`** → redirection **`301`** vers `flowsixlog.com` · **`flowsixlog-web.vercel.app`**. (App PWA `flowsixlog.vercel.app` et DNS mail Zoho / `send.` 100 % intacts.)
- **Aperçu local** :
  ```powershell
  npm run preview -- --port 4188 --strictPort
  ```
  → `http://localhost:4188/` (port 4188 choisi pour éviter le cache Service Worker de la PWA sur 4173).
- **Build vérifié** : `npm run build` (`tsc --noEmit && vite build`) **vert** (21 déc. 2026).

## Contenu de la page (`index.html`, `src/main.ts`, `src/styles.css`)
- **Langue** : anglais uniquement.
- **Thème** : clair par défaut (`#f3f5f8`) avec bascule sombre (`#121821`), polices auto-hébergées `Manrope` + `DM Mono`, zéro mur de tuiles.
- **Phrase signature validée par le propriétaire** : *« Freight information, finally in one place. »*
- **Slogan retenu pour le lancement** (validé le 24 déc. 2026) : *« Enough hassle. FlowSix is here. »* (à activer lors de l’ouverture de l’app ; pas encore affiché sur le site tant que la bêta vise le 1er mars 2027).
- **Sections** :
  1. **Hero** : message d'accès honnête (connexion prête avec l'app, vérifications finales en cours) + vidéo tarmac mobile-first (`hero-tarmac-mobile-v2.mp4`, 10 s, validée le 21 déc. 2026 — agent tenant son porte-bloc puis soulagé en regardant le téléphone de la coordinatrice, logo « 6 » brodé sur les vestes).
  2. **Three moments (`#story`, 10 s par scène)** :
     - **01** — Hors horaires au téléphone (`after-hours-mobile.mp4`, 10 s natives) : répondre avec ses propres données enregistrées (exemples non exhaustifs).
     - **02** — Synchronisation éclair entre départements (`department-sync-v2.mp4`, 10 s natives, 3 plans : clic sur le vrai logo FLOWSIXLOG → Booking & Ops → camionneur dehors) : outils interconnectés réduisant la charge de travail des autres départements.
     - **03** — Annuaire truckers, exemple Argentine (`regional-road.mp4`, 5 s jouées à `0.55x` sans boucle).
  3. **Simple for anyone (`#simple`)** : aperçu interactif *« Simulate client “OK” »* (synchro en un clic), mobile-first & desktop.
  4. **Already built (`#inside`)** et **On the horizon (`#next`)** : références dosées sans tout dévoiler + ligne *« And more — shaped by you »* avec lien *Share your ideas with us* vers `#contact`.
  5. **Contact (`#contact`)** : `request@flowsixlog.com` + bouton *Copy address* + formulaire relié à `api/contact.ts` (Resend, honeypot anti-spam, limite 5/h par IP).

## Vidéos Kling AI (`public/media/`)
Suivi complet des coûts dans Google Sheets — **`FLOWSIXLOG — pilotage du projet (SOW, PRD, calendrier)`**, onglet **`Vidéos Kling AI`** :
https://docs.google.com/spreadsheets/d/1eK5rn4ZFuseqTLZuvWaDb_0bDLX90HA2ILbFo1MAeYE/edit

*(Facture globale Kling AI Standard : **7,59 USD / 7,20 EUR** débités Revolut, déjà comptée dans l'onglet `FinOps réel`. Base unitaire : 660 crédits payés = 0,01150 USD / 0,01091 EUR par crédit. Solde restant au 21 déc. 2026 : **206 crédits**.)*

| Fichier | Scène | Modèle · format | Crédits | Coût USD / EUR | État | ID tâche Kling AI |
|---|---|---|---:|---:|---|---|
| `hero-cargo.mp4` (1,97 Mo) | Ancien Hero tarmac | `kling-video-v3_0` · 5 s · 1080p · muet | 40 | 0,46 $ / 0,44 € | Remplacée (conservée en secours) | `AWGR4uSi_r92KxDECDqIycuSlEmK5AtA6-yguJ40mch3hgLErdjF0pIxnO_gux5bb6z9gt6e` |
| `regional-road.mp4` (2,36 Mo compressée ; brute 14,93 Mo) | Scène 03 — Argentine | `kling-video-v3_0_turbo` · 5 s · 1080p · muet | 50 | 0,58 $ / 0,55 € | Active (`0.55x`, sans boucle) | `AXn9pt-6Iy02m7rchMQ-uSw9ID0SJuZqQLSbG6hRUEAx0-LSQ5jKjys3IrCYoqIb12cjSB-l` |
| `after-hours-mobile.mp4` (1,33 Mo compressée ; brute 11,10 Mo) | Scène 01 — Hors horaires | `kling-video-v3_0_turbo` · 10 s · 1080p · muet | 100 | 1,15 $ / 1,09 € | Active (10 s natives) | `AYApESD_MqQSHEzG1PUiqv88o8FehzD9WcmYhHWzcZAXtyQ-KZTwOOPInbJmL44OtqL16ESf` |
| `hero-tarmac-mobile.mp4` (16,45 Mo) | Hero tarmac v1 (feuille répétitive) | `kling-video-v3_0_turbo` · 10 s · 1080p · muet | 100 | 1,15 $ / 1,09 € | Remplacée par v2 | `AXlk9w9xJ0RzJDMVj235d1toW3ZR_EizzUpbQFn8voVZLdHSlV4e2htku7LBb_CP07hwihQH` |
| `hero-tarmac-mobile-v2.mp4` (1,68 Mo compressée ; brute 15,07 Mo) | Hero tarmac v2 (mobile-first, logo « 6 ») | `kling-video-v3_0_turbo` · 10 s · 1080p · muet | 100 | 1,15 $ / 1,09 € | Active (validée par le propriétaire le 21 déc. 2026) | `ATKqIsactPI-NPeXOKM2ptypHdmiWD5ipQj8_2bOG56nvBvDWVSL_CIZl1cOnEHB4TxPD2MV` |
| `department-sync.mp4` (13,73 Mo) | Scène 02 v1 (plan large trop subtil) | `kling-video-v3_0_turbo` · 10 s · 1080p · muet | 100 | 1,15 $ / 1,09 € | Remplacée par v2 | `AcMwFBaXIjO49s0M-JuUcyw173r2m1hHrE_CodEbL89CnkqRoOvDbs3KOEAjIzkRU4PI5Yon` |
| `department-sync-v2.mp4` (1,00 Mo compressée ; brute 7,05 Mo) | Scène 02 v2 (3 plans multi-shot, vrai logo FLOWSIXLOG) | `kling-video-v3_0` · 10 s · 1080p · muet | 80 | 0,92 $ / 0,87 € | Active (validée par le propriétaire le 21 déc. 2026) | `AQQV320J6BWWUbQ2CFSbOU_gCegLdZo1-3gfsyfw3xQn3HXQePQNz3iXbU1GLyyp29VU7Cjp` |

## Fait le 21 déc. 2026 (vérifications)
- **Contrôle navigateur 360 px et desktop (clair et sombre)** : vert — zéro débordement horizontal, Hero v2, scènes 01 / 02 v2 / 03, pilules Scène 02 propres, *Simulate client “OK”*, `#next` *And more — shaped by you*, formulaire et *Copy address* OK.
- **Compression FFmpeg 9.1** (`H.264 / yuv420p / 1280px max / CRF 28 / +faststart / muet`) : **48,15 Mo → 2,04 Mo** au total (-96 %). Originaux bruts sauvegardés dans `public/media/_raw/`.
- **Google Sheets FinOps (`Vidéos Kling AI`)** : mis à jour et relu (7 vidéos, **570 crédits**, **6,56 USD / 6,22 EUR**, solde restant **206 crédits**).

- **Formulaire de contact `/api/contact`** : **test réel réussi le 21 déc. 2026** (e-mail bien reçu dans `request@flowsixlog.com`).
- **GEO (agents IA & LLMs)** : ajouté le 21 déc. 2026 — `public/llms.txt`, `public/robots.txt` (autorise explicitement `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Bingbot` ; bloque `/api/`), `public/sitemap.xml`, `canonical`, OpenGraph / Twitter Card, et JSON-LD vérifié (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, zéro note ou chiffre inventé). `npm run build` vert.

## Fait le 22 déc. 2026 (SEO & indexation)
- **GitHub (`chalabro/FLOWSIXLOG-web`)** : `homepage` passé de `flowsixlog-web.vercel.app` à **`https://flowsixlog.com`**, description et topics (`air-cargo`, `road-freight`, `logistics`, `iata`) ajoutés.
- **Google Search Console** : balise `<meta name="google-site-verification" ...>` ajoutée dans `index.html` (`f05ecad`, build vert, poussée sur `main`), propriété `https://flowsixlog.com/` validée, `sitemap.xml` envoyé et détecté, **indexation demandée**.
- **Bing Webmaster Tools** : importé depuis Google Search Console (1 site + 1 sitemap).
- **Logo PNG + `sameAs` + bug favicon corrigé** : `public/favicon.svg` corrigé (courbe bleue tronquée à cause d'un point de contrôle Bézier manquant `260`), `public/logo-512.png` généré (512×512 PNG, utilisé comme `apple-touch-icon` et `Organization.logo` en `ImageObject`), `sameAs` ajouté vers `https://github.com/chalabro/FLOWSIXLOG-web`.
- **Page dédiée `/faq/`** : `vite.config.ts` multi-page + `faq/index.html` (8 Q&R sourcées/honnêtes alignées avec `llms.txt`, `canonical`, OpenGraph, `BreadcrumbList` + `FAQPage` JSON-LD, accordéon natif `<details>`, thème clair/sombre), liens ajoutés dans header/footer, `sitemap.xml` et `llms.txt`. Build vert (`dist/index.html` + `dist/faq/index.html`).
- **Ré-encodage vidéo haute netteté (FFmpeg 9.1)** : 4 vidéos actives ré-encodées depuis `public/media/_raw/` en `1600 px max / CRF 23 / preset slow / yuv420p / +faststart / muet` — **48,15 Mo → 6,37 Mo** (-87 %), beaucoup plus nettes sur mobile et grand écran desktop (Hero v2 : 1,68 Mo ; Scène 01 : 1,33 Mo ; Scène 02 v2 : 1,00 Mo ; Scène 03 : 2,36 Mo).

## Fait le 23 déc. 2026 (polissage visuel, calculateur CHW & mise en ligne)
- **Direction visuelle sobre & pro (sans look IA)** : angles carrés/nets sur photos, vidéos, boutons et champs ; suppression des pilules arrondies dans `#story` (remplacées par des repères fins à barre colorée) ; bandeau bas de la vidéo Hero bord à bord ; menu mobile (`360 px`) fonctionnel sur `/` et `/faq/` ; bouton `Send message` pleine largeur sur mobile ; contrastes `--text-3` renforcés et transition clair/sombre adoucie.
- **Hero & copie honnête** : titre `Freight information, finally in` / **`one place.`** sur 2 lignes alignées (même largeur sur mobile `360 px` et desktop `1440 px`) ; suppression de la ligne redondante `WORKSPACE IN FINAL VERIFICATION` ; bloc `ACCESS STATUS · FINAL CHECKS` compact et clair (*« The FLOWSIXLOG app is coming your way… Interested in an early look? Request a demo below. »* — sans promesse « today ») ; CTA harmonisé sur **`Request a demo`** ; **`Market pulse, hub weather & freight school`**.
- **Vidéos `#story`** : suppression de la tuile *Pause preview* (cliquer sur la vidéo active met en pause / relance, compteur `· PAUSED`) ; scène `02` reformulée sur le principe *« Entered once — never retyped »* (exemple parmi d’autres, ouvert à tout département).
- **Calculateur CHW aérien (`#simple`, IATA `1:6000` uniquement)** : remplace l’ancienne démo *Simulate client “OK”* ; conversion métrique ↔ impérial (`cm / kg` ↔ `in / lb`) sans dérive d’arrondi (valeurs canoniques stockées en `cm / kg`), modes *Weight / pc* et *Total weight*, multi-lignes, 5 champs sur **une seule ligne** sur mobile `360 px`, bouton info **`i`** expliquant le poids taxable IATA (sans `166.67 kg/m³` dans la case Ratio), 3 principes de l’esprit FLOWSIXLOG conservés juste en dessous.
- **Chapitre `03` (route) & feuille de route (`#next`)** : *« 3D truck loading & truck count »* mis à jour sur `/` et `/faq/` ; `#next` passé en **3 colonnes horizontales** (`IN PROGRESS`, `NEXT PHASE`, `PLANNED & OPEN`) pour casser la répétition avec `#inside`.
- **Vérification navigateur** : vert sur `360 px` et `1440 px`, clair et sombre, `/` et `/faq/` (zéro débordement horizontal, correctif d’espacement `/faq/` appliqué). `npm run build` vert.

## Fait le 23 déc. 2026 (suite : /about/, /pricing/, chapitre 05 & calculateur CHW 6 colonnes)
- **Nouvelles pages multi-pages** (`vite.config.ts`, `sitemap.xml`, `llms.txt`) :
  - **`/about/`** : page écrite après interview — fait par des pros pour les pros et nouveaux entrants, séparation air IATA ≠ route, pour tous les métiers/écoles/niveaux jusqu’au C-level, origine Freight School, feuille de route coopérative.
  - **`/pricing/`** : sans flou, sobre — 3 colonnes `FREE` / `INDIVIDUAL` / `COMPANIES & ENTITIES` avec noms en grand et `TBA` petit en dessous ; en bas sur la même ligne : bouton *Stay notified* (1 champ e-mail inline relié à `/api/contact`) + zone libre *Share a pricing idea* avec e-mail facultatif.
- **Navigation partout** (desktop, menu mobile, footer) : `Example · About · Pricing · FAQ · Contact`.
- **Typographie** : petits titres et étiquettes passés en `Manrope` gras (`DM Mono` gardée uniquement pour les chiffres, codes et e-mails).
- **Accueil (`/`)** :
  - Nouveau chapitre **`05 · ACTIVITY & INSIGHTS`** (statistiques intégrées issues du travail quotidien) + mention dans `/about/` et `llms.txt`.
  - Ticker défilant réorganisé : `3D ULD BUILD-UP` et `3D TRUCK LOADING` côte à côte, `WORLDWIDE CARGO AIRLINES DIRECTORY` et `WORLDWIDE TRUCKER DIRECTORY` séparés.
  - Formulaire `#contact` : `Company or entity` (sans `(optional)`, placeholder raccourci) et `E-mail`.
  - Calculateur CHW IATA `1:6000` : 6 cases sur une seule ligne (`Pcs`, `L`, `W`, `H`, `Wt/pc`, `Wt/ttl`) synchronisées en direct (bouton de bascule supprimé).
- **Vérification mobile 360 px (clair et sombre)** : zéro débordement horizontal, synchronisation bidirectionnelle `Pcs` / `Wt/pc` / `Wt/ttl` vérifiée ; correctif CSS appliqué pour afficher `Wt/pc (kg|lb)` et `Wt/ttl (kg|lb)` en entier sans ellipsis et donner plus d’aisance aux décimales Impériales (`padding: 0 2px`, `font-size: 12px`).
- **Branche `feat/clarity-rates-audience` (clarté, ton humain & pop-up bêta)** :
  - **Origine des tarifs & public cible** : phrase du Hero clarifiée (pros du fret, expéditeurs, débutants, étudiants, écoles), chapitre `01` précisant que FLOWSIXLOG n’aspire ni n’invente de tarifs compagnies (aujourd’hui vos propres grilles et contacts ; demain connexion directe des transporteurs), nouvelle Q&R dans `/faq/` (*« Where do airline and carrier rates come from? »*, accordéon + JSON-LD) et point ajouté dans `public/llms.txt`.
  - **Style humain** : suppression des tirets longs `—` au milieu des phrases sur les 4 pages HTML et `llms.txt`.
  - **Bouton `Try the beta` + pop-up floutée** : boîte `ACCESS STATUS` retirée du flux ; bouton `Try the beta` dans le Hero ouvrant une modale avec arrière-plan flouté (`8 px`), date annoncée **March 1, 2027** et formulaire e-mail relié à `/api/contact`. Vérifié à `1440×900` et `360×800` (clair et sombre).

## Reste à faire
1. *(Optionnel)* Demander l'indexation de `/about/`, `/pricing/` et `/faq/` dans Google Search Console.
2. *(Optionnel)* Ajouter un guide thématique sourcé (ex. calcul de poids taxable aérien IATA ou dimensions ULD sourcées).
3. *(Optionnel)* Créer les profils externes (page LinkedIn entreprise, vidéos sur YouTube) avec lien vers `https://flowsixlog.com` et les ajouter à `sameAs`.
