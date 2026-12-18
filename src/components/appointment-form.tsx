import type { Appointment } from "@/lib/agenda";

export function AppointmentForm({
  day,
  entry,
}: {
  day: string;
  entry?: Appointment;
}) {
  return (
    <form
      action="/api/appointments"
      method="post"
      className="fields appointment-fields"
    >
      <input type="hidden" name="operation" value={entry ? "edit" : "create"} />
      <input type="hidden" name="returnDay" value={day} />
      {entry && <input type="hidden" name="id" value={entry.id} />}
      <label>
        Nome
        <input
          name="name"
          maxLength={120}
          required
          defaultValue={entry?.name ?? ""}
        />
      </label>
      <label>
        Telefone <span className="optional">(opcional)</span>
        <input
          name="phone"
          type="tel"
          maxLength={32}
          defaultValue={entry?.phone ?? ""}
        />
      </label>
      <label>
        Data
        <input
          name="day"
          type="date"
          required
          defaultValue={day}
          min="2000-01-01"
          max="2099-12-31"
        />
      </label>
      <div className="field-pair">
        <label>
          Início
          <input
            name="starts"
            type="time"
            required
            defaultValue={entry?.starts}
          />
        </label>
        <label>
          Fim
          <input name="ends" type="time" required defaultValue={entry?.ends} />
        </label>
      </div>
      <button className="button dark" type="submit">
        {entry ? "Salvar alteração" : "Criar agendamento"}
      </button>
    </form>
  );
}
