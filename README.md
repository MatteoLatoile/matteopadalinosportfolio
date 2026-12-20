# Portfolio — Mattéo Padalino

Next.js 16 (App Router, Turbopack), React 19, Tailwind 4, TypeScript.
Page unique rendue statiquement, avec deux îlots clients : le système de scroll
et la sculpture 3D.

## Démarrer

```bash
npm install
npm run dev
```

Variable d'environnement (production) :

```bash
NEXT_PUBLIC_SITE_URL=https://exemple.com   # canoniques, hreflang, sitemap
```

Vérifications :

```bash
npm run lint
npm run typecheck
npm run build
```

## Ce qu'il te reste à renseigner

Rien n'est inventé dans ce site. Les champs inconnus sont vides et ne sont tout
simplement pas rendus — il n'y a ni fausse adresse, ni faux chiffre, ni fausse
capture d'écran.

### `src/lib/site.ts`

| Champ      | Effet si vide                               |
| ---------- | ------------------------------------------- |
| `email`    | aucun lien de contact n'apparaît            |
| `location` | rien n'est affiché à côté du nom en pied    |
| `links`    | une entrée sans `href` est ignorée          |

### `src/lib/projects.ts`

- `summary` et `facts` sont vides pour **Nashra** et **Siraj Orient** : à toi
  d'écrire ce que tu veux en dire. Vides, ils ne sont pas rendus.
- `href` : lien externe réel, ou chaîne vide.
- `media` : dépose tes fichiers dans `public/media/`, puis renseigne
  `src`, `alt`, `width`, `height` (et `video: true` pour une vidéo muette en
  boucle). Tant que `media` est vide, le cadre affiche une trame abstraite aux
  bonnes proportions — ce n'est pas une simulation d'interface.
- `ratio` : `wide` (16/9, captures SaaS et vidéos), `tall` (4/5), `square`.

### Textes éditables

`src/components/expertise.tsx` et `src/components/about.tsx` contiennent de la
copie rédigée à partir de ton brief uniquement (métier, outils). Aucune date,
ville, formation, mission ni référence client n'y figure. Modifie librement.

## Internationalisation (FR / EN / AR)

Le site est servi en trois langues, avec une version arabe en lecture de droite
à gauche. Tout passe par `src/i18n`.

```
src/i18n/
  config.ts            langues, sens de lecture, table des routes, helpers d'URL
  types.ts             contrat de typage dérivé du dictionnaire français
  dictionary.ts        chargement par langue (serveur) + slice partagée au client
  context.tsx          provider client : langue, direction, construction des URL
  glyphs.ts            flèches directionnelles, détection d'écriture latine
  format.ts            interpolation `{clé}`
  dictionaries/        fr.ts (référence) · en.ts · ar.ts
src/proxy.ts           détection de langue, réécriture des segments localisés
```

### Typage

`fr.ts` est la **source de vérité**. `en.ts` et `ar.ts` sont contraints par
`satisfies Dictionary` : une clé manquante, surnuméraire ou de forme différente
casse la compilation. Il est donc impossible de livrer une traduction
incomplète.

### Routes

Le français conserve ses URL historiques, l'anglais et l'arabe utilisent des
segments lisibles :

| Page       | Français            | Anglais             | Arabe               |
| ---------- | ------------------- | ------------------- | ------------------- |
| Accueil    | `/fr`               | `/en`               | `/ar`               |
| Projets    | `/fr/projets`       | `/en/projects`      | `/ar/projects`      |
| Expertise  | `/fr/expertise`     | `/en/expertise`     | `/ar/expertise`     |
| À propos   | `/fr/a-propos`      | `/en/about`         | `/ar/about`         |
| Contact    | `/fr/contact`       | `/en/contact`       | `/ar/contact`       |
| Étude de cas | `/fr/projets/<slug>` | `/en/projects/<slug>` | `/ar/projects/<slug>` |

Les pages ne sont **pas dupliquées** : un seul dossier `src/app/[locale]` sert
les trois langues. `proxy.ts` réécrit les segments français vers la route
interne, et redirige en 308 si le segment interne est appelé directement.
Les anciennes URL sans préfixe (`/projets`, `/a-propos`…) sont redirigées vers
leur équivalent dans la langue détectée.

### Détection et mémorisation

1. cookie `portfolio-locale` (choix manuel, un an) — prioritaire ;
2. `Accept-Language` du navigateur, comparaison sur la sous-étiquette
   (`fr-CA` → `fr`) ;
3. anglais par défaut.

La langue vit dans l'URL et `lang`/`dir` sont rendus côté serveur : aucun
clignotement, aucune bascule après hydratation.

### Ajouter une chaîne

1. l'ajouter dans `src/i18n/dictionaries/fr.ts` ;
2. `npm run typecheck` signale les deux traductions manquantes ;
3. les compléter dans `en.ts` et `ar.ts`.

### Ajouter une langue

Ajouter le code dans `locales` et `localeMeta` (`config.ts`), les segments dans
`routes`, puis créer le dictionnaire. Le sélecteur, les `hreflang`, le sitemap
et la détection suivent automatiquement.

## Adaptation RTL

- Toutes les propriétés directionnelles sont **logiques**
  (`inset-inline-start`, `padding-inline`, `border-inline-start`,
  `text-align: start`…). Aucun bloc de styles n'est dupliqué.
- Les animations horizontales GSAP sont pilotées par `axis(locale)` (`+1` en
  LTR, `-1` en RTL) : manifeste, galerie horizontale, liseré du loader et
  rangées de l'expertise s'inversent sans seconde timeline.
- Les flèches sont choisies par `glyphsFor(locale)` (`↗` → `↖`, `←` → `→`)
  plutôt que retournées en CSS, pour ne pas entrer en conflit avec les
  `transform` d'animation.
- Les halos lumineux et l'empilement isométrique de la page Expertise sont mis
  en miroir ; **ni les logos, ni les images, ni les vidéos, ni la sculpture
  WebGL ne sont retournés**.

## Typographie arabe

| Usage            | Police                              | Poids   | Poids du fichier |
| ---------------- | ----------------------------------- | ------- | ---------------- |
| Titres           | Noto Kufi Arabic (variable)         | 100–900 | 124 Ko           |
| Textes, repères  | IBM Plex Sans Arabic                | 400     | 43 Ko            |
|                  | IBM Plex Sans Arabic                | 500–900 | 45 Ko            |

Choisies pour répondre aux grotesques existantes : Noto Kufi est géométrique et
monumentale, à la hauteur d'Antonio et d'Archivo sur les très grands titres ;
IBM Plex Sans Arabic est le pendant direct d'IBM Plex Mono déjà utilisé dans
l'interface. Sous-ensembles arabes uniquement, auto-hébergées dans
`public/fonts/arabic`, licence SIL OFL 1.1.

Elles sont placées **après** les polices latines dans chaque pile : la sélection
se fait caractère par caractère, donc le français et l'anglais gardent
exactement leurs polices et ne téléchargent jamais ces fichiers. Le
préchargement est posé par `proxy.ts` en en-tête HTTP `Link`, uniquement sur les
documents `/ar`.

Deux règles propres à l'arabe dans `globals.css` :

- l'interlettrage est neutralisé (`letter-spacing: normal`) : l'arabe est
  cursif, et tout interlettrage — surtout négatif — brise les ligatures ;
- les suites purement latines (noms de technologies, `GEO CINEMA`) sont
  marquées `data-latin` et conservent leur chasse, isolées en `direction: ltr`.

## SEO international

- `hreflang` fr / en / ar + `x-default` sur chaque page, et URL canonique par
  langue (`src/lib/seo.ts`) ;
- `sitemap.xml` multilingue avec `xhtml:link` croisés (30 URL) ;
- métadonnées, titres, descriptions et Open Graph traduits ;
- `robots.ts` pointe vers le sitemap.

**À configurer avant la mise en production :** définir `NEXT_PUBLIC_SITE_URL`
(ex. `https://exemple.com`). Sans elle, le domaine de production Vercel est
utilisé s'il existe, sinon `http://localhost:3000` — les canoniques et le
sitemap seraient alors faux.

## Direction artistique

Papier clair, noir pur, menthe — relevé sur la référence fournie.

| Jeton          | Valeur    | Usage                              |
| -------------- | --------- | ---------------------------------- |
| `paper`        | `#FAFBFB` | fond                               |
| `paper-dim`    | `#F1F3F2` | surfaces secondaires, pied de page |
| `mist`         | `#E2E4E5` | trame topographique                |
| `line`         | `#DCDEDD` | filets et grille millimétrée       |
| `ink`          | `#000000` | texte et logotype                  |
| `graphite`     | `#444650` | texte courant                      |
| `mint`         | `#7FF0CA` | filaire, repères                   |
| `mint-deep`    | `#11B183` | accents sur fond clair             |

Déclarés dans `@theme`, `src/app/globals.css`.

La référence est une direction artistique, pas une source d'assets : ni le
logotype `AËR/STUDI®` ni le lettrage liquide ne sont reproduits. Le symbole `®`
est volontairement absent — il affirmerait une marque déposée ; le signe
circulaire du logotype (`RingMark`) est dessiné pour ce site.

### Repères techniques — `src/components/marks.tsx`

| Composant   | Rôle                                                      |
| ----------- | --------------------------------------------------------- |
| `Barcode`   | code-barres décoratif, largeurs tirées d'une graine fixe. Il n'encode rien |
| `IsoFrame`  | structure filaire isométrique, en menthe, derrière la sculpture |
| `TopoField` | courbes de niveau d'un champ de sinusoïdes : la matière du fond |
| `RingMark`  | signe circulaire du logotype                               |

Tous sont générés par le code, rendus côté serveur et déterministes — aucune
image externe, aucune divergence d'hydratation.
- Typographie : **Archivo** variable auto-hébergée (`src/fonts/`), axes
  `wght 100-900` et `wdth 62-125`. Les titres utilisent `font-stretch: 125%`.
  Licence SIL OFL 1.1 : `public/fonts/Archivo-OFL.txt`.
  Aucun appel à Google Fonts, donc aucun réseau requis au build.
- Grain : overlay CSS statique en `multiply`, `pointer-events: none`.
- Papier millimétré : deux trames CSS superposées, estompées vers le bas.

## La sculpture « Noyau »

`src/components/noyau/`

| Fichier             | Rôle                                                           |
| ------------------- | -------------------------------------------------------------- |
| `path.ts`           | trajectoire de l'anneau, en JS **et** en GLSL depuis les mêmes constantes |
| `ring-geometry.ts`  | géométrie procédurale : ellipse irrégulière, torsion localisée, strates, brèche asymétrique à faces de coupe |
| `materials.ts`      | shaders écrits à la main : chrome liquide et gouttes en `Points` |
| `resources.ts`      | registre des ressources GPU, hors cycle React                   |
| `noyau-scene.tsx`   | scène React Three Fiber, cadrage adaptatif, boucle d'animation  |
| `noyau-stage.tsx`   | détection WebGL, qualité, suspension hors écran, bascule du repli |
| `noyau-fallback.tsx`| silhouette statique en SVG, calculée depuis la même équation     |

Réglages utiles :

- Densité des gouttes : `FILAMENT_COUNT` dans `resources.ts`. Volontairement
  basse (420 / 190) : sur fond clair, un nuage dense passe pour de la saleté.
- Finesse de l'anneau : `RING_PRESETS` dans `ring-geometry.ts`.
- Position de la brèche : `GAP_CENTER` / `GAP_HALF` (à répercuter dans
  `noyau-fallback.tsx`, qui dessine la même silhouette).
- Matière : `studioEnvironment()` dans `materials.ts`. Le chrome ne se simule
  pas avec des lampes, il reflète son environnement. Plutôt qu'une carte HDRI
  (un fichier de plus, et du réseau au chargement), la scène de studio est
  calculée dans le shader : plafond blanc, bande d'horizon sombre, sol clair,
  mur sombre derrière la caméra, deux boîtes à lumière, et une teinte menthe
  dans les valeurs moyennes. C'est le contraste franc entre zones claires et
  sombres qui fait lire le métal poli — l'adoucir rend le chrome gris.

Garde-fous en place :

- Three.js et R3F ne sont chargés que si WebGL2 est disponible **et** le
  mouvement non réduit ; sinon, le repli SVG rendu côté serveur reste affiché.
- Buffers préalloués, animation entièrement dans le vertex shader, aucune
  allocation par frame, aucun composant React par particule.
- DPR plafonné (1,6 / 1,25), densité réduite sur appareil contraint.
- Rendu suspendu hors écran et onglet masqué ; le canvas n'est jamais démonté
  par le scroll.

## Animations

Un seul système : GSAP + ScrollTrigger (`src/components/motion-provider.tsx`).
Pas de Lenis, pas de scroll hijacking — le scroll reste natif. La progression du
hero est écrite dans `src/lib/scroll-state.ts`, que la boucle 3D lit pour la
dispersion. Si GSAP échoue à charger, la classe `js-motion` est retirée et tout
le contenu redevient visible.

En `prefers-reduced-motion: reduce` : pas de canvas, pas de révélations, pas de
transitions.

## Vérifié

Lint, TypeScript et `next build` passent ; la page est prérendue en statique.
Rendu contrôlé à 390, 768 et 1440 px : aucun débordement horizontal, toutes les
sections se révèlent, parcours clavier complet avec indicateur de focus visible,
et repli correct sans WebGL comme en mouvement réduit.

## Reste à valider par toi

- Comportement sur GPU réel (les contrôles ont été faits en rendu logiciel).
- Rendu de la police et des couleurs sur ton écran.
- Contenus à renseigner, listés plus haut.
