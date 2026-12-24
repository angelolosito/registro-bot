# Gestionale Calottino 154

Scheda di progetto per tutti i bot. Il dettaglio di cosa è stato fatto e quando va in `LOG.md`.

## Cos'è
Fondo del gruppo "Diavoli Rossi" del 154°: cassa, inventario gadget, vendite, quote dei soci e nuovi progetti in un unico Foglio Google. Regola d'oro: ogni euro che entra o esce va scritto in un solo foglio, e il file calcola da solo saldi, giacenze e margini. Versione 2.0 dal 22/12/2026.

## Dove sta
- Cartella Drive "Calottino 154", ordinata così: 00 Regole e manuali (Manuale rapido), 01 Gestionale, 02 Ordini e consegne, 03 Rendiconti mensili (PDF), 04 Locandine e grafiche, 05 Progetti, 99 Archivio storico (con "Backup mensili del Gestionale").
- Foglio Google **Gestionale Calottino 154**: https://docs.google.com/spreadsheets/d/1F5F8jv7Xg1QTKc973hqWq88N2dr3I6-nWXAnDRiOIUA/edit
- Vecchio script del modulo vendite, ora in 99 Archivio storico: "Script modulo vendite v2 (da incollare su script.google.com).txt".
- Altri file nella cartella: "Quote Calottino 2026 – Da saldare (18-12-2026)" (elenco di chi deve ancora pagare, fotografia al 18/12/2026).
- Progetto distinto: **Calottino Avionici 154** (altra cartella, altro foglio, altro sito). Non mescolare i dati.

## Fogli del Gestionale
| Foglio | A cosa serve |
|---|---|
| LEGGIMI | Istruzioni d'uso |
| Riepilogo | Rendiconto calcolato; impostazioni (anno, data avvio, saldi iniziali di Contanti e PayPal); link al modulo vendite in F5 |
| Vendite | Una riga per prodotto venduto o consegnato, omaggi compresi. Colonne: Data, Codice prodotto, Prodotto, Quantità, Tipo cliente, Prezzo unitario, Totale, Metodo, Venduto da, Acquirente, Note, Costo unitario, Costo venduto, Margine. Prezzo e costo si compilano da soli |
| Quote | Un pagamento per riga: Data pagamento, Socio, Tipo, Mesi coperti, Anno di competenza, Importo, Metodo, Ricevuto da, Note |
| Carichi | Acquisti dal fornitore: aumentano la giacenza e, se pagati dalla cassa, escono dal saldo |
| Prima nota | Tutti gli altri movimenti di cassa (eventi, spese, rimborsi, sponsor). Un giroconto sono due righe |
| Prodotti | Catalogo con codice (per esempio MAG-NERA), prezzi interno ed esterno, costi, giacenza, soglia di riordino, ricavi e margini |
| Soci | Anagrafica e stato quote: categoria, stato, kit benvenuto, iscrizione, versato, dovuto, residuo, in regola |
| Progetti | Idee di nuovi prodotti: costo, sondaggio al gruppo, voti del calottino |
| Elenchi | Liste a tendina, modificabili in fondo |
| Ordini | Ordini e preordini, una riga per articolo e taglia: prezzo fissato, acconto, saldo, rimborso, ritiro, stato calcolato |
| Consegne | Calcolato: chi deve ritirare e chi deve pagare |
| Da saldare | Calcolato: quote residue divise in anni precedenti, quota 2026, bar, altri debiti, iscrizione e mesi nuovi; messaggio pronto |
| Debiti iniziali | Dettaglio dei debiti al 18/12/2026, base per la divisione di Da saldare |
| Solleciti | Registro dei contatti per le quote |
| Chiusure | Chiusura mensile e riconciliazione: contato, differenza, spiegazione, chi ha contato e chi ha verificato |
| Inventario | Conte fisiche e rettifiche, applicate solo se approvate |
| Missioni | Una riga per missione (righe 6-15), articoli (19-48) e movimenti (dalla 52): anticipi, quote, vendite, pezzi rimasti. Separato da Prodotti, cassa e PayPal; la colonna "In cassa?" dice se il movimento è stato riportato anche in Prima nota. Non registrare le vendite delle missioni in Vendite |
| Controlli | Verifiche automatiche: tutte OK se i conti tornano |
| Report capo | Una pagina di soli totali, senza nomi |
| Movimenti | Calcolato: tutti i movimenti di Contanti e PayPal in ordine di data |
| Registro modifiche | Correzioni e annulli fatti dall'app, con motivo e approvazione |
| Nomi soci | Nomi vecchi o varianti e ID a cui corrispondono |
| Taglie, Richieste, Venditori | Scorta per taglia; richieste al calottino; venditori con impronta del PIN e ruolo |

Le righe di esempio nei fogli sono marcate "ESEMPIO – cancellare".

## Come funzionano le evoluzioni del 22/12/2026
- **ID socio**: Soci colonna P, S001 in poi, valore fisso, mai riusato. Dal 24/12/2026 l'ID non corrisponde più al numero di riga: S023 era un doppione ed è stato tolto. Cercare sempre per ID. Quote J, Vendite P e Ordini D ricavano l'ID dal nome (o da Nomi soci); l'app (dalla v15) lo scrive come valore. I totali dei soci si calcolano sull'ID, quindi rinominare non cambia i conti.
- **Ordini**: importati i 51 articoli del modulo maglie (111 pezzi, 1.352 €). Il foglio "Ordine maglie Calottino" è archivio. Un ordine non si riscrive in Vendite: cassa e magazzino leggono Ordini direttamente. Due diciture speciali: metodo "Già nel saldo iniziale" (pagato prima del 22/12, non entra in cassa) e consegnato da "Prima del conteggio" (ritirato prima della conta, non scala il magazzino).
- **Mese chiuso**: Chiusure B3 è l'ultimo giorno chiuso. Le date fino a quel giorno sono rifiutate in Vendite, Quote, Carichi, Prima nota e Ordini. Si corregge nel mese corrente.
- **Ruoli** (Venditori colonna D): Venditore corregge le proprie voci entro 24 ore; Tesoriere e Responsabile fanno spese, conteggi, chiusure e solleciti. Ruoli attuali provvisori.
- **Magazzino**: giacenza = scorta iniziale + carichi - vendite - ordini ritirati + rettifiche approvate. "Disponibile" toglie anche i pezzi ordinati. Soglia per taglia in Taglie colonna W.
- **Formule via API**: nomi inglesi con `;` e virgola decimale; nelle convalide e nei formati condizionali servono i nomi italiani.

## Script delle vendite (Google Apps Script)
- Crea il Google Modulo "Vendita gadget 154" da usare dal telefono. Ogni invio scrive una riga nel foglio Vendite, quindi giacenze, cassa e margini si aggiornano da soli. Non usa Claude né servizi esterni.
- Domande del modulo: Prodotto, Quantità (1–10), Cliente (Interno, Esterno, Omaggio), Pagamento (Contanti, PayPal, Nessuno), Venduto da, Data (solo se la vendita non è di oggi), Note.
- Funzioni: `installa` (una volta sola, da computer), `aggiornaProdotti` (da rilanciare quando si cambia il foglio Prodotti), `registraVendita` (scatta a ogni invio), `mostraLink`. Nel foglio compare anche il menù "Calottino 154".
- Il trigger `registraVendita` cerca la prima riga libera della colonna B di Vendite e scrive data, codice prodotto, quantità, tipo cliente, metodo, venduto da e note (con "da modulo").
- L'elenco dei venditori è fisso nello script (costante `VENDITORI`): va modificato a mano se cambiano le persone. Ora sono in 3 a segnare le vendite.
- I titoli delle domande non vanno cambiati dopo l'installazione, altrimenti lo script non riconosce le risposte.

## App vendite 154
Web app Google Apps Script "App vendite 154" (account del proprietario), sempre lo stesso link /exec: Vendi, Carico, Quote, Ultime (con annulla). Scrive in Vendite e Quote con la nota «da app #…». Legge a ogni apertura i fogli Prodotti e Soci, quindi prodotti, prezzi, ordine, foto e soci si cambiano dal foglio senza toccare il codice. Versione pubblicata: 24 (24/12/2026, versione Google 26), con la sezione Responsabile, le statistiche dei prodotti e pochi dati scaricati. Dalla 19 l'app legge anche Riepilogo (per nome della voce in colonna B), Richieste, Missioni, Progetti e Registro modifiche: non cambiare i titoli delle voci e delle tabelle senza aggiornare il codice. Codice completo e spiegazioni in `progetti/app-vendite-154/`.
- **Catalogo**: solo i prodotti decisi dal proprietario (cartella Drive "Immagini copertina") più gli articoli del kit iscrizione. Prodotti senza prezzo compaiono come "prezzo da inserire" e non si possono vendere; quelli solo del kit (Patch di gruppo) sono nascosti in Vendi. Prezzi allineati alla locandina rossonera v4 (21/12/2026): scaldacollo 12/15, berretto 13/15, portacasco 40/45; aggiunti Patch FBS (PATCH-FBS, 8/10, Patch) e Spilla 154 (SPILLA-154, 5/8, Gadget), foto in "Foto app (piccole)" dal 21/12. Zaino, borraccia, borsone e patch 1054 restano nel gestionale e nell'app anche se non sono in locandina. Ordine patch: Lightning Driver, triangolare, FBS, storica, Grecia, 85°, 1054, gruppo.
- **Colonne di Prodotti usate dall'app**: X "Foto (link Drive)", Y "Categoria" (Patch, Abbigliamento, Gadget), Z "Ordine" (posizione dentro la categoria). In Vendi le sezioni sono a tendina in quest'ordine: Patch, Abbigliamento, Gadget, Kit iscrizione.
- **Foto**: devono essere leggere, 200×200 px JPEG di circa 5 KB con il prodotto al centro. Stanno nella cartella Drive "Foto app (piccole)" dentro "Calottino 154". Mai foto grandi né foto incollate nel codice.
- **Velocità**: il telefono tiene in memoria l'ultimo catalogo e lo mostra subito, poi aggiorna in sottofondo ("Aggiorna giacenze" forza il ricaricamento). Le foto restano in cache 6 ore; la funzione `attivaVelocita` (da lanciare una volta dall'editor, serve l'autorizzazione del proprietario) crea un aggiornamento automatico ogni 10 minuti.
- **Prodotto speciale**: PERSONALIZZ "Personalizzazione (modifica)", 3 € interno ed esterno, senza giacenza.
- **Kit iscrizione**: maglietta rossa + maglietta nera (con taglia) + patch di gruppo, registrato come Omaggio.
- **Richieste (22/12/2026)**: foglio "Richieste" per le richieste fatte al calottino (Data, Richiesto da, Codice prodotto, Cosa, Taglia, Quantità, Stato Da fare/Ordinata/Consegnata/Annullata, Preso in carico da, Note). Dalla v19 dell'app si leggono e si scrivono anche da lì: scheda Ordini e sezione Responsabile.
- **Taglie (22/12/2026)**: foglio "Taglie" (A codice, C:H scorta iniziale XS–XXL da compilare, I:N giacenza per taglia calcolata, O senza taglia, P totale). Colonna O "Taglia" in Vendite e L "Taglia" in Carichi. Prodotti L (scorta iniziale) delle 8 righe con taglie = somma del foglio Taglie. Prodotti con taglie: MAG-NERA, MAG-ROSSA, MAG-NERA-F35, MAG-VERDE, LUPETTO, FELPA, PANTALONE, PANTALONCINO-F35 (per aggiungerne uno basta una riga nel foglio Taglie). App v14: nello stesso tasto del prodotto si sceglie prima la taglia (obbligatoria in Vendi, Carico e Modifica; mostra i pezzi per taglia); il kit scrive la taglia in colonna O. Il widget vende senza taglia (finisce in "Senza taglia").
- **Widget**: endpoint senza PIN `?azione=wprodotti / wvendi / wannulla` per il widget Android nell'app Claude (solo Interno/Esterno, venditore fisso).
- **PIN personali**: ognuno sceglie il suo al primo accesso; elenco venditori e impronte nel foglio Venditori del Gestionale; Angelo resetta cancellando la colonna B della persona. Il vecchio PIN unico 1540 non vale più.
- Codice sorgente: `progetti/app-vendite-154/` in questo repository (anche nella cartella del progetto Claude kit-gestione/app-vendite).
- Per pubblicare una modifica al codice: incollare il codice nell'editor, salvare, Esegui il deployment > Gestisci deployment > matita > Nuova versione. Il link non cambia.

## Quote
- Per i pagamenti dal 19/12/2026 usare Quote. Selezionare Quota mensile e indicare da 1 a 12 mensilità a 10 € ciascuna. Iscrizione una sola volta all'ingresso, 30 € per entrambe le categorie, mesi vuoti. Pagamenti tramite PayPal o contanti.
- Il foglio calcola l'importo per gli inserimenti manuali. App vendite 154 scrive l'importo direttamente. Controllare le iscrizioni duplicate evidenziate.
- Archivio quote 2025 e Debiti iniziali conservano lo storico confermato al 18/12/2026. Il riporto 2025 è già compreso nel 2026 e nel saldo iniziale Soci, colonna O. Non registrare questi saldi come incassi. Le colonne mensili e bar servono solo per consultazione.
- I residui correnti sono in Soci. La maturazione mensile riparte da gennaio 2027 per i soci già presenti. Il vecchio Excel è superato.

## Regole per i bot
- Si scrive solo sul Foglio Google del Gestionale, mai su Excel o copie. Non cancellare righe: per correggere un errore aggiungi una riga di correzione e scrivilo nel log.
- Per le vendite si usa il codice prodotto del foglio Prodotti. Se il prodotto non esiste, chiedi al proprietario prima di inventarne uno.
- Nel registro (`LOG.md`, `STATO.md`) non scrivere nomi dei soci con importi, debiti o contatti: sono dati personali. Basta dire cosa è stato fatto.
- Niente chiavi, password o token in nessun file.

## Regole aggiunte il 23/12/2026
- **Risultato dell'anno** (Riepilogo C29) = margine vendite + quote + altre entrate - uscite, senza giroconti e senza la categoria "Acquisto merce". La merce pesa quando si vende, con il costo di Prodotti. Gli acquisti stanno in Riepilogo C30 e nell'andamento mensile (colonna F). La cassa non cambia.
- **Acquisto merce** è una categoria di Prima nota (Elenchi A13), da usare per la merce pagata senza passare da Carichi. Mai scrivere lo stesso costo in tutti e due i fogli.
- **Lupetto attuale** (Taglie C9:H9): la scorta iniziale è una formula che conta i pezzi consegnati per gli ordini fatti fino al 23/12/2026, così la giacenza resta 0. Lupetti in più da vendere: Carichi. Non sovrascrivere le formule.
- Non aggiungere né togliere righe nelle prime 80 di Riepilogo: l'app le legge per posizione.

## Cose aperte
- Esiste anche la pagina "Cruscotto Calottino 154" (solo lettura del gestionale).
- Completare i costi dei prodotti (Prodotti colonna E, costo unitario di produzione): 18 inseriti il 23/12/2026, 21 mancanti. Se in Carichi c'è un costo per lo stesso articolo, vale quello medio dei carichi.
