# InvestZen

Application pédagogique autour de l’investissement, construite progressivement.

## Stack retenue

- Next.js (App Router) et React pour le site et les espaces connectés.
- TypeScript pour fiabiliser le code.
- Tailwind CSS pour les styles.
- Supabase prévu pour PostgreSQL, l’authentification et les permissions.
- Stripe prévu pour les abonnements et paiements.
- Vercel prévu pour l’hébergement.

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

## Organisation actuelle

```text
src/app/
  page.tsx                 # accueil public
  connexion/page.tsx       # route de connexion (placeholder)
  dashboard/page.tsx       # espace membre (à protéger)
  admin/page.tsx           # administration (à sécuriser)
  dev/page.tsx             # outils développeur (à sécuriser)
reference/
  landing-page.html        # version HTML validée, conservée comme référence
  connexion.html           # prototype de connexion validé, conservé comme référence
```

## Sécurité — état de cette livraison

Les routes `dashboard`, `admin` et `dev` sont uniquement des écrans de structure. Elles ne contiennent aucune donnée privée et ne constituent pas encore des espaces sécurisés. Avant toute mise en production, il faudra mettre en place l’authentification, les contrôles de rôles côté serveur, les politiques d’accès à la base de données (RLS), la validation des entrées et les tests de sécurité.

Aucune connexion Supabase ou Stripe n’est active dans cette livraison. Ne jamais committer de secret ni de clé privée. Les variables à prévoir sont listées dans `.env.example`.

## Références visuelles

Les pages HTML validées précédemment sont conservées dans `reference/`. Elles servent de référence pour intégrer fidèlement le design dans les composants Next.js, sans remplacer le contenu validé à ce stade.
