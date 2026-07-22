import { NextRequest, NextResponse } from "next/server";
import { ensureWaitlistTable, getPool } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "23505"
  );
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const pool = getPool();

  if (!pool) {
    console.log("[waitlist signup] DATABASE_URL not set, logging only:", email);
    return NextResponse.json({ status: "created", position: null });
  }

  await ensureWaitlistTable(pool);

  try {
    await pool.query("INSERT INTO waitlist_signups (email) VALUES ($1)", [
      email,
    ]);
  } catch (err) {
    if (isUniqueViolation(err)) {
      return NextResponse.json({ status: "duplicate" });
    }
    console.error("[waitlist signup] insert failed:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }

  const { rows } = await pool.query(
    "SELECT COUNT(*)::int AS count FROM waitlist_signups"
  );
  return NextResponse.json({ status: "created", position: rows[0].count });
}
