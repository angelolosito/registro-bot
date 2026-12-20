# Gestionale Calottino 154

Scheda di progetto per tutti i bot. Il dettaglio di cosa è stato fatto e quando va in `LOG.md`.

## Cos'è
Fondo del gruppo "Diavoli Rossi" del 154°: cassa, inventario gadget, vendite, quote dei soci e nuovi progetti in un unico Foglio Google. Regola d'oro: ogni euro che entra o esce va scritto in un solo foglio, e il file calcola da solo saldi, giacenze e margini. Versione 1.0, bozza di dicembre 2026.

## Dove sta
- Cartella Drive "Calottino 154".
- Foglio Google **Gestionale Calottino 154**: https://docs.google.com/spreadsheets/d/1F5F8jv7Xg1QTKc973hqWq88N2dr3I6-nWXAnDRiOIUA/edit
- Script del modulo vendite, nella stessa cartella: "Script modulo vendite v2 (da incollare su script.google.com).txt".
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
| Log modulo | Risposte grezze del modulo vendite (create dallo script) |

Le righe di esempio nei fogli sono marcate "ESEMPIO – cancellare".

## Script delle vendite (Google Apps Script)
- Crea il Google Modulo "Vendita gadget 154" da usare dal telefono. Ogni invio scrive una riga nel foglio Vendite, quindi giacenze, cassa e margini si aggiornano da soli. Non usa Claude né servizi esterni.
- Domande del modulo: Prodotto, Quantità (1–10), Cliente (Interno, Esterno, Omaggio), Pagamento (Contanti, PayPal, Nessuno), Venduto da, Data (solo se la vendita non è di oggi), Note.
- Funzioni: `installa` (una volta sola, da computer), `aggiornaProdotti` (da rilanciare quando si cambia il foglio Prodotti), `registraVendita` (scatta a ogni invio), `mostraLink`. Nel foglio compare anche il menù "Calottino 154".
- Il trigger `registraVendita` cerca la prima riga libera della colonna B di Vendite e scrive data, codice prodotto, quantità, tipo cliente, metodo, venduto da e note (con "da modulo").
- L'elenco dei venditori è fisso nello script (costante `VENDITORI`): va modificato a mano se cambiano le persone. Ora sono in 3 a segnare le vendite.
- I titoli delle domande non vanno cambiati dopo l'installazione, altrimenti lo script non riconosce le risposte.

## App vendite 154
Il progetto Google Apps Script “App vendite 154” scrive le note «da app #…» in Vendite. La funzione `prodotti154_` legge il catalogo da Prodotti a ogni caricamento. Per nuovi articoli, prezzi e scorte basta aggiornare il foglio. Senza foto dedicata, l'app usa un'icona predefinita. Il kit iscrizione è configurato separatamente.

## Quote
10 € al mese, con pagamento mensile, trimestrale, semestrale o annuale. I pagamenti arrivano sulla colletta PayPal "Calottino 3" o in contanti.
- **Storico fino al 18/12/2026**: Foglio Google "QUOTE CALOTTINO 2026" (schede 2025 e 2026, una colonna per mese, più quota annuale, quote bar, altri debiti, totale da saldare, kit iscrizione). Il debito al 18/12/2026 di ogni socio è stato portato nel foglio Soci.
- **Dal 19/12/2026**: i nuovi pagamenti si registrano nel foglio Quote del Gestionale; il foglio Soci calcola il dovuto (debito al 18/12 più 10 € al mese da gennaio 2027) e il residuo. Il foglio Quote può quindi essere vuoto o quasi finché non arrivano pagamenti nuovi: non è un errore.
- Il vecchio Excel "QUOTE CALOTTINO 2026" è superato.

## Regole per i bot
- Si scrive solo sul Foglio Google del Gestionale, mai su Excel o copie. Non cancellare righe: per correggere un errore aggiungi una riga di correzione e scrivilo nel log.
- Per le vendite si usa il codice prodotto del foglio Prodotti. Se il prodotto non esiste, chiedi al proprietario prima di inventarne uno.
- Nel registro (`LOG.md`, `STATO.md`) non scrivere nomi dei soci con importi, debiti o contatti: sono dati personali. Basta dire cosa è stato fatto.
- Niente chiavi, password o token in nessun file.

## Cose aperte
- Esiste anche la pagina "Cruscotto Calottino 154" (solo lettura del gestionale).
- Compilare i costi dei prodotti (celle gialle vuote nel foglio Prodotti) e i saldi iniziali di Contanti e PayPal nel Riepilogo.
