import { PrismaClient } from '@prisma/client'

// Serverless platforms like Vercel have no project data dir at runtime.
// If DATABASE_URL is not configured, fall back to a writable temp path so
// the API routes keep working instead of crashing on boot.
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:/tmp/design-prose.db'
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db