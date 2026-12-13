"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { addDays, buildStayUrl, nextSaturdays, RISTORANTE_URL } from "@/lib/booking";
import { tel } from "@/lib/format";

export type Tab = "camera" | "cottage" | "tavolo" | "corso";

export type BookingUnit = { id: string; nome: string; gruppo: "camera" | "cottage"; simplebookingId?: number; prezzoDa: number };

type Props = {
  unita: BookingUnit[];
  telefonoLocanda: string;
  email: string;
  /** "hero": la barra bianca sotto la foto; "sheet": dentro la finestra Prenota. */
  variant?: "hero" | "sheet";
};

/** Evento per aprire la prenotazione su una scheda e una sistemazione precise (dai pulsanti Prenota). */
export const PRENOTA_EVENT = "tcv:prenota";
export type PrenotaDetail = { tab?: Tab; unitId?: string };

// Ids dei cottage in Simplebooking: Pino e Leccio sono due sistemazioni distinte.
const COTTAGE_OPTIONS = [
  { value: "", label: "Qualsiasi cottage" },
  { value: "81079", label: "Fico (fino a 4)" },
  { value: "81205", label: "Pino (fino a 6)" },
  { value: "113678", label: "Leccio (fino a 6)" },
];

const TABS: { id: Tab; label: string; short: string }[] = [
  { id: "camera", label: "Camera", short: "Camera" },
  { id: "cottage", label: "Cottage a settimana", short: "Cottage" },
  { id: "tavolo", label: "Tavolo alla Locanda", short: "Tavolo" },
  { id: "corso", label: "Corso di cucina", short: "Corso" },
];

const emptySubscribe = () => () => {};
/** Vero solo nel browser: le date di partenza dipendono dal giorno di oggi. */
function useIsClient() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

const todayIso = () => {
  const d = new Date();
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
};

const formatSaturday = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** I cottage si affittano da sabato a sabato, da maggio a ottobre. */
function cottageSaturdays(): string[] {
  return nextSaturdays(new Date(), 80)
    .filter((iso) => {
      const m = Number(iso.slice(5, 7));
      return m >= 5 && m <= 10;
    })
    .slice(0, 40);
}

export function BookingBar({ unita, telefonoLocanda, email, variant = "hero" }: Props) {
  const uid = useId();
  const isClient = useIsClient();
  const [tab, setTab] = useState<Tab>("camera");
  const [error, setError] = useState<string | null>(null);

  // Camera
  const [arrivo, setArrivo] = useState("");
  const [partenza, setPartenza] = useState("");
  const [camera, setCamera] = useState("");
  // Cottage
  const [sabato, setSabato] = useState("");
  const [settimane, setSettimane] = useState(1);
  const [cottage, setCottage] = useState("");
  // Ospiti (camera e cottage)
  const [adulti, setAdulti] = useState(2);
  const [bambini, setBambini] = useState<number[]>([]);
  // Corso
  const [giornoCorso, setGiornoCorso] = useState("");
  const [turno, setTurno] = useState("mattina");
  const [persone, setPersone] = useState(2);

  const camere = unita.filter((u) => u.gruppo === "camera");
  const minCamera = Math.min(...camere.map((u) => u.prezzoDa));
  const minCottage = Math.min(...unita.filter((u) => u.gruppo === "cottage").map((u) => u.prezzoDa));
  const saturdays = isClient ? cottageSaturdays() : [];
  const today = isClient ? todayIso() : undefined;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<PrenotaDetail>).detail ?? {};
      if (d.tab) setTab(d.tab);
      setError(null);
      if (!d.unitId) return;
      const u = unita.find((x) => x.id === d.unitId);
      if (!u?.simplebookingId) return;
      if (u.gruppo === "camera") setCamera(String(u.simplebookingId));
      else setCottage(String(u.simplebookingId));
    };
    window.addEventListener(PRENOTA_EVENT, onOpen);
    return () => window.removeEventListener(PRENOTA_EVENT, onOpen);
  }, [unita]);

  const maxAdulti = tab === "cottage" ? 6 : 4;
  const maxBambini = tab === "cottage" ? 4 : 2;

  function setNumBambini(n: number) {
    setBambini((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? 8));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (tab === "camera") {
      if (!arrivo || !partenza) return setError("Scegli le date di arrivo e di partenza.");
      if (partenza <= arrivo) return setError("La partenza deve essere dopo l'arrivo.");
      window.location.assign(
        buildStayUrl({ arrivo, partenza, adulti, bambini, unitId: camera ? Number(camera) : undefined }),
      );
    } else if (tab === "cottage") {
      const start = sabato || saturdays[0];
      if (!start) return setError("Scegli il sabato di arrivo.");
      window.location.assign(
        buildStayUrl({
          arrivo: start,
          partenza: addDays(start, 7 * settimane),
          adulti,
          bambini,
          unitId: cottage ? Number(cottage) : undefined,
        }),
      );
    } else if (tab === "corso") {
      if (!giornoCorso) return setError("Scegli il giorno della lezione.");
      const giorno = new Date(`${giornoCorso}T12:00:00Z`).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      const body = `Buongiorno,\nvorremmo una lezione di cucina privata.\n\nGiorno: ${giorno}\nTurno: ${turno}\nPersone: ${persone}\n\nGrazie`;
      window.location.assign(`mailto:${email}?subject=${encodeURIComponent("Richiesta corso di cucina")}&body=${encodeURIComponent(body)}`);
    }
  }

  const id = (s: string) => `${uid}-${s}`;
  const guests = (
    <>
      <div className="bf">
        <label htmlFor={id("adulti")}>Adulti</label>
        <select id={id("adulti")} value={adulti} onChange={(e) => setAdulti(Number(e.target.value))}>
          {Array.from({ length: maxAdulti }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="bf">
        <label htmlFor={id("bambini")}>Bambini</label>
        <select id={id("bambini")} value={bambini.length} onChange={(e) => setNumBambini(Number(e.target.value))}>
          {Array.from({ length: maxBambini + 1 }, (_, i) => i).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      {bambini.map((age, i) => (
        <div className="bf" key={i}>
          <label htmlFor={id(`eta${i}`)}>Età bambino {bambini.length > 1 ? i + 1 : ""}</label>
          <select
            id={id(`eta${i}`)}
            value={age}
            onChange={(e) => setBambini((b) => b.map((x, j) => (j === i ? Number(e.target.value) : x)))}
          >
            {Array.from({ length: 18 }, (_, a) => a).map((a) => (
              <option key={a} value={a}>{a === 0 ? "meno di 1 anno" : `${a} ${a === 1 ? "anno" : "anni"}`}</option>
            ))}
          </select>
        </div>
      ))}
    </>
  );

  return (
    <div className={`booking booking-${variant}`}>
      <div role="tablist" aria-label="Cosa vuoi prenotare" className="booking-tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={id(`tab-${t.id}`)}
            aria-selected={tab === t.id}
            aria-controls={id("panel")}
            className="booking-tab"
            onClick={() => {
              setTab(t.id);
              setError(null);
              if (t.id === "camera") setAdulti((a) => Math.min(a, 4));
              setBambini((b) => b.slice(0, t.id === "cottage" ? 4 : 2));
            }}
          >
            <span className="long">{t.label}</span>
            <span className="short">{t.short}</span>
          </button>
        ))}
      </div>

      <div id={id("panel")} role="tabpanel" aria-labelledby={id(`tab-${tab}`)}>
      <form
        className={`booking-form booking-form-${tab}`}
        onSubmit={submit}
        noValidate
      >
        {tab === "camera" && (
          <>
            <div className="bf">
              <label htmlFor={id("arrivo")}>Arrivo</label>
              <input
                id={id("arrivo")}
                type="date"
                min={today}
                value={arrivo}
                onChange={(e) => {
                  setArrivo(e.target.value);
                  if (!partenza || partenza <= e.target.value) setPartenza(addDays(e.target.value, 2));
                }}
              />
            </div>
            <div className="bf">
              <label htmlFor={id("partenza")}>Partenza</label>
              <input id={id("partenza")} type="date" min={arrivo ? addDays(arrivo, 1) : today} value={partenza} onChange={(e) => setPartenza(e.target.value)} />
            </div>
            {guests}
            <div className="bf">
              <label htmlFor={id("camera")}>Camera</label>
              <select id={id("camera")} value={camera} onChange={(e) => setCamera(e.target.value)}>
                <option value="">Qualsiasi camera</option>
                {camere.filter((u) => u.simplebookingId).map((u) => (
                  <option key={u.id} value={u.simplebookingId}>{u.nome}</option>
                ))}
              </select>
            </div>
            <p className="booking-note">Colazione inclusa · da {minCamera} € a notte</p>
            <button className="btn pino booking-go" type="submit">Verifica disponibilità</button>
          </>
        )}

        {tab === "cottage" && (
          <>
            <div className="bf">
              <label htmlFor={id("sabato")}>Arrivo (sabato)</label>
              <select id={id("sabato")} value={sabato || saturdays[0] || ""} onChange={(e) => setSabato(e.target.value)}>
                {saturdays.map((s) => (
                  <option key={s} value={s}>{formatSaturday(s)}</option>
                ))}
              </select>
            </div>
            <div className="bf">
              <label htmlFor={id("settimane")}>Settimane</label>
              <select id={id("settimane")} value={settimane} onChange={(e) => setSettimane(Number(e.target.value))}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n === 1 ? "1 settimana" : `${n} settimane`}</option>
                ))}
              </select>
            </div>
            {guests}
            <div className="bf">
              <label htmlFor={id("cottage")}>Cottage</label>
              <select id={id("cottage")} value={cottage} onChange={(e) => setCottage(e.target.value)}>
                {COTTAGE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <p className="booking-note">Da sabato a sabato, maggio–ottobre · da {minCottage} € a notte</p>
            <button className="btn pino booking-go" type="submit">Verifica disponibilità</button>
          </>
        )}

        {tab === "tavolo" && (
          <>
            <div className="booking-text">
              <p className="booking-lead">La Locanda è aperta a tutti, anche a chi non dorme qui.</p>
              <p>Pranzo 12:30–14 · cena 19:30–21:30. Giorno, ora e persone si scelgono nella pagina di prenotazione.</p>
            </div>
            <div className="booking-actions">
              <a className="btn pino booking-go" href={RISTORANTE_URL}>Prenota il tavolo</a>
              <a className="go" href={tel(telefonoLocanda)}>o chiama il {telefonoLocanda}</a>
            </div>
          </>
        )}

        {tab === "corso" && (
          <>
            <div className="bf">
              <label htmlFor={id("giorno")}>Giorno</label>
              <input id={id("giorno")} type="date" min={today} value={giornoCorso} onChange={(e) => setGiornoCorso(e.target.value)} />
            </div>
            <div className="bf">
              <label htmlFor={id("turno")}>Turno</label>
              <select id={id("turno")} value={turno} onChange={(e) => setTurno(e.target.value)}>
                <option value="mattina">Mattina</option>
                <option value="pomeriggio">Pomeriggio</option>
              </select>
            </div>
            <div className="bf">
              <label htmlFor={id("persone")}>Persone</label>
              <select id={id("persone")} value={persone} onChange={(e) => setPersone(Number(e.target.value))}>
                {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <p className="booking-note">Lezione privata, solo per voi. Vi rispondiamo noi con la conferma.</p>
            <button className="btn pino booking-go" type="submit">Richiedi la lezione</button>
          </>
        )}

        <p className="booking-error" role="alert" aria-live="assertive">{error}</p>
      </form>
      </div>
    </div>
  );
}
