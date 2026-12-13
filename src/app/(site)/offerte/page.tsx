import type { Metadata } from "next";
import { NOME_CATEGORIA, OfferCard, PageHead } from "@/components/Blocks";
import { getOfferte } from "@/content/load";
import type { CategoriaOfferta } from "@/content/types";

export const metadata: Metadata = {
  title: "Offerte",
  description: "Pacchetti soggiorno, pranzi e cene delle feste alla Locanda, lezioni di cucina private.",
};

const ORDINE: CategoriaOfferta[] = ["soggiorno", "ristorante", "corso"];
const TITOLI: Record<CategoriaOfferta, string> = {
  soggiorno: "Per il soggiorno",
  ristorante: "Al ristorante",
  corso: "In cucina con lo chef",
};

export default async function Offerte() {
  const offerte = await getOfferte();
  const gruppi = ORDINE.map((cat) => ({ cat, lista: offerte.filter((o) => o.categoria === cat) })).filter((g) => g.lista.length);

  return (
    <>
      <PageHead
        occhiello="Offerte"
        titolo="Pacchetti e serate,"
        corsivo="pensati per stagione."
        testo="Soggiorni con escursioni nel Delta e nelle ville del Palladio, i pranzi delle feste alla Locanda, le lezioni di cucina. Le offerte scadute spariscono da sole."
      />
      {gruppi.length > 1 && (
        <nav className="wrap chips" aria-label="Categorie di offerte">
          {gruppi.map((g) => (
            <a key={g.cat} href={`#${g.cat}`} className="chip">
              {NOME_CATEGORIA[g.cat]} <span className="chip-n">{g.lista.length}</span>
            </a>
          ))}
        </nav>
      )}
      {gruppi.map((g) => (
        <section key={g.cat} id={g.cat} className="wrap section" aria-labelledby={`t-${g.cat}`}>
          <h2 id={`t-${g.cat}`} className="d h2 group-title">
            {TITOLI[g.cat]}
          </h2>
          <div className="offers">
            {g.lista.map((o) => (
              <OfferCard key={o.slug} o={o} />
            ))}
          </div>
        </section>
      ))}
      {gruppi.length === 0 && (
        <section className="wrap section">
          <p className="lead">In questo momento non ci sono offerte attive. Scriveteci per un soggiorno su misura.</p>
        </section>
      )}
    </>
  );
}
