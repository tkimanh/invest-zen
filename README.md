# InvestZen

InvestZen est une application pédagogique destinée aux personnes qui découvrent l’investissement. L’objectif est d’expliquer les notions financières avec des mots simples et des outils interactifs, sans promesse de rendement ni recommandation personnalisée.

## Technologies

- Next.js 16 (App Router) et React 19.
- TypeScript.
- Tailwind CSS 4 et styles CSS dédiés.
- Supabase prévu pour PostgreSQL, l’authentification et les permissions.
- Stripe prévu pour les abonnements et paiements.
- Vercel prévu pour l’hébergement.
- GitHub Actions pour les vérifications automatiques.

## Prérequis et démarrage

Node.js 22 ou une version ultérieure et npm sont nécessaires.

\`\`\`bash
npm ci
npm run dev
\`\`\`

Puis ouvrir http://localhost:3000.

## Vérifications

\`\`\`bash
npm run typecheck
npm run lint
npm audit --audit-level=moderate
npm run build
\`\`\`

Le fichier \`package-lock.json\` permet de réinstaller les mêmes versions de dépendances avec \`npm ci\`.

## Pages et fonctionnalités actuelles

- \`/\` : page publique avec présentation du projet, simulateur d’investissement hypothétique, tableau pédagogique d’indices, glossaire filtrable et présentation des offres envisagées.
- \`/connexion\` : interface de démonstration avec onglets connexion et création de compte. Aucun compte n’est réellement créé et aucune donnée n’est envoyée.
- \`/dashboard\` : structure de l’espace membre, à connecter et à protéger.
- \`/admin\` : structure de l’espace administrateur, à connecter et à sécuriser.
- \`/dev\` : structure de l’espace développeur.

Le simulateur effectue un calcul simplifié à rendement constant. Les scénarios enregistrés sont stockés uniquement dans le navigateur de l’appareil avec \`localStorage\` ; ils ne sont pas synchronisés avec un compte.

## Références de conception

Les maquettes HTML précédemment validées sont conservées dans \`reference/\` :

- \`reference/landing-page.html\`
- \`reference/connexion.html\`

Elles servent de référence visuelle pour les pages intégrées dans Next.js.

## Sécurité et limites de cette étape

Cette livraison est un prototype front-end. À ce stade :

- Supabase n’est pas encore connecté.
- L’authentification, les sessions et la réinitialisation de mot de passe ne sont pas actives.
- Les espaces membre, administrateur et développeur ne sont pas protégés.
- Stripe et les paiements ne sont pas activés.
- Les tarifs affichés sont des hypothèses de présentation, pas des offres commercialisées.

Avant toute mise en production, il faudra notamment mettre en place l’authentification, les contrôles de rôles côté serveur, les politiques d’accès à la base de données (RLS), la validation des entrées et les tests de sécurité.

Ne jamais committer de secret ni de clé privée. Les variables d’environnement à prévoir sont listées dans \`.env.example\`.

## Avertissement pédagogique

InvestZen ne fournit pas de conseil en investissement. Les simulations sont des hypothèses simplifiées, pas des prévisions. Tout investissement comporte un risque de perte en capital.
