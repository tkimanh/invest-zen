# ADR 0001 — Stack et frontières applicatives

- **Statut :** accepté
- **Date :** 2026-12-07

## Contexte

InvestZen doit proposer une expérience pédagogique publique, puis des espaces membre et administrateur dans une application cohérente. Le projet doit rester simple à déployer et à faire évoluer.

## Décision

- Next.js App Router + React + TypeScript pour une application unique.
- Tailwind CSS pour les styles.
- Supabase pour PostgreSQL, l'authentification et les politiques RLS, lors d'une phase dédiée.
- Stripe pour les abonnements éventuels, après définition de l'offre.
- Vercel pour l'hébergement et les déploiements Preview/Production.
- GitHub Actions pour les vérifications automatiques.

## Conséquences

- Les routes sont regroupées dans une seule application, mais leurs autorisations sont distinctes.
- Les secrets et opérations privilégiées restent côté serveur.
- Les règles d'accès aux données sont également appliquées en base.
- Les intégrations externes sont ajoutées progressivement, sans bloquer la livraison de la structure initiale.
- Aucune clé, aucun compte de test ni aucune donnée personnelle ne sont requis pour cette livraison.
