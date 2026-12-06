import "dotenv/config";
import {
  getDefaultAutoSelectFamilyAttemptTimeout,
  setDefaultAutoSelectFamilyAttemptTimeout,
} from "node:net";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

/**
 * Single PrismaClient per process. In development the instance is cached on
 * `globalThis` so hot reloads don't exhaust the connection pool.
 *
 * Only repositories (`src/modules/<module>/<module>.repository.ts`) may import this.
 */
function createPrismaClient() {
  // Node's 250ms default auto-select timeout aborts IPv4 handshakes on high-RTT
  // dual-stack hosts (e.g. cross-region Neon) when IPv6 is unreachable.
  if (getDefaultAutoSelectFamilyAttemptTimeout() < 5000) {
    setDefaultAutoSelectFamilyAttemptTimeout(5000);
  }
  const connectionString = (process.env.DATABASE_URL ?? "").trim();
  if (!connectionString) {
    throw new Error("DATABASE_URL is required");
  }
  return new PrismaClient({
    adapter: new PrismaPg({
      connectionString,
      // New connections to a remote host can outlast Prisma's 2s transaction
      // start budget (see the auto-select timeout above).
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
    }),
    transactionOptions: {
      maxWait: 10_000,
      timeout: 15_000,
    },
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
