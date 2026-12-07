# Sécurité et autorisations

## Rôles

| Rôle | Périmètre prévu |
| --- | --- |
| `member` | Ses propres préférences et données personnelles |
| `admin` | Gestion du contenu et administration fonctionnelle |
| `developer` | Outils techniques et diagnostic, sans accès automatique aux données personnelles |

Le rôle par défaut d'un nouvel utilisateur est `member`. Les rôles `admin` et `developer` sont attribués par une opération privilégiée contrôlée, jamais par le formulaire d'inscription.

## Frontières de confiance

- Le navigateur est non fiable : toute entrée doit être validée côté serveur.
- Les contrôles d'accès doivent être exécutés dans les Server Actions ou Route Handlers avant l'opération.
- Supabase RLS constitue une seconde barrière pour les données en base.
- La clé Supabase secrète/service-role et les clés Stripe ne doivent jamais porter le préfixe `NEXT_PUBLIC_`.
- Les webhooks Stripe doivent vérifier leur signature avant de traiter un événement.
- Les logs ne doivent pas contenir de secrets, tokens, mots de passe ou données personnelles inutiles.

## Profils et RLS

La migration initiale crée un profil minimal lié à `auth.users`. Un membre peut lire son profil et modifier uniquement son nom d'affichage. Un administrateur peut lire les profils pour les besoins d'administration. Le rôle n'est pas modifiable par un utilisateur authentifié.

Les données de portefeuille et les autres données métier n'ont pas encore de tables : elles devront avoir leurs propres politiques RLS, avec une règle d'isolation par propriétaire.

## Routes

Les routes `/dashboard`, `/admin` et `/dev` sont actuellement des écrans de présentation. Elles ne contiennent aucune donnée privée, mais ne sont pas encore protégées par une authentification réelle. Ne pas y ajouter de données sensibles avant l'implémentation des contrôles serveur.

## Configuration

- Variables publiques : URL Supabase et clé publishable uniquement.
- Variables privées : clé secrète Supabase, clés Stripe et secret de webhook.
- Développement : fichier local `.env.local`, non versionné.
- Vercel : variables séparées par environnement (Development, Preview, Production).
- Toute rotation de secret doit être faite dans le fournisseur puis dans les environnements concernés.
