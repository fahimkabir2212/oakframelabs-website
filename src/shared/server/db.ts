import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { requireEnv } from "./env";

const globalForDb = globalThis as unknown as {
  db?: PrismaClient;
  /** What made it: another one after a change of the schema, while `next dev` keeps running. */
  madeBy?: typeof PrismaClient;
};

/**
 * The connection to the database. It opens on first use, so that the site builds
 * without one. Only for code that runs on the server.
 */
export function getDb() {
  if (!globalForDb.db || globalForDb.madeBy !== PrismaClient) {
    void globalForDb.db?.$disconnect();
    globalForDb.madeBy = PrismaClient;
    globalForDb.db = new PrismaClient({
      adapter: new PrismaPg({ connectionString: requireEnv("DATABASE_URL") }),
    });
  }
  return globalForDb.db;
}
