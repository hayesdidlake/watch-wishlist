import { getDb } from "@/db";
import { runMigrations } from "@/db/migrate";
import { seedDatabase } from "@/db/seed";
import { categories } from "@/db/schema";

let ready = false;

/** Apply migrations and seed once per process if the DB is empty. */
export function ensureDbReady() {
  if (ready) return getDb();
  runMigrations();
  const db = getDb();
  const rows = db.select().from(categories).all();
  if (rows.length === 0) {
    seedDatabase();
  }
  ready = true;
  return db;
}
