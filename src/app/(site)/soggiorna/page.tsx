import type { Metadata } from "next";
import Link from "next/link";
import { foto, Gallery, OfferCard, PageHead, UnitCard } from "@/components/Blocks";
import { Panorama360 } from "@/components/Panorama360";
import { PrenotaButton } from "@/components/Prenota";
import { getContent, getOfferte } from "@/content/load";
import { tel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Camere e cottage",
  description: "Dodici camere nella villa con colazione e tre cottage nel parco con giardino privato, piscina d'estate.",
};

export default async function Soggiorna() {
  const [c, offerte] = await Promise.all([getContent(), getOfferte()]);
  const camere = c.unita.filter((u) => u.gruppo === "camera");
  const cottage = c.unita.filter((u) => u.gruppo === "cottage");
  const pacchetti = offerte.filter((o) => o.categoria === "soggiorno");

  return (
    <>
      <PageHead
        occhiello="Soggiorna"
        titolo="Dormire in villa,"
        corsivo="o nel parco."
        accent="pino"
        testo={c.dormire.testo}
        foto={foto("/foto/piscina-lettini.webp", "I lettini a bordo piscina tra i pini")}
      >
        <PrenotaButton className="btn" tab="camera">
          Verifica le date
        </PrenotaButton>
        <a href={tel(c.telefonoCamere)} className="btn line-dark">
          Chiama {c.telefonoCamere}
        </a>
      </PageHead>

      <section className="wrap section" aria-labelledby="camere-title">
        <div className="section-head">
          <div>
            <p className="k">Le camere</p>
            <h2 id="camere-title" className="d h2">
              Dodici camere <em className="accent-mattone">nella casa padronale.</em>
            </h2>
          </div>
          <p className="lead">Colazione inclusa, dalle 8 alle 10. Quattro tipi di camera, tutte con bagno privato.</p>
        </div>
        <div className="units">
          {camere.map((u) => (
            <UnitCard key={u.id} u={u} />
          ))}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="cottage-title">
        <div className="section-head">
          <div>
            <p className="k">I cottage</p>
            <h2 id="cottage-title" className="d h2">
              Tre cottage <em className="accent-pino">con il giardino.</em>
            </h2>
          </div>
          <p className="lead">Da maggio a ottobre si affittano a settimana, da sabato a sabato.</p>
        </div>
        <div className="units units-2">
          {cottage.map((u) => (
            <UnitCard key={u.id} u={u} />
          ))}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="piscina-title">
        <div className="section-head">
          <div>
            <p className="k">La piscina</p>
            <h2 id="piscina-title" className="d h2">
              Acqua salata, <em className="accent-pino">all&apos;ombra dei pini.</em>
            </h2>
          </div>
          <p className="lead">La piscina è riservata agli ospiti di camere e cottage ed è aperta da giugno a metà settembre.</p>
        </div>
        <Panorama360 nome="piscina" titolo="La piscina vista dall'alto, a 360 gradi" alt="Foto a 360 gradi sopra la piscina" pitch={-20} />
        <Gallery
          className="gallery-top"
          foto={[
            foto("/foto/piscina-bordo.webp", "Il bordo della piscina"),
            foto("/foto/piscina-ombrelloni.webp", "Gli ombrelloni intorno alla piscina"),
            foto("/foto/piscina-pergola.webp", "La pergola accanto alla piscina"),
          ]}
        />
      </section>

      {pacchetti.length > 0 && (
        <section className="wrap section" aria-labelledby="pacchetti-title">
          <div className="section-head">
            <div>
              <p className="k">Offerte soggiorno</p>
              <h2 id="pacchetti-title" className="d h2">
                Qualche notte <em className="accent-mattone">e un&apos;escursione.</em>
              </h2>
            </div>
            <p className="lead">
              <Link href="/offerte">Tutte le offerte →</Link>
            </p>
          </div>
          <div className="offers">
            {pacchetti.map((o) => (
              <OfferCard key={o.slug} o={o} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
