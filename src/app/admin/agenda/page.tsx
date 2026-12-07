import { redirect } from "next/navigation";
import { CalendarDays, LogOut } from "lucide-react";
import { Brand } from "@/components/brand";
import { PageTransition } from "@/components/page-transition";
import { AppointmentForm } from "@/components/appointment-form";
import { appointments, today, validDay } from "@/lib/agenda";
import { currentAdmin } from "@/lib/auth";

export const metadata = { title: "Agenda" };
const errors = new Map([
  [
    "invalid",
    "Revise os dados. O horário de fim precisa ser posterior ao início.",
  ],
  ["overlap", "Esse horário já está ocupado. Escolha outro intervalo."],
  ["missing", "O agendamento foi cancelado ou não está disponível."],
]);
const notices = new Map([
  ["create", "Agendamento criado."],
  ["edit", "Agendamento atualizado."],
  ["cancel", "Agendamento cancelado. O horário foi liberado."],
]);

export default async function AgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ dia?: string; erro?: string; status?: string }>;
}) {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  const params = await searchParams;
  const day = params.dia && validDay(params.dia) ? params.dia : today();
  const records = await appointments(day);
  const dayLabel = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(day + "T00:00:00Z"));
  const error = errors.get(params.erro ?? "");
  const notice = notices.get(params.status ?? "");

  return (
    <PageTransition>
      <>
        <header className="admin-header">
          <div className="container header-row">
            <Brand />
            <form method="post" action="/api/session/logout">
              <button className="button outline" type="submit">
                Sair <LogOut size={17} />
              </button>
            </form>
          </div>
        </header>
        <main id="conteudo" className="container agenda">
          <div className="agenda-title" data-reveal="blur-up">
            <div>
              <h1>Agenda da clínica</h1>
              <p>Horário de Brasília</p>
            </div>
            <form className="date-filter" method="get" action="/admin/agenda">
              <label>
                Filtrar por data
                <input
                  name="dia"
                  type="date"
                  required
                  defaultValue={day}
                  min="2000-01-01"
                  max="2099-12-31"
                />
              </label>
              <button type="submit" className="button outline">
                Ver dia
              </button>
            </form>
          </div>
          {error && (
            <p className="alert error" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="alert success" role="status">
              {notice}
            </p>
          )}
          <div className="agenda-grid">
            <section
              className="panel"
              aria-label="Agendamentos do dia"
              data-reveal="from-left"
            >
              <h2>{dayLabel}</h2>
              {!records.length && (
                <p className="empty">
                  <CalendarDays size={23} /> Nenhum agendamento para este dia.
                </p>
              )}
              {records.map((entry) => (
                <article key={entry.id} className="entry">
                  <div className="entry-row">
                    <div>
                      <strong>
                        {entry.starts} – {entry.ends}
                      </strong>
                      <h3>{entry.name}</h3>
                      {entry.phone && <p>{entry.phone}</p>}
                    </div>
                    <span className={entry.cancelled ? "tag cancelled" : "tag"}>
                      {entry.cancelled ? "Cancelado" : "Agendado"}
                    </span>
                  </div>
                  {!entry.cancelled && (
                    <details className="entry-actions">
                      <summary>Editar ou cancelar</summary>
                      <AppointmentForm day={day} entry={entry} />
                      <form action="/api/appointments" method="post">
                        <input type="hidden" name="operation" value="cancel" />
                        <input type="hidden" name="id" value={entry.id} />
                        <input type="hidden" name="day" value={day} />
                        <button className="button danger" type="submit">
                          Cancelar agendamento
                        </button>
                      </form>
                    </details>
                  )}
                </article>
              ))}
            </section>
            <section
              className="panel new-appointment"
              aria-labelledby="new-appointment"
              data-reveal="from-right"
              data-reveal-delay="1"
            >
              <h2 id="new-appointment">Novo agendamento</h2>
              <AppointmentForm day={day} />
            </section>
          </div>
        </main>
      </>
    </PageTransition>
  );
}
