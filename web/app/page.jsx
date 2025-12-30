import { getPool } from "../lib/db.js";
import { formatTwdFromCents } from "../lib/money.js";

export const dynamic = "force-dynamic";

async function loadProducts() {
  const pool = getPool();
  const [rows] = await pool.query(
    "SELECT id, sku, name, price_cents, stock FROM products ORDER BY id ASC"
  );
  return rows;
}

export default async function HomePage() {
  try {
    const products = await loadProducts();

    return (
      <section className="card">
        <div className="titleRow">
          <h1 className="title">商品列表</h1>
          <span className="pill">{products.length} items</span>
        </div>
        <div className="subtle">
          直接從 MySQL 讀取（`products` 表）。你可以改 `mysql/init/01_schema.sql` 來調整種子資料。
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>SKU</th>
              <th>名稱</th>
              <th>價格</th>
              <th>庫存</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.sku}</td>
                <td>{p.name}</td>
                <td>{formatTwdFromCents(p.price_cents)}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return (
      <section className="card">
        <div className="titleRow">
          <h1 className="title">商品列表</h1>
          <span className="pill">DB error</span>
        </div>
        <p className="subtle">
          目前無法連到 MySQL。請確認 `docker compose up --build` 後 MySQL healthcheck
          已通過，或檢查環境變數 DB_*。
        </p>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            color: "rgba(255,255,255,0.75)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 12,
            padding: 12,
            margin: 0
          }}
        >
          {message}
        </pre>
      </section>
    );
  }
}


