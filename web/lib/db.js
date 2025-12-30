import mysql from "mysql2/promise";

function requiredEnv(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

export function getPool() {
  if (globalThis.__mysqlPool) return globalThis.__mysqlPool;

  const pool = mysql.createPool({
    host: requiredEnv("DB_HOST"),
    port: Number(process.env.DB_PORT ?? "3306"),
    user: requiredEnv("DB_USER"),
    password: requiredEnv("DB_PASSWORD"),
    database: requiredEnv("DB_NAME"),
    connectionLimit: 5,
    enableKeepAlive: true
  });

  globalThis.__mysqlPool = pool;
  return pool;
}


