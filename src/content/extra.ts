import type { News, Offerta } from "./types";

// Offerte e news di partenza. Quando su Sanity ce ne sono, il sito usa quelle di Sanity.
// I testi delle offerte vengono dal sito attuale (tenutacastelvenezze.it), riscritti in breve.

export const defaultOfferte: Offerta[] = [
  {
    slug: "weekend-delta-del-po-in-barca",
    titolo: "Weekend nel Delta del Po",
    categoria: "soggiorno",
    sottotitolo: "Due notti in villa e un giro in barca con i pescatori.",
    periodo: "Da aprile a ottobre, il fine settimana",
    inEvidenza: true,
    foto: { src: "/foto/aerea-bosco.webp", alt: "La tenuta tra i campi, vista dall'alto" },
    testo: [
      "Arrivate il venerdì, cenate alla Locanda e il sabato mattina partite per il Delta: un'ora di strada e siete a San Giuliano, dove Nicky o Federico vi portano in barca tra canneti, lagune e isole di sabbia.",
      "Si vedono aironi, garzette e fenicotteri, e si finisce con un aperitivo all'Isola dei Gabbiani. Al ritorno vi aspettano la piscina (d'estate) e la cena sotto il portico.",
    ],
    incluso: [
      "Due notti in camera doppia con colazione",
      "Due cene alla Locanda Venezze, bevande escluse",
      "Giro in barca nel Delta del Po con guida",
    ],
  },
  {
    slug: "weekend-in-bicicletta-nel-delta",
    titolo: "In bicicletta nel Delta",
    categoria: "soggiorno",
    sottotitolo: "Piste lungo l'Adige e il Po, e la sera a tavola.",
    periodo: "Aprile, maggio, giugno e settembre",
    foto: { src: "/foto/viale.webp", alt: "Il viale alberato della tenuta" },
    testo: [
      "Il Polesine è piatto e pieno di argini: si pedala per ore senza salite, tra fiumi, valli da pesca e borghi. Vi prepariamo noi l'itinerario e vi facciamo trovare le biciclette, anche elettriche.",
      "Due notti con mezza pensione, dal venerdì alla domenica: la sera si torna alla tenuta e si cena alla Locanda.",
    ],
    incluso: [
      "Due notti in camera doppia con colazione",
      "Due cene alla Locanda Venezze",
      "Noleggio e-bike o mountain bike e itinerario",
    ],
  },
  {
    slug: "villa-badoer-palladio",
    titolo: "Weekend palladiano",
    categoria: "soggiorno",
    sottotitolo: "Villa Badoer a Fratta Polesine, la villa del Palladio nel Polesine.",
    periodo: "Tutto l'anno, il fine settimana",
    foto: { src: "/foto/facciata-arco.webp", alt: "La facciata in mattoni con l'arco d'ingresso" },
    testo: [
      "Villa Badoer a Fratta Polesine è l'unica villa di Palladio in Polesine, patrimonio Unesco. È aperta il sabato e la domenica, con visite guidate alle 11 e alle 16.",
      "Da noi è un breve tragitto in macchina: mattina in villa, pomeriggio in piscina o nel parco, cena alla Locanda.",
    ],
    incluso: ["Camera doppia con colazione", "Cena per due alla Locanda Venezze"],
  },
  {
    slug: "pranzo-di-natale-2026",
    titolo: "Pranzo di Natale",
    categoria: "ristorante",
    sottotitolo: "Il menu della festa preparato da Simone.",
    prezzo: "75 € a persona",
    periodo: "Venerdì 25 dicembre 2026",
    al: "2026-12-25",
    inEvidenza: true,
    foto: { src: "/foto/tortelli.webp", alt: "Tortelli fatti a mano della Locanda" },
    testo: [
      "Un pranzo lungo, come a casa: antipasti, i primi fatti a mano, il secondo della tradizione veneta e i dolci della festa.",
      "I posti sono pochi: prenotate il tavolo e diteci di allergie o esigenze, Simone prepara un'alternativa.",
    ],
    incluso: ["Menu completo dagli antipasti al dolce"],
  },
  {
    slug: "cenone-di-capodanno-2026",
    titolo: "Cenone di Capodanno",
    categoria: "ristorante",
    sottotitolo: "L'ultima cena dell'anno alla Locanda.",
    prezzo: "95 € a persona",
    periodo: "Giovedì 31 dicembre 2026",
    al: "2026-12-31",
    foto: { src: "/foto/creme-brulee.webp", alt: "Crème brûlée fiammeggiata servita al tavolo" },
    testo: [
      "Cena di più portate con i piatti di Simone e il brindisi di mezzanotte. Chi vuole restare a dormire trova una camera libera a pochi passi.",
    ],
    incluso: ["Cena di più portate", "Brindisi di mezzanotte"],
  },
  {
    slug: "corso-di-cucina-privato",
    titolo: "Una lezione con lo chef",
    categoria: "corso",
    sottotitolo: "La pasta fresca e i piatti veneti, solo per voi.",
    prezzo: "da 140 € a persona",
    periodo: "Tutto l'anno, su prenotazione",
    inEvidenza: true,
    foto: { src: "/foto/lezione-pasta.webp", alt: "Due ospiti stendono la pasta con lo chef" },
    testo: [
      "Quattro ore nella cucina della Locanda con Simone: si sceglie il tema, si impasta, si cucina e alla fine ci si siede a tavola con quello che si è preparato.",
      "La lezione è privata, da 2 a 8 persone, la mattina o il pomeriggio.",
    ],
    incluso: ["Lezione di quattro ore con lo chef", "Pranzo o cena con i piatti preparati"],
  },
];

export const defaultNews: News[] = [
  {
    slug: "man-ray-palazzo-roverella",
    titolo: "Man Ray a Palazzo Roverella",
    categoria: "territorio",
    data: "2026-11-13",
    estratto:
      "Trecento opere del maestro del Surrealismo: fotografie, rayografie, dipinti e i suoi film d'avanguardia. A Rovigo fino al 31 gennaio.",
    luogo: "Palazzo Roverella, Rovigo",
    dal: "2026-11-13",
    al: "2027-01-31",
    link: "https://www.palazzoroverella.com",
    linkTesto: "Orari e biglietti su palazzoroverella.com",
    foto: { src: "/foto/barchessa-portico.webp", alt: "La barchessa con il portico" },
    testo: [
      "Palazzo Roverella dedica a Man Ray una grande mostra: circa trecento opere tra fotografie, rayografie, solarizzazioni, dipinti e oggetti, con prestiti del Man Ray Trust di New York e della Photothèque Man Ray di Parigi.",
      "Ci sono i ritratti degli amici di Parigi, il lavoro con Lee Miller e quattro cortometraggi d'avanguardia proiettati in mostra.",
      "Rovigo è a pochi chilometri dalla tenuta: una mattina in mostra e il pomeriggio in piscina o a tavola alla Locanda.",
    ],
  },
  {
    slug: "luigi-groto-palazzo-roncale",
    titolo: "Luigi Groto, il cieco di Adria",
    categoria: "territorio",
    data: "2026-12-04",
    estratto:
      "A Palazzo Roncale la storia del poeta e attore nato cieco ad Adria nel 1541, che recitò all'inaugurazione del Teatro Olimpico. Fino al 27 giugno.",
    luogo: "Palazzo Roncale, Rovigo",
    dal: "2026-12-04",
    al: "2027-06-27",
    link: "https://www.palazzoroverella.com",
    linkTesto: "Informazioni sulle mostre di Rovigo",
    foto: { src: "/foto/facciata-arco.webp", alt: "La facciata in mattoni con l'arco" },
    testo: [
      "Luigi Groto nacque ad Adria nel 1541 e perse la vista da bambino. Divenne poeta, oratore e attore: nel 1585 recitò la parte di Tiresia all'inaugurazione del Teatro Olimpico di Vicenza.",
      "Palazzo Roncale, di fronte a Palazzo Roverella, racconta la sua vita e il Polesine del Cinquecento: lo stesso secolo della nostra barchessa.",
    ],
  },
  {
    slug: "cubismo-palazzo-roverella-2027",
    titolo: "Nel 2027 arriva il Cubismo",
    categoria: "territorio",
    data: "2026-12-10",
    estratto:
      "Dopo Man Ray, Palazzo Roverella prepara una mostra sul Cubismo con il Centre Pompidou: Picasso, Braque, Léger. Da febbraio 2027.",
    luogo: "Palazzo Roverella, Rovigo",
    dal: "2027-02-01",
    link: "https://www.palazzoroverella.com",
    linkTesto: "Aggiornamenti su palazzoroverella.com",
    foto: { src: "/foto/aerea-tenuta.webp", alt: "La tenuta vista dall'alto" },
    testo: [
      "Il programma di Palazzo Roverella continua nel 2027 con il Cubismo, in collaborazione con il Centre Pompidou di Parigi: opere di Picasso, Braque e Léger. Nel 2028 è annunciato Miró.",
      "Date e orari precisi non sono ancora pubblicati: li aggiungiamo qui appena escono.",
    ],
  },
  {
    slug: "il-video-della-tenuta",
    titolo: "La tenuta in un minuto",
    categoria: "tenuta",
    data: "2026-12-13",
    estratto: "Il portico, il roseto, la piscina e il parco visti dal drone.",
    foto: { src: "/foto/aerea-tenuta.webp", alt: "La tenuta vista dal drone" },
    testo: [
      "Abbiamo girato un breve video della tenuta: la barchessa con il portico, i viali, il roseto, la piscina tra i pini.",
      "Lo trovate in apertura del sito. Se volete vedere la tenuta dal vivo, scriveteci: vi accompagniamo volentieri.",
    ],
  },
];
