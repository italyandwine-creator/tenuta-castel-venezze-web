import { PrenotaSheet } from "@/components/Prenota";
import { FloatingPrenota, Footer, Header, MobileBar, TopBar } from "@/components/SiteChrome";
import { getContent } from "@/content/load";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const c = await getContent();
  const unita = c.unita.map(({ id, nome, gruppo, simplebookingId, prezzoDa }) => ({ id, nome, gruppo, simplebookingId, prezzoDa }));
  return (
    <div className="site">
      <a href="#contenuto" className="skip">Vai al contenuto</a>
      <TopBar c={c} />
      <Header />
      <main id="contenuto">{children}</main>
      <Footer c={c} />
      <FloatingPrenota />
      <MobileBar c={c} />
      <PrenotaSheet unita={unita} telefonoLocanda={c.telefonoLocanda} email={c.email} />
    </div>
  );
}
