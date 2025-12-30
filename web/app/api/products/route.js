import { NextResponse } from "next/server";
import { getPool } from "../../../lib/db.js";

export const dynamic = "force-dynamic";

export async function GET() {
  const pool = getPool();
  const [rows] = await pool.query(
    "SELECT id, sku, name, price_cents, stock FROM products ORDER BY id ASC"
  );
  return NextResponse.json({ items: rows });
}


