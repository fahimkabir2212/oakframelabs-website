import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { requireEnv } from "./env";

const globalForDb = globalThis as unknown as { db?: PrismaClient };

/**
 * The connection to the database. It opens on first use, so that the site builds
 * without one. Only for code that runs on the server.
 */
export function getDb() {
  globalForDb.db ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString: requireEnv("DATABASE_URL") }),
  });
  return globalForDb.db;
}
