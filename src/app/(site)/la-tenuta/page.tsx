import type { Metadata } from "next";
import Link from "next/link";
import { foto, Gallery, PageHead, Prose } from "@/components/Blocks";
import { VideoButton } from "@/components/HeroVideo";
import { Panorama360 } from "@/components/Panorama360";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "La tenuta",
  description: "La villa del Cinquecento, la barchessa, il parco e la storia della famiglia Venezze a San Martino di Venezze.",
};

export default function LaTenuta() {
  return (
    <>
      <PageHead
        occhiello="La tenuta"
        titolo="Una villa veneta"
        corsivo="e un parco di pini e lecci."
        testo="A San Martino di Venezze, tra l'Adige e il Po, la casa padronale e la barchessa del Cinquecento sono tornate a vivere come agriturismo."
        foto={foto("/foto/panoramica-parco.webp", "La tenuta e il parco in una foto panoramica")}
      >
        <VideoButton className="btn">
          <span aria-hidden="true">▶</span> Guarda il video
        </VideoButton>
      </PageHead>

      <section className="wrap section split" aria-labelledby="storia-title">
        <div>
          <p className="k">La storia</p>
          <h2 id="storia-title" className="d h2">
            Sette secoli di Venezze, <em className="accent-mattone">una famiglia sola.</em>
          </h2>
        </div>
        <Prose
          paragrafi={[
            "Il castello che dava il nome al luogo fu distrutto nel 1404. Nel 1464 la proprietà passò dai Frassetti ai Venezze, che da allora non l'hanno più lasciata.",
            "Nel 1983 nostro padre, Mario Del Bono, cominciò il recupero della villa e della barchessa insieme a nostra madre, Maria Giustiniani. Nel 1998 Maria aprì l'agriturismo; il restauro si concluse nel 2003.",
            "Maria ci ha lasciati nel settembre 2014. Oggi la tenuta la portiamo avanti noi cinque figli, con la stessa idea: una casa di campagna aperta come casa nostra.",
          ]}
        />
      </section>

      <section className="wrap section" aria-labelledby="portico-title">
        <div className="section-head">
          <div>
            <p className="k">A 360 gradi</p>
            <h2 id="portico-title" className="d h2">
              Sotto il portico <em className="accent-pino">della barchessa.</em>
            </h2>
          </div>
          <p className="lead">Trascinate la foto per guardare il portico, la corte e il parco.</p>
        </div>
        <Panorama360 nome="portico" titolo="Il portico della barchessa a 360 gradi" alt="Foto a 360 gradi sotto il portico della barchessa" />
      </section>

      <section className="wrap section" aria-labelledby="parco-title">
        <div className="section-head">
          <div>
            <p className="k">Il parco</p>
            <h2 id="parco-title" className="d h2">
              Viali, roseto <em className="accent-pino">e piscina tra i pini.</em>
            </h2>
          </div>
          <p className="lead">
            Pini e lecci centenari, il roseto davanti alle casette, l&apos;orto e la piscina. <Link href="/soggiorna">Dormire nel parco →</Link>
          </p>
        </div>
        <Gallery
          foto={[
            foto("/foto/aerea-tenuta.webp", "La tenuta vista dall'alto"),
            foto("/foto/villa-giardino.webp", "La villa e il giardino"),
            foto("/foto/casette-roseto.webp", "Le casette e il roseto"),
            foto("/foto/barchessa-rose.webp", "La barchessa con il portico e le rose"),
            foto("/foto/corte-pini-roseto.webp", "La corte tra i pini e il roseto"),
            foto("/foto/aerea-bosco.webp", "La tenuta tra i campi e il bosco"),
            foto("/foto/villa-inverno.webp", "La villa vista dal parco in inverno"),
            foto("/foto/viale-parco.webp", "Un sentiero nel parco"),
            foto("/foto/viale-alberi.webp", "Il viale alberato della tenuta"),
          ]}
        />
      </section>

      <section className="storia" aria-labelledby="territorio-title">
        <div className="wrap storia-in">
          <div className="rounded storia-img">
            <Photo foto={foto("/foto/facciata-arco.webp", "La facciata in mattoni con l'arco d'ingresso")} sizes="(max-width: 760px) 100vw, 500px" />
          </div>
          <div>
            <p className="k">Il territorio</p>
            <h2 id="territorio-title" className="d h2">
              Tra Venezia e il Delta, <em className="accent-mattone">a un&apos;ora da tutto.</em>
            </h2>
            <p className="lead">
              Venezia, Padova, Vicenza, Verona, Ferrara e Bologna sono a circa un&apos;ora di macchina. Chioggia a 45 minuti, il Delta del Po e
              il golf di Albarella poco oltre. A Rovigo, Palazzo Roverella ospita mostre d&apos;arte tutto l&apos;anno.
            </p>
            <p className="more-left">
              <Link href="/news" className="go">
                Le mostre in corso <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
