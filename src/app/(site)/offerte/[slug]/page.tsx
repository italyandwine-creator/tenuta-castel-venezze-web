import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NOME_CATEGORIA, PageHead, Prose } from "@/components/Blocks";
import { PrenotaButton } from "@/components/Prenota";
import { getContent, getOfferte } from "@/content/load";
import { tel } from "@/lib/format";

export async function generateStaticParams() {
  const offerte = await getOfferte();
  return offerte.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: PageProps<"/offerte/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const o = (await getOfferte()).find((x) => x.slug === slug);
  return o ? { title: o.titolo, description: o.sottotitolo } : {};
}

export default async function OffertaPage({ params }: PageProps<"/offerte/[slug]">) {
  const { slug } = await params;
  const [offerte, c] = await Promise.all([getOfferte(), getContent()]);
  const o = offerte.find((x) => x.slug === slug);
  if (!o) notFound();

  const tab = o.categoria === "ristorante" ? "tavolo" : o.categoria === "corso" ? "corso" : "camera";
  const telefono = o.categoria === "ristorante" ? c.telefonoLocanda : c.telefonoCamere;

  return (
    <>
      <PageHead occhiello={`Offerta · ${NOME_CATEGORIA[o.categoria]}`} titolo={o.titolo} testo={o.sottotitolo} foto={o.foto}>
        <PrenotaButton className="btn" tab={tab}>
          {o.categoria === "ristorante" ? "Prenota il tavolo" : o.categoria === "corso" ? "Scegli la lezione" : "Verifica le date"}
        </PrenotaButton>
        <a href={tel(telefono)} className="btn line-dark">
          Chiama {telefono}
        </a>
      </PageHead>
      <section className="wrap section split" aria-label="Dettagli dell'offerta">
        <aside className="info-box">
          <p className="mini-k">Prezzo</p>
          <p className="d offer-price">{o.prezzo || "Su richiesta"}</p>
          {o.periodo ? (
            <>
              <p className="mini-k mini-k-top">Quando</p>
              <p>{o.periodo}</p>
            </>
          ) : null}
          {o.incluso.length > 0 && (
            <>
              <p className="mini-k mini-k-top">Comprende</p>
              <ul className="check">
                {o.incluso.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </>
          )}
        </aside>
        <div>
          <Prose paragrafi={o.testo} />
          <p className="more-left">
            <Link href="/offerte" className="go">
              <span aria-hidden="true">←</span> Tutte le offerte
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
