import { Pool } from "pg";

const state = globalThis as typeof globalThis & { dentistaPool?: Pool };

export function db() {
  if (!state.dentistaPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL não configurada.");
    state.dentistaPool = new Pool({
      connectionString,
      max: 4,
      connectionTimeoutMillis: 5000,
      statement_timeout: 10000,
      idleTimeoutMillis: 10000,
    });
    state.dentistaPool.on("error", () =>
      console.error("Conexão ociosa com PostgreSQL interrompida."),
    );
  }
  return state.dentistaPool;
}
