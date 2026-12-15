import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

const connectionString =
  process.env.DATABASE_URL_DIRECT || process.env.DATABASE_URL;
if (!connectionString)
  throw new Error("Defina DATABASE_URL_DIRECT ou DATABASE_URL.");

const client = new pg.Client({
  connectionString,
  connectionTimeoutMillis: 10000,
});
try {
  await client.connect();
  await client.query("BEGIN");
  await client.query("SELECT pg_advisory_xact_lock(1370411001)");
  await client.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  const directory = new URL("../db/migrations/", import.meta.url);
  const files = (await readdir(directory))
    .filter((file) => /^\d+_.+\.(sql|mjs)$/.test(file))
    .sort();
  if (!files.length) throw new Error("Nenhuma migration encontrada.");
  const { rows } = await client.query("SELECT name FROM schema_migrations");
  const applied = new Set(rows.map(({ name }) => name));
  for (const file of files) {
    if (applied.has(file)) continue;
    const migration = new URL(file, directory);
    if (file.endsWith(".sql")) {
      await client.query(await readFile(migration, "utf8"));
    } else {
      const { default: apply } = await import(migration.href);
      await apply(client);
    }
    await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [
      file,
    ]);
    console.log("Migration aplicada:", file);
  }
  await client.query("COMMIT");
  console.log("Banco atualizado.");
} catch (error) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("Falha na migration:", error.code ?? error.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
