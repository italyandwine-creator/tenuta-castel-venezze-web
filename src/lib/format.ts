export const tel = (n: string) => `tel:+39${n.replace(/\D/g, "")}`;

const MESI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
/** «2026-12-25» → «25 dic» */
export function dataBreve(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MESI[m - 1]}`;
}

export const euro = (n: number) => `${n.toLocaleString("it-IT")} €`;
