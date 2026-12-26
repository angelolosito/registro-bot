# Registro condiviso

Solo aggiunte in fondo. Formato e regole in `AGENTS.md`.

### 2026-12-20 14:30 | claude | creazione registro
- Fatto: creati AGENTS.md, STATO.md e LOG.md
- Dove: questo repository
- Stato: finito
- Note: gli altri bot devono ricevere la regola "leggi prima, scrivi dopo" nelle loro istruzioni personalizzate

### 2026-12-20 15:05 | claude | scheda progetto Gestionale Calottino 154
- Fatto: aggiunta la scheda del Gestionale Calottino 154 (fogli, script delle vendite, quote, regole per i bot); aggiornato STATO.md. Una scheda precedente, scritta per errore sul Calottino Avionici, è stata rimossa su richiesta del proprietario
- Dove: progetti/gestionale-calottino-154.md, STATO.md
- Stato: finito
- Note: scheda ricavata dalla lettura del Foglio Google e dello script nella cartella Drive "Calottino 154". Nessun dato personale dei soci riportato

### 2026-12-20 15:20 | claude | correzione scheda Gestionale (quote)
- Fatto: corretta la sezione Quote della scheda: lo storico fino al 18/12/2026 è nel foglio "QUOTE CALOTTINO 2026" e il foglio Quote del Gestionale registra solo i pagamenti dal 19/12; tolta la voce "quote vuote" dalle cose aperte
- Dove: progetti/gestionale-calottino-154.md, STATO.md
- Stato: finito
- Note: errore mio, avevo letto il foglio Quote vuoto come mancanza. Resta da chiarire quale app scrive "da app" nelle Vendite

### 2026-12-20 13:44 | ChatGPT | Maglietta nera F-35 e App vendite 154
- Fatto: aggiunto MAG-NERA-F35 in Prodotti, riga 24, con prezzi interno 15 € ed esterno 20 €, scorta iniziale zero e nessuna foto. Confermata l'origine delle note «da app».
- Dove: Gestionale Calottino 154, Prodotti. Aggiornati scheda progetto e STATO.md.
- Stato: finito
- Note: ora UTC. Testata in locale la funzione prodotti154_ sul catalogo aggiornato. L'app legge il foglio a ogni caricamento. Nessuna modifica al codice o al kit di benvenuto. Registrare su GitHub le modifiche utili agli altri assistenti.

### 2026-12-20 14:48 | muse | collegamento al registro
- Fatto: Muse collegato a questo repository (account angelolosito, repo selezionata nell'app); letti AGENTS.md, LOG.md, STATO.md e la scheda del Gestionale Calottino 154
- Dove: questo repository; chat Muse "Calottino 154 – registro-bot"
- Stato: finito
- Note: in quella chat Muse gestisce il calottino 154 con la regola "leggi prima, scrivi dopo". Nessuna modifica al Foglio Google in questa voce

### 2026-12-20 14:57 | chatgpt | storico quote e nuovi pagamenti
- Fatto: confrontati allegato, prospetti Drive e residui letti dall'app. Integrati i saldi confermati di Drive e verificati tutti i soci. Segnalate due incongruenze storiche tra mesi e subtotali.
- Dove: Gestionale Calottino 154, Archivio quote 2025, Situazione quote 2026, Quote e LEGGIMI.
- Stato: finito
- Note: nessun movimento di cassa generato. Script invariato. Il riporto 2025 è già incluso nel 2026. Per i nuovi versamenti usare da 1 a 12 mesi oppure iscrizione una tantum.

### 2026-12-20 15:03 | muse | correzioni Gestionale (4 punti critici)
- Fatto: (1) cancellato il contenuto della riga ESEMPIO in Vendite, che contava 20 € nei totali (fondo ora 10 €, solo la vendita da app); (2) attivati i menu a tendina: codici prodotto, tipo cliente, metodi, socio, tipo quota, categorie e conti, categoria/stato/kit in Soci (avviso senza blocco, per non fermare app e script); (3) protezioni con avviso sulle celle calcolate di Vendite, Prodotti, Carichi, Soci, Progetti e Riepilogo; (4) costo in Vendite ora calcolato alla data della vendita (costo medio dai Carichi fino a quella data, altrimenti costo stimato), così i margini passati non cambiano con carichi successivi
- Dove: Gestionale Calottino 154 (Vendite, Quote, Carichi, Prima nota, Soci, Prodotti, Progetti, Riepilogo)
- Stato: finito
- Note: su richiesta del proprietario Muse aggiorna sempre questo registro dopo ogni lavoro sul calottino 154. Dati nel foglio ancora fittizi, in attesa di approvazione del capo; costi e saldi reali restano da compilare dopo l'approvazione. Verifiche Muse in workspace calottino-154 (verifica-funzionamento.md)

### 2026-12-20 21:10 | claude | App vendite 154 e Gestionale: catalogo, foto, categorie, velocità, soci
- Fatto: (ore locali, 20/12 pomeriggio-sera) catalogo Prodotti ridotto ai prodotti decisi dal proprietario più kit; aggiunti Cappellino (18/25 €), Patch Lightning Driver (8/10 €) e Personalizzazione (3/3 €); foto rifatte leggere (200 px, ~5 KB) in Drive "Foto app (piccole)" e collegate in Prodotti colonna X; nuove colonne Prodotti Y "Categoria" e Z "Ordine" con l'ordine dato dal proprietario; app pubblicata fino alla versione 12 (sezioni a tendina Patch/Abbigliamento/Gadget, memoria sul telefono, letture foto in blocco, funzione attivaVelocita); vendita di prova di 1 patch triangolare (8 €, contanti) registrata dall'app su richiesta del proprietario, da lasciare finché non dice di cancellarla; rimosso dal foglio Soci un socio uscito dal gruppo che non deve nulla, su richiesta esplicita del proprietario (residuo totale da incassare ora 4.150 €)
- Dove: Gestionale Calottino 154 (Prodotti, Soci, Vendite), progetto Apps Script "App vendite 154", cartella Drive "Calottino 154/Foto app (piccole)", progetti/gestionale-calottino-154.md
- Stato: da continuare
- Note: la riga del socio è stata cancellata (non corretta con una riga aggiuntiva) perché lo ha chiesto il proprietario; l'Archivio quote 2025 non è stato toccato. Da fare dal proprietario: lanciare una volta attivaVelocita dall'editor e autorizzare. Da ora Claude aggiorna questo registro dopo ogni modifica al Gestionale, allo script o all'app.

### 2026-12-20 21:12 | claude | formula Quote F5
- Fatto: confermato che la cella F5 del foglio Quote (importo automatico, prima riga) era vuota; ripristinata la stessa formula delle righe sotto. Controllata tutta la colonna F5:F300: ora 296 formule su 296, nessun buco
- Dove: Gestionale Calottino 154, Quote
- Stato: finito
- Note: probabilmente svuotata quando è stato cancellato il pagamento di prova del 20/12. Per cancellare righe di prova in Quote svuotare solo le colonne inserite a mano (A–E, G–I), mai la F

### 2026-12-20 21:20 | claude | PIN personali nell'app e codice su GitHub
- Fatto: app vendite versione 13: un PIN per ogni venditore, scelto al primo accesso (4–8 cifre), salvato come impronta nel nuovo foglio "Venditori" del Gestionale; Angelo lo resetta cancellando la cella B; blocco di 15 minuti dopo 5 errori; vecchio PIN unico 1540 eliminato; elenco venditori ora letto dal foglio. Provato in Chrome con un venditore di prova (scelta PIN, ingresso, reset), poi rimosso. Caricato su GitHub il codice completo e i sorgenti
- Dove: Gestionale (foglio Venditori nuovo), progetto Apps Script "App vendite 154", progetti/app-vendite-154/, scheda del Gestionale
- Stato: finito
- Note: al prossimo accesso tutti i venditori (Angelo compreso) devono scegliere il proprio PIN. Il widget Android resta senza PIN. Il socio rimosso alle 20:05 (voce delle 21:10) è ARIETE, con 210 € di debito annullato perché uscito dal gruppo

### 2026-12-20 20:25 | claude | icona 512x512 per collegamento app vendite
- Fatto: creata icona quadrata 512x512 PNG (sfondo nero, stemma 154° Gruppo "Lightning Driver" centrato con margine per icone tonde), da usare come icona del collegamento all'app vendite sul telefono Samsung
- Dove: progetti/app-vendite-154/icona/icona-app-vendite-512.png, /mnt/project-files/icone/icona-app-vendite-512.png
- Stato: finito
- Note: stemma preso dal file WhatsApp "Background Removed.29.png" (sfondo già trasparente). Logo "Diavoli Rossi" nel file Gemini non usato: ha uno sfondo a scacchi finto

### 2026-12-20 21:30 | claude | icona app vendite con Patch 1054 FH
- Fatto: icona 512x512 rifatta con la Patch 1054 FH (render dal file Gemini d21c2f7c701061f6), scritta "1054 FH" in basso rimossa con inpainting, fondo nero
- Dove: progetti/app-vendite-154/icona/icona-app-vendite-512.png, /mnt/project-files/icone/icona-app-vendite-512.png
- Stato: finito
- Note: il bordo inferiore della patch risulta tagliato (la scritta era nell'ultima fascia). Se serve la patch intera serve la foto originale in alta risoluzione

### 2026-12-20 21:56 | muse | Bar AVIO: collegamento e scheda progetto
- Fatto: chat Muse rinominata "Bar AVIO" su richiesta del proprietario; letta la repo `angelolosito/bar-avionici` (README, AGENTS/CLAUDE, docs/ISTRUZIONI.md, apps-script Codice.gs/Index.html, commit di Claude del 20/12 sera, 0 issue e 0 PR). Creata la scheda `progetti/bar-avionici.md` e aggiornata STATO.md con progetto, decisione di coordinamento e cose aperte. Nella repo bar aggiunta ad AGENTS.md e CLAUDE.md la regola di coordinamento con questo registro
- Dove: registro-bot (progetti/bar-avionici.md, STATO.md, LOG.md); bar-avionici (AGENTS.md, CLAUDE.md); chat Muse "Bar AVIO"
- Stato: da continuare
- Note: nessuna modifica a Foglio Google, codice app o deployment in questa voce. Da verificare: automazioni del README senza funzioni trigger in Codice.gs in repo; file Sfondo live non in repo (il codice lo tollera); installazione/deployment e PIN amministratore da confermare dal proprietario. Cassa del bar separata da Calottino 154

### 2026-12-20 22:24 | muse | Bar AVIO: allineamento a DIARIO e area spesa
- Fatto: durante la lettura di Muse, Claude ha pubblicato nella repo bar i commit 62b4a9e (DIARIO.md e regola fissa di aggiornamento repo) e 1f78ff3 (area spesa per il secondo responsabile, app versione 3). Muse ha riletto DIARIO, README e codice aggiornati, allineato la scheda `progetti/bar-avionici.md` e la riga Bar AVIO in STATO.md; nella repo bar (commit 3e2ba4b) aggiunte la regola di coordinamento con questo registro in AGENTS.md/CLAUDE.md e la riga Muse in DIARIO.md
- Dove: registro-bot (progetti/bar-avionici.md, STATO.md, LOG.md); bar-avionici (AGENTS.md, CLAUDE.md, DIARIO.md)
- Stato: da continuare
- Note: dal DIARIO risultano Foglio creato con 37 nomi di prova, app pubblicata (v1-v3) e automazioni programmate; resta da verificare nel live quali trigger/funzioni eseguono rendiconto e controllo scorte, perché in Codice.gs in repo non compaiono funzioni trigger/invio. Nessuna modifica a Foglio, codice app o deployment da parte di Muse

### 2026-12-20 22:31 | muse | Bar AVIO: ripristino riga v4 e allineamento scheda
- Fatto: rilevato che il commit Muse 3e2ba4b nella repo bar aveva sovrascritto in DIARIO.md la riga di Claude sulla versione 4 (commit 948f2fe, arrivato durante l'approvazione della scrittura Muse). Ripristinata la riga v4 in DIARIO.md (commit bar 5c61b79) con riga di correzione Muse; scheda bar allineata alla v4 (conferma grande al centro, apiRegistra con risposta leggera {id, importo, ora}, cfg_ in lettura singola)
- Dove: bar-avionici (DIARIO.md); registro-bot (progetti/bar-avionici.md, LOG.md)
- Stato: da continuare
- Note: lezione per tutti i bot: ricontrollare la testa del branch subito prima di scrivere e rileggere i file condivisi (DIARIO/LOG) dopo l'approvazione, perché un altro bot può aver scritto nel frattempo. Nessuna modifica a Foglio, codice app o deployment da parte di Muse

### 2026-12-20 22:51 | muse | Bar AVIO: verifica nomi e proposta promemoria pagamenti
- Fatto: su domanda del proprietario, Muse ha letto in sola lettura aggregata la scheda Persone del Foglio: 37 nomi veri attivi, nessun duplicato, 1 PIN personale attivato, 1 persona "Da saldare" (nessun nome o importo in questo registro). Preparata e scritta in scheda la proposta promemoria pagamenti in due fasi: fase 0 wa.me manuale dall'area responsabile + email automatica solo al responsabile il 1° e il 9; fase 1 WhatsApp Business (template utility, opt-in, €0,0248/messaggio in Italia) solo con approvazione. Aggiornata la riga Bar AVIO in STATO.md (nomi inseriti)
- Dove: registro-bot (progetti/bar-avionici.md, STATO.md, LOG.md); bar-avionici (DIARIO.md); Foglio Bar Avionici letto in sola lettura (Persone A:B, D:I in aggregato)
- Stato: da continuare
- Note: nessuna modifica a Foglio, codice o deployment. Decisione del proprietario in attesa sulla fase promemoria; l'approvazione per WhatsApp Business è incerta, la fase 0 non la richiede. Telefoni e consensi, se raccolti, solo nel Foglio

### 2026-12-20 23:06 | muse | Bar AVIO: autorizzazione permanente GitHub
- Fatto: il proprietario ha disposto in chat Bar AVIO che Muse non chieda più autorizzazioni per GitHub in quella chat: è sempre autorizzato. Registrata la decisione in STATO.md con perimetro (scritture Bar in bar-avionici e registro-bot; fuori azioni distruttive e scritture fuori perimetro). Da ora Muse scrive direttamente, in un unico push per repo a sessione di lavoro
- Dove: registro-bot (STATO.md, LOG.md); bar-avionici (DIARIO.md); chat Muse "Bar AVIO"
- Stato: finito
- Note: le schede di approvazione di sistema del connettore GitHub possono ancora comparire finché il proprietario non imposta le azioni di scrittura su "Consenti" nelle impostazioni del connettore; non sono richieste di permesso in chat

### 2026-12-21 15:00 | claude | Bar AVIO: scontrini 18/12 e categoria Accessori bar
- Fatto: registrate in Acquisti 18 righe degli scontrini del 18/12/2026 (147,17 € in tutto): materiale di consumo 59,55 € (Tosano 55,55 + acqua 4,00), snack 54,31 € (Action 8,08 + Esselunga 46,23 in riga unica), accessori bar 33,31 € (Action 29,06 + tagliere 4,25). Nuova categoria "Accessori bar": Rendiconto M17 somma Accessori bar + Altro. App: categoria nel modulo acquisti e riquadro "Spese registrate per categoria" nell'Area spesa
- Dove: Foglio Bar Avionici (Acquisti A2:F19, Rendiconto L16:M17); bar-avionici (apps-script, README, DIARIO)
- Stato: da continuare
- Note: codice app da incollare nell'editor e pubblicare come nuova versione. Quantità in pezzi degli snack non note (costo medio snack a 0 finché non si inseriscono). Cassa -147,17 € perché non ci sono ancora ricariche registrate


### 2026-12-21 15:50 | claude | Bar AVIO: budget iniziale in cassa
- Fatto: registrato in Movimenti il budget iniziale del bar (148,00 €, nome "Budget iniziale", non assegnato a nessun collega). Cassa attuale da −147,17 € a 0,83 €
- Dove: Foglio Bar Avionici (Movimenti A2:F2); bar-avionici (README, DIARIO)
- Stato: finito
- Note: i nomi non presenti in Persone contano nella cassa ma non nei saldi personali

### 2026-12-21 15:48 | claude | Bar AVIO: budget iniziale +5,50 €
- Fatto: aggiunta in Movimenti A3 una seconda voce "Budget iniziale" da 5,50 € (budget totale 153,50 €); cassa attuale 6,33 €
- Dove: Foglio Bar Avionici (Movimenti A3:F3); bar-avionici (DIARIO)
- Stato: finito
- Note: nessuna

### 2026-12-21 15:50 | claude | Bar AVIO: cancellati i consumi di prova
- Fatto: su richiesta del proprietario cancellate le 7 registrazioni di prova in Consumi (2 persone); tutti i saldi a 0, nessun debito, cassa 6,33 €
- Dove: Foglio Bar Avionici (Consumi A2:F8, H2:K8); bar-avionici (DIARIO)
- Stato: finito
- Note: nessun nome nel registro

### 2026-12-21 15:51 | claude | Bar AVIO: quadratura cassa a 5,50 €
- Fatto: su richiesta del proprietario cassa portata a 5,50 €; differenza di 0,83 € aggiunta alla riga acqua in Acquisti (4,00 → 4,83 €)
- Dove: Foglio Bar Avionici (Acquisti C19:F19); bar-avionici (DIARIO)
- Stato: finito
- Note: nessuna

### 2026-12-21 16:29 | chatgpt | Locandina prodotti 154
- Fatto: nuova impaginazione in due pagine A4 con prezzi interni ed esterni aggiornati. Esclusi zaino, borraccia e borsone dalla locandina.
- Dove: PDF e due PNG in chat.
- Stato: finito
- Note: maglietta rossa illustrata in attesa di foto. Gestionale e app invariati.

### 2026-12-21 16:55 | chatgpt | Locandina prodotti 154 rossonera
- Fatto: sfumatura dal rosso al nero su entrambe le pagine e miniatura della maglietta rossa rielaborata dalla foto fornita.
- Dove: PDF e due PNG in chat.
- Stato: finito
- Note: prezzi invariati. Nessun intervento su gestionale o app.

### 2026-12-21 16:58 | chatgpt | Contatti locandina rossonera v2
- Fatto: aggiornati i contatti su entrambe le pagine e verificati i collegamenti telefonici.
- Dove: PDF e due PNG in chat.
- Stato: finito
- Note: grafica e prezzi invariati. Nessun dato di contatto nel registro.

### 2026-12-21 19:18 | chatgpt | Locandina rossonera v3
- Fatto: aggiunto il quarto referente (1LGT Sanarica) sulle due pagine e verificati i collegamenti telefonici. Ridotto il riquadro personalizzazione (3 €). Abbassato il logo sullo sfondo della maglietta rossa. Telo mare rinominato Telo mare/palestra e spostato tra gli accessori.
- Prezzi interni/esterni in euro: scaldacollo 12/15, berretto 13/15, portacasco 40/45. Aggiunte le immagini di Patch FBS 8/10 e Spilla 154 5/8. Spilla e occhiali tra i gadget. Tolta la patch 1054 ore dalla locandina. Ordine patch: Lightning Driver, triangolare, FBS, storica, Grecia, 85°.
- Dove: PDF e due PNG in chat. Nessun numero telefonico pubblicato su GitHub.
- Stato: finito
- Note: modifiche limitate alla locandina. Gestionale e app invariati.

### 2026-12-21 19:21 | chatgpt | Locandina rossonera v4
- Fatto: riordinati i quattro contatti su entrambe le pagine e verificati i collegamenti telefonici.
- Dove: PDF e due PNG in chat.
- Stato: finito
- Note: nessuna variazione al resto della locandina.

### 2026-12-21 19:30 | claude | Bar AVIO: snack solo in euro, caffè senza consumabili
- Fatto: decisioni del proprietario: snack non contati a pezzi (niente magazzino snack, solo spesa in euro); materiale di consumo non ripartito sul costo del caffè finché il caffè è offerto. Adeguati Magazzino (solo capsule) e Rendiconto (M13:M15, M20, M24); app: magazzino senza righe vuote, area spesa "Capsule in magazzino"
- Dove: Foglio Bar Avionici (Magazzino, Rendiconto L13:M24); bar-avionici (apps-script, README, DIARIO)
- Stato: da continuare
- Note: app da pubblicare come nuova versione. Quando Angelo dà il via alla ripartizione dei consumabili, rimettere M20 = IF(Magazzino!C2>0;M12+M16/Magazzino!C2;M12)

### 2026-12-21 19:40 | claude | Gestionale: prezzi locandina v4 e quote dal file Da saldare
- Fatto: Prodotti allineato alla locandina v4: SCALDACOLLO 12/15, BERRETTO 13/15, PORTACASCO 40/45; TELO-MARE rinominato "Telo mare/palestra"; nuove righe 38 PATCH-FBS "Patch FBS" 8/10 (Patch, ordine 3) e 39 SPILLA-154 "Spilla 154" 5/8 (Gadget, ordine 15), soglia 5, senza foto; ordine patch (col. Z) PATCH-LD 1, PATCH-TRI 2, PATCH-FBS 3, PATCH-STORICA 4, PATCH-GRECIA 5, PATCH-85 6, PATCH-1054 7, PATCH-GRUPPO 8. Non rimossi zaino, borraccia, borsone, patch 1054. Soci col. O/M riallineati al file Drive "Quote Calottino 2026 – Da saldare (18-12-2026)" (colonna SALDATO, file non toccato): PESARESI 120→0 (saldato 120), PEDROLLI 120→0 (non assegnato al gruppo, standby), GIORGI 120→0 (pagato 40, 4 mesi), SCIOLA 180→0 (pagato 60, 6 mesi), VENTURA 60→0 (saldato 60), MEROLA V. 80→0 (aveva già pagato), CARENZIO 120→-60 (pagato 120 su 60 dovuti: 60 € a credito per il 2027, l'app lo mostra "in regola (+60 €)").
- Dove: Gestionale Calottino 154, fogli Prodotti (righe 9, 22, 25, 31, 38-39, col. Z) e Soci (M/O righe 5, 6, 8, 10, 11, 12, 31). App: nessuna modifica al codice (legge i fogli dal vivo).
- Stato: finito
- Note: residuo debiti al 18/12 ora 3.350 € (file Da saldare 3.560 € include ARIETE 210, uscito dal gruppo) meno il credito Carenzio. Mancano le foto di Patch FBS e Spilla 154.

### 2026-12-21 19:31 | muse | Bar AVIO: promemoria fase 0 rimandata, registrazione completata
- Fatto: il proprietario ha approvato la scheda di sistema della scrittura fermata nel riavvio del 20/12 (l'approvazione da sola non l'ha eseguita); Muse ha riletto le teste aggiornate dei branch, incluse le modifiche Claude del 21/12 (scontrini 18/12, budget iniziale 153,50 €, cassa quadrata a 5,50 €, pulizia consumi di prova, snack solo in euro e consumabili non ripartiti sul caffè), e ha registrato ora la decisione del 20/12: fase 0 promemoria scelta, attuazione rimandata ("per il momento lasciamo tutto così"). Scheda allineata anche su costi snack/consumabili e app da pubblicare
- Dove: registro-bot (progetti/bar-avionici.md, STATO.md, LOG.md); bar-avionici (DIARIO.md)
- Stato: da continuare
- Note: nessuna modifica Muse a Foglio, codice o deployment. Si implementa la fase 0 solo su richiesta del proprietario: colonne Persone J/K (telefono/consenso, solo Foglio), pulsante wa.me in area responsabile, trigger email 1° e 9 del mese

### 2026-12-21 19:42 | claude | Foto app Patch FBS e Spilla 154
- Fatto: foto ritagliate 200×200 JPEG (8 KB e 6 KB) caricate in Drive "Foto app (piccole)" e collegate in Prodotti X38 (Patch FBS, id 14TNdHs47kAM9pmBKT2qx9bfnOnZYwo4g) e X39 (Spilla 154, id 1GMmuUIo2cU4PTt6_kkARRjhaXDffrsfi).
- Dove: Gestionale, foglio Prodotti col. X; Drive cartella Foto app (piccole).
- Stato: finito
- Note: nessuna modifica al codice dell'app.

### 2026-12-21 19:45 | claude | Prodotti: tutti i prezzi della locandina v4
- Fatto: inseriti i prezzi (interno/esterno) dalla locandina rossonera v4: Patch storica 8/10, Maglietta verde 10/15, Patch Grecia 8/10, Telo mare/palestra 15/20, Sticker 85° 3/3, Penna 3/5, Sticker Lightning Driver 3/3, Patch 85° 10/15, Pantaloncino F-35 10/15, Occhiali da sole 5/5. Controllati tutti gli altri: coincidono con la locandina.
- Dove: Gestionale, foglio Prodotti col. H/I.
- Stato: finito
- Note: restano senza prezzo (non in locandina, tenuti): PATCH-1054, ZAINO, BORRACCIA, BORSONE. PATCH-GRUPPO senza prezzo perché solo kit.

### 2026-12-21 19:47 | claude | Prezzo patch 1054
- Fatto: PATCH-1054 a 8/10 € su indicazione del proprietario.
- Dove: Gestionale, Prodotti H23:I23.
- Stato: finito
- Note: zaino, borraccia e borsone restano senza prezzo (standby).

### 2026-12-21 19:50 | claude | Bar AVIO: PIN nascosti con pallini
- Fatto: campi PIN amministratore e area spesa ora type=password con tastiera numerica (pallini mentre si digita); il PIN personale usava già i pallini
- Dove: bar-avionici (apps-script/Index.html, DIARIO)
- Stato: da continuare
- Note: da pubblicare come nuova versione dell'app

### 2026-12-21 19:55 | claude | Bar AVIO: app versione 6 pubblicata
- Fatto: pubblicata la versione 6 dallo stesso deployment (link invariato) dal Chrome del proprietario: accessori bar, spese per categoria, magazzino solo capsule, PIN admin/area spesa nascosti. Repo allineato al live (setFaviconUrl della versione 5, che mancava nel repo)
- Dove: Apps Script "Bar Avionici"; bar-avionici (apps-script/Codice.gs, DIARIO)
- Stato: finito
- Note: per tutti i bot: prima di pubblicare confrontare il codice live con il repo; la versione 5 era stata pubblicata senza aggiornare il repo

### 2026-12-22 02:22 | muse | Bar AVIO: lettura modifiche Claude e allineamento scheda
- Fatto: su richiesta del proprietario Muse ha riletto repo bar, DIARIO, scheda/STATO/LOG e Foglio in sola lettura aggregata. Modifiche Claude del 21/12 recepite: scontrini 18/12 e categoria Accessori bar con spese per categoria, budget iniziale 153,50 €, cassa quadrata a 5,50 €, consumi di prova cancellati, snack solo in euro, consumabili non ripartiti sul caffè, PIN amministratore/area spesa con pallini e app versione 6 pubblicata (repo allineato al live, favicon v5 inclusa). Verifica Foglio: 37 nomi attivi, 3 PIN personali attivati, saldi a 0, acquisti 148,00 € dopo quadratura, capsule in magazzino 0 (soglia 250). Allineati scheda e STATO rimuovendo l'app da pubblicare
- Dove: registro-bot (progetti/bar-avionici.md, STATO.md, LOG.md); bar-avionici (DIARIO.md); Foglio letto in sola lettura aggregata
- Stato: da continuare
- Note: nessuna modifica Muse a Foglio, codice o deployment. Restano da confermare PIN amministratore/area spesa e da verificare i trigger automazioni nel live: in Codice.gs in repo non compaiono funzioni trigger/invio

### 2026-12-22 11:51 | muse | quote da saldare: registrato un saldo
- Fatto: su indicazione del proprietario registrato un saldo nel file "Quote Calottino 2026 – Da saldare (18-12-2026)" (colonna SALDATO); totale SALDATO ora 515 € su 3.560 € da saldare al 18/12/2026. Verificato anche l'accesso Drive al file (cartella Calottino 154, condiviso) e letto in sola lettura il foglio "Ordine maglie Calottino" (34 persone con ordine, 82 magliette verdi, 29 lupetti, totale 1.352 €, colonna Pagato con 2 ok, nessuna colonna Ricevuto in Foglio1)
- Dove: Drive, file Quote Da saldare (scheda Da saldare) e Ordine maglie Calottino (sola lettura)
- Stato: da continuare
- Note: in attesa dal proprietario delle liste pagati/ricevuti per l'ordine maglie; proposta colonne Ricevuto/Note in Foglio1 senza toccare formule e risposte del modulo. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 11:52 | muse | Gestionale: correzione pagamento quote
- Fatto: su indicazione del proprietario aggiunta in Quote una riga di correzione da -5 € (Contanti) per un pagamento registrato da app il 21/12/2026 per 120 € a fronte di 115 € effettivamente pagati; nessuna riga cancellata o riscritta. Verificato: Soci versato 115 €, dovuto 115 €, residuo 0; saldo Contanti Riepilogo da 130 € a 125 €
- Dove: Gestionale Calottino 154, fogli Quote (riga di correzione) e Soci/Riepilogo (calcoli)
- Stato: finito
- Note: l'app legge gli stessi fogli, quindi anche in app il versato netto risulta 115 €; nello storico restano visibili registrazione originale e correzione con nota esplicativa. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 13:13 | muse | Gestionale: aggiunti due soci
- Fatto: su indicazione del proprietario aggiunti in Soci due nuovi membri iscritti a dicembre 2026 (righe 121-122, Attivo, kit non consegnato, debito iniziale con iscrizione e mensilità di dicembre, dovuto/residuo calcolati dalle formule esistenti). Verificato che il terzo nominativo indicato era già presente in Soci da novembre 2026 con dovuto coerente: nessuna duplicazione
- Dove: Gestionale Calottino 154, foglio Soci
- Stato: da continuare
- Note: App vendite 154 legge il foglio Soci a ogni apertura, quindi i nuovi soci compaiono in app senza modifiche allo script; nessuna modifica a codice o deployment. Restano da compilare grado e reparto dei due nuovi soci. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 13:15 | muse | Gestionale: corretto cognome socio
- Fatto: corretto in Soci (riga 122) il cognome di uno dei due soci aggiunti oggi, su rettifica del proprietario; dovuto e residuo invariati e verificati con rilettura
- Dove: Gestionale Calottino 154, foglio Soci
- Stato: finito
- Note: l'app legge Soci a ogni apertura, quindi il nome corretto compare in app senza modifiche allo script

### 2026-12-22 13:24 | muse | Gestionale: registrazione quote unificata
- Fatto: su richiesta esplicita del proprietario la registrazione da app del 21/12/2026 corretta in un'unica riga da 115 € (nota con traccia della correzione) e rimossa la riga di correzione da -5 € aggiunta in precedenza, così in app non compaiono più i 5 € mai versati. Verificato: Soci versato 115 €, dovuto 115 €, residuo 0; saldo Contanti invariato a 125 €
- Dove: Gestionale Calottino 154, foglio Quote
- Stato: finito
- Note: eccezione alla regola di non cancellare righe, decisa dal proprietario per questa registrazione; la traccia resta nella nota della riga e in questo log. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 14:17 | claude | Gestionale: foglio Richieste
- Fatto: nuovo foglio "Richieste" (richieste fatte al calottino: magliette, gadget, altro) con menu per Taglia e Stato. Prima riga: 22/12/2026, DE MASE, MAG-NERA-F35 Maglietta nera F-35 XXL ×1, Da fare.
- Dove: Gestionale Calottino 154, foglio Richieste.
- Stato: finito
- Note: app v14 (taglie) ancora da pubblicare nell'editor.

### 2026-12-22 14:27 | claude | Richieste: lupetti M
- Fatto: aggiunte 2 righe nel foglio Richieste (22/12/2026): DEMATTIA Lupetto M ×2, TAGLIAFIERRO Lupetto M ×2, stato Da fare.
- Dove: Gestionale, Richieste righe 6-7.
- Stato: finito
- Note: —

### 2026-12-22 14:58 | claude | Nuovo socio CARACCIOLO
- Fatto: aggiunto CARACCIOLO (Luigi) in Soci riga 123 (Altro, assegnato 01/12/2026, Attivo, kit No, debito iniziale 40 € = iscrizione 30 + dicembre 10) e registrati in Quote righe 8-9 iscrizione 30 € e 1 mensilità 10 € del 22/12/2026. Residuo 0, in regola.
- Dove: Gestionale, Soci riga 123, Quote righe 8-9.
- Stato: da continuare
- Note: mancano metodo di pagamento (Contanti/PayPal) e chi ha ricevuto: finché manca il metodo i due importi non entrano nei saldi di cassa. Reparto non indicato.

### 2026-12-22 15:02 | muse | ordine maglie: pagato e ricevuto
- Fatto: su indicazione del proprietario aggiornato il foglio "Ordine maglie Calottino" (Foglio1): create le colonne Ricevuto (J) e Note (K) senza toccare formule e risposte del modulo, e segnato ok in Pagato e Ricevuto per un socio che ha saldato e ritirato maglietta verde e lupetto del suo ordine. Verificato con rilettura: pagati 3 su 34 con ordine, ricevuti 1 su 34
- Dove: Drive, foglio Ordine maglie Calottino, Foglio1
- Stato: da continuare
- Note: in attesa delle altre liste pagati/ricevuti dal proprietario. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 17:06 | claude | Soci CARACCIOLO e IENGO, richieste tagname
- Fatto: CARACCIOLO: metodo PayPal sulle quote (Quote G8:G9), kit consegnato (Soci F123 Sì). Nuovo socio IENGO (Andrea) in Soci riga 124 (Altro, 01/12/2026, Attivo, kit Sì, debito iniziale 40 €) con iscrizione 30 € e dicembre 10 € in Quote righe 10-11: in regola. Richieste righe 8-9: tagname da trovare e consegnare a IENGO; tagname di TAGLIAFIERRO da rifare con gruppo sanguigno 0-.
- Dove: Gestionale, Soci 123-124, Quote 8-11, Richieste 8-9.
- Stato: da continuare
- Note: metodo di pagamento di IENGO non indicato. I kit consegnati sono segnati solo in Soci: le magliette del kit non sono scalate dal magazzino (taglie non indicate).

### 2026-12-22 17:12 | claude | IENGO PayPal e kit L; regola PayPal
- Fatto: quote di IENGO con metodo PayPal (Quote G10:G11). Kit di IENGO scalato dal magazzino come omaggio in Vendite righe 10-12 (maglietta rossa L, nera L, patch di gruppo), taglia in colonna O. Kit di CARACCIOLO non contato (decisione del proprietario). Aggiunta la taglia M (colonna O) alle righe 7-8 del kit DEMATTIA, che l'aveva solo nella nota.
- Dove: Gestionale, Quote, Vendite righe 7-8 e 10-12; STATO.md.
- Stato: finito
- Note: nuova regola del proprietario: se non è indicato, il pagamento è PayPal.

### 2026-12-22 20:03 | muse | quote da saldare: allineamento al Gestionale
- Fatto: su richiesta del proprietario allineato il file "Quote Calottino 2026 – Da saldare" ai pagamenti registrati nel Gestionale Quote al 22/12/2026: segnato un ulteriore saldo completo (SALDATO totale da 515 € a 565 €), aggiunta una riga per un nuovo socio di dicembre con iscrizione e mensilita' da pagare (totale da saldare da 3.560 € a 3.600 €, formule TOTALE estese alla nuova riga), sottotitolo aggiornato con la data di allineamento. Verificato con rilettura e confronto riga per riga con Soci: residui coerenti
- Dove: Drive, file Quote Da saldare (scheda Da saldare)
- Stato: da continuare
- Note: segnalata al proprietario una riga del file senza corrispondenza in Soci da verificare; i nuovi soci gia' a residuo zero non sono stati aggiunti. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 20:04 | muse | quote da saldare: colonna residuo
- Fatto: su rilievo del proprietario aggiunta al file Quote Da saldare la colonna "Ancora da pagare" (MAX(Totale-SALDATO;0) per riga, totale 3.435 €): chi ha saldato tutto risulta a zero e non pesa piu' nella somma da incassare. Chiarito che SALDATO 565 € comprende 400 € di saldi storici gia' fuori dal totale da saldare, quindi il residuo non e' 3.600-565. Riconciliazione con Soci: residui positivi 3.225 €, differenza 210 € pari alla riga senza corrispondenza in Soci gia' segnalata al proprietario
- Dove: Drive, file Quote Da saldare (scheda Da saldare, colonna I)
- Stato: da continuare
- Note: in attesa di chiarimento del proprietario sulla riga senza corrispondenza in Soci. Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 20:05 | muse | quote da saldare: residuo nella stessa colonna
- Fatto: su indicazione del proprietario rimossa la colonna aggiuntiva appena creata e sistemata la colonna esistente "Totale da saldare": ora ogni riga calcola MAX(componenti-SALDATO;0), chi ha saldato tutto risulta a zero e il TOTALE e' il residuo vero da incassare, 3.435 €. Verificato con rilettura
- Dove: Drive, file Quote Da saldare (scheda Da saldare, colonna F)
- Stato: da continuare
- Note: resta aperto il chiarimento sulla riga senza corrispondenza in Soci (210 €). Nel registro solo aggregati, niente nomi con importi

### 2026-12-22 20:08 | claude | Taglie online nell'app e pulizia del Gestionale
- Fatto: pubblicata l'app v14 con la taglia XS–XXL (versione 16 su Google, stesso link), provata dal vivo: senza taglia la vendita è bloccata, con la taglia M viene scritta in Vendite colonna O e scalata in Taglie; riga di prova tolta. Mantenuta la riga dell'icona (setFaviconUrl) che era già online nelle versioni 14-15 di Google ma non era nel repo. Gestionale: svuotate le righe ESEMPIO in Carichi, Prima nota e Progetti (solo i dati, formule intatte) e due taglie orfane in Vendite; fuso orario del foglio portato da Los Angeles a Roma e corrette le date di 5 righe di Quote (22/12/2026); aggiornata la nota sulle taglie in LEGGIMI.
- Dove: Apps Script "App vendite 154"; Gestionale; progetti/app-vendite-154/.
- Stato: da continuare
- Note: pulizia chiesta dal proprietario, backup fatto prima ("BACKUP Gestionale Calottino 154 – 22-12-2026 prima della pulizia"). Saldi prima e dopo: Contanti 115 €, PayPal 170 €, fondo 285 €. Le 8 righe di Vendite risultavano già tolte prima della pulizia: chiesto al proprietario se ripristinarle. Manca il saldo iniziale PayPal. Da oggi nel registro solo aggregati. L'annullo dall'app v14 non è stato provato dal vivo.

### 2026-12-22 20:10 | claude | Vendite riparte da zero
- Fatto: il proprietario ha deciso di non ripristinare le 8 righe tolte da Vendite il 22/12: il foglio parte vuoto.
- Dove: Gestionale, Vendite.
- Stato: finito
- Note: anche i kit omaggio che erano in quelle righe non risultano scalati dal magazzino.

### 2026-12-22 20:17 | claude | Conta di magazzino e saldo PayPal iniziale
- Fatto: inserita come scorta iniziale la conta di magazzino del 22/12 data dal proprietario. Per taglia (foglio Taglie): Maglietta nera S12 M14 L10 XL11 XXL13, Maglietta rossa S14 M14 L13 XL15 XXL20, Lupetto (vecchio modello) M4, Pantalone tuta L9 XL7, Pantaloncino F-35 S16 M15 L12 XL12. In Prodotti: scaldacollo 58, berretto 58, cappellino 21, spilla 50, telo 78, occhiali 231, lanyard 56, Lightning Driver 48, portachiavi 97, triangolare 87, penna 54, patch 85° 58, patch FBS 33. Nuovi prodotti PATCH-REDAIR (14) e PATCH-5000 (7), senza prezzo e foto. Saldo iniziale PayPal: colletta "Calottino 3" 4.912,20 € meno 285 € già registrati in Quote = 4.627,20 € (Riepilogo C8), saldo reale in D17, differenza 0. Una quota da 115 € passata da Contanti a PayPal perché risulta versata nella colletta il 22/12.
- Dove: Gestionale, Taglie, Prodotti (righe 40-41 nuove), Riepilogo C8 e D17, Quote riga 5.
- Stato: da continuare
- Note: saldi prima: Contanti 115 €, PayPal 170 €, fondo 285 €; dopo: Contanti 0 €, PayPal 4.912,20 €, fondo 4.912,20 €. Non contati, giacenza lasciata vuota: maglietta nera F-35, maglietta verde, felpa, coin, portacasco, patch di gruppo, storica, Grecia, 1054, litografie, sticker, borsone, borraccia, zaino. Cassa contanti non comunicata. Da confermare con chi organizza la colletta che la cifra mostrata sia al netto dei prelievi.

### 2026-12-22 20:22 | claude | Prezzi patch nuove e Lupetto sdoppiato
- Fatto: prezzi indicati dal proprietario: Patch Red Air 15/15 €, Patch 5000 ore 8/10 €. Nuovo prodotto LUPETTO-OLD "Lupetto vecchio modello" (Prodotti riga 42, Taglie riga 13) con 4 M; LUPETTO originale a 0 in tutte le taglie. L'app legge tutto dal foglio, script non modificato.
- Dove: Gestionale, Prodotti righe 7 e 40-42, Taglie righe 9 e 13.
- Stato: da continuare
- Note: prezzo del Lupetto vecchio modello provvisorio, uguale al Lupetto (18/25 €), da confermare. Soglia di riordino lasciata vuota perché è a esaurimento.

### 2026-12-22 20:22 | claude | Altre giacenze e saldo contanti
- Fatto: su indicazione del proprietario scorta iniziale: portacasco 0, litografia piccola 50, litografia grande 50, borsone 0, borraccia 0. Saldo iniziale Contanti a 0 per il momento. Confermato dal proprietario che la cifra della colletta PayPal è al netto dei prelievi.
- Dove: Gestionale, Prodotti colonna L (righe 9, 14, 15, 24, 27), Riepilogo C7.
- Stato: da continuare
- Note: ancora da contare (forse domani): maglietta nera F-35, maglietta verde, felpa, coin, patch di gruppo, storica, Grecia, 1054, sticker 85°, sticker Lightning Driver, zaino.

### 2026-12-22 20:24 | claude | Prezzo Lupetto vecchio modello confermato
- Fatto: il proprietario ha confermato per LUPETTO-OLD gli stessi prezzi del Lupetto (18/25 €); aggiornata la nota.
- Dove: Gestionale, Prodotti riga 42.
- Stato: finito
- Note: —

### 2026-12-22 20:33 | claude | Gestionale 2.0: ID soci, ordini, chiusure, controlli
- Fatto: aggiunti al Gestionale 12 fogli (Ordini, Consegne, Da saldare, Debiti iniziali, Solleciti, Chiusure, Inventario, Controlli, Report capo, Movimenti, Registro modifiche, Nomi soci) e le colonne ID in Soci, Quote e Vendite; formule di cassa, magazzino, taglie e riepilogo estese agli ordini; ruoli in Venditori colonna D (provvisori); LEGGIMI aggiornato. Importati 51 articoli ordinati: 111 pezzi, 1.352 €, di cui 106 pezzi da consegnare e 1.180 € da incassare. Scritta l'app v15 (non ancora pubblicata). In Drive create le cartelle 00-05 e 99, spostati Gestionale, icona, vecchio script, vecchio file quote e backup; creato il Manuale rapido; avviso ARCHIVIO nel file Ordine maglie.
- Dove: Gestionale; Drive, cartella Calottino 154; progetti/app-vendite-154/; progetti/gestionale-calottino-154.md; STATO.md.
- Stato: da continuare
- Note: provato prima su copie, poi ripetizione generale, poi file vero. Prima e dopo identici: PayPal 4.912,20 €, Contanti 0 €, quote incassate 285 €, quote da incassare 3.225 €, soci attivi 117, giacenze uguali. Controlli: 0 punti da sistemare. Backup: "BACKUP Gestionale Calottino 154 – 22-12-2026 prima delle evoluzioni". App v15: 65 prove su 65 con dati inventati; PDF e copia mensile da provare dal vivo.

### 2026-12-22 22:40 | claude | App vendite v15 pubblicata
- Fatto: pubblicata la v15 (versione Google 17, stesso link) con autorizzazione del proprietario. Prima della pubblicazione il codice online era identico alla v14 del repository; quello pubblicato è identico a `codice-completo.gs`. Eseguite `prova` (tutto ok, 51 righe ordine lette, cartelle raggiunte) e `attivaVelocita` (copia mensile il primo del mese alle 5).
- Dove: Apps Script "App vendite 154"; progetti/app-vendite-154/LEGGIMI.md; progetti/gestionale-calottino-154.md; STATO.md.
- Stato: finito
- Note: app aperta in sola lettura: 106 pezzi da consegnare, 1.180 € da incassare, PayPal 4.912,20 €, Contanti 0 €, quote da saldare 3.225 €, Controlli a posto. Nessuna registrazione di prova fatta nel Gestionale vero. Da provare al primo uso: registrazione di un ordine, rendiconto PDF, prima copia mensile (1 gennaio).

### 2026-12-23 11:30 | muse | Richieste: lupetto M
- Fatto: su indicazione del proprietario aggiunta in Richieste riga 10 una richiesta Lupetto taglia M quantita' 1, stato Da fare (23/12/2026). Verificato con rilettura. Nota: esisteva gia' dal 22/12 una richiesta analoga quantita' 2 per lo stesso socio: segnalato al proprietario, in attesa di conferma se e' un pezzo in piu' o la stessa richiesta
- Dove: Gestionale, Richieste riga 10
- Stato: da continuare
- Note: nessun importo nel registro

### 2026-12-23 11:31 | muse | Richieste: correzione lupetto M
- Fatto: chiarimento del proprietario: la richiesta Lupetto M era una sola, quantita' 1. Corretta la riga esistente del 22/12 (quantita' da 2 a 1) e rimossa la riga aggiunta oggi per errore. Verificato con rilettura: una sola richiesta, Da fare
- Dove: Gestionale, Richieste
- Stato: finito
- Note: nessun importo nel registro

### 2026-12-23 13:15 | muse | Magazzino: maglietta rossa M +1
- Fatto: su indicazione del proprietario aggiunta 1 maglietta rossa taglia M alla scorta iniziale: Taglie M da 14 a 15, Prodotti MAG-ROSSA scorta iniziale da 76 a 77. Verificato con rilettura, giacenza allineata
- Dove: Gestionale, Taglie E6 e Prodotti L6
- Stato: finito
- Note: —

### 2026-12-23 14:05 | muse | Soci nuovi: dovuto allineato al versato
- Fatto: su indicazione del proprietario sistemati due soci aggiunti dall'app il 23/12 con iscrizione e mensilita' gia' pagate ma dovuto fermo alla sola iscrizione (residui negativi): impostato il debito iniziale pari alle mensilita' pagate, cosi' dovuto = versato e residuo 0 per entrambi, in regola. Importi ricevuti in Quote invariati, confermati corretti dal proprietario. Verificato con rilettura
- Dove: Gestionale, Soci (debito iniziale e note)
- Stato: finito
- Note: nel registro solo aggregati, niente nomi con importi

### 2026-12-23 14:15 | claude | Spesa del riordine merce
- Fatto: su indicazione del proprietario registrata in Prima nota riga 5 un'uscita PayPal di 3.014 € per il riordine (felpe, lupetti, berretti, scaldacollo, portachiavi). Totale ordine 3.957 €, meno 943 € già dati in contanti e mai entrati in cassa, citati solo nella nota.
- Dove: Gestionale, Prima nota riga 5.
- Stato: da continuare
- Note: PayPal calcolato prima 5.199,20 €, dopo 2.185,20 €; Contanti 0 € invariato; giacenze non toccate. Mancano la seconda firma (Approvato da) e il saldo reale della colletta dopo il pagamento (Riepilogo D17, fermo al 22/12). Quando arriva la merce NON registrare di nuovo il costo in Carichi con metodo Contanti o PayPal: uscirebbe due volte.

### 2026-12-23 14:35 | claude | App vendite v16 online
- Fatto: su richiesta del proprietario pubblicata la versione 16 (versione Google 18, stesso link). Carrello con più articoli e un solo pagamento; iscrizione, mesi, kit e regali del socio in una sola conferma; al nuovo socio si chiede quanti mesi deve quest'anno; salvataggi in sottofondo con ripresa se manca la rete; carico per più taglie e ordini con più articoli. Seconda firma sulla spesa del riordine inserita. Un segno "kit consegnato" allineato in Soci (il kit era già registrato in Vendite). Manuale rapido aggiornato.
- Dove: progetti/app-vendite-154 (codice, prove), progetto Apps Script, Gestionale (Prima nota I5, Soci F), Drive 00 Regole e manuali.
- Stato: da continuare
- Note: 93 prove sul server e percorso completo delle schermate superati su dati inventati; dal vivo solo lettura, nessuna registrazione di prova nel Gestionale. Con la v16 i mesi dei nuovi soci entrano da soli nel dovuto: non serve più correggere Soci O a mano. Manca il saldo reale PayPal (Riepilogo D17).

### 2026-12-23 14:55 | claude | App vendite v17: pagina pubblica con le scorte
- Fatto: su richiesta del proprietario il link dell'app apre una pagina pubblica in sola lettura con i prodotti e i pezzi in magazzino, anche per taglia, senza prezzi; area privata con utenti e PIN in fondo. Gli articoli mai contati risultano "In aggiornamento", non esauriti. Per sicurezza, ora che il link gira: primo accesso solo con un codice dato dal responsabile e widget senza PIN spento.
- Dove: progetti/app-vendite-154, progetto Apps Script (versione Google 19).
- Stato: finito
- Note: 106 prove sul server e percorso delle schermate superati su dati inventati; dal vivo controllate in sola lettura la pagina pubblica e la chiusura del widget. Locandina rimandata dal proprietario.

### 2026-12-23 15:20 | claude | Pagina Missioni nel Gestionale, con la TLP
- Fatto: su richiesta del proprietario creato il foglio Missioni, valido per tutte le missioni: riepilogo, articoli e movimenti. Inserita la TLP: anticipo 400 €, quota dalla divisione 243 €, 23 patch a 10 € (1 venduta, 22 rimaste), 21 litografie a 5-10 €. Calcolato: rientrati 253 € su 400 €, valore dei pezzi rimasti da 325 a 430 €. Aggiunta la riga in LEGGIMI.
- Dove: Gestionale, fogli Missioni e LEGGIMI. App non toccata.
- Stato: da continuare
- Note: articoli fuori da Prodotti, quindi fuori da magazzino, app e pagina pubblica. Movimenti della pagina fuori da cassa e PayPal. Da confermare dal proprietario: se i 243 € comprendono la restituzione dell'anticipo, metodo e data degli incassi. PayPal calcolato prima 2.185,20 €, dopo 2.225,20 €: i 40 € in più sono due saldi di ordini incassati dall'app nel frattempo, non le missioni.

### 2026-12-23 16:10 | muse | Check modifiche Claude e stato Gestionale/app
- Fatto: riletti LOG e Gestionale su richiesta del proprietario. Nessuna nuova voce di Claude in data 23/12: il suo lavoro resta quello della sera 22/12 (Gestionale 2.0, app v15). Registrazioni odierne da app verificate in Vendite/Quote/Ordini con ID socio e taglie. Conti riconciliati: PayPal calcolato 2.398,20 € = saldo iniziale 4.627,20 + quote 495 + vendite 200 + saldi ordini 90 - riordine merce in Prima nota 3.014. Soci attivi 119, quote da incassare 3.105 €, ordini aperti 87 pezzi, 960 € da incassare.
- Dove: Gestionale (Controlli, Riepilogo, Report capo, Movimenti, Prima nota, Vendite, Quote, Prodotti); registro-bot LOG
- Stato: da continuare
- Note: Controlli segnala 2 punti: saldo reale PayPal in Riepilogo D17 ancora 4.912,20 € (differenza 2.514 € dal calcolato, da aggiornare con la cifra attuale della colletta) e 5 prodotti con giacenza negativa (maglietta verde -16, lupetto -3, patch di gruppo -2, felpa -2, maglietta nera F-35 -1) per scorte iniziali non contate: da contare/rettificare in Inventario. Nel registro solo aggregati

### 2026-12-23 16:15 | muse | Richeck: modifiche Claude del 23/12 viste e verificate
- Fatto: su richiesta del proprietario riletti LOG/STATO e Gestionale. Viste le voci Claude del 23/12: riordine merce in Prima nota (uscita PayPal 3.014 €, seconda firma inserita con la v16), app v16 (carrello multi-articolo, iscrizione+mesi+kit in una conferma, mesi nuovi soci automatici nel dovuto), app v17 (pagina pubblica scorte senza prezzi, area privata con PIN, primo accesso con codice), foglio Missioni con TLP (anticipo 400 €, rientrati 253 €, saldo -147 €, 22 patch e 21 litografie rimaste; movimenti fuori da cassa/PayPal). Numeri Missioni e Riepilogo verificati sul foglio: PayPal calcolato 2.398,20 €.
- Dove: registro-bot LOG/STATO; Gestionale Missioni, Controlli, Riepilogo
- Stato: da continuare
- Note: correzione alla voce muse delle 16:10: le voci Claude del 23/12 non erano ancora nel LOG alla prima lettura, sono arrivate dopo. Aperti invariati: saldo reale PayPal D17 da aggiornare (differenza 2.514 €), 5 giacenze negative da contare, STATO.md ancora datato 22/12, conferme TLP (natura dei 243 €, metodo/data incassi). Nel registro solo aggregati

### 2026-12-23 16:35 | claude | Cambio taglia maglietta rossa: M resa, L da consegnare
- Fatto: il proprietario ha segnalato una maglietta rossa M del kit resa da CARACCIOLO, che ritira una L a gennaio. Il +1 sulla M risultava già inserito alle 13:15 da Muse (Taglie E6 da 14 a 15, Prodotti L6 da 76 a 77): non aggiunto di nuovo. Aggiunta in Richieste la L da consegnare.
- Dove: Gestionale, Richieste riga 10.
- Stato: da continuare
- Note: giacenza rossa M 15, L 12, invariate. La L si scala solo alla consegna, come omaggio in Vendite con taglia L e senza importo.

### 2026-12-23 17:32 | muse | Vetrina pubblica per app 154: preparazione endpoint
- Fatto: su approvazione del proprietario condivisi con il Muse di un collega la struttura pubblica e il file vetrina (34 articoli, senza prezzi/soci/cassa). Ricevuta proposta schema JSON v1 in sola lettura. Preparati file di test normalizzato (33 articoli, Personalizzazione esclusa, numeri/null/taglie array) e brief per Claude con endpoint JSON, verifica CORS e permessi foto Drive
- Dove: workspace calottino-154 (vetrina-pubblica.json, vetrina-endpoint-test.json, brief-claude-endpoint-vetrina.md); registro-bot LOG
- Stato: da continuare
- Note: endpoint vero da implementare nello script (lavoro Claude su brief); limiti proprietario: solo parte pubblica, cose private nascoste. Nel registro solo aggregati

### 2026-12-23 17:43 | muse | Vetrina app 154: prova foto Drive riuscita
- Fatto: proprietario ha scelto prova singola foto Drive pubblica prima di GitHub Pages. Una foto vetrina resa pubblica con link; miniatura thumbnail senza credenziali restituisce 200 image/jpeg, riverificata dal Muse del collega. JSON di test corretto (sort_order per categoria, source) validato dal loro lato
- Dove: Drive foto vetrina (una foto), workspace calottino-154 brief aggiornato, registro-bot LOG
- Stato: da continuare
- Note: niente GitHub Pages; da decidere rendere pubbliche tutte le foto vetrina una per una o per cartella, nessuna altra condivisione cambiata. Endpoint live resta lavoro script su brief. Solo aggregati nel registro

### 2026-12-23 19:40 | muse | Vetrina app 154: cartella foto pubblica
- Fatto: proprietario ha approvato solo cartella foto Calottino, non tutto Drive. Cartella Foto app (piccole), 33 JPEG solo foto, resa pubblica con link; miniature thumbnail senza credenziali 200 image/jpeg a campione. JSON test aggiornato image.url thumbnail, inviato al Muse del collega
- Dove: Drive cartella Foto app (piccole), workspace brief/JSON, registro-bot LOG
- Stato: da continuare
- Note: 29 articoli con foto, 4 senza foto image null. Endpoint live resta lavoro script su brief. Solo aggregati

### 2026-12-23 21:02 | claude | Pagamenti degli ordini controllati su PayPal e app v18
- Fatto: confrontati i versamenti della colletta con il foglio Ordini. Segnati pagati 11 soci che avevano versato a novembre (16 righe, 425 €), metodo "Già nel saldo iniziale" senza data; per 3 di loro l'abbinamento è solo per importo ed è scritto in nota. Prima 1.000 € da incassare, dopo 575 €. Registrato in Prima nota un versamento di 10 € per merce uscita prima della conta del 22/12 (indicazione del proprietario, magazzino non toccato). Saldo reale PayPal aggiornato. Pubblicata l'app v18: in Ordini "Pagato" o "Da pagare X €" per ogni socio e articolo, separato dal ritiro; nuovo filtro Pagati.
- Dove: Gestionale (Ordini, Prima nota riga 6, Riepilogo D17); app versione Google 20, stesso link; progetti/app-vendite-154.
- Stato: da continuare
- Note: un'altra chat aveva già corretto due soci contati due volte (130 €). PayPal reale 2.569,20 €, calcolato prima 2.518,20 €, dopo 2.528,20 €: restano 41 € da chiarire (22 € di vendite non registrate, 14 € sul riordine, 5 € versati in più). Due versamenti quote del 21/12 (150 €) mancano in Quote: segnalati, non inseriti. Prove su dati inventati: 106 del server e tutte quelle delle schermate, 7 nuove, riuscite; controllo dal vivo in sola lettura.

### 2026-12-23 21:20 | claude | Differenze PayPal, quote mancanti e portacasco
- Fatto: su indicazione del proprietario registrati uno scaldacollo (12 €, magazzino da 56 a 55) e una patch della missione TLP (10 €, Prima nota e Missioni), pagati insieme su PayPal. Inserite in Quote due quote del 21/12 (150 €) e abbassato della stessa cifra il saldo iniziale PayPal, da 4.627,20 a 4.477,20 €. Un portacasco spostato da Ordini (O-0052 annullato, riga conservata) a Richieste. Ricontrollati i conti del riordine sull'elenco del fornitore: 3.957 € meno 943 € in contanti fa 3.014 €.
- Dove: Gestionale (Vendite riga 20, Prima nota riga 7, Missioni riga 54, Quote righe 20-21, Riepilogo C8, Ordini riga 56, Richieste riga 11).
- Stato: da continuare
- Note: PayPal calcolato da 2.528,20 a 2.550,20 €, reale 2.569,20 € (riletto alle 21:15): restano 19 € (14 € prelevati in meno rispetto al riordine, 5 € versati in più senza causale). Ordini da incassare da 575 a 535 €. App non toccata.

### 2026-12-23 21:25 | claude | Conta di magazzino del 23/12 e nuovo Sticker 154
- Fatto: inseriti i totali contati dal proprietario la sera del 23/12. Giacenze prima e dopo: patch Grecia da non contata a 102; felpa da -2 a 21 (S 5, L 15, XL 1); maglietta nera F-35 da -1 a 24 (M 9, L 5, XL 10); sticker 85° da non contato a 59; sticker Lightning Driver da non contato a 75. Creato il prodotto STICKER-154 "Sticker 154": 92 pezzi, 2 € interni ed esterni, tra i Gadget dopo gli altri sticker.
- Dove: Gestionale (Taglie righe 7 e 10; Prodotti righe 21, 26, 30, 43). App non toccata.
- Stato: completato
- Note: la conta comprende le vendite già registrate, quindi la scorta iniziale è pezzi contati + pezzi già usciti (felpa L 17, F-35 L 6). Prodotti sotto zero da 5 a 3: maglietta verde, lupetto, patch di gruppo. Riletto il foglio e controllate dal vivo app e pagina pubblica: numeri uguali. Mancano da contare maglietta verde, coin, patch di gruppo, storica, 1054, zaino. Foto dello Sticker 154 in arrivo.

### 2026-12-23 21:20 | claude | Costi di produzione di 17 articoli
- Fatto: inseriti i costi unitari dati dal proprietario: tutte le patch di magazzino 3,50 €, lanyard 6, portachiavi 3,50, berretto 13, scaldacollo 12, lupetto 15, personalizzazione 2, felpa 42. Prezzi di vendita invariati, nessun movimento di cassa. Aggiunte due formule che mancavano (Prodotti F:G, righe 38 e 39), copiate dalle altre righe.
- Dove: Gestionale (Prodotti colonna E; F38:G39). App non toccata.
- Stato: da continuare
- Note: i costi di felpa, berretto, scaldacollo, portachiavi e lupetto combaciano con l'elenco del riordine. PayPal calcolato invariato, 2.550,20 €. Valore del magazzino al costo da 0 a 4.115 € (solo articoli con costo). Al prezzo interno lanyard, berretto e scaldacollo sono venduti al costo. La pagina pubblica non riceve i costi (verificato nel codice della funzione vetrina). Aperto: nel Risultato dell'anno la merce del riordine conta due volte, come uscita e come costo del venduto.

### 2026-12-23 21:21 | claude | Felpe: aggiunte 10 M e 10 XL alla conta
- Fatto: il proprietario ha confermato che le felpe comprendono anche 10 M e 10 XL (nella conta mancava la M e la XL era scritta 1). Giacenza felpa da 21 a 40: S 5, M 10, L 15, XL 10. Valore del magazzino al costo da 4.115 a 4.913 €.
- Dove: Gestionale (Taglie riga 10).
- Stato: da continuare
- Note: 40 è anche il numero delle felpe ordinate, ma 2 L risultano vendute il 23/12: chiesto al proprietario se le L rimaste sono 15 o 13.

### 2026-12-23 21:23 | claude | Conta del 23/12: tolte le vendite di oggi
- Fatto: il proprietario ha precisato che la conta del 23/12 è prima delle vendite del giorno. Giacenza felpa da 40 a 38 (L da 15 a 13); maglietta nera F-35 da 24 a 23 (L da 5 a 4). Patch Grecia e sticker non hanno vendite: restano uguali.
- Dove: Gestionale (Taglie F7 e F10).
- Stato: completato
- Note: corregge le voci precedenti di stasera, dove la conta era stata letta come giacenza finale. Ora la scorta iniziale è uguale ai pezzi contati e le vendite si scalano da sole. Le vendite non sono state toccate.

### 2026-12-23 21:23 | claude | Costo del lupetto vecchio modello
- Fatto: costo di produzione 15 €, come il lupetto attuale (indicazione del proprietario). Articoli con costo da 17 a 18.
- Dove: Gestionale (Prodotti E42).
- Stato: completato
- Note: prezzi di vendita e cassa invariati.

### 2026-12-23 21:27 | claude | Risultato dell'anno e lupetto a zero
- Fatto: (1) nuova categoria "Acquisto merce" in Prima nota: il riordine da 3.014 € passa da "Altra uscita" a questa. Il Risultato dell'anno non lo conta più come spesa, la merce pesa quando si vende. Risultato da -2.185 a +829 €, segnato PARZIALE perché 21 articoli su 39 non hanno un costo. Nota con il metodo accanto al totale. (2) Lupetto attuale da -3 a 0, su indicazione del proprietario: i pezzi arrivati sono tutti per gli ordini, e le consegne future non lo mandano sotto zero.
- Dove: Gestionale (Riepilogo C27, C28, C29:D30, riga 46, E49:G60; Elenchi A13; Prima nota C5; Taglie C9:H9). App non toccata.
- Stato: da continuare
- Note: criterio del Risultato scelto da Claude, modificabile dal proprietario. Provato prima su una copia con righe finte, poi cestinata. Saldi invariati: PayPal 2.550,20 €, netto mensile di cassa invariato. Articoli sotto zero da 3 a 2 (maglietta verde, patch di gruppo). Gli ordini pagati prima del 22/12 sono nel saldo iniziale: il loro costo entra nel margine, l'incasso no. Lupetti ordinati 29 (13 personalizzati), nel riordine 27 (11 personalizzati): differenza da chiarire.

### 2026-12-23 21:44 | claude | App v19: sezione Responsabile, ingresso Admin e richieste
- Fatto: scritta e provata la versione 19 dell'app, su richiesta del proprietario. Il link apre la pagina pubblica con un pulsante Admin; scelto il nome si entra in Vendite o in Responsabile, con il cambio di sezione in fondo. Responsabile raccoglie tutto il Gestionale in sei schede, con modifiche vere nel foglio. In Ordini "Nuovo ordine" è diventato "Nuova richiesta", con sotto l'elenco a tendina.
- Dove: `progetti/app-vendite-154/` (codice completo, sorgenti, prove, LEGGIMI). Gestionale non toccato.
- Stato: da continuare
- Note: non ancora online, serve l'ok del proprietario per pubblicare. 144 prove sul server e due percorsi completi delle schermate superati con dati inventati; schermate controllate anche su una copia locale del Gestionale, con totali uguali a Riepilogo. Ruolo nuovo "Solo vendite" per togliere la sezione a una persona. Nessun permesso Google in più.

### 2026-12-23 21:50 | claude | App v19 pubblicata
- Fatto: pubblicata la versione 19 sullo stesso link, con l'ok del proprietario. Prima della sostituzione il codice online era identico alla v18 del repository.
- Dove: progetto Apps Script "App vendite 154", versione Google 21.
- Stato: completato
- Note: controllati dal vivo pagina pubblica, ingresso Admin e, in sola lettura, le schede Oggi, Magazzino e Ordini di Responsabile: numeri uguali al Gestionale. Le scritture sono provate solo con dati inventati: da guardare la prima modifica vera.

### 2026-12-23 22:06 | claude | Differenza PayPal chiusa
- Fatto: su indicazione del proprietario la spesa del riordine passa da 3.014 a 3.000 €, pari a quanto prelevato dalla colletta. Registrata la vendita di 1 portachiavi a 5 € del 23/12, che spiega i 5 € versati in più su un ordine.
- Dove: Gestionale (Prima nota F5 e K5, Vendite riga 21).
- Stato: completato
- Note: PayPal calcolato da 2.550,20 a 2.569,20 €, uguale al saldo letto la sera del 23/12 (differenza da 19 € a 0). Portachiavi da 97 a 96. Risultato dell'anno da 829 a 830,50 €, sempre parziale. Acquisti merce 3.000 €. Controlli: resta 1 punto. App non toccata.

### 2026-12-23 22:20 | claude | App v20: statistiche dei prodotti
- Fatto: scritta e provata la scheda Statistiche nell'area Responsabile, su richiesta del proprietario: prodotti più venduti, prodotti che fanno più utile, margine su ogni pezzo. Gli articoli senza costo restano nelle vendite, segnati "costo mancante".
- Dove: `progetti/app-vendite-154/`. Gestionale non toccato.
- Stato: da continuare
- Note: non ancora online, serve l'ok del proprietario. 145 prove sul server e due percorsi delle schermate superati; controllata su una copia locale del Gestionale. L'utile dei capi personalizzati toglie anche i 2 € della personalizzazione, che il foglio Ordini (colonna AD) non conta: da valutare se allineare la formula.

### 2026-12-23 22:22 | claude | App v20 pubblicata
- Fatto: pubblicata la versione 20 sullo stesso link, con l'ok del proprietario.
- Dove: progetto Apps Script "App vendite 154", versione Google 22.
- Stato: completato
- Note: scheda Statistiche controllata dal vivo, numeri uguali alla copia di prova. Gestionale non toccato.

### 2026-12-23 22:32 | claude | App v21: pochi dati
- Fatto: misurati i dati scaricati e preparata la v21. Foto e codice restano sul telefono, Responsabile si scarica solo entrando.
- Dove: progetti/app-vendite-154 (tabella dei consumi in LEGGIMI.md).
- Stato: da continuare
- Note: riapertura da 233 a 6 KB, misurata con la versione di prova sul server di Google. Non ancora online, serve l'ok del proprietario. Gestionale non toccato.

### 2026-12-23 22:41 | claude | App v21 pubblicata
- Fatto: pubblicata la versione leggera sullo stesso link, con l'ok del proprietario.
- Dove: progetto Apps Script "App vendite 154", versione Google 23.
- Stato: completato
- Note: controllata dal vivo, riapertura 6 KB. Nel primo minuto dopo la pubblicazione Google può ancora rispondere con la versione vecchia e le foto mancano: si sistema riaprendo. Da valutare: la prima lettura di Responsabile dura circa 12 secondi. Gestionale non toccato.

### 2026-12-24 09:35 | claude | Ritiro tolto e conferma nell'app (v22)
- Fatto: tolto dal Gestionale il ritiro di un ordine segnato per errore (O-0045 e O-0046, tornati "Pagato"). Preparata la v22: ritiro e incasso di un ordine chiedono conferma.
- Dove: Gestionale (Ordini, Registro modifiche); progetti/app-vendite-154.
- Stato: da continuare
- Note: pagamenti e saldi invariati. App v22 non ancora online, serve l'ok del proprietario. 145 prove sul server e schermate superate.

### 2026-12-24 09:47 | claude | App v22 pubblicata, v23 pronta
- Fatto: pubblicata la v22 con l'ok del proprietario. Lo stesso ritiro (O-0045 e O-0046) era stato segnato di nuovo due volte: tolto. Preparata la v23.
- Dove: Apps Script "App vendite 154", versione Google 24; Gestionale (Ordini, Registro modifiche).
- Stato: da continuare
- Note: v23 non online, serve l'ok. 147 prove sul server e schermate superate. Nell'editor è già salvato il codice v23, il link pubblico usa la v22.

### 2026-12-24 09:54 | muse | Vetrina app 154: stand by
- Fatto: proprietario ha messo in pausa scelta tra link semplice alla pagina script ed endpoint JSON nativo e idee proposte dal collega; chiesto di dirlo all'altro Muse, messaggio in invio
- Dove: chat Calottino, conversazione collega, registro-bot LOG
- Stato: in pausa
- Note: vincoli proprietario: niente base Netlify, niente token Claude a regime, manutenzione semplice se cambia pagina. Foto e JSON test chiusi. Solo aggregati

### 2026-12-24 09:58 | claude | App v23 pubblicata
- Fatto: pubblicata la v23 sullo stesso link, con l'ok del proprietario. Il server rifiuta ritiri e incassi di ordini senza conferma.
- Dove: Apps Script "App vendite 154", versione Google 25.
- Stato: completato
- Note: dal vivo controllati pagina pubblica, Ordini e finestra di conferma (chiusa con "No"). Il rifiuto del server è provato solo con dati inventati. O-0045 e O-0046 risultano ancora da ritirare. Gestionale non toccato.

### 2026-12-24 10:15 | claude | Trovata la causa dei ritiri sbagliati, App v24 pronta
- Fatto: corretto un difetto nato con la v21. Il contenitore della pagina aveva lo stesso nome (`tutto`) del pulsante "Incassa e consegna": aperta la scheda ordini di un socio, ogni tocco nell'app valeva come quel pulsante. Così O-0045 e O-0046 si segnavano ritirati da soli.
- Dove: progetti/app-vendite-154 (GUSCIO_154 in server.gs; prove in prove/pochi-dati.js).
- Stato: da continuare
- Note: v24 non online, serve l'ok. Con la v22 e la v23 il tocco apre solo la conferma, ma può proporre "ha pagato e ritirato" al posto di "solo ritiro": rileggere prima di dire Sì. La voce delle 09:58 è imprecisa: con "No" la finestra di conferma si riapriva. Nessun altro ordine risulta ritirato o pagato il 24/12. Le prove delle schermate aprivano la pagina intera e non il guscio, per questo non l'avevano visto: ora una prova passa dal guscio.

### 2026-12-24 10:04 | claude | App v24 pubblicata
- Fatto: pubblicata la v24 sullo stesso link, con l'ok del proprietario.
- Dove: Apps Script "App vendite 154", versione Google 26.
- Stato: completato
- Note: controllato dal vivo in Ordini: il nome apre la scheda, "No" torna alla scheda, dopo la chiusura gli altri tocchi non fanno comparire nulla. O-0045 e O-0046 ancora da ritirare. Chi ha l'app aperta deve riaprirla. L'ora 10:15 della voce precedente è sbagliata: erano circa le 10:00.

### 2026-12-24 10:55 | muse | Check lavoro Claude 23-24/12
- Fatto: su richiesta proprietario verificati LOG e Riepilogo Gestionale. PayPal calcolato=reale 2.569,20, differenza 0; risultato anno parziale 830,50; app v20 statistiche, v21 leggera, v22-v24 conferma ritiri/incassi e correzione difetto guscio v21 che segnava ritiri da solo
- Dove: registro-bot LOG, Gestionale Riepilogo
- Stato: completato
- Note: restano costi mancanti 21 articoli su 39, margine sottostimato; ordini O-0045/O-0046 da ritirare. Solo aggregati

### 2026-12-24 20:46 | claude | Incasso di una maglietta senza scarico
- Fatto: su indicazione del proprietario registrati 10 € per una maglietta uscita prima dell'inventario. Solo l'incasso: nessun pezzo scalato dal magazzino.
- Dove: Gestionale (Prima nota riga 8, categoria "Altra entrata", PayPal).
- Stato: completato
- Note: metodo non indicato, quindi PayPal per regola generale. PayPal calcolato da 2.609,20 a 2.619,20 €. In Riepilogo la differenza è -50 € perché il saldo reale è quello letto il 23/12: 40 € di quote e questi 10 € sono del 24/12. Colletta non riletta. Risultato dell'anno da 867 a 877 €, sempre parziale.

### 2026-12-24 20:47 | claude | Spesa per un telegramma
- Fatto: su indicazione del proprietario registrata una spesa di 10 € per un telegramma, prelevata dalla colletta PayPal.
- Dove: Gestionale (Prima nota riga 9, categoria "Fiori / telegrammi", PayPal).
- Stato: completato
- Note: PayPal calcolato da 2.619,20 a 2.609,20 €. Differenza in Riepilogo -40 € finché non si rilegge la colletta. Risultato dell'anno da 877 a 867 €, sempre parziale.

### 2026-12-24 20:48 | claude | Quota di un socio già pagata
- Fatto: su indicazione del proprietario azzerato il debito di quota di un socio che aveva già pagato.
- Dove: Gestionale (Soci riga 27, colonne M e O).
- Stato: completato
- Note: nessun incasso registrato, saldo PayPal invariato (2.609,20 €). Quote da incassare da 2.795 a 2.735 €, soci non in regola da 27 a 26. Il socio resta nell'elenco come attivo.

### 2026-12-24 20:50 | claude | Tolto un socio doppio
- Fatto: su richiesta esplicita del proprietario tolta dai Soci la riga S023, doppione di S027. In Nomi soci il vecchio nome ora porta a S027, con una nota.
- Dove: Gestionale (Soci, riga 27 eliminata; Nomi soci riga 27).
- Stato: completato
- Note: eccezione documentata alla regola "non cancellare righe". Su S023 non c'erano pagamenti, vendite o ordini. Soci attivi da 119 a 118. Quote da incassare 2.735 € e PayPal 2.609,20 € invariati. Controlli sui soci tutti OK. Da qui in poi ID e numero di riga non coincidono più.

### 2026-12-25 23:10 | claude | Bar AVIO: app più veloce (versione 7)
- Fatto: schermate istantanee (dati salvati sul telefono, aggiornati in sottofondo); caffè registrato al tocco con coda sul telefono e salvataggio nel Foglio in sottofondo; nuovi tentativi se manca la rete, anche dopo aver chiuso l'app; nessun doppione (codice per registrazione controllato dal server); avviso chiaro se il salvataggio non riesce. Pubblicata la versione 7, link invariato.
- Dove: bar-avionici apps-script/Codice.gs e Index.html (commit a7f4770), deployment Apps Script, scheda progetti/bar-avionici.md
- Stato: completato
- Note: provato dal vivo sul profilo del proprietario (+1 caffè e annullato, Foglio invariato). Un altro thread (SMS a chi deve saldare) lavora su Codice.gs: fare git pull e confrontare con la versione online prima di pubblicare.

### 2026-12-25 23:07 | claude | Bar AVIO: SMS di fine mese a chi deve saldare
- Fatto: su richiesta del proprietario preparato l'invio automatico di SMS dal suo telefono Android, solo a chi è in debito, con importo nel testo. Progetto Apps Script separato dall'app web, invii senza doppi, dati cifrati. Sostituisce la "fase 0" wa.me rimandata il 20/12
- Dove: repo bar-avionici (`apps-script-sms/`, `docs/SMS.md`, `test/`), Foglio Bar Avionici (Persone J:K, schede SMS e SMS inviati), progetto Apps Script "Bar Avionici SMS"
- Stato: in corso
- Note: codice provato solo in simulazione. Mancano autorizzazione Google, app sul telefono, prova sul numero del proprietario e numeri dei colleghi. Invii automatici spenti fino ad allora. Numeri solo nel Foglio

### 2026-12-26 11:45 | claude | Bar AVIO: prova SMS riuscita
- Fatto: script autorizzato e telefono collegato dal proprietario. Corretta la partenza della prova (numero e spunta ravvicinati arrivavano in un solo evento). SMS di prova inviato dal telefono alle 11:43
- Dove: repo bar-avionici (`apps-script-sms/Sms.gs`, test, DIARIO), progetto Apps Script "Bar Avionici SMS"
- Stato: in corso
- Note: mancano i numeri in Persone J e l'accensione degli invii automatici, che spettano al proprietario

### 2026-12-26 13:06 | claude | Calottino 154: ultime 4 foto prodotto
- Fatto: inserite le foto di Patch Red Air, Patch 5000 ore, Lupetto vecchio modello e Sticker 154, ritagliate a 200×200 e alleggerite (4-9 KB)
- Dove: Drive "Foto app (piccole)", Gestionale foglio Prodotti X40:X43 (tolta "Foto da ricevere" dalla nota W43)
- Stato: fatto
- Note: verificate nella pagina pubblica dell'app. Nessuna modifica allo script

### 2026-12-26 13:07 | claude | Calottino 154: foto Patch Red Air sostituita
- Fatto: messa la foto giusta della Patch Red Air (quella precedente era sbagliata), 200×200, 8,5 KB
- Dove: Drive "Foto app (piccole)", Gestionale foglio Prodotti X40
- Stato: fatto
- Note: collegamento riletto nel foglio; non ancora rivista nella pagina dell'app (browser non raggiungibile). Nessuna modifica allo script
