# Revue IA des pull requests

Le workflow `.github/workflows/ai-pr-review.yml` lance une revue indépendante à l'ouverture d'une PR vers `main`, puis à chaque mise à jour de sa branche.

## Configuration requise

Dans GitHub : **Settings → Secrets and variables → Actions → New repository secret**.

- Nom : `OPENAI_API_KEY`
- Valeur : une clé API OpenAI disposant d'un accès API et d'un budget adapté.

Le workflow utilise le modèle `gpt-4.1`, lit le diff de la PR (limité aux 80 000 premiers caractères) et publie le rapport dans la conversation GitHub.

## Garde-fous

- Le workflow ne s'exécute que pour les branches issues du même dépôt : aucun secret n'est transmis à une PR provenant d'un fork.
- Le jeton GitHub dispose uniquement des permissions `contents: read` et `pull-requests: write`.
- Le diff est traité comme une donnée non fiable ; le reviewer ne dispose d'aucun outil d'exécution.
- Le rapport est consultatif : il ne valide, n'approuve et ne fusionne jamais une PR.
- Les contrôles CI habituels restent obligatoires ; la revue IA ne les remplace pas.

Si le secret n'est pas configuré, le workflow publie un commentaire expliquant comment l'ajouter.
