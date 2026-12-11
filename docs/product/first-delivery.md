# Première livraison — périmètre et critères d’acceptation

## Objectif

Mettre à disposition des débutants un premier parcours pédagogique pour comprendre les bases de l’investissement et tester des hypothèses simples, sans conseil personnalisé ni promesse de rendement.

## Périmètre fonctionnel

- **Accueil public** : présentation d’InvestZen, accès aux outils et informations sur les limites pédagogiques du service.
- **Simulateur** : capital initial, versement mensuel, durée, hypothèse de rendement annuel et frais ; affichage d’une projection et du total versé.
- **Scénarios enregistrés** : conservation des dix derniers scénarios dans le navigateur, consultation depuis le tableau de bord, suppression individuelle ou complète.
- **Glossaire** : recherche dans les termes et leurs définitions.
- **Découverte des ETF et des indices** : contenus comparatifs pédagogiques, sans présenter les exemples comme une sélection de produits.
- **Comptes** : inscription, connexion et déconnexion avec Supabase Auth.
- **Espaces protégés** : tableau de bord membre et accès administrateur/développeur contrôlés côté serveur, avec les politiques RLS prévues par l’architecture.

## Critères d’acceptation

- Les hypothèses du simulateur sont visibles et modifiables ; le résultat est présenté comme une projection, pas comme une prévision.
- Les frais sont pris en compte dans le calcul et les limites du modèle sont expliquées.
- Un scénario sauvegardé est retrouvable sur le même navigateur et appareil, même après rechargement.
- Les scénarios sont validés avant affichage ; les données historiques non associées à un compte sont migrées uniquement vers l’espace anonyme du format versionné.
- L’utilisateur peut supprimer un scénario ou vider l’historique.
- Les scénarios sont isolés par identifiant de compte dans le stockage local ; l’espace anonyme est distinct et aucune ancienne donnée non attribuée n’est automatiquement rattachée à un compte. L’historique n’est pas synchronisé dans Supabase.
- Les pages privées restent inaccessibles sans session et les rôles sont vérifiés côté serveur.
- Les contrôles de qualité passent : audit des dépendances de production, TypeScript, ESLint et build Next.js.

## Hors périmètre de cette livraison

- Synchronisation cloud des simulations entre appareils.
- Portefeuille réel, passage d’ordres ou connexion à un courtier.
- Catalogue d’ETF avec données de marché, frais ou performances actualisés.
- Paiements/abonnements, assistant IA et emails transactionnels personnalisés.

## Suite recommandée

1. Vérification visuelle et responsive des parcours accueil → simulateur → connexion → tableau de bord.
2. Tests automatisés des calculs et de la migration/validation du stockage des scénarios.
3. Conception de la synchronisation Supabase (modèle de données, RLS, suppression/export et confidentialité) avant toute persistance cloud.
4. Définition des sources et de la fréquence de mise à jour avant d’ajouter des données ETF.
