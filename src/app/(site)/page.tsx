import { BookingBar } from "@/components/BookingBar";
import { Photo } from "@/components/Photo";
import { PrenotaButton } from "@/components/Prenota";
import { Title } from "@/components/Title";
import { getContent, getMenu } from "@/content/load";
import { dataBreve, euro, tel } from "@/lib/format";

export default async function Home() {
  const [c, menu] = await Promise.all([getContent(), getMenu()]);
  const unitaBooking = c.unita.map(({ id, nome, gruppo, simplebookingId, prezzoDa }) => ({ id, nome, gruppo, simplebookingId, prezzoDa }));

  return (
    <>
      <section className="hero-wrap" aria-labelledby="hero-title">
        <div className="hero">
          <Photo foto={c.hero.foto} sizes="(max-width: 760px) 100vw, 1376px" priority className="ph hero-img" />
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
              <a href="#dormire" className="btn light">Vedi camere e cottage</a>
              <a href={tel(c.telefonoCamere)} className="btn line">Chiama {c.telefonoCamere}</a>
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
            <article key={u.id} className="card unit">
              <div className="unit-img">
                <Photo foto={u.foto} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 40vw, 300px" />
              </div>
              <div className="unit-body">
                <p className="card-k">{u.gruppo === "cottage" ? "Cottage nel parco" : "Camera in villa"}</p>
                <h3 className="d unit-name">{u.nome}</h3>
                <p className="meta">{u.dettagli}</p>
                <p className="unit-text">{u.testo}</p>
                <div className="card-foot">
                  <span className="price">
                    da <strong className="d">{euro(u.prezzoDa)}</strong> / notte
                  </span>
                  <PrenotaButton className="go" tab={u.gruppo} unitId={u.id}>
                    Prenota <span aria-hidden="true">→</span>
                    <span className="sr-only"> {u.nome}</span>
                  </PrenotaButton>
                </div>
              </div>
            </article>
          ))}
        </div>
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
              {menu ? (
                <a href="/menu" className="btn line">Il menu</a>
              ) : (
                <a href={tel(c.telefonoLocanda)} className="btn line">Chiama {c.telefonoLocanda}</a>
              )}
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
            <Photo foto={c.parco.foto[0]} sizes="(max-width: 760px) 100vw, 430px" />
          </div>
          <div className="parco-col">
            {c.parco.foto.slice(1, 3).map((f) => (
              <div className="rounded" key={f.src}>
                <Photo foto={f} sizes="(max-width: 760px) 50vw, 290px" />
              </div>
            ))}
          </div>
        </div>
      </section>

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
              <a
                className="go"
                href={`mailto:${c.email}?subject=${encodeURIComponent("Richiesta visita per un matrimonio")}`}
              >
                Richiedi una visita <span aria-hidden="true">→</span>
              </a>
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
              <PrenotaButton className="go" tab="corso">
                Scegli la lezione <span aria-hidden="true">→</span>
              </PrenotaButton>
            </div>
          </div>
        </article>
      </section>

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
          </div>
        </div>
      </section>
    </>
  );
}
