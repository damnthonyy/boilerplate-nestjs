import { TypeOrmModuleOptions } from "@nestjs/typeorm";

const host = process.env.DATABASE_HOST ?? "localhost";
const port = parseInt(process.env.DATABASE_PORT ?? "5432", 10);
const username = process.env.DATABASE_USER ?? "user";
const password = process.env.DATABASE_PASSWORD ?? "secret";
const database = process.env.DATABASE_NAME ?? "boilerplate_db";

export function getDatabaseConfig(entities: TypeOrmModuleOptions["entities"]): TypeOrmModuleOptions {
  return {
    type: "postgres",
    host,
    port,
    username,
    password,
    database,
    entities: entities ?? [],
    synchronize: process.env.NODE_ENV !== "production",
    logging: process.env.NODE_ENV === "development",
  };
}

export const databaseConfig = {
  host,
  port,
  username,
  password,
  database,
};
