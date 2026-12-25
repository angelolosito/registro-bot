# Bar Avionici (Bar AVIO)

Scheda di progetto per tutti i bot. Il dettaglio di cosa è stato fatto e quando va in `LOG.md`.

## Cos'è
Bar del reparto avionici (circa 37 persone, caffè e snack): credito prepagato, consumi registrati dal telefono, rendiconto mensile e scorte. La cassa del bar è separata da quella del Calottino 154.

## Dove sta
- Repo codice e documenti: `angelolosito/bar-avionici` (privata). Dentro: `README.md` (regole e struttura del Foglio), `DIARIO.md` (una riga per modifica, la più recente in alto), `docs/ISTRUZIONI.md` (installazione in circa 5 minuti), `apps-script/` (`Codice.gs`, `Index.html`, `appsscript.json`), `img/` (banner con le mascotte).
- Foglio Google **Bar Avionici**: unica fonte dei dati. Il riferimento al Foglio sta nel README della repo privata `bar-avionici`; non copiarlo in questo registro.
- App web Google Apps Script collegata al Foglio: ognuno entra con nome e PIN di 4 cifre e vede solo il proprio saldo; area responsabile con PIN separato; area spesa in sola lettura (magazzino e cassa) per il secondo responsabile, con PIN proprio (funziona anche il PIN amministratore). Stato: app pubblicata in versione 7 il 25/12/2026 (app veloce: schermate dalla memoria del telefono, caffè registrato al tocco con coda sicura e salvataggio nel Foglio in sottofondo, niente doppioni grazie a un codice per registrazione). Prima: versione 6 il 21/12/2026 (stesso deployment, link invariato): categoria Accessori bar, spese per categoria e solo capsule nell'area spesa, PIN amministratore e area spesa nascosti con pallini, repo allineato al codice live inclusa la favicon della versione 5. Il 21/12 registrati anche gli scontrini del 18/12 e il budget iniziale (153,50 € totali, cassa quadrata a 5,50 €), cancellati i consumi di prova (saldi a 0) e adeguati snack solo in euro e consumabili non ripartiti sul caffè.
- Chat Muse dedicata: **Bar AVIO** (dal 20/12/2026).

## Regole del bar (dal README della repo bar)
- Prezzi di partenza: caffè 0,25 € (0,20 € solo se la capsula costa 0,13 € o meno), snack 0,50 €, snack premium 1,00 €. I prezzi cambiano solo a inizio mese.
- Credito prepagato, ricarica minima 10 € (contanti, Satispay o PayPal amici).
- Chi è in negativo salda entro il 10 del mese successivo; sopra i 10 € di debito il bar viene sospeso.
- Quantità da 0 a 100 per registrazione; chi offre segna tutto a suo nome (campo "Offerti a" facoltativo).
- Le capsule si registrano in pezzi con il costo totale (costo medio ponderato). Gli snack non si contano a pezzi: solo spesa in euro, senza riga in Magazzino (decisione 21/12/2026). Bicchierini, zucchero, palette e simili in categoria "Materiale di consumo", per ora non ripartiti sul costo del caffè finché il caffè è offerto; gli oggetti duraturi in categoria "Accessori bar".

## Struttura
Foglio in italiano (locale it_IT, Europe/Rome): le formule usano il punto e virgola. Schede: Impostazioni (parametri e intervalli denominati), Persone (nome, attivo, PIN cifrato, attivazione + formule di saldo/stato), Consumi (registrazioni app con prezzi storici e ID), Movimenti (ricariche), Acquisti (costo unitario in formula), Magazzino (teorico, soglie, conteggio fisico), Riepilogo (mese corrente per persona), Rendiconto (12 mesi, situazione di oggi, riquadro guadagno/perdita e costo reale del caffè).

App (`apps-script/`): `Codice.gs` espone login con PIN (hash SHA-256 con sale nelle Script Properties, blocco dopo 5 tentativi errati), stato personale, registrazione (risposta leggera {id, importo, ora}: l'app aggiorna subito il saldo e rilegge lo stato in sottofondo) e annullamento consumi, area responsabile (ricariche, acquisti, dati) e area spesa (`apiSpesaLogin`, `apiSpesaDati`, `apiSpesaLogout`: magazzino con soglie, cassa dal Rendiconto e spese per categoria da Acquisti). Categorie acquisti: Capsule caffè, Snack, Snack premium, Materiale di consumo, Accessori bar, Altro. Snack non contati a pezzi (solo euro); consumabili non ripartiti sul caffè finché è offerto (decisioni 21/12/2026). `Index.html` è l'interfaccia per telefono. Il banner in testata viene dal file HTML `Sfondo` del progetto live o dall'URL in `SFONDO_URL`.

## Regole per i bot
- Leggi prima: questo registro (`STATO.md`, ultime voci di `LOG.md`, questa scheda) e nella repo bar `README.md` e `AGENTS.md`.
- Dopo ogni modifica: commit nella repo toccata, riga in cima a `DIARIO.md` nella repo bar e voce in `LOG.md` di questo registro; `STATO.md` solo se cambia una decisione o si chiude una cosa aperta.
- Non scrivere mai nelle repo PIN, hash, sale, token, il link dell'app web né dati personali dei colleghi (nomi reali, saldi, esportazioni del Foglio).
- Non sovrascrivere le colonne con formule (Persone E:I, Consumi G, Acquisti G, Magazzino, Riepilogo, Rendiconto).
- Il responsabile non vuole fare niente a mano: automatizza con formule o con l'app, lasciando a lui solo i passaggi che Google richiede (autorizzazioni, nuovo deployment).
- Dopo una modifica a `apps-script/`: incollare in editor Apps Script e pubblicare come nuova versione dello stesso deployment (il link resta uguale).
- Prima di modificare la logica dei PIN o dei saldi: controllare `stato_()`, `apiLogin()` e `apiRegistra()` in `Codice.gs`.

## Promemoria pagamenti (decisione 20/12/2026: fase 0 scelta, attuazione rimandata)
**Aggiornamento 25/12/2026:** il proprietario ha scelto SMS automatici dal suo telefono Android, solo a chi deve saldare, con importo nel testo. Vedi README e `docs/SMS.md` della repo bar. Quanto segue resta come storico.

Obiettivo: ricordare a chi è "Da saldare" o "Sospeso" di pagare entro il giorno `GIORNO_SALDO`, senza esporre i debiti ad altri. Il proprietario ha scelto la fase 0 ma ha rimandato l'attuazione ("per il momento lasciamo tutto così", 20/12/2026): si implementa solo su sua richiesta.

- **Fase 0, nessuna approvazione esterna (consigliata ora):** in area responsabile, elenco debitori (già disponibile da `apiAdminDati`) con pulsante WhatsApp `wa.me` a testo precompilato e pulsante copia testo: invia Angelo a mano dal suo numero, un tap per persona. In più, email automatica solo ad Angelo il 1° e il 9 del mese con l'elenco debitori (MailApp; quota account consumer 100 destinatari/giorno, ampiamente sufficiente). Telefoni in una nuova colonna Persone J e consenso in colonna K: solo nel Foglio, mai in repo. `persone_()` legge A:I, quindi J:K non disturbano le formule.
- **Fase 1, solo con approvazione e opt-in:** WhatsApp Business Platform con template utility approvato da Meta. Fuori dalla finestra di 24 ore servono template approvato e opt-in del destinatario. Costo Italia €0,0248 per messaggio utility consegnato (listino Meta in vigore da ottobre 2026): anche scrivendo a tutti e 37 due volte al mese sarebbero circa €1,84, in pratica si scrive solo ai debitori. Richiede account Meta Business verificato, numero dedicato e token nelle Script Properties (mai in repo). Invii il 1° e il 9 solo a "Da saldare"/"Sospeso" con consenso, stop appena il pagamento è registrato, registro degli invii nel Foglio per evitare doppioni.
- **Da evitare:** bot WhatsApp Web non ufficiali o invii massivi automatici dal numero personale (rischio blocco del numero), messaggi di gruppo con debiti (privacy), importo nel testo WhatsApp (il dettaglio resta in app, dopo il PIN).
- Testo tipo: "Ciao [nome], promemoria Bar Avionici: hai un saldo da saldare entro il [giorno]. Trovi il dettaglio nell'app del bar. Grazie!"

## Cose aperte
- Automazioni: README e DIARIO della repo bar dicono programmati il rendiconto mensile (1° verso le 8:40) e il controllo scorte (lunedì verso le 8:40), ma in `Codice.gs` in repo non compaiono funzioni di trigger o di invio. Verificare nel progetto Apps Script live quali trigger esistono e quali funzioni chiamano; se le funzioni vivono solo nel live, versionarle in repo.
- File HTML `Sfondo` (banner) presente nel progetto live secondo il README, non nella cartella `apps-script/` in repo: il codice lo tollera (`sfondoInterno_` con try/catch) e `SFONDO_URL` può sostituirlo. Decidere se versionarlo o lasciare `img/banner.webp` + `SFONDO_URL`.
- Nomi veri: inseriti nel Foglio (verifica Muse in sola lettura aggregata: 37 nomi attivi, nessun duplicato, 3 PIN personali attivati al 21/12 sera; consumi di prova cancellati, saldi a 0, cassa 5,50 €, capsule in magazzino 0 con soglia 250). Da confermare: PIN amministratore e PIN area spesa impostati dai menu. Promemoria pagamenti: fase 0 scelta, attuazione rimandata su richiesta del proprietario; fase 1 WhatsApp Business solo con approvazione e opt-in.
