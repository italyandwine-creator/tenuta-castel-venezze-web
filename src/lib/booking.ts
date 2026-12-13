// Link di prenotazione. Oggi camere e cottage aprono Simplebooking con i dati già compilati;
// quando il sistema della tenuta sarà pronto basta cambiare BOOKING_PROVIDER e buildStayUrl.
export const SIMPLEBOOKING_HOTEL = 7492;
export const RISTORANTE_URL = "https://tcv-cassa.vercel.app/prenota/ristorante";

export type Lingua = "IT" | "EN" | "DE" | "ES" | "FR";

export type StayRequest = {
  arrivo: string; // AAAA-MM-GG
  partenza: string; // AAAA-MM-GG
  adulti: number;
  bambini?: number[]; // età
  unitId?: number; // numero della sistemazione in Simplebooking
  lingua?: Lingua;
};

export function buildStayUrl(r: StayRequest): string {
  const guests = [
    ...Array.from({ length: Math.max(1, r.adulti) }, () => "A"),
    ...(r.bambini ?? []).map((age) => String(age)),
  ].join(",");
  const base = `https://www.simplebooking.it/ibe2/hotel/${SIMPLEBOOKING_HOTEL}`;
  const path = r.unitId ? `${base}/room/${r.unitId}` : base;
  const q = new URLSearchParams({ lang: r.lingua ?? "IT", cur: "EUR", in: r.arrivo, out: r.partenza, guests });
  return `${path}?${q.toString().replace(/%2C/g, ",")}`;
}

/** Il sabato più vicino da oggi in poi (i cottage si affittano da sabato a sabato). */
export function nextSaturdays(from: Date, count: number): string[] {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + ((6 - d.getUTCDay() + 7) % 7));
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 7);
  }
  return out;
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
