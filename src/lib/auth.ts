import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { db } from "./db";

export const cookieName = "dentista_session";
export const sessionSeconds = 24 * 60 * 60;
const dummyHash =
  "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYni4fJVyzoVKFs8tFKi9GOKLeK/E4Qm";

function signature(token: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32)
    throw new Error("SESSION_SECRET precisa ter pelo menos 32 bytes.");
  return createHmac("sha256", secret).update(token).digest("base64url");
}

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function sessionHash(value: string | undefined) {
  if (!value || !/^[\w-]{43}\.[\w-]{43}$/.test(value)) return null;
  const [token, mac] = value.split(".");
  if (!timingSafeEqual(Buffer.from(mac), Buffer.from(signature(token))))
    return null;
  return digest(token);
}

export async function currentAdmin(value?: string) {
  const hash = sessionHash(value ?? (await cookies()).get(cookieName)?.value);
  if (!hash) return null;
  const { rows } = await db().query<{ id: string; email: string }>(
    `SELECT a.id, a.email FROM admin_sessions s JOIN admin_users a ON a.id = s.admin_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [hash],
  );
  return rows[0] ?? null;
}

async function reserveAttempts(email: string, origin: string) {
  const { rows } = await db().query<{
    bucket: string;
    count: number;
    allowed: number;
  }>(
    `WITH inputs AS (
       SELECT * FROM (VALUES ($1::text, 30), ($2::text, 5)) AS v(bucket, allowed)
     ), attempts AS (
       INSERT INTO login_attempts (bucket, count, expires_at)
       SELECT bucket, 1, now() + interval '15 minutes' FROM inputs ORDER BY bucket
       ON CONFLICT (bucket) DO UPDATE SET
         count = CASE WHEN login_attempts.expires_at <= now() THEN 1
                      ELSE LEAST(login_attempts.count + 1, 31) END,
         expires_at = CASE WHEN login_attempts.expires_at <= now() THEN excluded.expires_at
                           ELSE login_attempts.expires_at END
       RETURNING bucket, count
     ) SELECT attempts.*, inputs.allowed FROM attempts JOIN inputs USING (bucket)`,
    ["origin:" + digest(origin), "account:" + digest(email)],
  );
  await db().query(
    "DELETE FROM login_attempts WHERE expires_at < now() - interval '1 day'",
  );
  return rows.every(({ count, allowed }) => count <= allowed);
}

export async function login(email: string, password: string, origin: string) {
  if (!(await reserveAttempts(email, origin))) return "limited";
  const { rows } = await db().query<{ id: string; password_hash: string }>(
    "SELECT id, password_hash FROM admin_users WHERE email = $1",
    [email],
  );
  const admin = rows[0];
  const valid = await bcrypt.compare(
    password,
    admin?.password_hash ?? dummyHash,
  );
  if (!admin || !valid) return "invalid";

  const token = randomBytes(32).toString("base64url");
  const value = token + "." + signature(token);
  await db().query("DELETE FROM admin_sessions WHERE expires_at <= now()");
  await db().query(
    "INSERT INTO admin_sessions VALUES ($1, $2, now() + interval '24 hours')",
    [digest(token), admin.id],
  );
  return value;
}

export async function logout(value: string | undefined) {
  const hash = sessionHash(value);
  if (hash)
    await db().query("DELETE FROM admin_sessions WHERE token_hash = $1", [
      hash,
    ]);
}
