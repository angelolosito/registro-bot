# App vendite 154 — codice

- `codice-completo.gs`: il codice esatto pubblicato nel progetto Apps Script "App vendite 154" (un solo file da incollare nell'editor). Versione 13, 20/12/2026 21:13.
- `sorgenti/`: i pezzi da cui si genera. `src/server.gs` (funzioni del server), `src/app.html` (l'app), `src/qr.html` (pagina QR e widget), `foto/foto.json` (3 foto incorporate di riserva), `npm/qr.min.js` (libreria QR). Per rigenerare: `cd sorgenti && python3 build.py` crea "App vendite 154.gs".
- Pubblicazione: incolla `codice-completo.gs` nell'editor, salva, Esegui il deployment > Gestisci deployment > matita > Nuova versione > Esegui il deployment. Il link /exec non cambia.
- Link dell'app: https://script.google.com/macros/s/AKfycbyEx8Igys5oEjbTbmYQ2rpE2nOsAeANZjGXLSiUhI-ajq567S-AHi_hSwUcE_vy8Yu1/exec
- Progetto Apps Script: https://script.google.com/home/projects/1XDS4fBt5VkxyMH-7h3yfyWfmi1hhUDVLrNAeuj1b8R_vr6GXbtx-_xRg/edit

## PIN personali (dalla versione 13)
- Niente più PIN unico (il vecchio 1540 non funziona più). Ogni venditore sceglie il suo PIN (4–8 cifre) al primo accesso.
- I venditori stanno nel foglio **Venditori** del Gestionale: colonna A nome, B impronta SHA-256 del PIN (non leggibile), C data in cui è stato scelto. Per aggiungere un venditore basta scrivere il nome in A.
- Reset (PIN dimenticato o telefono nuovo): Angelo cancella la cella B di quella persona; al prossimo accesso l'app chiede un PIN nuovo.
- 5 PIN sbagliati di fila bloccano quel venditore per 15 minuti.
- Il widget Android dell'app Claude resta senza PIN (venditore fisso Losito Angelo, solo Interno/Esterno).
