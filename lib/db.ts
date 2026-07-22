import { Pool } from "pg";

declare global {
  var __pgPool: Pool | undefined;
  var __waitlistTableReady: boolean | undefined;
}

export function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (!global.__pgPool) {
    global.__pgPool = new Pool({
      connectionString,
      ssl: connectionString.includes("localhost")
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return global.__pgPool;
}

export async function ensureWaitlistTable(pool: Pool): Promise<void> {
  if (global.__waitlistTableReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS waitlist_signups (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT now()
    )
  `);
  global.__waitlistTableReady = true;
}
