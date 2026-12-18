"use client";

import { useId, useRef } from "react";

export function CancelAppointment({ id, day }: { id: string; day: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const description = useId();

  return (
    <>
      <button
        type="button"
        className="button danger cancel-appointment"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Cancelar agendamento
      </button>
      <dialog
        ref={dialog}
        className="cancel-dialog"
        aria-labelledby={title}
        aria-describedby={description}
      >
        <h2 id={title}>Tem certeza de que deseja cancelar?</h2>
        <p id={description}>
          O agendamento será excluído e o horário ficará livre.
        </p>
        <form action="/api/appointments" method="post">
          <input type="hidden" name="operation" value="cancel" />
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="day" value={day} />
          <button
            type="button"
            className="button outline"
            onClick={() => dialog.current?.close()}
          >
            Não
          </button>
          <button type="submit" className="button danger">
            Sim
          </button>
        </form>
      </dialog>
    </>
  );
}
