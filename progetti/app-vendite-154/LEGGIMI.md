# App vendite 154 — codice

- `codice-completo.gs`: il codice da incollare nel progetto Apps Script "App vendite 154" (un solo file). Versione **24**, 24/12/2026: pronta e provata, **non ancora online**: attende l'ok del proprietario. Online c'è la 23 (dal 24/12 alle 9:55, versione Google 25), che ha il difetto dei tocchi in Ordini (vedi LOG) e si recupera dalla storia di questo file o da Gestisci deployment.
- `sorgenti/`: i pezzi da cui si genera. `src/server.gs` (funzioni del server), `src/app.html` (l'app), `src/qr.html` (pagina QR e widget), `foto/foto.json` (3 foto incorporate di riserva), `npm/qr.min.js` (libreria QR). Per rigenerare: `cd sorgenti && python3 build.py` crea "App vendite 154.gs".
- Pubblicazione di una versione nuova (se chiede permessi in più l'ordine conta): prima confronta il codice online con quello del repository; incolla `codice-completo.gs`, salva; esegui `prova` e autorizza; esegui `attivaVelocita`; solo dopo Esegui il deployment > Gestisci deployment > matita > Nuova versione > Esegui il deployment. Il link /exec non cambia.
- Link dell'app: https://script.google.com/macros/s/AKfycbyEx8Igys5oEjbTbmYQ2rpE2nOsAeANZjGXLSiUhI-ajq567S-AHi_hSwUcE_vy8Yu1/exec
- Progetto Apps Script: https://script.google.com/home/projects/1XDS4fBt5VkxyMH-7h3yfyWfmi1hhUDVLrNAeuj1b8R_vr6GXbtx-_xRg/edit

## PIN personali (dalla versione 13)
- Niente più PIN unico (il vecchio 1540 non funziona più). Ogni venditore sceglie il suo PIN (4–8 cifre) al primo accesso, con un codice usa e getta (dalla v17).
- I venditori stanno nel foglio **Venditori** del Gestionale: colonna A nome, B impronta SHA-256 del PIN (non leggibile), C data in cui è stato scelto. Per aggiungere un venditore basta scrivere il nome in A.
- Codice di primo accesso: Responsabile > Altro > Accessi > Dai il codice (fino alla v18: Gestione). In alternativa si scrive a mano `codice 123456` nella cella B.
- Reset (PIN dimenticato): Angelo cancella la cella B di quella persona e le dà un codice nuovo.
- 5 PIN sbagliati di fila bloccano quel venditore per 15 minuti.
- Il widget Android dell'app Claude, senza PIN, è **spento** dalla v17: con il link pubblico chiunque avrebbe potuto leggere i prezzi e registrare vendite. Si riaccende con `WIDGET_SENZA_PIN: true`.

## Novità della versione 20
- **Statistiche** (nuova scheda in Responsabile, solo prodotti): più venduti per ricavi o pezzi, quelli che fanno più utile, margine su ogni pezzo a prezzo interno o esterno, ordini ancora da consegnare, regali e kit, tabella ordinabile. Filtri per mese, anno e provenienza (vendite o ordini ritirati). Con due mesi di dati compare il confronto mese per mese.
- Utile = ricavi meno costo dei pezzi usciti. Senza costo l'articolo resta nelle vendite con "costo mancante": mai utile zero o pieno. Omaggi e kit sono contati a parte. Gli ordini contano al ritiro.
- Per i capi personalizzati l'app toglie anche il costo della personalizzazione (Prodotti, riga PERSONALIZZ). Il foglio Ordini, colonna AD, non lo toglie: lì il margine è un po' più alto. Anche Oggi e Magazzino ora usano il calcolo dell'app.
- Server: `statistiche154_`, dentro `cruscotto`. Nessun permesso in più, fogli invariati, niente nella pagina pubblica.

## Novità della versione 19
- **Ingresso**: il link apre sempre la pagina pubblica, con un solo pulsante **Admin** in alto. Si sceglie il nome (il PIN solo la prima volta sul telefono), poi **Vendite** o **Responsabile**. In fondo a ogni sezione c'è "Cambia sezione" (l'altra sezione o la pagina pubblica). Chi arriva da un QR va diretto al prodotto, come prima.
- **Responsabile**: tutto il Gestionale in sei schede, in lettura e scrittura. Oggi (fondo, cose da fare, anno in breve), Soldi (saldo vero, movimenti con filtri, chiusura, PDF), Magazzino (filtri, prezzi, costo, soglia, conta, carico), Soci (scheda, storia, pagamento, sollecito), Ordini (cosa manca per taglia, ordini, richieste), Altro (approvazioni, controlli, missioni e progetti in sola lettura, accessi, registro). La vecchia scheda Gestione è confluita qui.
- **Chi entra**: tutti i venditori. Per chiudere la sezione a una persona: ruolo `Solo vendite` (Altro > Accessi, solo il Responsabile, o Venditori colonna D). Chiusura del mese, codici di accesso e correzioni sulle voci degli altri restano a Tesoriere e Responsabile.
- **Richieste**: nella scheda Ordini "Nuovo ordine" è diventato "Nuova richiesta" e scrive nel foglio Richieste; sotto, a tendina, tutte le richieste. Un ordine nuovo nasce da una richiesta con "Trasforma in ordine" (la richiesta diventa Ordinata, con il numero dell'ordine nelle note).
- **Regole di scrittura**: ogni modifica passa dal server con il lucchetto e finisce nel Registro modifiche (le richieste nuove no); se nel frattempo il foglio è cambiato, si ferma e avvisa. Cambiando un prezzo, le vendite già scritte tengono il loro. Il costo calcolato dai Carichi non si modifica a mano.
- Funzioni nuove: `entra`, `cruscotto`, `saldoReale`, `salvaProdotto`, `salvaSocio`, `richieste`, `salvaRichiesta`, `cambiaRuolo`. Nessun permesso Google in più, nessuna modifica alla struttura dei fogli.
- Prove: `node test.js`; `node schermate.js vendite` e `node schermate.js responsabile` si possono lanciare insieme.

## Novità della versione 18
- **Ordini: si legge sempre chi ha pagato.** Accanto a ogni socio c'è "Pagato" o "Da pagare X €"; lo stesso per ogni articolo, anche se già ritirato. Pagamento e ritiro sono due etichette separate.
- Nella scheda del socio si vedono anche metodo e data. "Pagato · prima del 22/12/2026" è il metodo "Già nel saldo iniziale" del foglio Ordini: soldi già compresi nel saldo di partenza.
- Filtri: Da ritirare, Da pagare, Pagati, Tutti.
- Cambia solo `app.html`: server, fogli e permessi restano quelli della 17.

## Novità della versione 17
- **Pagina pubblica**: lo stesso link apre le scorte di magazzino (foto, nome, pezzi e taglie), in sola lettura. L'ingresso all'area privata è in fondo. Chi ha già il PIN sul telefono entra direttamente nell'app; da lì c'è "Pagina pubblica" in fondo.
- La funzione `vetrina` manda solo nome, categoria, foto e pezzi: prezzi, soci, vendite e cassa non lasciano il server. Si vedono solo gli articoli con un prezzo.
- "In aggiornamento" = mai contato né caricato; "Esaurito" = contato e finito. Le giacenze negative si mostrano come esaurite.
- Locandina: rimandata dal proprietario.

## Novità della versione 16
- **Carrello**: più prodotti e taglie in una sola vendita, un solo pagamento, omaggio per singolo articolo.
- **Scheda socio unica**: iscrizione, mesi, kit, regali e altri articoli con una sola conferma. Vale anche per il **nuovo socio**, a cui si chiede subito quanti mesi deve per l'anno in corso: finiscono nel debito iniziale (Soci O), così dovuto e versato tornano.
- **Salvataggio in sottofondo**: la scheda si chiude subito, l'invio va in coda nel telefono e riprova da solo se manca la rete. Ogni invio ha un numero `ref`: lo stesso invio non si scrive mai due volte. Gli errori restano visibili in alto (⚠️) finché non si riprova o si elimina.
- **Carico** per più taglie insieme, **ordine** con più articoli e un solo versamento.
- **Ultime**: le registrazioni fatte insieme sono raggruppate; si annullano tutte o una voce sola (note `#app-…/1`, `/2`…).
- Server: `registraTutto` (tutto o niente, sotto lucchetto) e `aggiorna` (rilettura leggera). Le funzioni vecchie restano per i telefoni non ancora aggiornati e per il widget.
- Prove in `prove/` con dati inventati: `node test.js` (server), `node schermate.js` (schermate, serve Playwright) e `node pochi-dati.js` (che cosa si scarica e che cosa resta sul telefono).

## Novità della versione 15
- **Ordini**: elenco da ritirare e da saldare, nuovo ordine con acconto, incasso e consegna in un solo gesto, correzioni con motivo.
- **Gestione** (solo Tesoriere e Responsabile): conteggio cassa, chiusura del mese, rendiconto PDF in Drive, spese, conta di magazzino, approvazioni, solleciti con messaggio pronto, controlli.
- **Correzioni**: motivo sempre obbligatorio e riga nel foglio Registro modifiche. Il venditore corregge solo le proprie voci entro 24 ore; i mesi chiusi non si toccano.
- **Copia mensile** del Gestionale in Drive il primo del mese (si attiva con `attivaVelocita`).
- Provata con dati inventati: 65 prove sul server e percorso completo delle schermate, tutte superate. Da provare dal vivo: PDF, copia in Drive, invio dal telefono.

## Pochi dati (dalla v21)

L'app si usa dove la rete è debole: ogni modifica deve restare leggera.

- Il link apre un guscio di 5 KB. Il codice resta sul telefono e si riscarica solo quando cambia (`pezzi154_`, `avvio`). `?completa=1` dà la pagina intera.
- Le foto si scaricano una volta: `vetrina` e `dati` mandano solo un'impronta `h`, l'app chiede a `immagini` quelle che non ha.
- Il codice tra `/*<RESP>*/` e `/*</RESP>*/` in `app.html` arriva solo a chi entra in Responsabile (`codiceResp`). Una funzione usata anche in Vendite va tenuta fuori da lì.
- `cruscotto` risponde "uguale" se nel Gestionale non è cambiato niente.

KB scaricati, compressi, misurati sul server vero di Google il 23/12/2026 (i file di Google stesso, circa 107 KB, restano nel browser):

| | v18 | v19 | v20 | v21 |
|---|---|---|---|---|
| Prima apertura | 215 (stima) | 231 (stima) | 233 | 219 |
| Riapertura | 215 (stima) | 231 (stima) | 233 | 6 |
| Ingresso in Responsabile | non c'era | 213 (stima) | 213 | 52 la prima volta, poi 14 |
| Statistiche | non c'erano | non c'erano | 0 | 0 |
| Aggiornamento senza novità | non c'era | 10 (stima) | 10 | 0,1 |
