import type { Metadata } from "next";
import Link from "next/link";
import { foto, Gallery, OfferCard, PageHead } from "@/components/Blocks";
import { PrenotaButton } from "@/components/Prenota";
import { getContent, getMenu, getOfferte } from "@/content/load";
import { dataBreve, tel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Ristorante Locanda Venezze",
  description: "La cucina dello chef Simone Pinato: piatti veneti, pasta fatta in casa e ingredienti del territorio. Aperto anche a chi non dorme da noi.",
};

export default async function Ristorante() {
  const [c, menu, offerte] = await Promise.all([getContent(), getMenu(), getOfferte()]);
  const l = c.locanda;
  const proposte = offerte.filter((o) => o.categoria === "ristorante");

  return (
    <>
      <PageHead
        occhiello={l.occhiello}
        titolo={l.titolo}
        corsivo={l.titoloCorsivo}
        testo={l.testo}
        accent="paglia"
        foto={foto("/foto/pranzo-portico.webp", "Tavola apparecchiata sotto il portico")}
      >
        <PrenotaButton className="btn" tab="tavolo">
          Prenota il tavolo
        </PrenotaButton>
        {menu ? (
          <Link href="/menu" className="btn line-dark">
            Il menu
          </Link>
        ) : (
          <a href={tel(c.telefonoLocanda)} className="btn line-dark">
            Chiama {c.telefonoLocanda}
          </a>
        )}
      </PageHead>

      <section className="wrap section info-row" aria-label="Orari e contatti">
        <div className="info-box">
          <p className="mini-k">Orari</p>
          {l.orari.map((o) => (
            <p key={o}>{o}</p>
          ))}
        </div>
        <div className="info-box">
          <p className="mini-k">Prenotazioni</p>
          <p>
            <a href={tel(c.telefonoLocanda)}>{c.telefonoLocanda}</a>
          </p>
          <p className="muted">Anche online, con il pulsante «Prenota il tavolo».</p>
        </div>
        {l.eventi.length > 0 && (
          <div className="info-box">
            <p className="mini-k">Prossimi eventi</p>
            <ul className="eventi">
              {l.eventi.map((e) => (
                <li key={e.data + e.titolo}>
                  <time dateTime={e.data}>{dataBreve(e.data)}</time> · {e.titolo}
                  {e.prezzo ? `, ${e.prezzo}` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="wrap section" aria-labelledby="cucina-title">
        <div className="section-head">
          <div>
            <p className="k">La cucina</p>
            <h2 id="cucina-title" className="d h2">
              Pasta tirata a mano, <em className="accent-mattone">piatti del Veneto.</em>
            </h2>
          </div>
          <p className="lead">Simone cucina con quello che arriva dal territorio.</p>
        </div>
        <Gallery
          className="gallery-alta"
          foto={[
            foto("/foto/coniglio-cacciatora.webp", "Coniglio alla cacciatora con polenta e verdure"),
            foto("/foto/risotto-barbabietola-tavola.webp", "Risotto alla barbabietola servito al tavolo"),
            foto("/foto/creme-brulee.webp", "Crème brûlée fiammeggiata con biscotti"),
          ]}
        />
        <Gallery
          className="gallery-top"
          foto={[
            foto("/foto/tortelli.webp", "Tortelli fatti a mano con pomodorini"),
            foto("/foto/risotto-barbabietola.webp", "Risotto alla barbabietola"),
            foto("/foto/tortino-frutti-bosco.webp", "Tortino con crema e frutti di bosco, apparecchiato a lume di candela"),
            foto("/foto/cupola-cioccolato.webp", "Cupola di cioccolato con alchechengi"),
            foto("/foto/simone.webp", "Lo chef Simone Pinato"),
            foto("/foto/barchessa-ombrelloni.webp", "I tavoli all'aperto davanti alla barchessa"),
          ]}
        />
      </section>

      <section className="wrap section" aria-labelledby="serate-title">
        <div className="section-head">
          <div>
            <p className="k">Le serate</p>
            <h2 id="serate-title" className="d h2">
              Degustazioni con i vignaioli, <em className="accent-pino">a cena in sala.</em>
            </h2>
          </div>
          <p className="lead">
            <Link href="/news/serata-il-filo-delle-vigne">Le foto della serata con Il Filò delle Vigne</Link>
          </p>
        </div>
        <Gallery
          foto={[
            foto("/foto/serata-vini-bottiglie-calice.webp", "Bottiglie de Il Filò delle Vigne e un calice di bianco"),
            foto("/foto/serata-vini-risotto.webp", "Il risotto ai funghi servito durante la degustazione"),
            foto("/foto/serata-vini-sala.webp", "La sala della Locanda durante la serata di degustazione"),
          ]}
        />
      </section>

      {proposte.length > 0 && (
        <section className="wrap section" aria-labelledby="proposte-title">
          <div className="section-head">
            <div>
              <p className="k">Offerte del ristorante</p>
              <h2 id="proposte-title" className="d h2">
                Pranzi delle feste <em className="accent-paglia">e serate speciali.</em>
              </h2>
            </div>
            <p className="lead">
              <Link href="/offerte">Tutte le offerte →</Link>
            </p>
          </div>
          <div className="offers">
            {proposte.map((o) => (
              <OfferCard key={o.slug} o={o} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
