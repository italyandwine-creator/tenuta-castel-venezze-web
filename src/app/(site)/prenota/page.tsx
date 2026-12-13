import type { Metadata } from "next";
import { BookingBar } from "@/components/BookingBar";
import { getContent } from "@/content/load";

export const metadata: Metadata = { title: "Prenota" };

export default async function PrenotaPage() {
  const c = await getContent();
  const unita = c.unita.map(({ id, nome, gruppo, simplebookingId, prezzoDa }) => ({ id, nome, gruppo, simplebookingId, prezzoDa }));
  return (
    <section className="wrap section page-prenota" aria-labelledby="prenota-title">
      <p className="k">Prenotazioni</p>
      <h1 id="prenota-title" className="d h2">
        Cosa volete <em className="accent-pino">prenotare?</em>
      </h1>
      <BookingBar unita={unita} telefonoLocanda={c.telefonoLocanda} email={c.email} variant="sheet" />
    </section>
  );
}
