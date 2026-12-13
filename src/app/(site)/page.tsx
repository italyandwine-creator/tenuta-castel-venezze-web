import Link from "next/link";
import { BookingBar } from "@/components/BookingBar";
import { foto, NewsCard, OfferCard, UnitCard } from "@/components/Blocks";
import { HeroVideo, VideoButton } from "@/components/HeroVideo";
import { Panorama360 } from "@/components/Panorama360";
import { Photo } from "@/components/Photo";
import { PrenotaButton } from "@/components/Prenota";
import { Title } from "@/components/Title";
import { getContent, getMenu, getNews, getOfferte } from "@/content/load";
import { dataBreve, euro } from "@/lib/format";

const PARCO_FOTO = [
  foto("/foto/piscina-alto.webp", "La piscina tra i pini vista dall'alto"),
  foto("/foto/aerea-piscina-viali.webp", "I viali del parco e la piscina dal drone"),
  foto("/foto/corte-pini.webp", "La corte con i pini e la barchessa"),
];

export default async function Home() {
  const [c, menu, offerte, news] = await Promise.all([getContent(), getMenu(), getOfferte(), getNews()]);
  const inEvidenza = (offerte.filter((o) => o.inEvidenza).length ? offerte.filter((o) => o.inEvidenza) : offerte).slice(0, 3);
  const unitaBooking = c.unita.map(({ id, nome, gruppo, simplebookingId, prezzoDa }) => ({ id, nome, gruppo, simplebookingId, prezzoDa }));

  return (
    <>
      <section className="hero-wrap" aria-labelledby="hero-title">
        <div className="hero">
          <HeroVideo poster="/video/tenuta-poster.webp" posterPiccolo="/video/tenuta-poster-1200.webp" alt={c.hero.foto.alt} foto={c.hero.foto.src} />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-text">
            <p className="k k-light">{c.hero.occhiello}</p>
            <h1 id="hero-title" className="d hero-title">
              {c.hero.titolo}
              <br />
              <em className="accent-pesca">{c.hero.titoloCorsivo}</em>
            </h1>
            <p className="hero-sub">{c.hero.sottotitolo}</p>
            <div className="hero-actions">
              <Link href="/soggiorna" className="btn light">Vedi camere e cottage</Link>
              <VideoButton className="btn line">
                Guarda il video
              </VideoButton>
            </div>
          </div>
        </div>
        <div id="prenota" className="hero-booking">
          <BookingBar unita={unitaBooking} telefonoLocanda={c.telefonoLocanda} email={c.email} />
        </div>
      </section>

      <section id="dormire" className="wrap section section-dormire" aria-labelledby="dormire-title">
        <div className="section-head">
          <div>
            <p className="k">{c.dormire.occhiello}</p>
            <Title id="dormire-title" titolo={c.dormire.titolo} corsivo={c.dormire.titoloCorsivo} className="h2" />
          </div>
          <p className="lead">{c.dormire.testo}</p>
        </div>
        <div className="units">
          {c.unita.map((u) => (
            <UnitCard key={u.id} u={u} />
          ))}
        </div>
        <p className="more">
          <Link href="/soggiorna" className="go">
            Servizi, piscina e come si prenota <span aria-hidden="true">→</span>
          </Link>
        </p>
      </section>

      <section id="locanda" className="wrap section" aria-labelledby="locanda-title">
        <div className="locanda">
          <div className="locanda-text">
            <p className="k k-paglia">{c.locanda.occhiello}</p>
            <h2 id="locanda-title" className="d h2">
              {c.locanda.titolo} <em className="accent-paglia">{c.locanda.titoloCorsivo}</em>
            </h2>
            <p className="locanda-lead">{c.locanda.testo}</p>
            <div className="locanda-info">
              <div>
                <p className="mini-k">Orari</p>
                <p>
                  {c.locanda.orari.map((o, i) => (
                    <span key={o}>
                      {i > 0 && <br />}
                      {o}
                    </span>
                  ))}
                </p>
              </div>
              {c.locanda.eventi.length > 0 && (
                <div>
                  <p className="mini-k">Prossimi eventi</p>
                  <ul className="eventi">
                    {c.locanda.eventi.map((e) => (
                      <li key={e.data + e.titolo}>
                        <time dateTime={e.data}>{dataBreve(e.data)}</time> · {e.titolo}
                        {e.prezzo ? `, ${e.prezzo}` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="locanda-actions">
              <PrenotaButton className="btn" tab="tavolo">Prenota il tavolo</PrenotaButton>
              <Link href={menu ? "/menu" : "/ristorante"} className="btn line">
                {menu ? "Il menu" : "Scopri la Locanda"}
              </Link>
            </div>
          </div>
          <div className="locanda-photos">
            <div className="frame">
              <Photo foto={c.locanda.foto[0]} sizes="(max-width: 760px) 100vw, 520px" />
            </div>
            <div>
              {c.locanda.foto.slice(1, 3).map((f) => (
                <div className="frame" key={f.src}>
                  <Photo foto={f} sizes="(max-width: 760px) 50vw, 260px" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="parco" className="wrap section parco" aria-labelledby="parco-title">
        <div>
          <p className="k">{c.parco.occhiello}</p>
          <h2 id="parco-title" className="d h2">
            {c.parco.titolo} <em className="accent-pino">{c.parco.titoloCorsivo}</em>
          </h2>
          <p className="lead">{c.parco.testo}</p>
        </div>
        <div className="parco-photos">
          <div className="rounded">
            <Photo foto={PARCO_FOTO[0]} sizes="(max-width: 760px) 100vw, 430px" />
          </div>
          <div className="parco-col">
            {PARCO_FOTO.slice(1, 3).map((f) => (
              <div className="rounded" key={f.src}>
                <Photo foto={f} sizes="(max-width: 760px) 50vw, 290px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="pano-title">
        <div className="section-head">
          <div>
            <p className="k">A 360 gradi</p>
            <h2 id="pano-title" className="d h2">
              Guardatevi intorno, <em className="accent-pino">prima di arrivare.</em>
            </h2>
          </div>
          <p className="lead">La piscina e il parco ripresi dall&apos;alto: trascinate la foto per girarvi in ogni direzione.</p>
        </div>
        <Panorama360
          nome="piscina"
          titolo="La piscina e il parco dall'alto, a 360 gradi"
          alt="Foto a 360 gradi della tenuta vista dal drone sopra la piscina"
          pitch={-20}
        />
      </section>

      {inEvidenza.length > 0 && (
        <section className="wrap section" aria-labelledby="offerte-title">
          <div className="section-head">
            <div>
              <p className="k">Offerte</p>
              <h2 id="offerte-title" className="d h2">
                Pacchetti e serate, <em className="accent-mattone">pensati per stagione.</em>
              </h2>
            </div>
            <p className="lead">Soggiorni con escursioni, pranzi delle feste e lezioni di cucina. Cambiano durante l&apos;anno.</p>
          </div>
          <div className="offers">
            {inEvidenza.map((o) => (
              <OfferCard key={o.slug} o={o} />
            ))}
          </div>
          <p className="more">
            <Link href="/offerte" className="go">
              Tutte le offerte <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      )}

      <section className="wrap section eventi-grid" aria-label="Matrimoni e corsi di cucina">
        <article id="matrimoni" className="card card-col">
          <div className="card-col-img">
            <Photo foto={c.matrimoni.foto} sizes="(max-width: 760px) 100vw, 600px" />
          </div>
          <div className="card-col-body">
            <p className="card-k">Matrimoni ed eventi</p>
            <Title as="h3" titolo={c.matrimoni.titolo} corsivo={c.matrimoni.titoloCorsivo} className="h3" />
            <p className="meta">{c.matrimoni.dettagli}</p>
            <div className="card-foot">
              <span className="muted">Visita su appuntamento</span>
              <Link className="go" href="/matrimoni">
                Scopri <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
        <article id="corsi" className="card card-col">
          <div className="card-col-img">
            <Photo foto={c.corsi.foto} sizes="(max-width: 760px) 100vw, 600px" />
          </div>
          <div className="card-col-body">
            <p className="card-k">Corsi di cucina privati</p>
            <Title as="h3" titolo={c.corsi.titolo} corsivo={c.corsi.titoloCorsivo} className="h3" />
            <p className="meta">{c.corsi.dettagli}</p>
            <div className="card-foot">
              <span className="price">
                da <strong className="d">{euro(c.corsi.prezzoDa)}</strong> a persona
              </span>
              <Link className="go" href="/corsi-di-cucina">
                Scopri <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      </section>

      {news.length > 0 && (
        <section className="wrap section" aria-labelledby="news-title">
          <div className="section-head">
            <div>
              <p className="k">News</p>
              <h2 id="news-title" className="d h2">
                Novità dalla tenuta <em className="accent-pino">e mostre nei dintorni.</em>
              </h2>
            </div>
            <p className="lead">Rovigo e il Polesine hanno un calendario di mostre che vale il viaggio.</p>
          </div>
          <div className="news-grid">
            {news.slice(0, 3).map((n) => (
              <NewsCard key={n.slug} n={n} />
            ))}
          </div>
          <p className="more">
            <Link href="/news" className="go">
              Tutte le news <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      )}

      <section id="storia" className="storia" aria-labelledby="storia-title">
        <div className="wrap storia-in">
          <div className="rounded storia-img">
            <Photo foto={c.storia.foto} sizes="(max-width: 760px) 100vw, 500px" />
          </div>
          <div>
            <p className="k">La storia</p>
            <h2 id="storia-title" className="d h2">
              {c.storia.titolo} <em className="accent-mattone">{c.storia.titoloCorsivo}</em>
            </h2>
            <p className="lead">{c.storia.testo}</p>
            <p className="more-left">
              <Link href="/la-tenuta" className="go">
                La storia della tenuta <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
