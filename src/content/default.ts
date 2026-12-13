import type { SiteContent } from "./types";

// Contenuti di partenza. Quando su Sanity c'è il documento «Sito», vincono i testi di Sanity.
// Prezzi: listino 2027 di Simplebooking, prezzo più basso della stagione, a notte.
export const defaultContent: SiteContent = {
  barraInfo: "Colazione 8–10 · Locanda: pranzo 12:30–14, cena 19:30–21:30",
  telefonoCamere: "331 874 9912",
  telefonoLocanda: "339 243 6043",
  email: "tenutacastelvenezze@gmail.com",
  hero: {
    occhiello: "Agriturismo in una villa del Cinquecento",
    titolo: "Una casa di campagna veneta,",
    titoloCorsivo: "aperta come casa nostra.",
    sottotitolo:
      "Dodici camere e tre cottage nel parco, la piscina, la cucina di Simone alla Locanda. A un'ora da Venezia.",
    foto: { src: "/foto/hero-barchessa.webp", alt: "La barchessa in mattoni con il portico e il roseto" },
  },
  dormire: {
    occhiello: "Camere e cottage",
    titolo: "Dormire in villa,",
    titoloCorsivo: "o nel parco.",
    testo:
      "Le dodici camere sono nella casa padronale, con colazione. I tre cottage sono nel parco, con giardino, e si affittano a settimana da maggio a ottobre.",
  },
  unita: [
    {
      id: "fico",
      gruppo: "cottage",
      nome: "Fico",
      dettagli: "Fino a 4 persone · piano terra · giardino privato · sulla piscina",
      testo: "Il più vicino all'acqua: si esce dalla porta e si è a bordo piscina.",
      prezzoDa: 180,
      foto: { src: "/foto/piscina-pini.webp", alt: "La piscina accanto al cottage Fico" },
      simplebookingId: 81079,
    },
    {
      id: "pino-leccio",
      gruppo: "cottage",
      nome: "Pino e Leccio",
      dettagli: "Due piani · fino a 6 persone · giardino privato",
      testo: "Due cottage gemelli per famiglie: 4 adulti, oppure 2 adulti e 4 bambini.",
      prezzoDa: 200,
      foto: { src: "/foto/cottage-pino.webp", alt: "Il cottage Pino tra gli alberi" },
      simplebookingId: 81205,
    },
    {
      id: "comfort",
      gruppo: "camera",
      nome: "Comfort",
      dettagli: "2 persone · colazione inclusa · anche uso singola",
      testo: "La scelta giusta per un fine settimana: affacciata sul portico o sul giardino.",
      prezzoDa: 120,
      foto: { src: "/foto/camera-primula.webp", alt: "Una camera Comfort" },
      simplebookingId: 81204,
    },
    {
      id: "tradizionale",
      gruppo: "camera",
      nome: "Tradizionale",
      dettagli: "2 persone, o 3 con il divano letto · colazione inclusa",
      testo:
        "Per i soggiorni più lunghi, con bagno e doccia in camera. Tre di queste si prenotano anche per una famiglia di tre.",
      prezzoDa: 125,
      foto: { src: "/foto/camera-giacinto.webp", alt: "Una camera Tradizionale" },
      simplebookingId: 76612,
    },
    {
      id: "classic",
      gruppo: "camera",
      nome: "Classic",
      dettagli: "2 persone · colazione inclusa · mobili d'epoca",
      testo: "Mobili di famiglia, bagno privato con doccia, aria condizionata regolabile.",
      prezzoDa: 130,
      foto: { src: "/foto/camera-mimosa.webp", alt: "Una camera Classic" },
      simplebookingId: 76598,
    },
    {
      id: "superior",
      gruppo: "camera",
      nome: "Superior",
      dettagli: "2 adulti + 2 bambini · colazione inclusa",
      testo: "La camera più ampia della casa, pensata per chi viaggia in famiglia.",
      prezzoDa: 150,
      foto: { src: "/foto/colazione.webp", alt: "La colazione servita in villa" },
      simplebookingId: 76541,
    },
  ],
  locanda: {
    occhiello: "Ristorante Locanda Venezze",
    titolo: "La cucina di Simone,",
    titoloCorsivo: "aperta a tutti.",
    testo:
      "Venticinque anni nelle cucine stellate, poi la Locanda: piatti veneti, pasta fatta in casa, ingredienti freschi del territorio. Si viene anche senza dormire qui.",
    orari: ["Pranzo 12:30–14", "Cena 19:30–21:30"],
    eventi: [
      { data: "2026-12-25", titolo: "Pranzo di Natale", prezzo: "75 €" },
      { data: "2026-12-31", titolo: "Cenone di Capodanno", prezzo: "95 €" },
    ],
    foto: [
      { src: "/foto/coniglio-cacciatora.webp", alt: "Coniglio alla cacciatora con polenta e verdure, servito al tavolo con un calice di rosso" },
      { src: "/foto/tortelli.webp", alt: "Tortelli fatti a mano con pomodorini" },
      { src: "/foto/tortino-frutti-bosco.webp", alt: "Tortino con crema e frutti di bosco" },
    ],
  },
  parco: {
    occhiello: "Parco e piscina",
    titolo: "Un ettaro di parco,",
    titoloCorsivo: "e il tempo per goderlo.",
    testo:
      "Pini e lecci centenari, il viale, l'orto. La piscina ha l'acqua leggermente salata ed è aperta d'estate agli ospiti di camere e cottage.",
    foto: [
      { src: "/foto/piscina.webp", alt: "La piscina tra i pini" },
      { src: "/foto/viale.webp", alt: "Il viale alberato" },
      { src: "/foto/orto.webp", alt: "L'orto" },
    ],
  },
  matrimoni: {
    titolo: "Il sì nel parco,",
    titoloCorsivo: "la cena sotto il portico.",
    dettagli: "Fino a 200 invitati · rito civile · esclusiva oltre 100 ospiti",
    foto: { src: "/foto/portico.webp", alt: "Il portico della villa" },
  },
  corsi: {
    titolo: "Quattro ore in cucina,",
    titoloCorsivo: "poi a tavola.",
    dettagli: "Solo per voi · da 2 a 8 persone · mattina o pomeriggio",
    prezzoDa: 140,
    foto: { src: "/foto/lezione-pasta.webp", alt: "Due ospiti stendono la pasta con lo chef" },
  },
  storia: {
    titolo: "Sette secoli di Venezze,",
    titoloCorsivo: "trent'anni di agriturismo.",
    testo:
      "Nostro padre Mario cominciò il recupero nel 1983; nostra madre, Maria Giustiniani, aprì l'agriturismo nel 1998. Oggi la casa la teniamo noi cinque figli.",
    foto: { src: "/foto/drone-villa.webp", alt: "La tenuta vista dall'alto" },
  },
};
