# Architecture technique InvestZen

## Objectif

Construire une seule application Next.js avec des espaces différenciés : public, membre, administration et outils développeur. La séparation des écrans ne constitue jamais une frontière de sécurité : chaque donnée et chaque opération sensible devra être autorisée côté serveur et, pour les données persistées, protégée par PostgreSQL Row Level Security (RLS).

## Architecture cible

- **Présentation** : Next.js App Router, React et Tailwind CSS.
- **Fonctions serveur** : Route Handlers et Server Actions Next.js pour les opérations applicatives.
- **Domaine** : règles métier indépendantes des composants d'interface.
- **Données** : Supabase PostgreSQL. Authentification Supabase prévue, non activée dans cette livraison.
- **Paiement** : Stripe prévu dans une phase ultérieure. Aucun paiement ni webhook n'est actif.
- **Hébergement** : Vercel, avec environnements Preview et Production séparés.
- **Qualité** : GitHub Actions pour TypeScript, ESLint et build.

## Organisation du code

```text
src/
  app/                 # routes et layouts Next.js
    (public)/          # à introduire si le nombre de routes publiques augmente
    connexion/
    dashboard/         # espace membre, à protéger avant données privées
    admin/             # administration, rôle admin requis
    dev/               # outils internes, rôle developer requis
  components/          # composants UI partagés
  features/            # fonctionnalités métier organisées par domaine
  lib/
    auth/              # types et helpers d'autorisation
    env/               # configuration publique et serveur séparées
    supabase/          # futurs clients et accès aux données
  types/               # types transverses
supabase/
  migrations/          # migrations SQL versionnées
docs/
  architecture/       # décisions, sécurité et modèle de données
reference/             # prototypes HTML validés, conservés comme référence
```

## Règles d'architecture

1. Les pages et composants affichent l'interface ; les règles métier vivent dans les services de fonctionnalité.
2. Les accès à Supabase et aux secrets sont exécutés côté serveur, sauf le client Supabase public limité aux opérations autorisées par RLS.
3. Ne jamais faire confiance à un rôle transmis par le navigateur, à un paramètre d'URL ou à un état React.
4. Le rôle d'un utilisateur est attribué côté serveur. Un utilisateur ne peut jamais modifier son propre rôle.
5. Les données privées sont isolées par utilisateur en base. Les droits administrateur sont explicitement contrôlés.
6. Les outils développeur ne donnent pas automatiquement accès aux données personnelles.
7. Les paiements Stripe seront confirmés par webhook signé côté serveur, jamais par une simple redirection navigateur.
8. Les migrations SQL sont versionnées et relues avant application. Aucune migration n'est appliquée à un projet Supabase dans cette livraison.

## État de cette livraison

**Préparé :** structure de code, types de rôles, séparation des variables publiques et privées, première migration de profils/RLS, documentation des responsabilités et en-têtes HTTP de sécurité.

**Non connecté volontairement :** projet Supabase, authentification réelle, comptes utilisateurs, Stripe, paiements et données de portefeuille. Les pages membre/admin/développeur restent des placeholders et ne doivent pas être considérées comme protégées tant que l'authentification serveur n'est pas activée.

## Prochaine étape après validation

1. Créer/configurer le projet Supabase et renseigner les variables Vercel.
2. Installer et configurer les clients SSR Supabase.
3. Activer l'authentification, les callbacks et la protection serveur des routes.
4. Appliquer la migration après revue et tester les politiques RLS avec plusieurs rôles.
5. Définir les tables métier du simulateur, des favoris et du portefeuille selon les fonctionnalités effectivement retenues.
6. Intégrer Stripe seulement lorsque l'offre Premium et les règles d'abonnement seront définies.
