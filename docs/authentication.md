# Configuration de l’authentification InvestZen

## URL de redirection Supabase

Dans le tableau de bord Supabase, ouvrir **Authentication → URL Configuration**.

Configurer :

- **Site URL** : `https://invest-zen.vercel.app`
- **Redirect URLs** :
  - `http://localhost:3000/auth/callback` pour le développement local ;
  - `https://invest-zen.vercel.app/auth/callback` pour la production ;
  - `https://invest-zen-git-feature-supabase-auth-foundation-tkimanh.vercel.app/auth/callback` pour l'aperçu de cette branche.

Si le nom de domaine d’aperçu Vercel change, remplacer l’entrée correspondante par l’URL Preview affichée par Vercel.

L’inscription utilise la confirmation d’adresse e-mail lorsque cette option est activée dans Supabase Auth. Le callback échange le code PKCE contre une session stockée dans les cookies.

## Premier compte administrateur

Tous les comptes nouvellement inscrits reçoivent automatiquement le rôle `member`. Un utilisateur ne peut pas modifier son propre rôle depuis le navigateur.

Pour attribuer le premier rôle administrateur :

1. Créer le compte normalement depuis la page `/connexion`.
2. Dans Supabase → SQL Editor, exécuter la requête ci-dessous en remplaçant l’adresse par celle du compte voulu :

```sql
update public.profiles
set role = 'admin'
where id = (
  select id
  from auth.users
  where email = 'ADRESSE_EMAIL_DU_COMPTE'
);
```

La même opération peut attribuer le rôle `developer` en remplaçant `admin` par `developer`. Ne jamais accorder ces rôles depuis le client web.

## Variables Vercel

Les seules variables Supabase nécessaires à l’application sont publiques et présentes dans les environnements Preview, Production et Development :

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Aucune clé `service_role` ou clé secrète Supabase n’est requise pour le flux courant. Les accès aux données sont limités par RLS.
