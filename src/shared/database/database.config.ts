import { existsSync } from "node:fs";
import { join } from "node:path";

import type { DataSourceOptions } from "typeorm";

if (existsSync(".env")) process.loadEnvFile(); // Node 20.12+, dispensa dotenv

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Variável de ambiente ausente: ${key}`);
  return value;
}

export const databaseConfig: DataSourceOptions = {
  type: "postgres",
  url: requireEnv("DATABASE_URL"),
  entities: [join(__dirname, "../../modules/**/infra/entities/*.entity.{ts,js}")],
  migrations: [join(__dirname, "migrations/*.{ts,js}")],
  synchronize: false, // schema só muda via migration
  logging: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
};
