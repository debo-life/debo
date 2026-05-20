import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import * as schema from "./schema/index.js";

const databaseUrl = process.env.DATABASE_URL ?? "./debo.db";

const sqlite = new Database(databaseUrl);
sqlite.exec("PRAGMA journal_mode = WAL");
sqlite.exec("PRAGMA foreign_keys = ON");

export const db = drizzle(sqlite, { schema });
export type DB = typeof db;
