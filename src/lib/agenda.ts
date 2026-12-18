import { db } from "./db";

const timeZone = "America/Sao_Paulo";
const minute = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const appointmentErrors = new Map([
  [
    "invalid",
    "Revise os dados. O horário de fim precisa ser posterior ao início.",
  ],
  ["overlap", "Esse horário já está ocupado. Escolha outro intervalo."],
  ["expired", "Essa data já atingiu o prazo de exclusão de 30 dias."],
  ["missing", "O agendamento foi cancelado ou não está disponível."],
]);

export function validDay(day: string) {
  if (!/^20\d{2}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(day + "T00:00:00Z");
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day
  );
}

export function today() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone,
    dateStyle: "short",
  }).format(new Date());
}

export type Appointment = {
  id: string;
  name: string;
  phone: string | null;
  starts: string;
  ends: string;
  completed: boolean;
};

export async function appointments(day: string) {
  const { rows } = await db().query<Appointment>(
    `SELECT id, name, phone, completed,
       to_char(starts_at AT TIME ZONE 'America/Sao_Paulo', 'HH24:MI') AS starts,
       to_char(ends_at AT TIME ZONE 'America/Sao_Paulo', 'HH24:MI') AS ends
     FROM appointments
     WHERE cancelled_at IS NULL
       AND starts_at >= agenda_retention_start()
       AND starts_at >= ($1::date::timestamp AT TIME ZONE 'America/Sao_Paulo')
       AND starts_at < (($1::date + 1)::timestamp AT TIME ZONE 'America/Sao_Paulo')
     ORDER BY starts_at, id`,
    [day],
  );
  return rows;
}

export async function appointmentCounts(month: string) {
  const { rows } = await db().query<{ day: string; count: number }>(
    `SELECT to_char(starts_at AT TIME ZONE 'America/Sao_Paulo', 'YYYY-MM-DD') AS day,
            count(*)::integer AS count
       FROM appointments
      WHERE cancelled_at IS NULL
        AND starts_at >= agenda_retention_start()
        AND starts_at >= ($1::date::timestamp AT TIME ZONE 'America/Sao_Paulo')
        AND starts_at < (($1::date + interval '1 month') AT TIME ZONE 'America/Sao_Paulo')
      GROUP BY 1`,
    [month + "-01"],
  );
  return new Map(rows.map(({ day, count }) => [day, count]));
}

export async function saveAppointment(form: URLSearchParams, day: string) {
  const operation = form.get("operation");
  const id = form.get("id") ?? "";
  if (
    operation !== "create" &&
    !(
      uuid.test(id) &&
      ["edit", "cancel", "complete", "reopen"].includes(operation ?? "")
    )
  ) {
    return { error: "invalid", status: 400 };
  }
  if (operation === "cancel") {
    const result = await db().query("DELETE FROM appointments WHERE id = $1", [
      id,
    ]);
    return result.rowCount ? { day } : { error: "missing", status: 404 };
  }

  if (Date.parse(today()) - Date.parse(day) >= 30 * 86_400_000) {
    return { error: "expired", status: 400 };
  }

  if (operation === "complete" || operation === "reopen") {
    const result = await db().query(
      `UPDATE appointments SET completed = $2
       WHERE id = $1 AND cancelled_at IS NULL AND starts_at >= agenda_retention_start()`,
      [id, operation === "complete"],
    );
    return result.rowCount ? { day } : { error: "missing", status: 404 };
  }

  const name = (form.get("name") ?? "").trim();
  const phone = (form.get("phone") ?? "").trim();
  const starts = form.get("starts") ?? "";
  const ends = form.get("ends") ?? "";
  if (
    !name ||
    name.length > 120 ||
    phone.length > 32 ||
    /[\0-\x1f]/.test(name + phone) ||
    !minute.test(starts) ||
    !minute.test(ends) ||
    starts >= ends
  ) {
    return { error: "invalid", status: 400 };
  }
  const start = day + " " + starts;
  const end = day + " " + ends;
  try {
    const values = [name, phone || null, start, end];
    const startSQL = "$3::timestamp AT TIME ZONE 'America/Sao_Paulo'";
    const endSQL = "$4::timestamp AT TIME ZONE 'America/Sao_Paulo'";
    const result =
      operation === "create"
        ? await db().query(
            `INSERT INTO appointments (name, phone, starts_at, ends_at) VALUES ($1, $2, ${startSQL}, ${endSQL})`,
            values,
          )
        : await db().query(
            `UPDATE appointments SET name = $1, phone = $2,
               completed = completed AND starts_at = ${startSQL} AND ends_at = ${endSQL},
               starts_at = ${startSQL}, ends_at = ${endSQL}
             WHERE id = $5 AND cancelled_at IS NULL AND starts_at >= agenda_retention_start()`,
            [...values, id],
          );
    return result.rowCount ? { day } : { error: "missing", status: 404 };
  } catch (error) {
    if (typeof error === "object" && error && "code" in error) {
      if (error.code === "23P01") return { error: "overlap", status: 409 };
      if (error.code === "23514") return { error: "invalid", status: 400 };
    }
    throw error;
  }
}
