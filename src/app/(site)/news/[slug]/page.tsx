import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NOME_NEWS, PageHead, periodoNews, Prose } from "@/components/Blocks";
import { GalleriaFoto } from "@/components/GalleriaFoto";
import { getNews } from "@/content/load";
import { dataBreve } from "@/lib/format";

export async function generateStaticParams() {
  const news = await getNews();
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const n = (await getNews()).find((x) => x.slug === slug);
  return n ? { title: n.titolo, description: n.estratto } : {};
}

export default async function NewsArticolo({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const n = (await getNews()).find((x) => x.slug === slug);
  if (!n) notFound();
  const anno = n.data.slice(0, 4);

  return (
    <>
      <PageHead occhiello={`${NOME_NEWS[n.categoria]} · ${dataBreve(n.data)} ${anno}`} titolo={n.titolo} testo={n.estratto} foto={n.foto} accent="pino" />
      <section className="wrap section split" aria-label="Articolo">
        <aside className="info-box">
          {n.luogo || n.dal ? (
            <>
              <p className="mini-k">Dove e quando</p>
              <p>{periodoNews(n)}</p>
            </>
          ) : (
            <p className="mini-k">Dalla tenuta</p>
          )}
          {n.link ? (
            <p className="mini-k-top">
              <a href={n.link} target="_blank" rel="noopener noreferrer">
                {n.linkTesto || "Sito ufficiale"}
              </a>
            </p>
          ) : null}
        </aside>
        <div>
          <Prose paragrafi={n.testo} />
          {n.video ? (
            <p className="more-left">
              <a href={n.video} className="btn pino" target="_blank" rel="noopener noreferrer">
                Guarda il video su YouTube
              </a>
            </p>
          ) : null}
          {n.galleria?.length ? null : (
            <p className="more-left">
              <Link href="/news" className="go">
                <span aria-hidden="true">←</span> Tutte le news
              </Link>
            </p>
          )}
        </div>
      </section>
      {n.galleria?.length ? (
        <section className="wrap section" aria-labelledby="galleria-title">
          <div className="section-head">
            <h2 id="galleria-title" className="d h2">
              Le foto
            </h2>
            {n.crediti ? <p className="lead">{n.crediti}</p> : null}
          </div>
          <GalleriaFoto foto={n.galleria} titolo={`Foto: ${n.titolo}`} />
          <p className="more-left">
            <Link href="/news" className="go">
              <span aria-hidden="true">←</span> Tutte le news
            </Link>
          </p>
        </section>
      ) : null}
    </>
  );
}
