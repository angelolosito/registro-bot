# Stato attuale

Ultimo aggiornamento: 2026-12-22

## Progetti
- **Gestionale Calottino 154** — scheda in `progetti/gestionale-calottino-154.md`. Foglio Google con vendite, quote, carichi, cassa e magazzino; modulo vendite creato da uno script Apps Script.
- **Bar Avionici (Bar AVIO)** — scheda in `progetti/bar-avionici.md`. Bar del reparto avionici: Foglio Google + app web Apps Script, codice nella repo privata `angelolosito/bar-avionici`. Cassa separata dal Calottino 154.

## Decisioni prese
- Questo repository è la fonte unica di verità tra i bot per sapere cosa è stato fatto.
- Il registro è a sola aggiunta; lo stato si modifica solo per decisioni cambiate.
- Gestionale Calottino 154: si lavora solo sul Foglio Google. Progetto separato dal Calottino Avionici.
- ChatGPT ha verificato lettura e scrittura del registro. Annotare in LOG.md ogni modifica utile al coordinamento.
- App vendite 154 scrive le note «da app» e legge il catalogo dal foglio Prodotti (foto colonna X, categoria Y, ordine Z). Foto solo leggere (200 px, ~5 KB) dalla cartella Drive "Foto app (piccole)".
- Ogni bot aggiorna questo registro dopo ogni modifica a Gestionale, script o app (regola del proprietario, 20/12/2026).
- Bar AVIO: chat Muse dedicata "Bar AVIO" (20/12/2026). Codice e documenti nella repo `bar-avionici`; coordinamento tra bot in questo registro (leggi prima, scrivi dopo). Ogni modifica va scritta su GitHub: commit nella repo toccata + voce in `LOG.md`.
- Bar AVIO: autorizzazione permanente del proprietario (20/12/2026, chat Bar AVIO): Muse è sempre autorizzato a scrivere su GitHub per il Bar (commit e push in `bar-avionici` e in questo registro) senza chiedere autorizzazioni in chat. Restano fuori azioni distruttive (cancellazioni) e scritture fuori dal perimetro Bar.

- Gestionale 2.0 (22/12/2026): soci con ID fisso, ordini dentro il Gestionale (foglio Ordini; il vecchio "Ordine maglie" è archivio, non aggiornarlo), chiusura mensile, inventario con approvazione, controlli automatici, report capo senza nomi. Regole tecniche nella scheda di progetto. Prima di scrivere: niente date in mesi chiusi, niente ordini riscritti in Vendite, mai cambiare gli ID.
- Quote del Gestionale: da 1 a 12 mensilità a 10 € e iscrizione unica di 30 €. Lo storico al 18/12/2026 è integrato nel Gestionale, con il 2025 già riportato nei saldi 2026.

## Cose aperte
- Scrivere nelle istruzioni personalizzate di ogni bot la regola "leggi prima, scrivi dopo".
- Gestionale: costi di produzione inseriti il 23/12 per 18 articoli (Prodotti, colonna E). Mancano per 21: magliette nera, rossa, nera F-35 e verde, pantalone, pantaloncino, cappellino, coin, portacasco, litografie, telo, sticker, penna, occhiali, spilla, borsone, borraccia, zaino. I costi non vanno mai nella pagina pubblica.
- Riepilogo, Risultato dell'anno: dal 23/12 la merce pesa quando si vende, non quando si compra. Gli acquisti di merce in Prima nota vanno con la categoria "Acquisto merce". Il totale è segnato PARZIALE finché mancano costi. Criterio provvisorio scelto da Claude: il proprietario può cambiarlo.
- Magazzino contato il 22/12 e, per patch Grecia, felpa, maglietta nera F-35 e sticker, il 23/12 sera. Mancano ancora maglietta verde, coin, patch di gruppo, storica, 1054, zaino. Lupetto attuale: 0 pezzi liberi, sono tutti per chi li ha ordinati (proprietario, 23/12). Gli ordini sono 13 personalizzati, il riordine ne ha 11: da chiarire.
- Saldo PayPal: Riepilogo C17 deve sempre combaciare con la colletta "Calottino 3" (impostato il 22/12: 4.912,20 €). Ogni versamento nella colletta va registrato; le vendite pagate prima del 22/12 sera sono già nel saldo iniziale. Saldo iniziale Contanti: 0 per il momento (decisione del proprietario). La cifra della colletta è al netto dei prelievi. Letta il 23/12 sera: 2.569,20 €, uguale al calcolato: differenza 0, chiusa con il proprietario. Il 24/12 registrati 50 € di entrate e 10 € di uscite su PayPal: il calcolato è 2.609,20 €, la colletta è ancora da rileggere. Saldo iniziale PayPal ora 4.477,20 €: chi inserisce in Quote un versamento anteriore alla lettura del 22/12 sera deve toglierlo da lì.
- Ordini pagati a novembre: segnati con metodo "Già nel saldo iniziale" e senza data, così la cassa non li conta due volte. Restano 535 € da incassare (23/12 sera). I portacasco chiesti e non ancora disponibili vanno in Richieste, non in Ordini.
- Quote: se il metodo di pagamento non è indicato, è PayPal (regola del proprietario, 22/12/2026).
- Prezzi in standby (decisione proprietario 21/12): zaino, borraccia, borsone.
- Patch Red Air (15/15 €) e Patch 5000 ore (8/10 €): mancano le foto (le manda il proprietario). Lupetto vecchio modello (LUPETTO-OLD): 18/25 € come il Lupetto (confermato), manca la foto. Sticker 154 (STICKER-154, nuovo dal 23/12): 2 € interni ed esterni, foto da ricevere.
- App v24 **online** dal 24/12/2026 10:01 (versione Google 26, stesso link): toglie un difetto nato con la v21, per cui dopo aver aperto la scheda ordini di un socio ogni tocco nell'app valeva come "Incassa e consegna". Gli id del guscio (`gu`, `app154`) non vanno mai usati nell'app.
- App v23 (24/12/2026 09:55, versione Google 25): il server rifiuta ritiri e incassi di ordini senza conferma e gli invii più vecchi di una correzione.
- App v22 (24/12/2026 09:41, versione Google 24): ritiro e incasso di un ordine chiedono conferma.
- Dalla v21: riapertura da 233 a 6 KB, foto e codice restano sul telefono. Per il proprietario fluidità e pochi dati vengono prima di tutto.
- Dalla v20: scheda Statistiche con prodotti più venduti, utile e margine per pezzo.
- Dalla v19: pagina pubblica con pulsante Admin, sezioni Vendite e Responsabile, richieste dirette da Ordini. Dettagli in `progetti/app-vendite-154/LEGGIMI.md`.
- Dalla v18: in Ordini si legge "Pagato" o "Da pagare X €" per ogni socio e articolo, anche se ritirato. Dalla v17: il link apre la pagina pubblica con le scorte (niente prezzi), area privata in fondo; primo accesso solo con codice dato dal responsabile; widget senza PIN spento; locandina rimandata. Dalla v16: carrello con un solo pagamento, scheda socio unica (iscrizione, mesi, kit, regali), mesi dovuti chiesti al nuovo socio, salvataggi in sottofondo. Dalla v15: ordini, chiusure, solleciti e ruoli anche dal telefono. Copia mensile del Gestionale attiva, il primo del mese alle 5. Da provare al primo uso: rendiconto PDF.
- Missioni: foglio dedicato nel Gestionale (dal 23/12/2026), separato da magazzino, cassa e app. Prima missione: TLP. Da confermare se i 243 € comprendono la restituzione dei 400 € di anticipo, e con che metodo arrivano. I soldi delle vendite di missione si scrivono anche in Prima nota (evento "Missione TLP"). Le vendite si aggiungono nei movimenti man mano che il proprietario le comunica.
- Decisioni attese dal proprietario: soglia 50 €, chi è tesoriere e chi responsabile, testo dei solleciti, dati per reparto nel report capo, copia di sicurezza fuori da Drive, come sono stati consegnati gli ordini già pagati, un ordine con nota sulla consegna.
- Bar AVIO: verificare nel progetto Apps Script live i trigger delle automazioni (rendiconto 1° del mese, controllo scorte lunedì) e le funzioni chiamate — in `Codice.gs` in repo non compaiono funzioni trigger/invio; nomi veri inseriti nel Foglio (37 attivi, verificati 20/12 sera), restano PIN amministratore/area spesa da confermare; promemoria pagamenti fase 0 scelta ma attuazione rimandata dal proprietario (si parte solo su sua richiesta; fase 1 WhatsApp Business solo con approvazione e opt-in); app versione 6 pubblicata il 21/12; decidere il versionamento del file Sfondo.
