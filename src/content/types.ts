export type Foto = {
  src: string;
  alt: string;
  srcSet?: string; // riempito dal sito: le misure WebP disponibili
  width?: number;
  height?: number;
};

export type Unit = {
  id: string;
  gruppo: "cottage" | "camera";
  nome: string;
  dettagli: string;
  testo: string;
  prezzoDa: number; // euro a notte, il più basso del listino 2027
  foto: Foto;
  simplebookingId?: number;
};

export type Evento = { data: string; titolo: string; prezzo?: string }; // data AAAA-MM-GG

export type Piatto = { nome: string; descrizione?: string; prezzo?: number };
export type Menu = { titolo: string; nota?: string; sezioni: { titolo: string; piatti: Piatto[] }[] };

export type SiteContent = {
  barraInfo: string;
  telefonoCamere: string;
  telefonoLocanda: string;
  email: string;
  hero: { occhiello: string; titolo: string; titoloCorsivo: string; sottotitolo: string; foto: Foto };
  dormire: { occhiello: string; titolo: string; titoloCorsivo: string; testo: string };
  unita: Unit[];
  locanda: {
    occhiello: string;
    titolo: string;
    titoloCorsivo: string;
    testo: string;
    orari: string[];
    eventi: Evento[];
    foto: Foto[];
  };
  parco: { occhiello: string; titolo: string; titoloCorsivo: string; testo: string; foto: Foto[] };
  matrimoni: { titolo: string; titoloCorsivo: string; dettagli: string; foto: Foto };
  corsi: { titolo: string; titoloCorsivo: string; dettagli: string; prezzoDa: number; foto: Foto };
  storia: { titolo: string; titoloCorsivo: string; testo: string; foto: Foto };
};

export type CategoriaOfferta = "soggiorno" | "ristorante" | "corso";

export type Offerta = {
  slug: string;
  titolo: string;
  categoria: CategoriaOfferta;
  sottotitolo: string;
  prezzo?: string; // es. «75 € a persona»; vuoto = prezzo su richiesta
  periodo?: string; // es. «Da aprile a settembre»
  al?: string; // AAAA-MM-GG: dopo questa data l'offerta sparisce dal sito
  inEvidenza?: boolean;
  foto: Foto;
  testo: string[]; // paragrafi
  incluso: string[];
};

export type CategoriaNews = "tenuta" | "territorio";

export type News = {
  slug: string;
  titolo: string;
  categoria: CategoriaNews;
  data: string; // AAAA-MM-GG, data di pubblicazione
  estratto: string;
  luogo?: string;
  dal?: string; // per mostre ed eventi
  al?: string;
  link?: string;
  linkTesto?: string;
  foto: Foto;
  testo: string[];
  galleria?: Foto[]; // foto della serata o dell'evento, in ordine di racconto
  crediti?: string; // es. «Foto di …»
  video?: string; // link YouTube, se c'è
};
