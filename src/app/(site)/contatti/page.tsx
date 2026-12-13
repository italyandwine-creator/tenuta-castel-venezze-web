import type { Metadata } from "next";
import { foto, PageHead } from "@/components/Blocks";
import { getContent } from "@/content/load";
import { tel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contatti e come arrivare",
  description: "Tenuta Castel Venezze, Via Feniletti 420, San Martino di Venezze (RO). Telefoni, email e come arrivare.",
};

const INDIRIZZO = "Via Feniletti 420, 45030 San Martino di Venezze (RO)";
const MAPPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Tenuta Castel Venezze, ${INDIRIZZO}`)}`;

export default async function Contatti() {
  const c = await getContent();
  return (
    <>
      <PageHead
        occhiello="Contatti"
        titolo="Venite a trovarci,"
        corsivo="o scriveteci."
        accent="pino"
        foto={foto("/foto/viale-alberi.webp", "Il viale alberato della tenuta")}
      />
      <section className="wrap section info-row" aria-label="Recapiti">
        <div className="info-box">
          <p className="mini-k">Indirizzo</p>
          <p>{INDIRIZZO}</p>
          <p>
            <a href={MAPPA} target="_blank" rel="noopener noreferrer">
              Apri in Google Maps
            </a>
          </p>
        </div>
        <div className="info-box">
          <p className="mini-k">Camere e cottage</p>
          <p>
            <a href={tel(c.telefonoCamere)}>{c.telefonoCamere}</a>
          </p>
          <p className="mini-k mini-k-top">Ristorante Locanda</p>
          <p>
            <a href={tel(c.telefonoLocanda)}>{c.telefonoLocanda}</a>
          </p>
        </div>
        <div className="info-box">
          <p className="mini-k">Email</p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
      </section>
      <section className="wrap section split" aria-labelledby="arrivare-title">
        <div>
          <p className="k">Come arrivare</p>
          <h2 id="arrivare-title" className="d h2">
            In campagna, <em className="accent-mattone">a un&apos;ora da Venezia.</em>
          </h2>
        </div>
        <div className="prose">
          <p>
            La tenuta è a San Martino di Venezze, in provincia di Rovigo, tra l&apos;Adige e il Po. In macchina si arriva in circa un&apos;ora da Venezia,
            Padova, Vicenza, Verona, Ferrara e Bologna.
          </p>
        </div>
      </section>
    </>
  );
}
