/**
 * Keeps the studio owner's admin account in place with a known password.
 * Idempotent — safe to run any time.
 * Run: bun prisma/seed-admin.ts
 */
import { PrismaClient } from "@prisma/client";
import { randomBytes, pbkdf2Sync } from "crypto";

const db = new PrismaClient();

const ADMIN_EMAIL = "amlakshitha210@gmail.com";
const ADMIN_NAME = "Lakshitha Amarakoon";
const ADMIN_PASSWORD = "designprose2026";

/* Same pbkdf2 scheme as src/lib/auth.ts — inlined so this script
   stays standalone and never pulls next/headers into a CLI run. */
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, salt, 90_000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  const passwordHash = hashPassword(ADMIN_PASSWORD);
  const user = await db.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { role: "ADMIN", passwordHash, name: ADMIN_NAME },
    create: {
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      role: "ADMIN",
      passwordHash,
    },
  });
  console.log(`Admin ready: ${user.name} <${user.email}> role=${user.role}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
