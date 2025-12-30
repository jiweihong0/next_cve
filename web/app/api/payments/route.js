import { NextResponse } from "next/server";
import { getPool } from "../../../lib/db.js";

export const dynamic = "force-dynamic";

export async function GET() {
  const pool = getPool();
  const [rows] = await pool.query(
    `
    SELECT
      p.id,
      p.product_id,
      pr.sku AS product_sku,
      pr.name AS product_name,
      p.amount_cents,
      p.currency,
      p.status,
      p.provider,
      p.provider_ref,
      p.created_at
    FROM payments p
    JOIN products pr ON pr.id = p.product_id
    ORDER BY p.id ASC
    `
  );

  return NextResponse.json({ items: rows });
}


