import { DataSource } from "typeorm";
import { join } from "path";

// Charger .env en contexte CLI : utiliser `node --env-file=.env` (Node 20+)
// ou exporter les variables DATABASE_* avant d'exécuter les commandes TypeORM.

export default new DataSource({
  type: "postgres",
  host: process.env.DATABASE_HOST ?? "localhost",
  port: parseInt(process.env.DATABASE_PORT ?? "5432", 10),
  username: process.env.DATABASE_USER ?? "postgres",
  password: process.env.DATABASE_PASSWORD ?? "secret",
  database: process.env.DATABASE_NAME ?? "boilerplate_db",
  entities: [join(__dirname, "..", "src", "**", "*.entity{.ts,.js}")],
  migrations: [join(__dirname, "migrations", "*.ts")],
  synchronize: false,
  logging: process.env.NODE_ENV === "development",
});
