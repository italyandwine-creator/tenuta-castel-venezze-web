import type { Metadata } from "next";
import { foto, Gallery, PageHead, Prose } from "@/components/Blocks";
import { Panorama360 } from "@/components/Panorama360";
import { getContent } from "@/content/load";

export const metadata: Metadata = {
  title: "Matrimoni ed eventi",
  description: "Matrimoni nel parco e cene sotto il portico della barchessa, fino a 200 invitati. Visita su appuntamento.",
};

export default async function Matrimoni() {
  const c = await getContent();
  const mail = `mailto:${c.email}?subject=${encodeURIComponent("Richiesta visita per un matrimonio")}`;

  return (
    <>
      <PageHead
        occhiello="Matrimoni ed eventi"
        titolo={c.matrimoni.titolo}
        corsivo={c.matrimoni.titoloCorsivo}
        testo={c.matrimoni.dettagli}
        foto={foto("/foto/portico-tende.webp", "Il portico della barchessa con le tende bianche, il prato e le rose")}
      >
        <a href={mail} className="btn">
          Richiedi una visita
        </a>
      </PageHead>

      <section className="wrap section split" aria-labelledby="spazi-title">
        <div>
          <p className="k">Gli spazi</p>
          <h2 id="spazi-title" className="d h2">
            Il parco per la cerimonia, <em className="accent-pino">il portico per la cena.</em>
          </h2>
        </div>
        <Prose
          paragrafi={[
            "La cerimonia si fa nel parco, tra i pini e i lecci; la cena sotto il portico della barchessa o all'aperto, fino a 200 invitati.",
            "Oltre i 100 ospiti la tenuta è riservata in esclusiva alla vostra festa.",
            "Veniteci a trovare: vi mostriamo gli spazi e parliamo insieme della giornata.",
          ]}
        />
      </section>

      <section className="wrap section">
        <Panorama360 nome="portico" titolo="Il portico della barchessa a 360 gradi" alt="Foto a 360 gradi sotto il portico della barchessa" />
        <Gallery
          className="gallery-top"
          foto={[
            foto("/foto/portico-evento.webp", "Tavoli apparecchiati sotto il portico durante una festa"),
            foto("/foto/barchessa-rose.webp", "La barchessa con il portico e le rose"),
            foto("/foto/giardino-rose-portico.webp", "Il giardino di rose davanti al portico"),
            foto("/foto/portico.webp", "Il portico della villa"),
            foto("/foto/villa-giardino.webp", "La villa e il giardino"),
            foto("/foto/aerea-piscina-viali.webp", "Il parco e i viali dall'alto"),
          ]}
        />
      </section>
      <section className="wrap section" aria-labelledby="sera-title">
        <div className="section-head">
          <div>
            <p className="k">Feste e cene di gala</p>
            <h2 id="sera-title" className="d h2">
              La sera, <em className="accent-paglia">a lume di candela.</em>
            </h2>
          </div>
          <p className="lead">Compleanni, anniversari e cene di gala sotto il portico illuminato o nei saloni della villa, con il camino acceso.</p>
        </div>
        <Gallery
          className="gallery-4"
          foto={[
            foto("/foto/cena-gala-portico.webp", "Tavola imperiale apparecchiata sotto il portico illuminato"),
            foto("/foto/portico-notte.webp", "Il portico illuminato di sera visto dal prato"),
            foto("/foto/salone-sera.webp", "Il salone della villa di sera, con divani e candele"),
            foto("/foto/salotto-camino.webp", "Il salotto con il camino acceso"),
          ]}
        />
      </section>
    </>
  );
}
