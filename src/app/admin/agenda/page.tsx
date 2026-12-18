import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { AdminFrame, AdminTitle } from "@/components/admin-frame";
import { AppointmentForm } from "@/components/appointment-form";
import { CancelAppointment } from "@/components/cancel-appointment";
import {
  appointmentCounts,
  appointmentErrors,
  appointments,
  today,
  validDay,
} from "@/lib/agenda";
import { currentAdmin } from "@/lib/auth";

export const metadata = { title: "Visualizar agenda" };

const notices = new Map([
  ["create", "Agendamento criado."],
  ["edit", "Agendamento atualizado."],
  ["complete", "Consulta marcada como realizada."],
  ["reopen", "Consulta marcada como agendada."],
  ["cancel", "Agendamento cancelado. O horário foi liberado."],
]);
const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const monthFormat = new Intl.DateTimeFormat("pt-BR", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const dayFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "full",
  timeZone: "UTC",
});

export default async function AgendaPage({
  searchParams,
}: PageProps<"/admin/agenda">) {
  if (!(await currentAdmin())) redirect("/admin/login");

  const { dia, mes, erro, status } = await searchParams;
  const currentDay = today();
  const selectedDay =
    typeof dia === "string" && validDay(dia) ? dia : mes ? null : currentDay;
  const requestedMonth =
    typeof mes === "string" && validDay(mes + "-01")
      ? mes
      : currentDay.slice(0, 7);
  const month = selectedDay?.slice(0, 7) ?? requestedMonth;
  const monthStart = new Date(month + "-01T00:00:00Z");
  const year = monthStart.getUTCFullYear();
  const monthIndex = monthStart.getUTCMonth();
  const offset = monthStart.getUTCDay();
  const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const previous = new Date(Date.UTC(year, monthIndex - 1, 1))
    .toISOString()
    .slice(0, 10);
  const next = new Date(Date.UTC(year, monthIndex + 1, 1))
    .toISOString()
    .slice(0, 10);
  const [counts, records] = await Promise.all([
    appointmentCounts(month),
    selectedDay ? appointments(selectedDay) : [],
  ]);
  const error =
    typeof erro === "string" ? appointmentErrors.get(erro) : undefined;
  const notice = typeof status === "string" ? notices.get(status) : undefined;

  return (
    <AdminFrame section="agenda">
      <AdminTitle icon={<CalendarDays size={25} />}>
        <h1>Visualizar agenda</h1>
        <p>Selecione um dia para ver os horários de atendimento.</p>
      </AdminTitle>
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
      <div className="agenda-workspace">
        <section
          className="panel calendar-panel"
          id="calendario"
          aria-labelledby="calendar-month"
        >
          <div className="calendar-heading">
            <h2 id="calendar-month">{monthFormat.format(monthStart)}</h2>
            <nav
              className="calendar-navigation"
              aria-label="Navegar pelo calendário"
            >
              {validDay(previous) && (
                <Link
                  className="calendar-control"
                  href={"/admin/agenda?mes=" + previous.slice(0, 7)}
                  aria-label="Mês anterior"
                >
                  <ChevronLeft size={19} aria-hidden="true" />
                </Link>
              )}
              <Link
                className="calendar-control"
                href={"/admin/agenda?dia=" + currentDay}
              >
                Hoje
              </Link>
              {validDay(next) && (
                <Link
                  className="calendar-control"
                  href={"/admin/agenda?mes=" + next.slice(0, 7)}
                  aria-label="Próximo mês"
                >
                  <ChevronRight size={19} aria-hidden="true" />
                </Link>
              )}
            </nav>
          </div>
          <div className="calendar-grid">
            {weekdays.map((weekday) => (
              <span
                key={weekday}
                className="calendar-weekday"
                aria-hidden="true"
              >
                {weekday}
              </span>
            ))}
            {Array.from({ length: offset }, (_, index) => (
              <span key={index} aria-hidden="true" />
            ))}
            {Array.from({ length: lastDay }, (_, index) => {
              const date = new Date(Date.UTC(year, monthIndex, index + 1));
              const day = date.toISOString().slice(0, 10);
              const count = counts.get(day) ?? 0;
              const countLabel = count === 1 ? "agendamento" : "agendamentos";
              const selected = day === selectedDay;

              return (
                <Link
                  key={day}
                  href={
                    selected
                      ? "/admin/agenda?mes=" + month + "#calendario"
                      : "/admin/agenda?dia=" + day + "#agendamentos-do-dia"
                  }
                  prefetch={false}
                  className="calendar-day"
                  data-has-appointments={count > 0 ? "" : undefined}
                  aria-label={
                    dayFormat.format(date) + ", " + count + " " + countLabel
                  }
                  aria-current={day === currentDay ? "date" : undefined}
                  aria-expanded={selected}
                  aria-controls={selected ? "agendamentos-do-dia" : undefined}
                >
                  <span>{index + 1}</span>
                  {count > 0 && (
                    <span className="calendar-count">
                      {count}{" "}
                      <span className="calendar-count-label">{countLabel}</span>
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          <p className="calendar-legend">
            Os agendamentos são excluídos automaticamente 30 dias após a data
            marcada, inclusive as consultas realizadas.
          </p>
        </section>
        {selectedDay ? (
          <section
            className="panel calendar-details"
            id="agendamentos-do-dia"
            aria-label="Agendamentos do dia"
          >
            <div className="calendar-details-heading">
              <div>
                <h2>
                  {dayFormat.format(new Date(selectedDay + "T00:00:00Z"))}
                </h2>
                <p>Horário de Brasília</p>
              </div>
              <Link
                className="button outline"
                href={"/admin/agendamento?dia=" + selectedDay}
              >
                Agendar neste dia
              </Link>
            </div>
            {!records.length && (
              <p className="empty">
                <CalendarDays size={23} aria-hidden="true" /> Nenhum agendamento
                para este dia.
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
                  <span
                    className="tag"
                    data-completed={entry.completed || undefined}
                  >
                    {entry.completed ? "Realizada" : "Agendado"}
                  </span>
                </div>
                <form action="/api/appointments" method="post">
                  <input
                    type="hidden"
                    name="operation"
                    value={entry.completed ? "reopen" : "complete"}
                  />
                  <input type="hidden" name="id" value={entry.id} />
                  <input type="hidden" name="day" value={selectedDay} />
                  <button className="button outline" type="submit">
                    {entry.completed
                      ? "Desfazer conclusão"
                      : "Marcar como realizada"}
                  </button>
                </form>
                <details className="entry-actions">
                  <summary>Editar ou cancelar</summary>
                  <AppointmentForm day={selectedDay} entry={entry} />
                  <CancelAppointment id={entry.id} day={selectedDay} />
                </details>
              </article>
            ))}
          </section>
        ) : (
          <section className="panel calendar-details agenda-day-prompt">
            <CalendarDays size={28} aria-hidden="true" />
            <h2>Agendamentos do dia</h2>
            <p>Escolha uma data no calendário para consultar os horários.</p>
          </section>
        )}
      </div>
    </AdminFrame>
  );
}
