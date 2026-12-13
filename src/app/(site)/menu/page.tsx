import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrenotaButton } from "@/components/Prenota";
import { getMenu } from "@/content/load";
import { euro } from "@/lib/format";

export const metadata: Metadata = { title: "Il menu della Locanda" };

export default async function MenuPage() {
  const menu = await getMenu();
  if (!menu) notFound();
  return (
    <section className="wrap section menu-page" aria-labelledby="menu-title">
      <p className="k">Ristorante Locanda Venezze</p>
      <h1 id="menu-title" className="d h2">{menu.titolo}</h1>
      {menu.nota && <p className="lead">{menu.nota}</p>}
      {menu.sezioni.map((s) => (
        <div key={s.titolo} className="menu-sezione">
          <h2 className="d h3">{s.titolo}</h2>
          <ul>
            {s.piatti?.map((p) => (
              <li key={p.nome}>
                <span className="menu-nome">{p.nome}</span>
                {p.prezzo != null && <span className="menu-prezzo">{euro(p.prezzo)}</span>}
                {p.descrizione && <span className="menu-desc">{p.descrizione}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <PrenotaButton className="btn" tab="tavolo">Prenota il tavolo</PrenotaButton>
    </section>
  );
}
