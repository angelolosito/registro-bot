# App vendite 154 — codice

- `codice-completo.gs`: il codice da incollare nel progetto Apps Script "App vendite 154" (un solo file). Versione 15, 22/12/2026: **online** dalle 22:35 (versione Google 17). La 14 (versione Google 16) si recupera dalla storia di questo file o da Gestisci deployment.
- `sorgenti/`: i pezzi da cui si genera. `src/server.gs` (funzioni del server), `src/app.html` (l'app), `src/qr.html` (pagina QR e widget), `foto/foto.json` (3 foto incorporate di riserva), `npm/qr.min.js` (libreria QR). Per rigenerare: `cd sorgenti && python3 build.py` crea "App vendite 154.gs".
- Pubblicazione di una versione nuova (se chiede permessi in più l'ordine conta): prima confronta il codice online con quello del repository; incolla `codice-completo.gs`, salva; esegui `prova` e autorizza; esegui `attivaVelocita`; solo dopo Esegui il deployment > Gestisci deployment > matita > Nuova versione > Esegui il deployment. Il link /exec non cambia.
- Link dell'app: https://script.google.com/macros/s/AKfycbyEx8Igys5oEjbTbmYQ2rpE2nOsAeANZjGXLSiUhI-ajq567S-AHi_hSwUcE_vy8Yu1/exec
- Progetto Apps Script: https://script.google.com/home/projects/1XDS4fBt5VkxyMH-7h3yfyWfmi1hhUDVLrNAeuj1b8R_vr6GXbtx-_xRg/edit

## PIN personali (dalla versione 13)
- Niente più PIN unico (il vecchio 1540 non funziona più). Ogni venditore sceglie il suo PIN (4–8 cifre) al primo accesso.
- I venditori stanno nel foglio **Venditori** del Gestionale: colonna A nome, B impronta SHA-256 del PIN (non leggibile), C data in cui è stato scelto. Per aggiungere un venditore basta scrivere il nome in A.
- Reset (PIN dimenticato o telefono nuovo): Angelo cancella la cella B di quella persona; al prossimo accesso l'app chiede un PIN nuovo.
- 5 PIN sbagliati di fila bloccano quel venditore per 15 minuti.
- Il widget Android dell'app Claude resta senza PIN (venditore fisso Losito Angelo, solo Interno/Esterno).

## Novità della versione 15
- **Ordini**: elenco da ritirare e da saldare, nuovo ordine con acconto, incasso e consegna in un solo gesto, correzioni con motivo.
- **Gestione** (solo Tesoriere e Responsabile): conteggio cassa, chiusura del mese, rendiconto PDF in Drive, spese, conta di magazzino, approvazioni, solleciti con messaggio pronto, controlli.
- **Correzioni**: motivo sempre obbligatorio e riga nel foglio Registro modifiche. Il venditore corregge solo le proprie voci entro 24 ore; i mesi chiusi non si toccano.
- **Copia mensile** del Gestionale in Drive il primo del mese (si attiva con `attivaVelocita`).
- Provata con dati inventati: 65 prove sul server e percorso completo delle schermate, tutte superate. Da provare dal vivo: PDF, copia in Drive, invio dal telefono.
