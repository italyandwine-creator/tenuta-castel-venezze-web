import Link from "next/link";
import { Photo } from "@/components/Photo";
import { PrenotaButton } from "@/components/Prenota";
import { withSizes } from "@/content/load";
import type { CategoriaNews, CategoriaOfferta, Foto, News, Offerta, Unit } from "@/content/types";
import { dataBreve, euro } from "@/lib/format";

/** Foto locale con le misure WebP già pronte. */
export function foto(src: string, alt: string): Foto {
  return withSizes({ src, alt });
}

export const NOME_CATEGORIA: Record<CategoriaOfferta, string> = {
  soggiorno: "Soggiorno",
  ristorante: "Ristorante",
  corso: "Corso di cucina",
};

export const NOME_NEWS: Record<CategoriaNews, string> = {
  tenuta: "Dalla tenuta",
  territorio: "Mostre ed eventi",
};

/** Apertura delle pagine interne: occhiello, titolo con corsivo, testo e foto larga. */
export function PageHead({
  occhiello,
  titolo,
  corsivo,
  testo,
  foto: f,
  accent = "mattone",
  children,
}: {
  occhiello: string;
  titolo: string;
  corsivo?: string;
  testo?: string;
  foto?: Foto;
  accent?: "mattone" | "pino" | "paglia" | "pesca";
  children?: React.ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="wrap page-head-in">
        <div className="page-head-text">
          <p className="k">{occhiello}</p>
          <h1 className="d page-title">
            {titolo}
            {corsivo ? (
              <>
                {" "}
                <em className={`accent-${accent}`}>{corsivo}</em>
              </>
            ) : null}
          </h1>
          {testo ? <p className="lead">{testo}</p> : null}
          {children ? <div className="page-head-actions">{children}</div> : null}
        </div>
      </div>
      {f ? (
        <div className="wrap">
          <div className="page-head-img">
            <Photo foto={f} sizes="(max-width: 1240px) 100vw, 1176px" />
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function UnitCard({ u }: { u: Unit }) {
  return (
    <article className="card unit">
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
  );
}

export function OfferCard({ o }: { o: Offerta }) {
  return (
    <article className="card offer">
      <Link href={`/offerte/${o.slug}`} className="offer-link">
        <div className="offer-img">
          <Photo foto={o.foto} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 420px" />
          <span className={`tag tag-${o.categoria}`}>{NOME_CATEGORIA[o.categoria]}</span>
        </div>
        <div className="offer-body">
          {o.periodo ? <p className="card-k">{o.periodo}</p> : null}
          <h3 className="d offer-title">{o.titolo}</h3>
          <p className="unit-text">{o.sottotitolo}</p>
          <div className="card-foot">
            <span className="price">{o.prezzo ? <strong className="d">{o.prezzo}</strong> : "Prezzo su richiesta"}</span>
            <span className="go" aria-hidden="true">
              Scopri →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function NewsCard({ n }: { n: News }) {
  return (
    <article className="news-card">
      <Link href={`/news/${n.slug}`} className="news-link">
        <div className="news-img">
          <Photo foto={n.foto} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 420px" />
        </div>
        <p className="card-k">
          {NOME_NEWS[n.categoria]} · <time dateTime={n.data}>{dataBreve(n.data)}</time>
        </p>
        <h3 className="d news-title">{n.titolo}</h3>
        {n.dal || n.luogo ? <p className="meta">{periodoNews(n)}</p> : null}
        <p className="unit-text">{n.estratto}</p>
      </Link>
    </article>
  );
}

export function periodoNews(n: News) {
  const parti: string[] = [];
  if (n.luogo) parti.push(n.luogo);
  if (n.dal && n.al && n.dal === n.al) parti.push(`${dataBreve(n.dal)} ${n.dal.slice(0, 4)}`);
  else if (n.dal && n.al) parti.push(`dal ${dataBreve(n.dal)} al ${dataBreve(n.al)}`);
  else if (n.dal) parti.push(`dal ${dataBreve(n.dal)}`);
  return parti.join(" · ");
}

export function Gallery({ foto: lista, className = "" }: { foto: Foto[]; className?: string }) {
  return (
    <div className={`gallery ${className}`}>
      {lista.map((f) => (
        <figure className="gallery-item" key={f.src}>
          <Photo foto={f} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 460px" />
        </figure>
      ))}
    </div>
  );
}

export function Prose({ paragrafi }: { paragrafi: string[] }) {
  return (
    <div className="prose">
      {paragrafi.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}
