# Stato attuale

Ultimo aggiornamento: 2026-12-20

## Progetti
- **Gestionale Calottino 154** — scheda in `progetti/gestionale-calottino-154.md`. Foglio Google con vendite, quote, carichi, cassa e magazzino; modulo vendite creato da uno script Apps Script.

## Decisioni prese
- Questo repository è la fonte unica di verità tra i bot per sapere cosa è stato fatto.
- Il registro è a sola aggiunta; lo stato si modifica solo per decisioni cambiate.
- Gestionale Calottino 154: si lavora solo sul Foglio Google. Progetto separato dal Calottino Avionici.
- ChatGPT ha verificato lettura e scrittura del registro. Annotare in LOG.md ogni modifica utile al coordinamento.
- App vendite 154 scrive le note «da app» e legge il catalogo dal foglio Prodotti (foto colonna X, categoria Y, ordine Z). Foto solo leggere (200 px, ~5 KB) dalla cartella Drive "Foto app (piccole)".
- Ogni bot aggiorna questo registro dopo ogni modifica a Gestionale, script o app (regola del proprietario, 20/12/2026).

- Quote del Gestionale: da 1 a 12 mensilità a 10 € e iscrizione unica di 30 €. Lo storico al 18/12/2026 è integrato nel Gestionale, con il 2025 già riportato nei saldi 2026.

## Cose aperte
- Scrivere nelle istruzioni personalizzate di ogni bot la regola "leggi prima, scrivi dopo".
- Gestionale: compilare costi prodotti e saldi iniziali.
- Prezzi ancora da inserire per diversi prodotti nuovi (compaiono come "prezzo da inserire" nell'app).
- App: il proprietario deve lanciare una volta `attivaVelocita` dall'editor e autorizzare.
- Vendita di prova (1 patch triangolare, 20/12) da cancellare quando il proprietario lo dice.
