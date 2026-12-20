# Calottino Avionici 154

Scheda di progetto per tutti i bot. Aggiornala quando cambia qualcosa di strutturale; il dettaglio di cosa è stato fatto e quando va in `LOG.md`.

## Cos'è
Gestione del calottino della categoria avionici del 154: quote dei soci, vendite di patch, spese, cassa e magazzino. I soci sono anche gli "investitori" a cui si presenta l'andamento. A dicembre 2026 i soci sono 17.

## Fonte unica dei dati
Foglio Google **Calottino Avionici – Gestione**, nella cartella Drive "Calottino Avionici".
https://docs.google.com/spreadsheets/d/1-ch7xASWBDw6jYwldzQ-wLCqknyzoGAPvJZdrqe9oIQ/edit

- È condiviso "chiunque abbia il link: lettore", così il sito lo può leggere.
- L'Excel è stato abbandonato (dicembre 2026). Non reintrodurlo e non tenere dati paralleli altrove.
- Ogni movimento (acquisto di patch, quota versata, spesa) si registra solo sul Foglio Google.

## Sito pubblico (dashboard)
- Indirizzo: https://angelolosito.github.io/calottino-avionici-154/
- Repository: https://github.com/angelolosito/calottino-avionici-154 (pubblico)
- Sola lettura. `docs/sheets-data.js` scarica i fogli in CSV a ogni apertura e ricalcola riepiloghi, cassa e magazzino. Una modifica al foglio compare ricaricando la pagina, senza commit.
- Se Google non risponde, il sito mostra l'ultimo aggiornamento salvato nel browser.
- `docs/statuto.json` contiene lo statuto e i titoli della pagina. In `originali/` ci sono la foto originale della patch e lo statuto in Word.
- Un push su `main` che tocca `docs/` pubblica il sito (workflow "Pubblica sito", GitHub Pages).
- Dopo una modifica a `app.js`, `sheets-data.js` o `styles.css`, aggiornare il parametro `?v=` in `docs/index.html`, altrimenti i browser mostrano la versione vecchia.
- Il sito è nato con Codex; da dicembre 2026 anche Claude può pubblicare le modifiche (GitHub collegato).
- Ultima modifica nota al sito: grafico cassa con il minimo nella didascalia.

## Come si registrano i movimenti
Il proprietario scrive un messaggio a un bot, per esempio "Losito ha acquistato 2 patch a 10 euro". Il bot lo registra sul Foglio Google. In Claude esiste la skill `calottino-avionici` per questo. Un bot senza accesso al foglio non inventa i dati: lo scrive nel log e lo dice al proprietario.

## Decisioni prese
- Lavorare solo sul Foglio Google, niente Excel.
- Calottino Avionici e "Gestionale Calottino 154" sono due progetti distinti, in cartelle separate. Non mescolare i dati.
- I dati delle singole persone (quote, acquisti) restano visibili sul sito pubblico: scelta consapevole del proprietario, è una cosa interna tra colleghi.

## Progetti collegati (separati)
- **Gestionale Calottino 154**: quote del gruppo (10 € al mese, pagabili per trimestre, semestre o anno), ordini di magliette verdi e lupetti con Google Moduli e Fogli Google. In 3 segnano le vendite. Valutare se portarci lo stesso sistema del Calottino Avionici.
- **Bar degli avionici**: caffè e snack per circa 37 persone, pagamento a fine mese. Si vuole una simil-app sempre collegata a un Foglio Google, sullo stesso modello del Calottino Avionici.
- **Grafiche**: locandine e patch del 154° Avionics TLP e del 102° Gruppo Volo, usate per vendere le patch.

## Cose aperte
- Decidere se estendere il sistema al Gestionale Calottino 154.
- Costruire la simil-app del bar sul modello del Calottino Avionici.

## Regole per i bot su questo progetto
- Niente chiavi, password o token nel repository o nel foglio.
- Non cancellare righe del foglio: se un movimento è sbagliato, aggiungi una riga di correzione e scrivilo nel log.
- Dopo ogni intervento su sito o foglio, aggiungi una voce a `LOG.md`.
