# InvestZen

InvestZen est une application pédagogique destinée aux personnes qui découvrent l’investissement. Elle explique les notions financières avec des mots simples et propose des outils interactifs, sans promesse de rendement ni recommandation personnalisée.

## Stack technique

- Next.js 16 (App Router), React 19 et TypeScript.
- Tailwind CSS 4.
- Supabase pour PostgreSQL, l’authentification et les permissions RLS.
- Vercel pour l’hébergement et les déploiements Preview/Production.
- GitHub Actions pour les vérifications automatiques.
- Stripe est envisagé pour une phase ultérieure ; aucun paiement n’est activé.

## Démarrer en local

Node.js 22 ou une version ultérieure et npm sont nécessaires.

```bash
npm ci
npm run dev
```

Puis ouvrir http://localhost:3000.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run audit:prod
npm run build
```

Le fichier `package-lock.json` permet de réinstaller les mêmes versions de dépendances avec `npm ci`.

## Fonctionnalités

- `/` : page publique, simulateur hypothétique, présentation pédagogique des indices, glossaire et offres envisagées.
- `/connexion` : inscription et connexion via Supabase Auth.
- `/auth/callback` : traitement du retour d’authentification.
- `/dashboard` : espace membre protégé avec historique local des simulations enregistrées (sur le navigateur utilisé).
- `/admin` : espace d’administration protégé par rôle.
- `/dev` : espace développeur protégé par rôle.

Les rôles applicatifs sont `member`, `admin` et `developer`. Les contrôles d’accès sont effectués côté serveur et complétés par les politiques RLS de la base.

## Organisation

```text
src/
  app/                 # routes Next.js
  components/          # composants UI partagés
  features/            # fonctionnalités métier
  lib/
    auth/              # rôles et autorisations
    env/               # variables publiques/privées
    supabase/          # clients Supabase navigateur et serveur
supabase/migrations/   # migrations SQL versionnées
docs/                  # architecture, sécurité et authentification
reference/             # prototypes HTML validés
```

Les décisions d’architecture et les règles de sécurité sont détaillées dans `docs/architecture/`.

## Variables d’environnement

Copier `.env.example` vers `.env.local`, puis renseigner les variables Supabase nécessaires. Les variables publiques sont isolées dans `src/lib/env/public.ts`. Les secrets serveur sont isolés dans `src/lib/env/server.ts` et ne doivent jamais être exposés au navigateur ni committés.

La migration `supabase/migrations/202612070001_profiles_and_roles.sql` décrit les profils, les rôles et les règles RLS. Vérifier son état d’application sur le projet Supabase avant toute nouvelle exécution.

## Sécurité et limites

- Ne jamais exposer la clé Supabase `service_role` dans le navigateur ou dans une variable `NEXT_PUBLIC_*`.
- Les pages membre, admin et développeur ne doivent recevoir que les données autorisées par les contrôles côté serveur et les politiques RLS.
- Les paiements Stripe ne sont pas activés.
- Les scénarios du simulateur sont des hypothèses simplifiées, pas des prévisions.
- InvestZen ne fournit pas de conseil en investissement. Tout investissement comporte un risque de perte en capital.
