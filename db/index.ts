import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import fs from "node:fs";
import path from "node:path";

import * as schema from "./schema";

const defaultPath = path.join(process.cwd(), "data", "wishlist.sqlite");

export function getDatabasePath() {
  return process.env.DATABASE_PATH ?? defaultPath;
}

function ensureParentDir(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const globalForDb = globalThis as unknown as {
  __wishlistSqlite?: Database.Database;
  __wishlistDb?: ReturnType<typeof drizzle<typeof schema>>;
};

export function getSqlite() {
  if (!globalForDb.__wishlistSqlite) {
    const dbPath = getDatabasePath();
    ensureParentDir(dbPath);
    const sqlite = new Database(dbPath);
    sqlite.pragma("journal_mode = WAL");
    sqlite.pragma("foreign_keys = ON");
    globalForDb.__wishlistSqlite = sqlite;
  }
  return globalForDb.__wishlistSqlite;
}

export function getDb() {
  if (!globalForDb.__wishlistDb) {
    globalForDb.__wishlistDb = drizzle(getSqlite(), { schema });
  }
  return globalForDb.__wishlistDb;
}

export type Db = ReturnType<typeof getDb>;
