# Base de données

## Initialisation

Au démarrage de l’app (`pnpm run start:dev`), TypeORM se connecte à PostgreSQL avec les variables du `.env` (`DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`) et applique `synchronize: true` en dehors de la production, ce qui crée ou met à jour les tables à partir des entities.

Assure-toi que PostgreSQL tourne et que la base `boilerplate_db` existe (ou que le serveur peut la créer selon ta config).

## Fichiers

- **`database.config.ts`** : config utilisée par Nest (`TypeOrmModule.forRoot`). Lit les variables `DATABASE_*` du `.env`.
- **`data-source.ts`** : DataSource pour la CLI TypeORM (migrations). À utiliser avec les commandes `typeorm` (ex. `typeorm migration:run -d database/data-source.ts`). En CLI, fournir les variables d’environnement (ex. `node --env-file=.env` sous Node 20+).
- **`migrations/`** : migrations TypeORM. Exécuter avec `pnpm run migration:run`.
- **`run-migrations.ts`** : script qui charge le `.env` et exécute les migrations.
- **`seed.ts`** : insère un utilisateur de test (`admin@example.com` / `Admin123!`). Exécuter avec `pnpm run seed`.
