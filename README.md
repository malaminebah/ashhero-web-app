# Wisp — site vitrine

Landing page officielle d'[Wisp], l'app mobile qui transforme le sevrage tabagique en boss fight.
Next.js (App Router) · TypeScript strict · Tailwind CSS v4 · Framer Motion · 100 % SSG, prêt pour Vercel.

## Design system

Tous les tokens (couleurs, radius, ombres, typo) sont extraits du fichier de référence
`assets/wisp-ui-frames_1.html` (les 22 frames de l'app) et déclarés dans
[`app/globals.css`](app/globals.css) via `@theme` (config Tailwind v4). Chaque token est
commenté avec son sélecteur d'origine — ne pas modifier une valeur sans vérifier la source.

Les personnages (héros `h-*`, boss `b-*`) et icônes sont les SVG originaux de l'app,
copiés dans [`components/sprites/SpriteDefs.tsx`](components/sprites/SpriteDefs.tsx) et
consommés via les composants typés `Hero` / `Boss` / `Icon`.

## Lancement local

```bash
npm install
cp .env.example .env.local   # puis remplir les variables (voir ci-dessous)
npm run dev                  # http://localhost:3000
```

Variables d'environnement (`.env.local`) :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canonique (metadata, sitemap, robots). |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com), fournie par l'intégration Vercel Marketplace. |
| `WAITLIST_FROM_EMAIL` | Expéditeur des notifications waitlist. Nécessite un domaine vérifié dans Resend (sinon `onboarding@resend.dev`). |
| `WAITLIST_TO_EMAIL` | Boîte qui reçoit les inscriptions. |

Vérifications :

```bash
npx tsc --noEmit   # typage
npm run lint       # eslint
npm run build      # build de prod (SSG)
```

## Déploiement Vercel

1. Pousser le repo sur GitHub.
2. Sur [vercel.com](https://vercel.com) → **Add New → Project** → importer le repo.
   Framework « Next.js » détecté automatiquement, aucun réglage build à changer.
3. Dans **Settings → Environment Variables**, ajouter `NEXT_PUBLIC_SITE_URL` (l'URL finale)
   et `NEXT_PUBLIC_FORMSPREE_ID`, puis redéployer.

### Domaine custom

1. **Settings → Domains** du projet Vercel → **Add** → saisir le domaine (ex. `wisp.app`).
2. Chez le registrar, pointer le domaine vers Vercel :
   - apex (`wisp.app`) : enregistrement `A` → `76.76.21.21` ;
   - sous-domaine (`www`) : `CNAME` → `cname.vercel-dns.com`.
3. Attendre la propagation DNS ; Vercel provisionne le certificat HTTPS automatiquement.
4. Mettre à jour `NEXT_PUBLIC_SITE_URL` avec le domaine final et redéployer
   (sitemap, robots et OG image en dépendent).

## À remplacer avant la mise en production

- **Chiffres social proof** (12 000+, 340 k, 87 %) : repris des frames de référence,
  à valider avec les données réelles.
- **Liens stores** : les badges « bientôt » de `FinalCta.tsx` sont à remplacer par les
  vraies URLs App Store / Google Play à la sortie.
