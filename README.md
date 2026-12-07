# InvestZen

Application pédagogique autour de l’investissement, construite progressivement avec une application unique et des espaces public, membre, administration et développeur.

## Stack retenue

- **Next.js App Router**, React et TypeScript.
- **Tailwind CSS** pour les styles.
- **Supabase** prévu pour PostgreSQL, l’authentification et les permissions RLS.
- **Stripe** prévu pour les abonnements, dans une phase ultérieure.
- **Vercel** pour l’hébergement et les déploiements Preview/Production.
- **GitHub Actions** pour les vérifications TypeScript, ESLint et build.

## Démarrer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

Vérifications disponibles :

```bash
npm run typecheck
npm run lint
npm run build
```

## Organisation

```text
src/
  app/                 # routes Next.js
  components/          # composants UI partagés
  features/            # fonctionnalités métier
  lib/
    auth/              # rôles et autorisations
    env/               # variables publiques/privées
    supabase/          # futurs clients et accès aux données
  types/               # types transverses
supabase/migrations/   # migrations SQL versionnées
docs/architecture/     # architecture, sécurité et décisions
reference/             # prototypes HTML validés
```

Les règles d'organisation sont détaillées dans [docs/architecture](docs/architecture/README.md).

## Variables d'environnement

1. Copier .env.example vers .env.local.
2. Renseigner les valeurs uniquement lorsque les services seront configurés.
3. Ne jamais versionner .env.local ni exposer les clés secrètes avec le préfixe NEXT_PUBLIC_.

La configuration publique Supabase est isolée dans src/lib/env/public.ts. Les secrets sont isolés dans src/lib/env/server.ts, protégé par server-only.

## État des intégrations

- Les pages /connexion, /dashboard, /admin et /dev sont des structures de présentation.
- Les rôles applicatifs sont définis (member, admin, developer).
- Une migration initiale Supabase prépare les profils et les règles RLS dans supabase/migrations/.
- **Aucun projet Supabase n'est connecté et aucune migration n'a été appliquée.**
- L'authentification réelle, la protection des routes, les données de portefeuille et Stripe restent à implémenter dans leurs livraisons dédiées.

Les pages membre, admin et développeur ne doivent pas recevoir de données sensibles avant l'activation des contrôles d'accès côté serveur et des politiques RLS.

## Références visuelles

Les prototypes HTML validés sont conservés dans reference/. Ils servent de référence pour l'intégration Next.js et ne sont pas supprimés par cette livraison.

## Avertissement

InvestZen est un projet pédagogique indépendant. Les contenus ne constituent pas un conseil en investissement. Investir comporte un risque de perte en capital.
