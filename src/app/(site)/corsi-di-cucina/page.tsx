import type { Metadata } from "next";
import { foto, Gallery, OfferCard, PageHead, Prose } from "@/components/Blocks";
import { PrenotaButton } from "@/components/Prenota";
import { getContent, getOfferte } from "@/content/load";
import { euro } from "@/lib/format";

export const metadata: Metadata = {
  title: "Corsi di cucina",
  description: "Lezioni private di cucina veneta con lo chef della Locanda: da 2 a 8 persone, mattina o pomeriggio, poi a tavola.",
};

export default async function Corsi() {
  const [c, offerte] = await Promise.all([getContent(), getOfferte()]);
  const corsi = offerte.filter((o) => o.categoria === "corso");

  return (
    <>
      <PageHead
        occhiello="Corsi di cucina privati"
        titolo={c.corsi.titolo}
        corsivo={c.corsi.titoloCorsivo}
        testo={`${c.corsi.dettagli}. Da ${euro(c.corsi.prezzoDa)} a persona.`}
        foto={c.corsi.foto}
      >
        <PrenotaButton className="btn" tab="corso">
          Scegli la lezione
        </PrenotaButton>
      </PageHead>

      <section className="wrap section split" aria-labelledby="come-title">
        <div>
          <p className="k">Come funziona</p>
          <h2 id="come-title" className="d h2">
            Si impasta, si cucina, <em className="accent-mattone">si mangia.</em>
          </h2>
        </div>
        <Prose
          paragrafi={[
            "La lezione dura quattro ore nella cucina della Locanda, con lo chef. Il tema della lezione lo scegliamo insieme a voi.",
            "È solo per il vostro gruppo, da 2 a 8 persone, la mattina o il pomeriggio. Alla fine ci si siede a tavola con quello che si è preparato.",
            "Si può prenotare anche senza dormire alla tenuta.",
          ]}
        />
      </section>

      <section className="wrap section">
        <Gallery
          foto={[
            foto("/foto/ravioli.webp", "Ravioli fatti a mano"),
            foto("/foto/risotto.webp", "Risotto"),
            foto("/foto/tiramisu.webp", "Tiramisù"),
          ]}
        />
      </section>

      {corsi.length > 0 && (
        <section className="wrap section" aria-labelledby="offerte-corsi">
          <div className="section-head">
            <div>
              <p className="k">Offerte</p>
              <h2 id="offerte-corsi" className="d h2">
                Lezioni <em className="accent-pino">in programma.</em>
              </h2>
            </div>
          </div>
          <div className="offers">
            {corsi.map((o) => (
              <OfferCard key={o.slug} o={o} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
