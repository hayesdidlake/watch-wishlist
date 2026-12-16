import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import path from "node:path";

import { getDb } from "./index";

export function runMigrations() {
  const db = getDb();
  migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
}

const isDirectRun =
  process.argv[1]?.includes(`${path.sep}db${path.sep}migrate.ts`) ||
  process.argv[1]?.endsWith("db/migrate.ts");

if (isDirectRun) {
  runMigrations();
  console.log("Migrations applied.");
}
