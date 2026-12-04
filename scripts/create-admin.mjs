import bcrypt from "bcryptjs";
import pg from "pg";

const email = process.argv[2]?.trim().toLowerCase();
const connectionString =
  process.env.DATABASE_URL_DIRECT || process.env.DATABASE_URL;
if (!connectionString)
  throw new Error("Defina DATABASE_URL_DIRECT ou DATABASE_URL.");
if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error("Informe um e-mail válido como argumento.");
}
if (process.stdin.isTTY)
  throw new Error(
    "Forneça a senha pela entrada padrão, sem colocá-la na linha de comando.",
  );
let password = "";
for await (const chunk of process.stdin.setEncoding("utf8")) {
  password += chunk;
  if (Buffer.byteLength(password) > 74)
    throw new Error("A senha ultrapassa o limite de 72 bytes.");
}
password = password.replace(/\r?\n$/, "");
if (
  Buffer.byteLength(password) < 12 ||
  Buffer.byteLength(password) > 72 ||
  /[\r\n\0]/.test(password)
) {
  throw new Error(
    "A senha deve ter de 12 a 72 bytes e ocupar uma única linha.",
  );
}
const client = new pg.Client({
  connectionString,
  connectionTimeoutMillis: 10000,
});
try {
  await client.connect();
  const { rowCount } = await client.query(
    "INSERT INTO admin_users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING",
    [email, await bcrypt.hash(password, 12)],
  );
  if (!rowCount) {
    console.error("Já existe um administrador com esse e-mail.");
    process.exitCode = 1;
  } else {
    console.log("Administrador criado.");
  }
} finally {
  await client.end();
}
