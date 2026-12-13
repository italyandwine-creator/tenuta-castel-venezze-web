import type { Metadata } from "next";
import { NewsCard, PageHead } from "@/components/Blocks";
import { getNews } from "@/content/load";

export const metadata: Metadata = {
  title: "News ed eventi",
  description: "Novità dalla tenuta e mostre nei dintorni: Palazzo Roverella, Palazzo Roncale e il Polesine.",
};

export default async function NewsPage() {
  const news = await getNews();
  const territorio = news.filter((n) => n.categoria === "territorio");
  const tenuta = news.filter((n) => n.categoria === "tenuta");
  return (
    <>
      <PageHead
        occhiello="News"
        titolo="Novità dalla tenuta"
        corsivo="e mostre nei dintorni."
        accent="pino"
        testo="Rovigo ha un calendario di mostre che vale il viaggio: Palazzo Roverella, Palazzo Roncale, Palazzo dei Concordi. Qui raccogliamo quelle in corso e le novità di casa."
      />
      {territorio.length > 0 && (
        <section className="wrap section" aria-labelledby="t-territorio">
          <h2 id="t-territorio" className="d h2 group-title">
            Mostre ed eventi
          </h2>
          <div className="news-grid">
            {territorio.map((n) => (
              <NewsCard key={n.slug} n={n} />
            ))}
          </div>
        </section>
      )}
      {tenuta.length > 0 && (
        <section className="wrap section" aria-labelledby="t-tenuta">
          <h2 id="t-tenuta" className="d h2 group-title">
            Dalla tenuta
          </h2>
          <div className="news-grid">
            {tenuta.map((n) => (
              <NewsCard key={n.slug} n={n} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
