# Organisation par fonctionnalité

Chaque fonctionnalité métier vit dans son propre dossier : `src/features/<feature>/`.

Structure recommandée lorsqu'une fonctionnalité devient suffisamment riche :

```text
src/features/<feature>/
  components/   # composants propres à la fonctionnalité
  actions/      # Server Actions, avec validation et autorisation
  schemas/      # schémas de validation des entrées
  services/     # règles métier et orchestration
  types/        # types propres au domaine
```

Les composants réellement partagés vont dans `src/components/`. Les accès techniques transverses (Supabase, variables d'environnement, utilitaires serveur) vont dans `src/lib/`.

Ne pas créer de couches ou de dossiers vides pour chaque petite page : cette structure est un guide, pas une obligation.
