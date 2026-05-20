/**
 * Database client re-export from @debo/db
 * This provides a single import point for the app to access the database.
 */

// Re-export everything from the db package
export { db } from "@debo/db/client";
export * from "@debo/db/schema";
export * from "@debo/db/queries";
