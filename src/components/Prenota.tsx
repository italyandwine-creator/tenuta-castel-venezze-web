"use client";

import { useEffect, useRef } from "react";
import { BookingBar, PRENOTA_EVENT, type BookingUnit, type PrenotaDetail, type Tab } from "./BookingBar";

const SHEET_ID = "prenota-sheet";

/** Pulsante «Prenota»: apre la finestra di prenotazione. Senza JavaScript porta alla pagina /prenota. */
export function PrenotaButton({
  children,
  className = "btn pino",
  tab,
  unitId,
}: {
  children: React.ReactNode;
  className?: string;
  tab?: Tab;
  unitId?: string;
}) {
  return (
    <a
      href="/prenota"
      className={className}
      aria-haspopup="dialog"
      onClick={(e) => {
        const sheet = document.getElementById(SHEET_ID) as HTMLDialogElement | null;
        if (!sheet) return;
        e.preventDefault();
        sheet.showModal();
        window.dispatchEvent(new CustomEvent<PrenotaDetail>(PRENOTA_EVENT, { detail: { tab, unitId } }));
      }}
    >
      {children}
    </a>
  );
}

/** La finestra di prenotazione, una sola per pagina. Su telefono sale dal basso. */
export function PrenotaSheet({ unita, telefonoLocanda, email }: { unita: BookingUnit[]; telefonoLocanda: string; email: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    // Un clic fuori dalla finestra la chiude.
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);
  return (
    <dialog id={SHEET_ID} ref={ref} className="sheet" aria-labelledby="prenota-sheet-title">
      <div className="sheet-head">
        <h2 id="prenota-sheet-title" className="d">Prenota</h2>
        <button type="button" className="sheet-close" onClick={() => ref.current?.close()} aria-label="Chiudi">
          ×
        </button>
      </div>
      <BookingBar unita={unita} telefonoLocanda={telefonoLocanda} email={email} variant="sheet" />
    </dialog>
  );
}
