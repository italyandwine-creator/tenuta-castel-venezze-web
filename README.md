# Tenuta Castel Venezze · sito

Il sito della Tenuta Castel Venezze (agriturismo, Locanda Venezze, cottage, matrimoni, corsi di cucina).

- **Next.js 16** (App Router), un solo foglio di stile in `src/app/globals.css` con i colori della tenuta.
- **Testi modificabili su Sanity**: progetto `8htie5z1`, archivio `castel-venezze`. Lo Studio è dentro il sito, a `/studio`.
  Se Sanity non risponde, il sito usa i testi di partenza in `src/content/default.ts`.
- **Prenotazioni**: la barra di prenotazione (`src/components/BookingBar.tsx`) apre Simplebooking con date e ospiti già compilati
  (`src/lib/booking.ts`). Quando il sistema di prenotazione della tenuta sarà pronto, si cambia solo `buildStayUrl`.
  Il tavolo apre la pagina di prenotazione della Locanda; il corso di cucina prepara un'email.

## Foto

Le foto del sito sono WebP in tre misure (2000, 1200 e 640 px). Gli originali non si toccano:

```bash
node scripts/foto-web.mjs "/percorso/delle/foto originali"
```

Lo script scrive le foto in `public/foto` e aggiorna `src/content/foto-misure.json`.
Le foto in `public/foto` oggi sono **provvisorie**, prese dall'archivio esistente: vanno sostituite con quelle di iCloud.

## Comandi

```bash
npm install
npm run dev     # http://localhost:3000, lo Studio è su /studio
npm run build
npm run lint
```

Variabili facoltative: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`.

Finché il sito è un'anteprima, le pagine dicono ai motori di ricerca di non indicizzarle (`robots` in `src/app/layout.tsx`).
