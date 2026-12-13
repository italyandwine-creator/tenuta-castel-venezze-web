import Link from "next/link";
import type { SiteContent } from "@/content/types";
import { tel } from "@/lib/format";
import { MobileMenu } from "./MobileMenu";
import { PrenotaButton } from "./Prenota";

const NAV = [
  { href: "/#dormire", label: "Camere e cottage" },
  { href: "/#locanda", label: "Locanda Venezze" },
  { href: "/#parco", label: "Parco e piscina" },
  { href: "/#matrimoni", label: "Matrimoni" },
  { href: "/#corsi", label: "Corsi di cucina" },
  { href: "/#storia", label: "La storia" },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? " logo-light" : ""}`} aria-label="Tenuta Castel Venezze, pagina iniziale">
      <span className="logo-k">Tenuta</span>
      <span className="logo-n d">Castel Venezze</span>
    </Link>
  );
}

export function TopBar({ c }: { c: SiteContent }) {
  return (
    <div className="topbar">
      <div className="wrap topbar-in">
        <span className="topbar-info">{c.barraInfo}</span>
        <span>
          Camere e cottage{" "}
          <a href={tel(c.telefonoCamere)} className="topbar-tel">
            {c.telefonoCamere}
          </a>
        </span>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-in">
        <Logo />
        <nav className="nav" aria-label="Principale">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href}>
              {n.label}
            </Link>
          ))}
          <PrenotaButton className="btn pino nav-cta">Prenota</PrenotaButton>
        </nav>
        <MobileMenu items={NAV} />
      </div>
    </header>
  );
}

export function Footer({ c }: { c: SiteContent }) {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          <Logo light />
          <p>
            Via Feniletti 420
            <br />
            45030 San Martino di Venezze (RO)
          </p>
        </div>
        <div>
          <p className="footer-k">Come arrivare</p>
          <p>
            Stazione di Rovigo 10 km
            <br />
            Casello A13 12 km
            <br />
            Aeroporto di Venezia 60 km
          </p>
        </div>
        <div>
          <p className="footer-k">Contatti</p>
          <p>
            Camere e cottage <a href={tel(c.telefonoCamere)}>{c.telefonoCamere}</a>
            <br />
            Locanda <a href={tel(c.telefonoLocanda)}>{c.telefonoLocanda}</a>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <div>
          <p className="footer-k">La tenuta</p>
          <p className="footer-small">P.IVA 01492000292 · CIN IT029044B5TQ44D6O4</p>
        </div>
      </div>
    </footer>
  );
}

/** Su telefono: una barra fissa in basso con le tre azioni che servono. */
export function MobileBar({ c }: { c: SiteContent }) {
  return (
    <nav className="mobilebar" aria-label="Azioni rapide">
      <a href={tel(c.telefonoCamere)} className="mobilebar-btn">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>
        Chiama
      </a>
      <a href={`mailto:${c.email}`} className="mobilebar-btn">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7.2L4.5 6.5h15zM4 8.3V18h16V8.3l-8 5z"/></svg>
        Scrivici
      </a>
      <PrenotaButton className="mobilebar-btn mobilebar-cta">Prenota</PrenotaButton>
    </nav>
  );
}

export function FloatingPrenota() {
  return <PrenotaButton className="btn pino floating-prenota">Prenota</PrenotaButton>;
}
