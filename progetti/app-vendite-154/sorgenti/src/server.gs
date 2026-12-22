/**
 * CALOTTINO 154 – APP VENDITE RAPIDE (web-app + QR + widget Android)
 *
 * Cosa fa: un'app dal telefono con un pulsante (e la foto) per ogni prodotto.
 * Tocchi il prodotto, scegli quantità, cliente e pagamento, premi Registra:
 * la riga finisce nel foglio Vendite del Gestionale e la giacenza scende da sola.
 * C'è anche la scheda "Carico" per la merce che arriva, la scheda "Ultime" con il
 * tasto Annulla, la pagina con i QR da stampare e i link per i widget Android.
 * Non usa Claude né servizi esterni: gira tutto sul tuo account Google.
 *
 * INSTALLAZIONE (una volta sola, DA COMPUTER, circa 5 minuti)
 *  1. Apri https://script.google.com/create con l'account che possiede il Gestionale.
 *     In alto a sinistra rinomina il progetto in "App vendite 154".
 *  2. Cancella il testo che c'è, incolla TUTTO questo file e premi Salva (dischetto).
 *  3. Più sotto, in CONFIGURAZIONE, cambia il PIN (4-6 cifre, lo darai solo ai membri).
 *  4. Scegli la funzione "prova" accanto a "Esegui" e premi Esegui. Autorizza:
 *     il tuo account > "Avanzate" > "Vai a App vendite 154 (non sicuro)" > Consenti.
 *     Nel log deve comparire "TUTTO OK" con l'elenco dei prodotti.
 *  5. In alto a destra: Esegui il deployment > Nuovo deployment > icona ingranaggio >
 *     "App web". Esegui come: "Me". Chi ha accesso: "Chiunque". Premi Esegui il deployment.
 *     (Serve "Chiunque" perché il widget Android non sa fare l'accesso a Google.
 *      Senza il PIN nessuno può registrare niente.)
 *  6. Copia l'URL che finisce con /exec: è la tua app. Aprilo dal telefono.
 *
 * DOPO
 *  - Prodotti nuovi, prezzi, giacenze: basta modificarli nel foglio Prodotti, l'app li
 *    legge ogni volta. Non serve toccare lo script.
 *  - Foto: carica l'immagine su Drive, copia il link (Condividi > Copia link) e incollalo
 *    nel foglio Prodotti, colonna "Foto (link Drive)". Se la cella è vuota resta la foto di serie.
 *    Una foto cambiata può metterci fino a 6 ore a comparire (per tenere l'app veloce);
 *    per vederla subito usa un file nuovo con un link nuovo.
 *  - Se modifichi QUESTO script: Esegui il deployment > Gestisci deployment > matita >
 *    Versione: "Nuova versione" > Esegui il deployment. Così l'URL (e i QR) restano gli stessi.
 */

// ===================== CONFIGURAZIONE =====================
const APP154 = {
  SS_ID: '1F5F8jv7Xg1QTKc973hqWq88N2dr3I6-nWXAnDRiOIUA', // il Gestionale (non cambiarlo)
  VENDITORI: ['Nardi Lorenzo', 'Sanarica Luca', 'Caprara Giovanni', 'Losito Angelo', 'Marches Emanuele'],
  // Icona per i prodotti senza foto (codice: emoji)
  EMOJI: { 'MAG-ROSSA': '👕', 'CAPPELLINO': '🧢', 'COIN': '🪙', 'PATCH-GRUPPO': '🎖️',
           'TAGNAME': '🏷️', 'PORTACARTE': '💳', 'FELPA': '🧥', 'PANTALONE': '👖', 'PERSONALIZZ': '✏️' },
  // Kit iscrizione: cosa scala dal magazzino (come omaggio). taglia: true = si sceglie la taglia
  KIT: [{ codice: 'MAG-ROSSA', nome: 'Maglietta rossa', taglia: true }, { codice: 'MAG-NERA', nome: 'Maglietta nera', taglia: true },
        { codice: 'PATCH-GRUPPO', nome: 'Patch di Gruppo' }],
  TAGLIE: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  // Cartelle in Drive: rendiconti mensili in PDF e copie di sicurezza mensili
  CARTELLA_RENDICONTI: '1hpwKkjLqP-_UsZxumw9wnL_jzZ3E0RYw',
  CARTELLA_BACKUP: '1dNbBy3whmSp-EsOR0YOn-8yOWUg7xFlE',
  GIORNI_TRA_SOLLECITI: 14
};
// ==========================================================

let SS_CACHE154_ = null;
function ss154_() { return SS_CACHE154_ || (SS_CACHE154_ = SpreadsheetApp.openById(APP154.SS_ID)); }
// ---------- PIN personali (foglio "Venditori" del Gestionale: A nome, B impronta del PIN) ----------
// Ogni venditore sceglie il suo PIN al primo accesso. Per resettarlo: svuota la sua cella in colonna B.
const INTERNO154 = 'interno-' + Utilities.getUuid(); // chiave valida solo dentro lo script (widget)
let VEND_CACHE154_ = null;
function venditoriSheet154_() { return ss154_().getSheetByName('Venditori'); }
function venditoriPin154_() {
  if (VEND_CACHE154_) return VEND_CACHE154_;
  const sh = venditoriSheet154_(); const out = { nomi: [], hash: {}, riga: {}, ruolo: {} };
  if (!sh || sh.getLastRow() < 5) { out.nomi = APP154.VENDITORI.slice(); return (VEND_CACHE154_ = out); }
  sh.getRange(5, 1, sh.getLastRow() - 4, 4).getValues().forEach(function (r, i) {
    const n = String(r[0] || '').trim(); if (!n) return;
    out.ruolo[n] = ['Tesoriere', 'Responsabile'].indexOf(String(r[3]).trim()) > -1 ? String(r[3]).trim() : 'Venditore';
    out.nomi.push(n); out.hash[n] = String(r[1] || '').trim(); out.riga[n] = i + 5;
  });
  if (!out.nomi.length) out.nomi = APP154.VENDITORI.slice();
  return (VEND_CACHE154_ = out);
}
function venditori154_() { return venditoriPin154_().nomi; }
function impronta154_(chi, pin) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'calottino154|' + chi + '|' + pin, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function divTok154_(tok) { const t = String(tok == null ? '' : tok); const i = t.lastIndexOf('|'); return i < 0 ? { chi: '', pin: t.trim() } : { chi: t.slice(0, i).trim(), pin: t.slice(i + 1).trim() }; }
function pinOk154_(tok) { return verificaPin154_(tok) === ''; }
// '' = ok, altrimenti codice errore: PIN, NOPIN, BLOCCATO
function verificaPin154_(tok) {
  if (tok === INTERNO154) return '';
  const d = divTok154_(tok), v = venditoriPin154_();
  if (!d.chi || v.nomi.indexOf(d.chi) < 0) return 'PIN';
  if (!v.hash[d.chi]) return 'NOPIN';
  const cache = CacheService.getScriptCache(), kb = 'blk_' + d.chi;
  if (cache.get(kb + '_x')) return 'BLOCCATO';
  if (d.pin && impronta154_(d.chi, d.pin) === v.hash[d.chi]) return '';
  const n = Number(cache.get(kb) || 0) + 1; cache.put(kb, String(n), 900);
  if (n >= 5) { cache.put(kb + '_x', '1', 900); cache.remove(kb); }
  return 'PIN';
}
function chi154_(tok) { return tok === INTERNO154 ? 'Widget' : divTok154_(tok).chi; }
function ruolo154_(tok) { return tok === INTERNO154 ? 'Widget' : (venditoriPin154_().ruolo[divTok154_(tok).chi] || 'Venditore'); }
function gestore154_(tok) { return ['Tesoriere', 'Responsabile'].indexOf(ruolo154_(tok)) > -1; }
const SOLO_GESTORI154 = 'Lo può fare solo il tesoriere o il responsabile';
function statoPin(chi) { const v = venditoriPin154_(); chi = String(chi || '').trim(); return { esiste: v.nomi.indexOf(chi) > -1, impostato: !!v.hash[chi] }; }
function impostaPin(chi, pin) {
  chi = String(chi || '').trim(); pin = String(pin || '').trim();
  if (!/^\d{4,8}$/.test(pin)) return { errore: 'Il PIN deve avere da 4 a 8 cifre' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    VEND_CACHE154_ = null; const v = venditoriPin154_(), sh = venditoriSheet154_();
    if (!sh || !v.riga[chi]) return { errore: 'Venditore non trovato nel foglio Venditori' };
    if (v.hash[chi]) return { errore: 'Questo venditore ha già un PIN. Chiedi ad Angelo di resettarlo.' };
    sh.getRange(v.riga[chi], 2).setValue(impronta154_(chi, pin));
    sh.getRange(v.riga[chi], 3).setValue(new Date());
    VEND_CACHE154_ = null;
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function json154_(o) { return JSON.stringify(o).replace(/</g, '\\u003c'); }

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.azione === 'vendi') return venditaRapida154_(p);
  if (p.azione === 'wprodotti' || p.azione === 'wvendi' || p.azione === 'wannulla') return widgetClaude154_(p);
  const url = ScriptApp.getService().getUrl();
  const pinValido = pinOk154_(String(p.chi || '') + '|' + String(p.pin || ''));
  let html, titolo;
  if (p.pagina === 'qr') {
    titolo = 'QR e widget · Calottino 154';
    html = PAGINA_QR_154.replace('__INIT__', json154_({
      url: url,
      pin: pinValido ? String(p.pin).trim() : '',
      chi: venditori154_().indexOf(p.chi) > -1 ? p.chi : '',
      venditori: venditori154_(),
      prodotti: prodotti154_().map(function (x) { return { codice: x.codice, nome: x.nome }; })
    }));
  } else {
    titolo = 'Vendite 154';
    html = PAGINA_APP_154.replace('__INIT__', json154_({
      url: url,
      prodotto: p.p || '',
      pin: pinValido ? String(p.pin).trim() : '',
      chi: venditori154_().indexOf(p.chi) > -1 ? p.chi : '',
      venditori: venditori154_()
    }));
  }
  return HtmlService.createHtmlOutput(html)
    .setTitle(titolo)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover')
    .setFaviconUrl('https://angelolosito.github.io/calottino-avionici-154/assets/icona-154.png')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ---------- lettura prodotti ----------
function num154_(v) {
  if (v === '' || v === null || v === '-' || v === undefined) return null;
  const n = typeof v === 'number' ? v : Number(String(v).replace('€', '').replace(',', '.').trim());
  return isNaN(n) ? null : n;
}
function prodotti154_() {
  const sh = ss154_().getSheetByName('Prodotti');
  const n = Math.max(1, sh.getLastRow() - 4);
  const lastCol = Math.max(16, sh.getLastColumn());
  const head = sh.getRange(4, 1, 1, lastCol).getValues()[0];
  let colFoto = -1, colCat = -1, colOrd = -1;
  head.forEach(function (h, i) { const t = String(h).trim(); if (colFoto < 0 && /^foto/i.test(t)) colFoto = i; if (colCat < 0 && /^categoria/i.test(t)) colCat = i; if (colOrd < 0 && /^ordine/i.test(t)) colOrd = i; });
  const rows = sh.getRange(5, 1, n, lastCol).getValues();
  const out = [];
  rows.forEach(function (r, i) {
    const codice = String(r[0]).trim();
    if (!codice) return;
    out.push({
      riga: i + 5, codice: codice, nome: String(r[1] || codice), variante: String(r[2] || ''),
      pi: num154_(r[7]), pe: num154_(r[8]),
      giacenza: String(r[2]).indexOf('nessuna giacenza') > -1 ? null : (num154_(r[14]) === null ? 0 : num154_(r[14])),
      soglia: num154_(r[15]),
      fotoLink: colFoto < 0 ? '' : String(r[colFoto] || '').trim(),
      cat: colCat < 0 ? '' : String(r[colCat] || '').trim(),
      ord: colOrd < 0 ? null : num154_(r[colOrd])
    });
  });
  return out;
}
function giacenza154_(codice) {
  SpreadsheetApp.flush();
  const p = prodotti154_().filter(function (x) { return x.codice === codice; })[0];
  return p ? p.giacenza : null;
}

// ---------- taglie (foglio "Taglie": A codice, I:N giacenza XS..XXL) ----------
function taglieGiac154_() {
  const sh = ss154_().getSheetByName('Taglie'); const out = {};
  if (!sh || sh.getLastRow() < 5) return out;
  const head = sh.getRange(4, 9, 1, 6).getValues()[0].map(function (h) { return String(h).trim(); });
  sh.getRange(5, 1, sh.getLastRow() - 4, 14).getValues().forEach(function (r) {
    const c = String(r[0]).trim(); if (!c) return;
    const g = {}; head.forEach(function (t, k) { g[t] = num154_(r[8 + k]) || 0; }); out[c] = g;
  });
  return out;
}
function taglieDi154_(codice) { SpreadsheetApp.flush(); return taglieGiac154_()[codice] || null; }
function tagliaOk154_(t) { return APP154.TAGLIE.indexOf(String(t || '')) > -1 ? String(t) : ''; }

// ---------- foto dal Foglio (colonna "Foto (link Drive)" di Prodotti: link di un'immagine su Drive) ----------
// legge dalla cache tutte le foto con due sole chiamate; null = da caricare da Drive
function fotoMolte154_(links) {
  const out = links.map(function () { return null; });
  try {
    const cache = CacheService.getScriptCache();
    const ids = links.map(function (l) { const m = String(l || '').match(/[-\w]{25,}/); return m ? m[0] : ''; });
    const k0 = ids.filter(String).map(function (id) { return 'f3_' + id; });
    if (!k0.length) return links.map(function (l, i) { return ids[i] ? null : ''; });
    const n = cache.getAll(k0), kc = [];
    ids.forEach(function (id) { const v = id && n['f3_' + id]; if (v && v !== 'X') for (let k = 0; k < +v; k++) kc.push('f3_' + id + '_' + k); });
    const parts = kc.length ? cache.getAll(kc) : {};
    ids.forEach(function (id, i) {
      if (!id) { out[i] = ''; return; }
      const v = n['f3_' + id];
      if (v === 'X') { out[i] = ''; return; }
      if (!v) return;
      let s = '';
      for (let k = 0; k < +v; k++) { const pz = parts['f3_' + id + '_' + k]; if (pz == null) return; s += pz; }
      out[i] = s;
    });
  } catch (e) {}
  return out;
}
function fotoDaDrive154_(link) {
  if (!link) return '';
  const m = String(link).match(/[-\w]{25,}/);
  if (!m) return '';
  const cache = CacheService.getScriptCache();
  const key = 'f3_' + m[0];
  const n = cache.get(key);
  if (n === 'X') return '';
  if (n) {
    const keys = []; for (let k = 0; k < +n; k++) keys.push(key + '_' + k);
    const parts = cache.getAll(keys);
    if (keys.every(function (k) { return parts[k] != null; })) return keys.map(function (k) { return parts[k]; }).join('');
  }
  let out = '';
  for (let t = 0; t < 2 && !out; t++) {
    try {
      const f = DriveApp.getFileById(m[0]);
      let b = null;
      if (f.getSize() > 0 && f.getSize() < 40000) b = f.getBlob();
      else { try { b = f.getThumbnail(); } catch (e) {}
        if (!b || b.getBytes().length < 200) { const o = f.getBlob(); if (o.getBytes().length < 300000) b = o; } }
      if (b && b.getBytes().length >= 200) out = 'data:' + (b.getContentType() || 'image/jpeg') + ';base64,' + Utilities.base64Encode(b.getBytes());
    } catch (e) { out = ''; }
    if (!out && t === 0) Utilities.sleep(400);
  }
  try {
    if (!out) cache.put(key, 'X', 120);
    else {
      const CH = 90000, vals = {}; let c = 0;
      for (let k = 0; k < out.length; k += CH) vals[key + '_' + (c++)] = out.slice(k, k + CH);
      cache.putAll(vals, 21600); cache.put(key, String(c), 21600);
    }
  } catch (e) {}
  return out;
}

// ---------- funzioni chiamate dall'app ----------
function venditori() { return venditori154_(); }

function dati(pin) {
  const e = verificaPin154_(pin); if (e) return { errore: e };
  return {
    venditori: venditori154_(),
    soci: soci154_(),
    ruolo: ruolo154_(pin), chiuso: giorno154_(chiusoFino154_()),
    tariffe: tariffe154_(),
    kit: APP154.KIT, taglie: APP154.TAGLIE,
    prodotti: (function (ps) { const tg = taglieGiac154_(); ps.forEach(function (x) { if (tg[x.codice]) x.gt = tg[x.codice]; }); const fm = fotoMolte154_(ps.map(function (x) { return x.fotoLink; })); return ps.map(function (x, i) { x.fotoPre = fm[i]; return x; }); })(prodotti154_()).map(function (x) {
      x.foto = (x.fotoPre != null ? x.fotoPre : fotoDaDrive154_(x.fotoLink)) || FOTO_154[x.codice] || ''; delete x.fotoPre;
      delete x.fotoLink;
      x.emoji = APP154.EMOJI[x.codice] || '📦';
      delete x.riga;
      return x;
    })
  };
}

function primaRigaLibera154_(sh) {
  const n = Math.max(1, sh.getMaxRows() - 4);
  const colB = sh.getRange(5, 2, n, 1).getValues();
  for (let i = 0; i < colB.length; i++) if (colB[i][0] === '') return i + 5;
  sh.insertRowsAfter(sh.getMaxRows(), 100);
  return n + 5;
}
// Se la riga non ha le formule (righe aggiunte in fondo), le copia dalla riga 5.
function copiaFormule154_(sh, row) {
  const lastCol = sh.getLastColumn();
  const modello = sh.getRange(5, 1, 1, lastCol).getFormulas()[0];
  const qui = sh.getRange(row, 1, 1, lastCol).getFormulas()[0];
  modello.forEach(function (f, c) {
    if (f && !qui[c]) sh.getRange(5, c + 1).copyTo(sh.getRange(row, c + 1), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);
  });
}
function nuovoId154_() { return 'app-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900); }
function oggi154_() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

function registraVendita(pin, v) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const prod = prodotti154_().filter(function (x) { return x.codice === String(v.codice); })[0];
  if (!prod) return { errore: 'Prodotto sconosciuto: ' + v.codice };
  const qta = Math.round(Number(v.qta));
  if (!(qta >= 1 && qta <= 500)) return { errore: 'Quantità non valida' };
  const cliente = ['Interno', 'Esterno', 'Omaggio'].indexOf(v.cliente) > -1 ? v.cliente : 'Interno';
  const pag = cliente === 'Omaggio' ? '' : (['Contanti', 'PayPal'].indexOf(v.pagamento) > -1 ? v.pagamento : 'Contanti');
  const chi = pin === INTERNO154 ? (venditori154_().indexOf(v.venditore) > -1 ? v.venditore : 'Widget') : chi154_(pin);
  const listino = cliente === 'Esterno' ? (prod.pe !== null ? prod.pe : prod.pi) : (prod.pi !== null ? prod.pi : prod.pe);
  if (cliente !== 'Omaggio' && listino === null) return { errore: 'Prezzo non ancora inserito nel Gestionale' };
  const pu = cliente === 'Omaggio' ? 0 : listino;
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const acq = socioDaTesto154_(v.acquirente);
  const id = nuovoId154_();
  const conTaglie = !!taglieGiac154_()[prod.codice];
  const taglia = conTaglie ? tagliaOk154_(v.taglia) : '';
  if (conTaglie && !taglia && !v.widget) return { errore: 'Scegli la taglia' };

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ve = ss154_().getSheetByName('Vendite');
    const row = primaRigaLibera154_(ve);
    copiaFormule154_(ve, row);
    ve.getRange(row, 1).setValue(oggi154_());
    ve.getRange(row, 2).setValue(prod.codice);
    ve.getRange(row, 4).setValue(qta);
    ve.getRange(row, 5).setValue(cliente);
    ve.getRange(row, 6).setValue(pu); // prezzo fermo: se domani cambia il listino, questa vendita non cambia
    ve.getRange(row, 8).setValue(pag);
    ve.getRange(row, 9).setValue(chi);
    ve.getRange(row, 10).setValue(acq.nome);
    if (acq.id) ve.getRange(row, 16).setValue(acq.id);
    ve.getRange(row, 11).setValue((v.widget ? 'da widget' : 'da app') + ' #' + id);
    if (taglia) ve.getRange(row, 15).setValue(taglia);
  } finally { lock.releaseLock(); }

  const g = giacenza154_(prod.codice);
  return {
    id: id, codice: prod.codice, giacenza: g, gt: conTaglie ? taglieDi154_(prod.codice) : null,
    messaggio: qta + '× ' + prod.nome + (taglia ? ' ' + taglia : '') + (cliente === 'Omaggio' ? ' · omaggio' : ' · ' + (pu * qta) + ' € ' + pag)
  };
}

function registraCarico(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const prod = prodotti154_().filter(function (x) { return x.codice === String(c.codice); })[0];
  if (!prod) return { errore: 'Prodotto sconosciuto: ' + c.codice };
  const qta = Math.round(Number(c.qta));
  if (!(qta >= 1 && qta <= 5000)) return { errore: 'Quantità non valida' };
  const pagato = ['Contanti', 'PayPal', 'Non dalla cassa'].indexOf(c.pagato) > -1 ? c.pagato : 'Non dalla cassa';
  const id = nuovoId154_();
  const conTaglie = !!taglieGiac154_()[prod.codice];
  const taglia = conTaglie ? tagliaOk154_(c.taglia) : '';
  if (conTaglie && !taglia) return { errore: 'Scegli la taglia' };
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ca = ss154_().getSheetByName('Carichi');
    const row = primaRigaLibera154_(ca);
    copiaFormule154_(ca, row);
    ca.getRange(row, 1).setValue(oggi154_());
    ca.getRange(row, 2).setValue(prod.codice);
    ca.getRange(row, 4).setValue(qta);
    if (c.costo !== '' && c.costo !== null && !isNaN(Number(c.costo))) ca.getRange(row, 5).setValue(Number(c.costo));
    ca.getRange(row, 7).setValue(String(c.fornitore || '').slice(0, 80));
    ca.getRange(row, 9).setValue(pagato);
    // sopra soglia e pagato dalla cassa: "Approvato da" resta vuoto finché firma un'altra persona
    const daFirmare = pagato !== 'Non dalla cassa' && (Number(c.costo) || 0) * qta > soglia154_();
    ca.getRange(row, 10).setValue(daFirmare ? '' : chi154_(pin));
    ca.getRange(row, 11).setValue('da app #' + id + ' · registrato da ' + chi154_(pin));
    if (taglia) ca.getRange(row, 12).setValue(taglia);
  } finally { lock.releaseLock(); }
  return { id: id, codice: prod.codice, giacenza: giacenza154_(prod.codice), gt: conTaglie ? taglieDi154_(prod.codice) : null,
    messaggio: 'Carico registrato: +' + qta + ' ' + prod.nome + (taglia ? ' ' + taglia : '') };
}

// Colonne da svuotare per annullare (le formule restano) e colonna delle note con #id
const ANNULLA_154 = { 'Vendite': [1, 2, 4, 5, 8, 9, 10, 11, 15], 'Carichi': [1, 2, 4, 5, 7, 8, 9, 10, 11, 12], 'Quote': [1, 2, 3, 4, 5, 6, 7, 8, 9] };
const NOTE_154 = { 'Vendite': 11, 'Carichi': 11, 'Quote': 9 };

// Formule da rimettere nelle celle che l'app riempie con un valore (prezzo, importo, ID socio)
const FORMULE_154 = { 'Vendite': [6, 16], 'Carichi': [], 'Quote': [6, 10] };
const CHI_154 = { 'Vendite': 9, 'Carichi': 10, 'Quote': 8 };
const IMPORTO_154 = { 'Vendite': 7, 'Carichi': 6, 'Quote': 6 };

function rimettiFormule154_(sh, row, cols) {
  cols.forEach(function (c) {
    const f = sh.getRange(5, c, sh.getMaxRows() - 4, 1).getFormulas();
    for (let i = f.length - 1; i >= 0; i--) if (f[i][0] && i + 5 !== row) { sh.getRange(i + 5, c).copyTo(sh.getRange(row, c), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false); return; }
  });
}
// Tutte le righe scritte dall'app con questo #id: { nome, sh, righe: [{ row, v }] }
function trovaRighe154_(id) {
  const ss = ss154_();
  for (const nome in ANNULLA_154) {
    const sh = ss.getSheetByName(nome);
    const n = Math.max(1, sh.getLastRow() - 4);
    const righe = [];
    sh.getRange(5, 1, n, Math.min(16, sh.getMaxColumns())).getValues().forEach(function (r, i) {
      if (String(r[NOTE_154[nome] - 1]).indexOf('#' + id) > -1) righe.push({ row: i + 5, v: r });
    });
    if (righe.length) return { nome: nome, sh: sh, righe: righe };
  }
  return null;
}
// '' = si può correggere, altrimenti il motivo del no
function puoCorreggere154_(pin, id, t) {
  const chiuso = t.righe.map(function (x) { return meseChiuso154_(x.v[0]); }).filter(String)[0];
  if (chiuso) return chiuso + ' Registra una correzione nel mese in corso.';
  if (gestore154_(pin)) return '';
  const eta = Date.now() - Number(String(id).split('-')[1]);
  if (pin === INTERNO154) return eta < 3600000 ? '' : 'Dal widget si annulla solo entro un\'ora';
  if (String(t.righe[0].v[CHI_154[t.nome] - 1]) !== chi154_(pin) && String(t.righe[0].v[NOTE_154[t.nome] - 1]).indexOf('registrato da ' + chi154_(pin)) < 0) return 'Puoi correggere solo quello che hai registrato tu. ' + SOLO_GESTORI154 + '.';
  if (t.nome === 'Quote') return eta < 600000 ? '' : 'Le quote si correggono entro 10 minuti. Dopo ' + SOLO_GESTORI154.toLowerCase() + '.';
  return eta < 86400000 ? '' : 'Sono passate più di 24 ore. ' + SOLO_GESTORI154 + '.';
}
function motivo154_(m) { return String(m || '').trim().replace(/\s+/g, ' ').slice(0, 200); }
function descriviRiga154_(nome, v) {
  if (nome === 'Quote') return [giorno154_(v[0]), v[1], v[2], v[3] ? v[3] + ' mesi' : '', (Number(v[5]) || 0) + ' €', v[6]].filter(String).join(' · ');
  if (nome === 'Carichi') return [giorno154_(v[0]), v[1], v[11], '+' + v[3], v[4] === '' ? '' : v[4] + ' €/pz', v[8]].filter(String).join(' · ');
  return [giorno154_(v[0]), v[1], v[14], v[3] + ' pz', v[4], (Number(v[6]) || 0) + ' €', v[7], v[9]].filter(String).join(' · ');
}

function annulla(pin, id, motivo) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!/^app-\d+-\d+$/.test(String(id))) return { errore: 'Registrazione non valida' };
  motivo = pin === INTERNO154 ? 'annullata dal widget' : motivo154_(motivo);
  if (motivo.length < 3) return { errore: 'Scrivi il motivo dell\'annullamento' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let t;
  try {
    t = trovaRighe154_(id);
    if (!t) return { errore: 'Non trovata (forse già annullata)' };
    const no = puoCorreggere154_(pin, id, t); if (no) return { errore: no };
    let tot = 0;
    t.righe.forEach(function (x) {
      ANNULLA_154[t.nome].forEach(function (c) { t.sh.getRange(x.row, c).clearContent(); });
      if (FORMULE_154[t.nome].length) rimettiFormule154_(t.sh, x.row, FORMULE_154[t.nome]);
      tot += Number(x.v[IMPORTO_154[t.nome] - 1]) || 0;
    });
    registro154_(pin, 'Annullata', t.nome, '#' + id, t.righe.map(function (x) { return descriviRiga154_(t.nome, x.v); }).join(' | '), 'riga svuotata', tot, motivo);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const codici = t.righe.map(function (x) { return String(x.v[1]); });
  if (t.nome === 'Quote') return { quota: true, socio: codici[0], residuo: residuo154_(codici[0]), messaggio: 'Annullata ✔' };
  const giacenze = {}, tg = taglieGiac154_(), gts = {}, ps = {};
  prodotti154_().forEach(function (p) { ps[p.codice] = p.giacenza; });
  codici.forEach(function (c) { giacenze[c] = ps[c]; if (tg[c]) gts[c] = tg[c]; });
  return { codice: codici[0], giacenza: giacenze[codici[0]], giacenze: giacenze, gts: gts, messaggio: 'Annullata ✔' };
}

function ultime(pin) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ss = ss154_();
  const nomi = {};
  prodotti154_().forEach(function (p) { nomi[p.codice] = p.nome; });
  const tz = Session.getScriptTimeZone();
  const out = [];
  ['Vendite', 'Carichi'].forEach(function (nome) {
    const sh = ss.getSheetByName(nome);
    const n = Math.max(1, sh.getLastRow() - 4);
    const rows = sh.getRange(5, 1, n, nome === 'Vendite' ? 15 : 12).getValues();
    const visti = {};
    rows.forEach(function (r) {
      const m = String(r[10]).match(/#(app-(\d+)-\d+)/);
      if (!m || !r[1]) return;
      if (/^kit iscrizione/i.test(String(r[10]))) {
        if (visti[m[1]]) return;
        visti[m[1]] = 1;
        const t = String(r[10]).match(/\(([^)]*)\)/);
        out.push({ ts: Number(m[2]), id: m[1], tipo: 'kit', nome: 'Kit iscrizione', qta: '',
          quando: Utilities.formatDate(new Date(Number(m[2])), tz, 'dd/MM HH:mm'),
          dettaglio: [r[9], t ? t[1] : '', r[8]].filter(String).join(' · '), codice: '', cliente: '', pag: '', acquirente: String(r[9] || ''), costo: '', fornitore: '' });
        return;
      }
      const quando = Utilities.formatDate(new Date(Number(m[2])), tz, 'dd/MM HH:mm');
      out.push({
        ts: Number(m[2]), id: m[1], tipo: nome === 'Carichi' ? 'carico' : 'vendita',
        nome: (nomi[r[1]] || r[1]) + (String(r[nome === 'Vendite' ? 14 : 11] || '') ? ' ' + r[nome === 'Vendite' ? 14 : 11] : ''), qta: r[3], quando: quando,
        taglia: String(r[nome === 'Vendite' ? 14 : 11] || ''),
        dettaglio: nome === 'Carichi' ? ('carico · ' + (r[9] || '')) : ([r[4], r[7], r[8]].filter(String).join(' · ')),
        codice: String(r[1]),
        cliente: nome === 'Carichi' ? '' : String(r[4] || ''),
        pag: String((nome === 'Carichi' ? r[8] : r[7]) || ''),
        acquirente: nome === 'Carichi' ? '' : String(r[9] || ''),
        costo: nome === 'Carichi' ? (r[4] === '' ? '' : Number(r[4])) : '',
        fornitore: nome === 'Carichi' ? String(r[6] || '') : ''
      });
    });
  });
  const qs = ss.getSheetByName('Quote');
  if (qs) {
    const nq = Math.max(1, qs.getLastRow() - 4);
    qs.getRange(5, 1, nq, 9).getValues().forEach(function (r) {
      const m = String(r[8]).match(/#(app-(\d+)-\d+)/);
      if (!m || !r[1]) return;
      const isc = r[2] === 'Iscrizione';
      out.push({
        ts: Number(m[2]), id: m[1], tipo: 'quota', nome: String(r[1]), qta: isc ? '' : r[3],
        quando: Utilities.formatDate(new Date(Number(m[2])), tz, 'dd/MM HH:mm'),
        dettaglio: [isc ? 'iscrizione' : 'quota', (Number(r[5]) || 0) + ' €', r[6], r[7]].filter(String).join(' · '),
        socio: String(r[1]), qtipo: isc ? 'iscrizione' : 'mesi', mesi: isc ? '' : Number(r[3]) || 1,
        pag: String(r[6] || ''), codice: '', cliente: '', acquirente: '', costo: '', fornitore: ''
      });
    });
  }
  out.sort(function (a, b) { return b.ts - a.ts; });
  return out.slice(0, 15);
}

// Modifica una registrazione fatta con l'app (quantità, cliente, pagamento, acquirente / costo, fornitore)
function modifica(pin, id, v) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!/^app-\d+-\d+$/.test(String(id))) return { errore: 'Registrazione non valida' };
  v = v || {};
  const motivo = motivo154_(v.motivo);
  if (motivo.length < 3) return { errore: 'Scrivi il motivo della modifica' };
  if (v.quota) return modificaQuota154_(pin, id, v, motivo);
  const qta = Math.round(Number(v.qta));
  if (!(qta >= 1 && qta <= 5000)) return { errore: 'Quantità non valida' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let codice = '';
  try {
    const t = trovaRighe154_(id);
    if (!t || t.nome === 'Quote') return { errore: 'Non trovata (forse annullata)' };
    if (t.righe.length > 1) return { errore: 'Il kit non si modifica: annullalo e registralo di nuovo' };
    const no = puoCorreggere154_(pin, id, t); if (no) return { errore: no };
    const sh = t.sh, row = t.righe[0].row, r = t.righe[0].v;
    codice = String(r[1]);
    const prima = descriviRiga154_(t.nome, r), impPrima = Number(r[IMPORTO_154[t.nome] - 1]) || 0;
    const taglia = v.taglia && tagliaOk154_(v.taglia);
    if (t.nome === 'Vendite') {
      const cliente = ['Interno', 'Esterno', 'Omaggio'].indexOf(v.cliente) > -1 ? v.cliente : 'Interno';
      const pag = cliente === 'Omaggio' ? '' : (['Contanti', 'PayPal'].indexOf(v.pagamento) > -1 ? v.pagamento : 'Contanti');
      let pu = Number(r[5]) || 0; // stesso tipo di cliente: resta il prezzo di quel giorno
      if (cliente !== String(r[4])) {
        const prod = prodotti154_().filter(function (x) { return x.codice === codice; })[0] || { pi: null, pe: null };
        const l = cliente === 'Esterno' ? (prod.pe !== null ? prod.pe : prod.pi) : (prod.pi !== null ? prod.pi : prod.pe);
        if (cliente !== 'Omaggio' && l === null) return { errore: 'Prezzo non ancora inserito nel Gestionale' };
        pu = cliente === 'Omaggio' ? 0 : l;
      }
      const acq = socioDaTesto154_(v.acquirente);
      sh.getRange(row, 5).setValue(cliente);
      sh.getRange(row, 6).setValue(pu);
      sh.getRange(row, 8).setValue(pag);
      sh.getRange(row, 10).setValue(acq.nome);
      if (acq.id) sh.getRange(row, 16).setValue(acq.id); else rimettiFormule154_(sh, row, [16]);
    } else {
      const c = v.costo === '' || v.costo === null || v.costo === undefined ? '' : Number(v.costo);
      if (c === '' || isNaN(c)) sh.getRange(row, 5).clearContent(); else sh.getRange(row, 5).setValue(c);
      sh.getRange(row, 7).setValue(String(v.fornitore || '').slice(0, 80));
      sh.getRange(row, 9).setValue(['Contanti', 'PayPal', 'Non dalla cassa'].indexOf(v.pagato) > -1 ? v.pagato : 'Non dalla cassa');
    }
    sh.getRange(row, 4).setValue(qta);
    if (taglia) sh.getRange(row, t.nome === 'Vendite' ? 15 : 12).setValue(taglia);
    if (String(r[10]).indexOf('modificata') < 0) sh.getRange(row, 11).setValue(String(r[10]) + ' · modificata');
    SpreadsheetApp.flush();
    const dopo = sh.getRange(row, 1, 1, 16).getValues()[0];
    registro154_(pin, 'Modificata', t.nome, '#' + id, prima, descriviRiga154_(t.nome, dopo), (Number(dopo[IMPORTO_154[t.nome] - 1]) || 0) - impPrima, motivo);
  } finally { lock.releaseLock(); }
  return { codice: codice, giacenza: giacenza154_(codice), gt: taglieDi154_(codice), messaggio: 'Modificata ✔' };
}

// ---------- quote soci ----------
function tariffe154_() {
  const v = ss154_().getSheetByName('Riepilogo').getRange(9, 3, 3, 1).getValues();
  return { mese: num154_(v[0][0]) || 10, iscrNav: num154_(v[1][0]) || 30, iscrAltro: num154_(v[2][0]) || 30 };
}
function soci154_() {
  const sh = ss154_().getSheetByName('Soci');
  const n = Math.max(1, sh.getLastRow() - 4);
  const out = [];
  sh.getRange(5, 1, n, 16).getValues().forEach(function (r, i) {
    const nome = String(r[0]).trim();
    if (!nome || /ESEMPIO/i.test(nome)) return;
    out.push({ nome: nome, id: String(r[15] || ''), riga: i + 5, cat: String(r[2] || ''), stato: String(r[4] || ''), iscr: String(r[6] || ''),
      residuo: num154_(r[9]), reparto: String(r[13] || '') });
  });
  return out;
}
function socio154_(nome) {
  nome = String(nome || '').trim();
  if (!nome) return undefined;
  const ss = soci154_(), diretto = ss.filter(function (x) { return x.nome === nome || x.id === nome; })[0];
  if (diretto) return diretto;
  const id = nomiSoci154_()[nome]; // un nome vecchio porta allo stesso socio
  return id ? ss.filter(function (x) { return x.id === id; })[0] : undefined;
}
function residuo154_(nome) { const s = socio154_(nome); return s ? s.residuo : null; }
function importoQuota154_(so, tipo, mesi) {
  const t = tariffe154_();
  return tipo === 'iscrizione' ? (so.cat === 'Navigante' ? t.iscrNav : t.iscrAltro) : t.mese * mesi;
}
function leggiQuota154_(q) {
  const tipo = q.tipo === 'iscrizione' ? 'iscrizione' : 'mesi';
  const mesi = tipo === 'mesi' ? Math.round(Number(q.mesi)) : 0;
  if (tipo === 'mesi' && !(mesi >= 1 && mesi <= 12)) return { errore: 'Mesi non validi (da 1 a 12)' };
  const pag = ['Contanti', 'PayPal'].indexOf(q.pagamento) > -1 ? q.pagamento : 'Contanti';
  return { tipo: tipo, mesi: mesi, pag: pag };
}

function registraQuota(pin, q) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const so = socio154_(q.socio);
  if (!so) return { errore: 'Socio non trovato: ' + q.socio };
  const l = leggiQuota154_(q);
  if (l.errore) return l;
  if (l.tipo === 'iscrizione' && so.iscr === 'Sì') return { errore: so.nome + ' ha già pagato l\'iscrizione' };
  const imp = importoQuota154_(so, l.tipo, l.mesi);
  const chi = chi154_(pin);
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const id = nuovoId154_();
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Quote');
    const row = primaRigaLiberaCol154_(sh, 2);
    sh.getRange(row, 1, 1, 10).setValues([[oggi154_(), so.nome, l.tipo === 'iscrizione' ? 'Iscrizione' : 'Quota mensile',
      l.tipo === 'iscrizione' ? '' : l.mesi, new Date().getFullYear(), imp, l.pag, chi, 'da app #' + id, so.id]]);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { id: id, quota: true, socio: so.nome, residuo: residuo154_(so.nome),
    messaggio: so.nome + ' · ' + (l.tipo === 'iscrizione' ? 'iscrizione' : l.mesi + (l.mesi === 1 ? ' mese' : ' mesi')) + ' · ' + imp + ' € ' + l.pag };
}

function modificaQuota154_(pin, id, v, motivo) {
  const l = leggiQuota154_(v);
  if (l.errore) return l;
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let socio = '';
  try {
    const t = trovaRighe154_(id);
    if (!t || t.nome !== 'Quote') return { errore: 'Non trovata (forse annullata)' };
    const no = puoCorreggere154_(pin, id, t); if (no) return { errore: no };
    const row = t.righe[0].row, r = t.righe[0].v;
    const so = socio154_(r[9]) || socio154_(r[1]) || { nome: String(r[1]), cat: '' };
    socio = so.nome;
    const imp = importoQuota154_(so, l.tipo, l.mesi);
    const nuova = r.slice(0, 9);
    nuova[2] = l.tipo === 'iscrizione' ? 'Iscrizione' : 'Quota mensile'; nuova[3] = l.tipo === 'iscrizione' ? '' : l.mesi; nuova[5] = imp; nuova[6] = l.pag;
    t.sh.getRange(row, 3, 1, 5).setValues([nuova.slice(2, 7)]);
    if (String(r[8]).indexOf('modificata') < 0) t.sh.getRange(row, 9).setValue(String(r[8]) + ' · modificata');
    registro154_(pin, 'Modificata', 'Quote', '#' + id, descriviRiga154_('Quote', r), descriviRiga154_('Quote', nuova), imp - (Number(r[5]) || 0), motivo);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { quota: true, socio: socio, residuo: residuo154_(socio), messaggio: 'Modificata ✔' };
}

// Kit iscrizione: scala i pezzi del kit come omaggio (stesso #id su tutte le righe) e segna il kit nel foglio Soci
function registraKit(pin, k) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const socio = String(k.socio || '').trim().slice(0, 80);
  if (!socio) return { errore: 'Scrivi a chi va il kit' };
  const taglie = k.taglie || {};
  const prodotti = prodotti154_();
  const pezzi = [];
  for (let i = 0; i < APP154.KIT.length; i++) {
    const it = APP154.KIT[i];
    if (!prodotti.some(function (x) { return x.codice === it.codice; })) return { errore: 'Prodotto del kit non trovato nel foglio Prodotti: ' + it.codice };
    const t = it.taglia ? String(taglie[it.codice] || '') : '';
    if (it.taglia && APP154.TAGLIE.indexOf(t) < 0) return { errore: 'Scegli la taglia: ' + it.nome };
    pezzi.push({ codice: it.codice, nome: it.nome, taglia: t });
  }
  const desc = pezzi.filter(function (p) { return p.taglia; }).map(function (p) { return p.nome.replace(/^Maglietta /i, '') + ' ' + p.taglia; }).join(', ');
  const chi = chi154_(pin);
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const id = nuovoId154_();
  const so = socio154_(socio);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = ss154_();
    const ve = ss.getSheetByName('Vendite');
    pezzi.forEach(function (p) {
      const row = primaRigaLibera154_(ve);
      copiaFormule154_(ve, row);
      ve.getRange(row, 1).setValue(oggi154_());
      ve.getRange(row, 2).setValue(p.codice);
      ve.getRange(row, 4).setValue(1);
      ve.getRange(row, 5).setValue('Omaggio');
      ve.getRange(row, 6).setValue(0);
      ve.getRange(row, 8).setValue('');
      ve.getRange(row, 9).setValue(chi);
      ve.getRange(row, 10).setValue(so ? so.nome : socio);
      if (so) ve.getRange(row, 16).setValue(so.id);
      ve.getRange(row, 11).setValue('kit iscrizione' + (desc ? ' (' + desc + ')' : '') + ' · da app #' + id);
      if (p.taglia) ve.getRange(row, 15).setValue(p.taglia);
    });
    if (so) {
      ss.getSheetByName('Soci').getRange(so.riga, 6).setValue('Sì');
    }
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const giacenze = {}, tgK = taglieGiac154_(), gts = {};
  pezzi.forEach(function (p) { giacenze[p.codice] = giacenza154_(p.codice); if (tgK[p.codice]) gts[p.codice] = tgK[p.codice]; });
  return { id: id, giacenze: giacenze, gts: gts, socio: so ? so.nome : socio, kit: true,
    messaggio: 'Kit iscrizione a ' + socio + (desc ? ' · ' + desc : '') };
}

// Nuovo socio dall'app (es. arrivato da poco): va in fondo al foglio Soci
function aggiungiSocio(pin, s) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const nome = String(s.nome || '').trim().replace(/\s+/g, ' ').toUpperCase().slice(0, 60);
  if (nome.length < 2) return { errore: 'Scrivi il cognome' };
  const dop = doppione154_(nome, '');
  if (dop.uguale) return { errore: nome + ' esiste già come ' + dop.uguale + '. Se è un\'altra persona aggiungi l\'iniziale.' };
  if (dop.simili.length && !s.sicuro) return { simili: dop.simili, nome: nome };
  const cat = s.categoria === 'Navigante' ? 'Navigante' : 'Altro';
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Soci');
    const row = primaRigaLiberaCol154_(sh, 1);
    copiaFormule154_(sh, row);
    let idS = String(sh.getRange(row, 16).getValue() || '');
    if (!idS) { idS = prossimoIdSocio154_(sh); sh.getRange(row, 16).setValue(idS); }
    ricordaNome154_(nome, idS, '');
    sh.getRange(row, 1).setValue(nome);
    sh.getRange(row, 3).setValue(cat);
    sh.getRange(row, 4).setValue(oggi154_());
    sh.getRange(row, 5).setValue('Attivo');
    sh.getRange(row, 6).setValue('No');
    sh.getRange(row, 13).setValue('aggiunto dall\'app da ' + chi154_(pin));
    sh.getRange(row, 14).setValue(String(s.reparto || '').toUpperCase().slice(0, 20));
    sh.getRange(row, 15).setValue(0);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { socio: socio154_(nome), soci: soci154_(), messaggio: nome + ' aggiunto ai soci ✔' };
}

function primaRigaLiberaCol154_(sh, col) {
  const n = Math.max(1, sh.getMaxRows() - 4);
  const v = sh.getRange(5, col, n, 1).getValues();
  for (let i = 0; i < v.length; i++) if (v[i][0] === '') return i + 5;
  sh.insertRowsAfter(sh.getMaxRows(), 100);
  return n + 5;
}

// ====================================================================
// SOCI: ID stabile, cambio nome, doppioni
// ====================================================================
let NOMI_CACHE154_ = null;
// foglio "Nomi soci": ogni nome mai usato -> ID del socio
function nomiSoci154_() {
  if (NOMI_CACHE154_) return NOMI_CACHE154_;
  const sh = ss154_().getSheetByName('Nomi soci'), out = {};
  if (sh && sh.getLastRow() >= 5) sh.getRange(5, 1, sh.getLastRow() - 4, 2).getValues().forEach(function (r) { const n = String(r[0]).trim(); if (n && r[1]) out[n] = String(r[1]); });
  return (NOMI_CACHE154_ = out);
}
function ricordaNome154_(nome, id, nota) {
  if (nomiSoci154_()[nome] === id) return;
  const sh = ss154_().getSheetByName('Nomi soci');
  const row = primaRigaLiberaCol154_(sh, 1);
  sh.getRange(row, 1, 1, 2).setValues([[nome, id]]);
  rimettiFormule154_(sh, row, [3]);
  if (nota) sh.getRange(row, 4).setValue(nota);
  NOMI_CACHE154_ = null;
}
function prossimoIdSocio154_(sh) {
  let max = 0;
  sh.getRange(5, 16, sh.getMaxRows() - 4, 1).getValues().forEach(function (r) { const m = String(r[0]).match(/^S(\d+)$/); if (m) max = Math.max(max, Number(m[1])); });
  Object.keys(nomiSoci154_()).forEach(function (k) { const m = nomiSoci154_()[k].match(/^S(\d+)$/); if (m) max = Math.max(max, Number(m[1])); });
  return 'S' + ('00' + (max + 1)).slice(-Math.max(3, String(max + 1).length));
}
function norm154_(s) { return String(s || '').normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toUpperCase(); }
// quante lettere cambiano tra due nomi (si ferma a 2)
function distanza154_(a, b) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 1) return 2;
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  const ra = a.length - i - j, rb = b.length - i - j;
  if (ra <= 1 && rb <= 1) return 1;
  return ra === 2 && rb === 2 && a[i] === b[i + 1] && a[i + 1] === b[i] ? 1 : 2;
}
function doppione154_(nome, idSalta) {
  const n = norm154_(nome), out = { uguale: '', simili: [] };
  const ss = soci154_(), attuale = {}; ss.forEach(function (x) { attuale[x.id] = x.nome; });
  ss.forEach(function (x) {
    if (x.id === idSalta) return;
    const d = distanza154_(n, norm154_(x.nome));
    if (d === 0) out.uguale = x.nome; else if (d === 1 && n.length > 3) out.simili.push(x.nome);
  });
  const vecchi = nomiSoci154_();
  Object.keys(vecchi).forEach(function (k) { if (!out.uguale && vecchi[k] !== idSalta && norm154_(k) === n) out.uguale = attuale[vecchi[k]] || k; });
  return out;
}
// Testo libero (acquirente): se è un socio, usa il suo nome giusto e l'ID
function socioDaTesto154_(t) {
  t = String(t || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  if (!t) return { nome: '', id: '' };
  const n = norm154_(t), vecchi = nomiSoci154_();
  let so = soci154_().filter(function (x) { return norm154_(x.nome) === n; })[0];
  if (!so) { const k = Object.keys(vecchi).filter(function (x) { return norm154_(x) === n; })[0]; if (k) so = socio154_(k); }
  return so ? { nome: so.nome, id: so.id } : { nome: t, id: '' };
}
function rinominaSocio(pin, r) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const nome = String(r.nome || '').trim().replace(/\s+/g, ' ').toUpperCase().slice(0, 60), motivo = motivo154_(r.motivo);
  if (nome.length < 2) return { errore: 'Scrivi il nome nuovo' };
  if (motivo.length < 3) return { errore: 'Scrivi il motivo' };
  const so = soci154_().filter(function (x) { return x.id === r.id; })[0];
  if (!so) return { errore: 'Socio non trovato' };
  if (so.nome === nome) return { errore: 'Il nome è già questo' };
  const dop = doppione154_(nome, so.id);
  if (dop.uguale) return { errore: 'Questo nome è già usato da ' + dop.uguale };
  if (dop.simili.length && !r.sicuro) return { simili: dop.simili, nome: nome };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    ricordaNome154_(so.nome, so.id, 'nome fino al ' + giorno154_(oggi154_()));
    ricordaNome154_(nome, so.id, '');
    ss154_().getSheetByName('Soci').getRange(so.riga, 1).setValue(nome);
    registro154_(pin, 'Cambio nome', 'Soci', so.id, so.nome, nome, 0, motivo);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { soci: soci154_(), nome: nome, messaggio: so.nome + ' ora è ' + nome + ' ✔' };
}

// ====================================================================
// REGISTRO MODIFICHE, MESI CHIUSI
// ====================================================================
function giorno154_(d) { return d instanceof Date ? Utilities.formatDate(d, Session.getScriptTimeZone(), 'dd/MM/yyyy') : String(d == null ? '' : d); }
function registro154_(pin, azione, foglio, rif, prima, dopo, importo, motivo) {
  const sh = ss154_().getSheetByName('Registro modifiche');
  const row = primaRigaLiberaCol154_(sh, 1);
  sh.getRange(row, 1, 1, 10).setValues([[new Date(), chi154_(pin), ruolo154_(pin), azione, foglio, rif, String(prima).slice(0, 500), String(dopo).slice(0, 500), Math.round((Number(importo) || 0) * 100) / 100, motivo]]);
  if (!sh.getRange(row, 12).getFormula()) rimettiFormule154_(sh, row, [12]);
}
let CHIUSO_CACHE154_;
function chiusoFino154_() {
  if (CHIUSO_CACHE154_ === undefined) { const sh = ss154_().getSheetByName('Chiusure'); const v = sh ? sh.getRange(3, 2).getValue() : null; CHIUSO_CACHE154_ = v instanceof Date ? v : null; }
  return CHIUSO_CACHE154_;
}
function meseChiuso154_(d) {
  const c = chiusoFino154_();
  return c && d instanceof Date && d.getTime() < c.getTime() + 86400000 - 1 ? 'I conti sono chiusi fino al ' + giorno154_(c) + '.' : '';
}
function soglia154_() { return num154_(ss154_().getSheetByName('Riepilogo').getRange(12, 3).getValue()) || 50; }

// ====================================================================
// ORDINI E PREORDINI (foglio "Ordini")
// ====================================================================
function righeOrdini154_() {
  const sh = ss154_().getSheetByName('Ordini');
  return sh.getRange(5, 1, sh.getMaxRows() - 4, 26).getValues().map(function (r, i) { return { row: i + 5, v: r }; }).filter(function (x) { return x.v[4] !== ''; });
}
function ordine154_(x) {
  const r = x.v;
  return { id: String(r[0]), data: giorno154_(r[1]), socio: String(r[2]), sid: String(r[3]), codice: String(r[4]), nome: String(r[5]), taglia: String(r[6] || ''), qta: Number(r[7]) || 0,
    pers: String(r[8] || ''), prezzo: num154_(r[9]), totale: Number(r[10]) || 0, acconto: Number(r[11]) || 0, dare: Number(r[17]) || 0,
    pagato: giorno154_(r[16] || r[13]), metodo: String(r[15] || r[12] || ''), ritiro: giorno154_(r[18]), annullato: r[20] === 'Sì', stato: String(r[24]), note: String(r[25] || '') };
}
function ordini(pin) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const nomi = {}; soci154_().forEach(function (s) { nomi[s.id] = s.nome; });
  return righeOrdini154_().map(ordine154_).map(function (o) { if (nomi[o.sid]) o.socio = nomi[o.sid]; return o; });
}
function nuovoOrdine(pin, o) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const so = socio154_(socioDaTesto154_(o.socio).nome);
  if (!so) return { errore: 'Scegli un socio dall\'elenco' };
  const ps = prodotti154_(), prod = ps.filter(function (x) { return x.codice === String(o.codice); })[0];
  if (!prod) return { errore: 'Prodotto sconosciuto: ' + o.codice };
  const qta = Math.round(Number(o.qta)); if (!(qta >= 1 && qta <= 200)) return { errore: 'Quantità non valida' };
  const conTaglie = !!taglieGiac154_()[prod.codice], taglia = conTaglie ? tagliaOk154_(o.taglia) : '';
  if (conTaglie && !taglia) return { errore: 'Scegli la taglia' };
  const pers = String(o.pers || '').trim().slice(0, 60);
  let prezzo = num154_(prod.pi);
  if (prezzo !== null && pers) { const pz = ps.filter(function (x) { return x.codice === 'PERSONALIZZ'; })[0]; prezzo += pz && pz.pi ? pz.pi : 0; }
  if (gestore154_(pin) && num154_(o.prezzo) !== null) prezzo = num154_(o.prezzo);
  if (prezzo !== null && !(prezzo >= 0 && prezzo <= 1000)) return { errore: 'Prezzo non valido' };
  const tot = prezzo === null ? null : Math.round(prezzo * qta * 100) / 100;
  const versa = num154_(o.versa) || 0, met = ['Contanti', 'PayPal'].indexOf(o.pagamento) > -1 ? o.pagamento : '';
  if (versa < 0 || (versa > 0 && (!met || tot === null))) return { errore: 'Pagamento non valido' };
  if (tot !== null && versa > tot + 0.001) return { errore: 'Il versamento supera il totale' };
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let id;
  try {
    const sh = ss154_().getSheetByName('Ordini');
    const ee = sh.getRange(5, 1, sh.getMaxRows() - 4, 5).getValues();
    let k = -1; for (let i = 0; i < ee.length; i++) if (ee[i][4] === '' && ee[i][2] === '' && ee[i][0]) { k = i; break; }
    if (k < 0) return { errore: 'Il foglio Ordini è pieno: aggiungi righe copiando l\'ultima' };
    const row = k + 5; id = String(ee[k][0]);
    sh.getRange(row, 2, 1, 4).setValues([[oggi154_(), so.nome, so.id, prod.codice]]);
    sh.getRange(row, 7, 1, 4).setValues([[taglia, qta, pers, prezzo === null ? '' : prezzo]]);
    if (versa > 0) {
      if (Math.abs(versa - tot) < 0.005) sh.getRange(row, 15, 1, 3).setValues([[tot, met, oggi154_()]]);
      else sh.getRange(row, 12, 1, 3).setValues([[versa, met, oggi154_()]]);
    }
    sh.getRange(row, 26).setValue('da app · ' + chi154_(pin) + (o.note ? ' · ' + String(o.note).slice(0, 120) : ''));
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { id: id, ordini: ordini(pin), messaggio: so.nome + ' · ' + qta + '× ' + prod.nome + (taglia ? ' ' + taglia : '') + (versa ? ' · versati ' + versa + ' € ' + met : '') };
}
// Il punto unico della consegna: incassa e/o segna il ritiro di uno o più articoli insieme
function consegnaOrdini(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ids = (c.ids || []).map(String); if (!ids.length) return { errore: 'Scegli almeno un articolo' };
  const met = ['Contanti', 'PayPal'].indexOf(c.pagamento) > -1 ? c.pagamento : '';
  if (c.paga && !met) return { errore: 'Scegli contanti o PayPal' };
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let tot = 0, pezzi = 0, socio = '';
  try {
    const sh = ss154_().getSheetByName('Ordini');
    const rr = righeOrdini154_().filter(function (x) { return ids.indexOf(String(x.v[0])) > -1; });
    if (rr.length !== ids.length) return { errore: 'Ordine non trovato: aggiorna l\'elenco' };
    const oo = rr.map(ordine154_);
    // prima controllo tutto, poi scrivo: o passa tutto o niente
    for (let i = 0; i < oo.length; i++) {
      if (oo[i].annullato) return { errore: oo[i].id + ' è annullato' };
      if (c.ritira && oo[i].ritiro) return { errore: oo[i].nome + ': già ritirato il ' + oo[i].ritiro };
      if ((c.paga || c.ritira) && oo[i].prezzo === null) return { errore: oo[i].nome + ': manca il prezzo' };
      if (c.paga && oo[i].dare > 0 && num154_(rr[i].v[14]) !== null) return { errore: oo[i].id + ': il saldo è già scritto. ' + SOLO_GESTORI154 };
      if (c.ritira && !c.paga && oo[i].dare > 0 && !c.credito) return { conferma: true, dare: oo.reduce(function (s, x) { return s + x.dare; }, 0) };
    }
    if (c.paga && !c.ritira && !oo.some(function (o) { return o.dare > 0; })) return { errore: 'È già tutto pagato' };
    rr.forEach(function (x, i) {
      if (c.paga && oo[i].dare > 0) { sh.getRange(x.row, 15, 1, 3).setValues([[oo[i].dare, met, oggi154_()]]); tot += oo[i].dare; }
      if (c.ritira) { sh.getRange(x.row, 19, 1, 2).setValues([[oggi154_(), chi154_(pin)]]); pezzi += oo[i].qta; }
      socio = oo[i].socio;
    });
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { ordini: ordini(pin), messaggio: socio + (tot ? ' · incassati ' + tot + ' € ' + met : '') + (pezzi ? ' · ' + pezzi + (pezzi === 1 ? ' pezzo ritirato' : ' pezzi ritirati') : '') };
}
// cosa: 'ritiro' (torna in magazzino), 'pagamento' (toglie l'incasso) o 'ordine' (annulla tutto, con eventuale rimborso)
function correggiOrdine(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const motivo = motivo154_(c.motivo); if (motivo.length < 3) return { errore: 'Scrivi il motivo' };
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let msg = '';
  try {
    const sh = ss154_().getSheetByName('Ordini');
    const x = righeOrdini154_().filter(function (y) { return String(y.v[0]) === String(c.id); })[0];
    if (!x) return { errore: 'Ordine non trovato' };
    const o = ordine154_(x), v = x.v, incassato = (Number(v[11]) || 0) + (Number(v[14]) || 0) - (Number(v[21]) || 0);
    const testo = o.socio + ' · ' + o.qta + ' ' + o.codice + ' ' + o.taglia + ' · ' + o.stato;
    if ((incassato > 0 || v[18] !== '') && !gestore154_(pin)) return { errore: SOLO_GESTORI154 };
    if (o.annullato) return { errore: 'È già annullato' };
    if (c.cosa === 'ritiro') {
      if (v[18] === '') return { errore: 'Non risulta ritirato' };
      const m = meseChiuso154_(v[18]); if (m) return { errore: m };
      sh.getRange(x.row, 19, 1, 2).clearContent();
      registro154_(pin, 'Tolto ritiro', 'Ordini', o.id, testo, 'non ritirato', 0, motivo); msg = 'Ritiro tolto ✔';
    } else if (c.cosa === 'pagamento') {
      if (!incassato) return { errore: 'Non risultano pagamenti' };
      const m = meseChiuso154_(v[13]) || meseChiuso154_(v[16]); if (m) return { errore: m + ' Annulla l\'ordine con un rimborso di oggi.' };
      sh.getRange(x.row, 12, 1, 6).clearContent();
      registro154_(pin, 'Tolto pagamento', 'Ordini', o.id, testo + ' · incassati ' + incassato + ' €', 'da pagare', -incassato, motivo); msg = 'Pagamento tolto ✔';
    } else if (c.cosa === 'ordine') {
      if (v[18] !== '') return { errore: 'È già stato ritirato: prima togli il ritiro (il pezzo torna in magazzino)' };
      let rimb = 0;
      if (incassato > 0) {
        const met = ['Contanti', 'PayPal'].indexOf(c.metodo) > -1 ? c.metodo : '';
        if (!met) return { errore: 'Scegli come restituisci i ' + incassato + ' €' };
        rimb = incassato; sh.getRange(x.row, 22, 1, 3).setValues([[(Number(v[21]) || 0) + rimb, met, oggi154_()]]);
      }
      sh.getRange(x.row, 21).setValue('Sì');
      registro154_(pin, 'Ordine annullato', 'Ordini', o.id, testo, rimb ? 'annullato, resi ' + rimb + ' €' : 'annullato', -rimb, motivo); msg = 'Ordine annullato ✔';
    } else return { errore: 'Richiesta non valida' };
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { ordini: ordini(pin), messaggio: msg };
}

// ====================================================================
// GESTIONE (tesoriere e responsabile): chiusure, controlli, solleciti, inventario
// ====================================================================
function primoGiorno154_(d, piu) { return new Date(d.getFullYear(), d.getMonth() + (piu || 0), 1); }
// Il primo mese non ancora chiuso
function chiusura154_() {
  const sh = ss154_().getSheetByName('Chiusure');
  const rr = sh.getRange(5, 1, sh.getMaxRows() - 4, 16).getValues();
  for (let i = 0; i < rr.length; i++) {
    const r = rr[i];
    if (!(r[0] instanceof Date) || r[14] === 'Chiuso') continue;
    if (r[0].getTime() > oggi154_().getTime()) return null;
    const fine = new Date(r[0].getFullYear(), r[0].getMonth() + 1, 0);
    return { row: i + 5, d: r[0], mese: mese154_(r[0]), fine: giorno154_(fine), siPuo: oggi154_().getTime() >= fine.getTime(),
      contanti: num154_(r[1]), contati: num154_(r[2]), spC: String(r[4] || ''), paypal: num154_(r[5]), reale: num154_(r[6]), spP: String(r[8] || ''),
      da: String(r[9] || ''), stato: String(r[14] || '') };
  }
  return null;
}
function mese154_(d) { return ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][d.getMonth()] + ' ' + d.getFullYear(); }

function gestione(pin) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const ss = ss154_(), io = chi154_(pin);
  const c = chiusura154_(); if (c) { delete c.d; delete c.row; }
  const ctrl = ss.getSheetByName('Controlli').getRange(5, 1, 30, 4).getValues().filter(function (r) { return r[2] === 'Da sistemare'; })
    .map(function (r) { return { nome: String(r[0]), valore: r[1] instanceof Date ? giorno154_(r[1]) : (typeof r[1] === 'number' ? Math.round(r[1] * 100) / 100 : String(r[1])), fare: String(r[3]) }; });
  const ds = ss.getSheetByName('Da saldare');
  const deb = ds.getRange(5, 1, Math.max(1, ds.getLastRow() - 4), 14).getValues().filter(function (r) { return r[0] !== ''; }).map(function (r) {
    return { id: String(r[0]), nome: String(r[1]), reparto: String(r[2] || ''), residuo: Number(r[3]) || 0, prec: Number(r[4]) || 0, quota: Number(r[5]) || 0, bar: Number(r[6]) || 0, altri: Number(r[7]) || 0,
      nuovi: Number(r[8]) || 0, ultimo: r[11] instanceof Date ? giorno154_(r[11]) : '', giorni: r[11] instanceof Date ? Math.floor((oggi154_() - r[11]) / 86400000) : null, fatti: Number(r[12]) || 0, testo: String(r[13]) };
  });
  const elenchi = ss.getSheetByName('Elenchi').getRange(2, 1, 29, 1).getValues().map(function (r) { return String(r[0]); }).filter(function (x) { return x && x !== 'Giroconto'; });
  return { chiusura: c, chiuso: giorno154_(chiusoFino154_()), controlli: ctrl, debitori: deb, approva: daApprovare154_(io), categorie: elenchi, soglia: soglia154_(), pausa: APP154.GIORNI_TRA_SOLLECITI };
}

// Due persone: la prima conta, la seconda controlla e chiude. I saldi del momento restano scritti e fissi.
function salvaConteggio(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const cont = num154_(c.contanti), pp = num154_(c.paypal);
  if (cont === null || pp === null) return { errore: 'Scrivi i contanti contati e il saldo PayPal' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const m = chiusura154_(); if (!m) return { errore: 'Nessun mese da chiudere' };
    const spC = motivo154_(c.spC), spP = motivo154_(c.spP);
    if (Math.abs(cont - m.contanti) >= 0.005 && spC.length < 3) return { errore: 'Contanti: ' + Math.round((cont - m.contanti) * 100) / 100 + ' € di differenza. Scrivi la spiegazione.' };
    if (Math.abs(pp - m.paypal) >= 0.005 && spP.length < 3) return { errore: 'PayPal: ' + Math.round((pp - m.paypal) * 100) / 100 + ' € di differenza. Scrivi la spiegazione.' };
    const sh = ss154_().getSheetByName('Chiusure');
    sh.getRange(m.row, 3).setValue(cont); sh.getRange(m.row, 5).setValue(spC);
    sh.getRange(m.row, 7).setValue(pp); sh.getRange(m.row, 9, 1, 2).setValues([[spP, chi154_(pin)]]);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const g = gestione(pin); g.messaggio = 'Conteggio salvato ✔'; return g;
}
function chiudiMese(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const io = chi154_(pin);
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let m, pdf = '';
  try {
    m = chiusura154_(); if (!m) return { errore: 'Nessun mese da chiudere' };
    if (!m.siPuo) return { errore: mese154_(m.d) + ' si può chiudere dal ' + m.fine };
    if (m.contati === null || m.reale === null || !m.da) return { errore: 'Prima serve il conteggio' };
    if ((Math.abs(m.contati - m.contanti) >= 0.005 && !m.spC) || (Math.abs(m.reale - m.paypal) >= 0.005 && !m.spP)) return { errore: 'I saldi sono cambiati dopo il conteggio: rifai il conteggio o spiega la differenza' };
    if (m.da === io && !(ruolo154_(pin) === 'Responsabile' && c && c.solo)) return ruolo154_(pin) === 'Responsabile' ? { stessa: true } : { errore: 'Chi controlla deve essere una persona diversa da chi ha contato' };
    const sh = ss154_().getSheetByName('Chiusure');
    sh.getRange(m.row, 13, 1, 2).setValues([[m.contanti, m.paypal]]);
    sh.getRange(m.row, 11, 1, 2).setValues([[io, oggi154_()]]);
    CHIUSO_CACHE154_ = undefined;
    registro154_(pin, 'Mese chiuso', 'Chiusure', m.mese, 'aperto', 'contanti ' + m.contanti + ' €, PayPal ' + m.paypal + ' €', 0, m.da === io ? 'chiusura con una firma sola' : 'chiusura mensile');
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  try { pdf = rendiconto154_(m.d); } catch (e) { pdf = ''; console.error('Rendiconto: ' + e.message); }
  const g = gestione(pin); g.pdf = pdf; g.messaggio = m.mese + ' chiuso ✔' + (pdf ? '' : ' (PDF non creato: riprova dal pulsante Rendiconto)'); return g;
}
function creaRendiconto(pin) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  return { pdf: rendiconto154_(primoGiorno154_(chiusoFino154_() && chiusoFino154_().getTime() >= new Date(2026, 11, 31).getTime() ? chiusoFino154_() : oggi154_())), messaggio: 'Rendiconto pronto ✔' };
}
// PDF del mese: solo totali, nessun nome di socio
function rendiconto154_(mese) {
  const ss = ss154_(), da = primoGiorno154_(mese), a = primoGiorno154_(mese, 1);
  const ri = ss.getSheetByName('Riepilogo').getRange(1, 3, 80, 1).getValues().map(function (r) { return r[0]; });
  const cella = function (n) { return Number(ri[n - 1]) || 0; };
  const saldo = { Contanti: { i: cella(7), e: 0, u: 0 }, PayPal: { i: cella(8), e: 0, u: 0 } }, voci = {};
  const mv = ss.getSheetByName('Movimenti');
  mv.getRange(5, 1, Math.max(1, mv.getLastRow() - 4), 4).getValues().forEach(function (r) {
    const s = saldo[r[1]], imp = Number(r[2]) || 0; if (!s || !(r[0] instanceof Date) || r[0] >= a) return;
    if (r[0] < da) { s.i += imp; return; }
    if (imp >= 0) s.e += imp; else s.u -= imp;
    const k = String(r[3]); voci[k] = (voci[k] || 0) + imp;
  });
  const cat = {}, pn = ss.getSheetByName('Prima nota');
  pn.getRange(5, 1, Math.max(1, pn.getLastRow() - 4), 6).getValues().forEach(function (r) {
    if (!(r[0] instanceof Date) || r[0] < da || r[0] >= a || !r[2]) return;
    const k = String(r[2]); cat[k] = (cat[k] || 0) + (Number(r[4]) || 0) - (Number(r[5]) || 0);
  });
  const ch = ss.getSheetByName('Chiusure'), cr = ch.getRange(5, 1, ch.getMaxRows() - 4, 15).getValues().filter(function (r) { return r[0] instanceof Date && r[0].getTime() === da.getTime(); })[0];
  const h = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  const e = function (n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'; };
  const tr = function (c, b) { return '<tr>' + c.map(function (x, i) { return '<td style="padding:5px 8px;border-bottom:1px solid #ccc;' + (i ? 'text-align:right;' : '') + (b ? 'font-weight:bold;' : '') + '">' + x + '</td>'; }).join('') + '</tr>'; };
  const tab = function (t, righe) { return '<h3 style="color:#c8102e;margin:20px 0 6px">' + t + '</h3><table style="width:100%;border-collapse:collapse;font-size:12px">' + righe.join('') + '</table>'; };
  const conti = ['Contanti', 'PayPal'].map(function (k) { const s = saldo[k]; return tr([k, e(s.i), e(s.e), e(s.u), e(s.i + s.e - s.u)]); });
  const T = ['i', 'e', 'u'].map(function (k) { return saldo.Contanti[k] + saldo.PayPal[k]; });
  conti.unshift(tr(['Conto', 'Inizio mese', 'Entrate', 'Uscite', 'Fine mese'], true)); conti.push(tr(['Totale', e(T[0]), e(T[1]), e(T[2]), e(T[0] + T[1] - T[2])], true));
  const nomeV = { 'Quota': 'Quote e iscrizioni', 'Vendita': 'Vendite', 'Ordine acconto': 'Acconti su ordini', 'Ordine saldo': 'Saldi di ordini', 'Ordine rimborso': 'Rimborsi di ordini', 'Carico merce': 'Acquisto merce', 'Prima nota entrata': 'Altre entrate', 'Prima nota uscita': 'Altre uscite' };
  const chiuso = cr && cr[14] === 'Chiuso', firmato = cr && cr[9];
  const html = '<html><body style="font-family:Arial,sans-serif;color:#1a1a1a;padding:10px">' +
    '<h1 style="color:#c8102e;font-size:22px;margin:0">Calottino 154: rendiconto di ' + mese154_(da) + '</h1>' +
    '<p style="font-size:11px;color:#555">' + (chiuso ? 'Mese chiuso il ' + giorno154_(cr[11]) + '. Contato da ' + h(cr[9]) + ', verificato da ' + h(cr[10]) + '.' : 'BOZZA: il mese non è ancora chiuso.') + ' Solo totali, senza nomi dei soci.</p>' +
    tab('Saldi', conti) +
    tab('Movimenti del mese per voce', Object.keys(voci).map(function (k) { return tr([nomeV[k] || h(k), e(voci[k])]); }).concat(Object.keys(voci).length ? [] : [tr(['Nessun movimento', ''])])) +
    (Object.keys(cat).length ? tab('Altre entrate e uscite per categoria', Object.keys(cat).map(function (k) { return tr([h(k), e(cat[k])]); })) : '') +
    (firmato ? tab('Riconciliazione', [tr(['Conto', 'Contato', 'Differenza', 'Spiegazione'], true), tr(['Contanti', e(Number(cr[2]) || 0), e(Number(cr[3]) || 0), h(cr[4]) || '-']), tr(['PayPal', e(Number(cr[6]) || 0), e(Number(cr[7]) || 0), h(cr[8]) || '-'])]) : '') +
    tab('Situazione al ' + giorno154_(oggi154_()), [tr(['Soci attivi', cella(73)]), tr(['Soci attivi in regola', cella(73) - cella(74)]), tr(['Quote ancora da incassare', e(cella(75))]), tr(['Pezzi ordinati da consegnare', cella(77)]), tr(['Ordini ancora da incassare', e(cella(78))]), tr(['Prodotti da riordinare', cella(72)])]) +
    '</body></html>';
  const nome = 'Rendiconto ' + da.getFullYear() + '-' + ('0' + (da.getMonth() + 1)).slice(-2) + (chiuso ? '' : ' BOZZA') + '.pdf';
  const f = DriveApp.getFolderById(APP154.CARTELLA_RENDICONTI).createFile(Utilities.newBlob(html, 'text/html', nome).getAs('application/pdf').setName(nome));
  return f.getUrl();
}

function registraSollecito(pin, r) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const so = soci154_().filter(function (x) { return x.id === r.id; })[0];
  if (!so) return { errore: 'Socio non trovato' };
  if (!(so.residuo > 0)) return { errore: so.nome + ' è in regola' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Solleciti');
    const vecchi = sh.getRange(5, 1, sh.getMaxRows() - 4, 3).getValues().filter(function (v) { return v[2] === so.id && v[0] instanceof Date; }).map(function (v) { return v[0].getTime(); });
    const gg = vecchi.length ? Math.floor((oggi154_().getTime() - Math.max.apply(null, vecchi)) / 86400000) : 999;
    if (gg < APP154.GIORNI_TRA_SOLLECITI) return { errore: 'Già contattato ' + (gg < 1 ? 'oggi' : gg + (gg === 1 ? ' giorno fa' : ' giorni fa')) + ': aspetta almeno ' + APP154.GIORNI_TRA_SOLLECITI + ' giorni' };
    const row = primaRigaLiberaCol154_(sh, 2);
    sh.getRange(row, 1, 1, 7).setValues([[oggi154_(), so.nome, so.id, ['WhatsApp', 'Di persona', 'Telefono'].indexOf(r.canale) > -1 ? r.canale : 'WhatsApp', 'Inviato', chi154_(pin), so.residuo]]);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const g = gestione(pin); g.messaggio = 'Sollecito segnato: ' + so.nome; return g;
}

function contaMagazzino(pin, r) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const prod = prodotti154_().filter(function (x) { return x.codice === String(r.codice); })[0];
  if (!prod) return { errore: 'Prodotto sconosciuto' };
  const tg = taglieGiac154_()[prod.codice], taglia = tg ? tagliaOk154_(r.taglia) : '';
  if (tg && !taglia) return { errore: 'Scegli la taglia' };
  const contati = Math.round(Number(r.contati)); if (r.contati === '' || !(contati >= 0 && contati <= 9999)) return { errore: 'Scrivi quanti pezzi hai contato' };
  const ora = tg ? tg[taglia] || 0 : prod.giacenza || 0, motivo = motivo154_(r.motivo);
  if (contati !== ora && motivo.length < 3) return { errore: 'Scrivi il motivo della differenza' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Inventario'), row = primaRigaLiberaCol154_(sh, 2);
    sh.getRange(row, 1, 1, 2).setValues([[oggi154_(), prod.codice]]);
    sh.getRange(row, 4).setValue(taglia);
    sh.getRange(row, 6, 1, 2).setValues([[ora, contati]]);
    sh.getRange(row, 9, 1, 2).setValues([[motivo, chi154_(pin)]]);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const g = gestione(pin); g.messaggio = contati === ora ? 'Conta giusta: nessuna differenza ✔' : 'Differenza di ' + (contati - ora) + ': un\'altra persona deve approvarla'; return g;
}

function movimentoCassa(pin, m) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const imp = num154_(m.importo), conto = ['Contanti', 'PayPal'].indexOf(m.conto) > -1 ? m.conto : '', d = motivo154_(m.descrizione);
  if (!(imp > 0 && imp <= 100000)) return { errore: 'Importo non valido' };
  if (!conto) return { errore: 'Scegli contanti o PayPal' };
  if (d.length < 3) return { errore: 'Scrivi una descrizione' };
  if (!m.categoria) return { errore: 'Scegli la categoria' };
  const chiuso = meseChiuso154_(oggi154_()); if (chiuso) return { errore: chiuso };
  const uscita = m.tipo !== 'entrata';
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Prima nota'), row = primaRigaLiberaCol154_(sh, 2);
    sh.getRange(row, 1, 1, 11).setValues([[oggi154_(), d, String(m.categoria).slice(0, 60), conto, uscita ? '' : imp, uscita ? imp : '', String(m.ricevuta || '').slice(0, 300), chi154_(pin), '', '', 'da app #' + nuovoId154_()]]);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const g = gestione(pin); g.messaggio = (uscita ? 'Uscita' : 'Entrata') + ' di ' + imp + ' € registrata' + (uscita && imp > g.soglia ? ': serve l\'ok di un\'altra persona' : ' ✔'); return g;
}

// Tutto quello che aspetta una seconda firma. Colonna in cui firmare, per foglio.
const FIRMA154 = { 'Prima nota': 9, 'Carichi': 10, 'Registro modifiche': 11, 'Inventario': 11 };
function daApprovare154_(io) {
  const ss = ss154_(), sg = soglia154_(), out = [];
  const leggi = function (nome, n, f) { const sh = ss.getSheetByName(nome); sh.getRange(5, 1, Math.max(1, sh.getLastRow() - 4), n).getValues().forEach(function (r, i) { const t = f(r); if (t) out.push({ foglio: nome, riga: i + 5, da: t.da, testo: t.testo, mio: t.da === io }); }); };
  leggi('Prima nota', 11, function (r) { return Number(r[5]) > sg && !r[8] ? { da: String(r[7]), testo: 'Uscita ' + r[5] + ' € ' + r[3] + ' · ' + r[1] } : null; });
  leggi('Carichi', 11, function (r) { const m = String(r[10]).match(/registrato da ([^·]+)/); return Number(r[5]) > sg && ['Contanti', 'PayPal'].indexOf(r[8]) > -1 && !r[9] ? { da: m ? m[1].trim() : '', testo: 'Merce ' + r[5] + ' € ' + r[8] + ' · ' + r[3] + ' ' + r[2] } : null; });
  leggi('Registro modifiche', 12, function (r) { return r[11] === 'Da approvare' || /altra persona/.test(r[11]) ? { da: String(r[1]), testo: r[3] + ' (' + r[8] + ' €) · ' + r[6] + ' · motivo: ' + r[9] } : null; });
  leggi('Inventario', 12, function (r) { return r[11] === 'Da approvare' ? { da: String(r[9]), testo: 'Magazzino ' + r[2] + ' ' + r[3] + ': da ' + r[5] + ' a ' + r[6] + ' · ' + r[8] } : null; });
  return out;
}
function approva(pin, a) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const io = chi154_(pin), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    // riga e testo devono essere quelli visti sullo schermo
    const x = daApprovare154_(io).filter(function (y) { return y.foglio === a.foglio && y.riga === Number(a.riga) && y.testo === a.testo; })[0];
    if (!x) return { errore: 'Già approvata o cambiata: aggiorna' };
    if (x.mio) return { errore: 'Serve l\'ok di un\'altra persona' };
    ss154_().getSheetByName(x.foglio).getRange(x.riga, FIRMA154[x.foglio]).setValue(io);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  const g = gestione(pin); g.messaggio = 'Approvata ✔'; return g;
}

// Copia di sicurezza del Gestionale, il primo di ogni mese
function copiaMensile154() {
  const nome = 'Copia Gestionale ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  DriveApp.getFileById(APP154.SS_ID).makeCopy(nome, DriveApp.getFolderById(APP154.CARTELLA_BACKUP));
  console.log(nome + ' creata');
}

// ---------- widget Android (link diretto, senza aprire l'app) ----------
function venditaRapida154_(p) {
  let txt;
  const tokR = String(p.chi || '') + '|' + String(p.pin || '');
  if (!pinOk154_(tokR)) txt = '✖ PIN sbagliato';
  else {
    try {
      const r = registraVendita(tokR, {
        codice: p.p, qta: p.q || 1, cliente: p.cliente || 'Interno', pagamento: p.pag || 'Contanti',
        venditore: p.chi || '', acquirente: '', widget: true
      });
      txt = r.errore ? '✖ ' + r.errore : '✔ ' + r.messaggio + (r.giacenza !== null ? ' · restano ' + r.giacenza : '');
    } catch (e) { txt = '✖ Errore: ' + e.message; }
  }
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.TEXT);
}

// ---------- widget della app Claude (senza PIN: solo listino e vendite Interno/Esterno) ----------
function widgetClaude154_(p) {
  let out;
  try {
    if (p.azione === 'wannulla') {
      const a = annulla(INTERNO154, String(p.id || ''));
      out = a.errore ? { errore: a.errore } : { ok: true, messaggio: a.messaggio };
    } else if (p.azione === 'wprodotti') {
      out = { venditori: venditori154_(), prodotti: prodotti154_().filter(function (x) { return x.pi !== null || x.pe !== null; })
        .map(function (x) { return { codice: x.codice, nome: x.nome, pi: x.pi, pe: x.pe, giacenza: x.giacenza }; }) };
    } else {
      const q = Math.round(Number(p.q || 1));
      if (!(q >= 1 && q <= 20)) out = { errore: 'Quantità non valida' };
      else if (['Interno', 'Esterno'].indexOf(p.cliente) < 0) out = { errore: 'Cliente non valido' };
      else {
        const r = registraVendita(INTERNO154, { codice: p.p, qta: q, cliente: p.cliente, pagamento: p.pag,
          venditore: venditori154_().indexOf(p.chi) > -1 ? p.chi : 'Widget', acquirente: '', widget: true });
        out = r.errore ? { errore: r.errore } : { ok: true, id: r.id, messaggio: r.messaggio, giacenza: r.giacenza };
      }
    }
  } catch (e) { out = { errore: e.message }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- controllo dopo l'installazione ----------
function prova() {
  const ps = prodotti154_();
  if (!ss154_().getSheetByName('Vendite') || !ss154_().getSheetByName('Carichi') || !ss154_().getSheetByName('Quote')) throw new Error('Mancano i fogli Vendite, Carichi o Quote');
  console.log('Soci letti: ' + soci154_().length + ' · tariffe ' + JSON.stringify(tariffe154_()));
  console.log('TUTTO OK. Prodotti letti: ' + ps.length + '\n' + ps.map(function (p) {
    return p.codice + ' · ' + p.nome + ' · ' + (p.pi === null ? '-' : p.pi + ' €') + ' · giacenza ' + (p.giacenza === null ? '-' : p.giacenza) + (p.fotoLink ? (fotoDaDrive154_(p.fotoLink) ? ' · foto da Drive ✔' : ' · FOTO NON LEGGIBILE: controlla il link') : (FOTO_154[p.codice] ? ' · foto ✔' : ''));
  }).join('\n'));
  ['Ordini', 'Consegne', 'Da saldare', 'Solleciti', 'Chiusure', 'Movimenti', 'Inventario', 'Registro modifiche', 'Controlli', 'Nomi soci', 'Report capo'].forEach(function (n) { if (!ss154_().getSheetByName(n)) throw new Error('Manca il foglio ' + n); });
  const senzaId = soci154_().filter(function (x) { return !/^S\d+$/.test(x.id); }).length; if (senzaId) throw new Error(senzaId + ' soci senza ID');
  console.log('Ordini letti: ' + righeOrdini154_().length + ' · conti chiusi fino al ' + giorno154_(chiusoFino154_()));
  console.log('Cartelle: ' + DriveApp.getFolderById(APP154.CARTELLA_RENDICONTI).getName() + ', ' + DriveApp.getFolderById(APP154.CARTELLA_BACKUP).getName());
  console.log('Venditori: ' + venditori154_().map(function (v) { return v + ' (' + (venditoriPin154_().ruolo[v] || 'Venditore') + ')'; }).join(', '));
}

// ====== DA QUI IN GIÙ: pagine e foto dell'app (non serve toccarle) ======

// ---------- velocità: tiene le foto sempre pronte in memoria ----------
// Da eseguire UNA volta dall'editor (menu funzioni > attivaVelocita > Esegui) e autorizzare.
function attivaVelocita() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (['mantieniPronta154', 'copiaMensile154'].indexOf(t.getHandlerFunction()) > -1) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('mantieniPronta154').timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger('copiaMensile154').timeBased().onMonthDay(1).atHour(5).create();
  mantieniPronta154();
  Logger.log('OK: app tenuta pronta ogni 10 minuti, copia di sicurezza il primo del mese');
}
// Ogni 10 minuti: ricarica da Drive solo le foto uscite dalla memoria (scadono dopo 6 ore).
function mantieniPronta154() {
  const ps = prodotti154_();
  const fm = fotoMolte154_(ps.map(function (x) { return x.fotoLink; }));
  ps.forEach(function (x, i) { if (fm[i] == null && x.fotoLink) fotoDaDrive154_(x.fotoLink); });
}
