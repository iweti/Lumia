import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CalendarDays, CalendarPlus } from "lucide-react";
import { AdminFrame, AdminTitle } from "@/components/admin-frame";
import { AppointmentForm } from "@/components/appointment-form";
import { appointmentErrors, today, validDay } from "@/lib/agenda";
import { currentAdmin } from "@/lib/auth";

export const metadata = { title: "Realizar agendamento" };

export default async function NewAppointmentPage({
  searchParams,
}: PageProps<"/admin/agendamento">) {
  if (!(await currentAdmin())) redirect("/admin/login");

  const { dia, erro } = await searchParams;
  const day = typeof dia === "string" && validDay(dia) ? dia : today();
  const error =
    typeof erro === "string" ? appointmentErrors.get(erro) : undefined;

  return (
    <AdminFrame section="agendamento">
      <AdminTitle icon={<CalendarPlus size={25} />}>
        <h1>Realizar agendamento</h1>
        <p>Horário de Brasília</p>
      </AdminTitle>
      <div className="appointment-layout">
        <section className="panel" aria-labelledby="appointment-title">
          <h2 id="appointment-title">Novo agendamento</h2>
          {error && (
            <p className="alert error" role="alert">
              {error}
            </p>
          )}
          <AppointmentForm day={day} />
        </section>
        <aside className="panel appointment-calendar">
          <span className="admin-symbol" aria-hidden="true">
            <CalendarDays size={25} />
          </span>
          <h2>Confira os horários ocupados</h2>
          <Link className="text-link" href={"/admin/agenda?dia=" + day}>
            Visualizar agenda <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </AdminFrame>
  );
}
