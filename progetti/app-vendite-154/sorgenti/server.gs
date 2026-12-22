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
  TAGLIE: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
};
// ==========================================================

function ss154_() { return SpreadsheetApp.openById(APP154.SS_ID); }
// ---------- PIN personali (foglio "Venditori" del Gestionale: A nome, B impronta del PIN) ----------
// Ogni venditore sceglie il suo PIN al primo accesso. Per resettarlo: svuota la sua cella in colonna B.
const INTERNO154 = 'interno-' + Utilities.getUuid(); // chiave valida solo dentro lo script (widget)
let VEND_CACHE154_ = null;
function venditoriSheet154_() { return ss154_().getSheetByName('Venditori'); }
function venditoriPin154_() {
  if (VEND_CACHE154_) return VEND_CACHE154_;
  const sh = venditoriSheet154_(); const out = { nomi: [], hash: {}, riga: {} };
  if (!sh || sh.getLastRow() < 5) { out.nomi = APP154.VENDITORI.slice(); return (VEND_CACHE154_ = out); }
  sh.getRange(5, 1, sh.getLastRow() - 4, 2).getValues().forEach(function (r, i) {
    const n = String(r[0] || '').trim(); if (!n) return;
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
  const chi = venditori154_().indexOf(v.venditore) > -1 ? v.venditore : String(v.venditore || '').slice(0, 60);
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
    ve.getRange(row, 8).setValue(pag);
    ve.getRange(row, 9).setValue(chi);
    ve.getRange(row, 10).setValue(String(v.acquirente || '').slice(0, 80));
    ve.getRange(row, 11).setValue((v.widget ? 'da widget' : 'da app') + ' #' + id);
    if (taglia) ve.getRange(row, 15).setValue(taglia);
  } finally { lock.releaseLock(); }

  const pu = cliente === 'Omaggio' ? 0 : (cliente === 'Esterno' ? (prod.pe !== null ? prod.pe : prod.pi) : (prod.pi !== null ? prod.pi : prod.pe)) || 0;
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
    ca.getRange(row, 10).setValue(String(c.chi || '').slice(0, 60));
    ca.getRange(row, 11).setValue('da app #' + id);
    if (taglia) ca.getRange(row, 12).setValue(taglia);
  } finally { lock.releaseLock(); }
  return { id: id, codice: prod.codice, giacenza: giacenza154_(prod.codice), gt: conTaglie ? taglieDi154_(prod.codice) : null,
    messaggio: 'Carico registrato: +' + qta + ' ' + prod.nome + (taglia ? ' ' + taglia : '') };
}

// Colonne da svuotare per annullare (le formule restano) e colonna delle note con #id
const ANNULLA_154 = { 'Vendite': [1, 2, 4, 5, 8, 9, 10, 11, 15], 'Carichi': [1, 2, 4, 5, 7, 8, 9, 10, 11, 12], 'Quote': [1, 2, 3, 4, 5, 6, 7, 8, 9] };
const NOTE_154 = { 'Vendite': 11, 'Carichi': 11, 'Quote': 9 };

function annulla(pin, id) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!/^app-\d+-\d+$/.test(String(id))) return { errore: 'Registrazione non valida' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = ss154_();
    for (const nome in ANNULLA_154) {
      const sh = ss.getSheetByName(nome);
      const n = Math.max(1, sh.getLastRow() - 4);
      const note = sh.getRange(5, NOTE_154[nome], n, 1).getValues();
      const codici = [];
      for (let i = note.length - 1; i >= 0; i--) {
        if (String(note[i][0]).indexOf('#' + id) > -1) {
          const row = i + 5;
          codici.push(String(sh.getRange(row, 2).getValue()));
          ANNULLA_154[nome].forEach(function (c) { sh.getRange(row, c).clearContent(); });
        }
      }
      if (codici.length) {
        lock.releaseLock();
        SpreadsheetApp.flush();
        if (nome === 'Quote') return { quota: true, socio: codici[0], residuo: residuo154_(codici[0]), messaggio: 'Annullata ✔' };
        const giacenze = {}, tg = taglieGiac154_(), gts = {};
        codici.forEach(function (c) { giacenze[c] = giacenza154_(c); if (tg[c]) gts[c] = tg[c]; });
        return { codice: codici[0], giacenza: giacenze[codici[0]], giacenze: giacenze, gts: gts, messaggio: 'Annullata ✔' };
      }
    }
  } finally { try { lock.releaseLock(); } catch (e) {} }
  return { errore: 'Non trovata (forse già annullata)' };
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
  if (v && v.quota) return modificaQuota154_(id, v);
  const qta = Math.round(Number(v.qta));
  if (!(qta >= 1 && qta <= 5000)) return { errore: 'Quantità non valida' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let codice = '', trovata = false;
  try {
    const ss = ss154_();
    ['Vendite', 'Carichi'].forEach(function (nome) {
      if (trovata) return;
      const sh = ss.getSheetByName(nome);
      const n = Math.max(1, sh.getLastRow() - 4);
      const note = sh.getRange(5, 11, n, 1).getValues();
      for (let i = note.length - 1; i >= 0; i--) {
        if (String(note[i][0]).indexOf('#' + id) < 0) continue;
        const row = i + 5;
        codice = String(sh.getRange(row, 2).getValue());
        sh.getRange(row, 4).setValue(qta);
        if (v.taglia && tagliaOk154_(v.taglia)) sh.getRange(row, nome === 'Vendite' ? 15 : 12).setValue(v.taglia);
        if (nome === 'Vendite') {
          const cliente = ['Interno', 'Esterno', 'Omaggio'].indexOf(v.cliente) > -1 ? v.cliente : 'Interno';
          const pag = cliente === 'Omaggio' ? '' : (['Contanti', 'PayPal'].indexOf(v.pagamento) > -1 ? v.pagamento : 'Contanti');
          sh.getRange(row, 5).setValue(cliente);
          sh.getRange(row, 8).setValue(pag);
          sh.getRange(row, 10).setValue(String(v.acquirente || '').slice(0, 80));
        } else {
          const c = v.costo === '' || v.costo === null || v.costo === undefined ? '' : Number(v.costo);
          if (c === '' || isNaN(c)) sh.getRange(row, 5).clearContent(); else sh.getRange(row, 5).setValue(c);
          sh.getRange(row, 7).setValue(String(v.fornitore || '').slice(0, 80));
          sh.getRange(row, 9).setValue(['Contanti', 'PayPal', 'Non dalla cassa'].indexOf(v.pagato) > -1 ? v.pagato : 'Non dalla cassa');
        }
        if (String(note[i][0]).indexOf('modificata') < 0) sh.getRange(row, 11).setValue(String(note[i][0]) + ' · modificata');
        trovata = true;
        break;
      }
    });
  } finally { lock.releaseLock(); }
  if (!trovata) return { errore: 'Non trovata (forse annullata)' };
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
  sh.getRange(5, 1, n, 15).getValues().forEach(function (r) {
    const nome = String(r[0]).trim();
    if (!nome || /ESEMPIO/i.test(nome)) return;
    out.push({ nome: nome, cat: String(r[2] || ''), stato: String(r[4] || ''), iscr: String(r[6] || ''),
      residuo: num154_(r[9]), reparto: String(r[13] || '') });
  });
  return out;
}
function socio154_(nome) {
  nome = String(nome || '').trim();
  return soci154_().filter(function (x) { return x.nome === nome; })[0];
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
  const imp = importoQuota154_(so, l.tipo, l.mesi);
  const chi = venditori154_().indexOf(q.chi) > -1 ? q.chi : String(q.chi || '').slice(0, 60);
  const id = nuovoId154_();
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Quote');
    const row = primaRigaLiberaCol154_(sh, 2);
    sh.getRange(row, 1, 1, 9).setValues([[oggi154_(), so.nome, l.tipo === 'iscrizione' ? 'Iscrizione' : 'Quota mensile',
      l.tipo === 'iscrizione' ? '' : l.mesi, new Date().getFullYear(), imp, l.pag, chi, 'da app #' + id]]);
  } finally { lock.releaseLock(); }
  SpreadsheetApp.flush();
  return { id: id, quota: true, socio: so.nome, residuo: residuo154_(so.nome),
    messaggio: so.nome + ' · ' + (l.tipo === 'iscrizione' ? 'iscrizione' : l.mesi + (l.mesi === 1 ? ' mese' : ' mesi')) + ' · ' + imp + ' € ' + l.pag };
}

function modificaQuota154_(id, v) {
  const l = leggiQuota154_(v);
  if (l.errore) return l;
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let socio = '';
  try {
    const sh = ss154_().getSheetByName('Quote');
    const n = Math.max(1, sh.getLastRow() - 4);
    const vals = sh.getRange(5, 1, n, 9).getValues();
    for (let i = vals.length - 1; i >= 0; i--) {
      if (String(vals[i][8]).indexOf('#' + id) < 0) continue;
      const so = socio154_(vals[i][1]) || { nome: String(vals[i][1]), cat: '' };
      socio = so.nome;
      const row = i + 5;
      sh.getRange(row, 3, 1, 5).setValues([[l.tipo === 'iscrizione' ? 'Iscrizione' : 'Quota mensile', l.tipo === 'iscrizione' ? '' : l.mesi,
        vals[i][4], importoQuota154_(so, l.tipo, l.mesi), l.pag]]);
      if (String(vals[i][8]).indexOf('modificata') < 0) sh.getRange(row, 9).setValue(String(vals[i][8]) + ' · modificata');
      break;
    }
  } finally { lock.releaseLock(); }
  if (!socio) return { errore: 'Non trovata (forse annullata)' };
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
  const chi = venditori154_().indexOf(k.chi) > -1 ? k.chi : String(k.chi || '').slice(0, 60);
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
      ve.getRange(row, 8).setValue('');
      ve.getRange(row, 9).setValue(chi);
      ve.getRange(row, 10).setValue(socio);
      ve.getRange(row, 11).setValue('kit iscrizione' + (desc ? ' (' + desc + ')' : '') + ' · da app #' + id);
      if (p.taglia) ve.getRange(row, 15).setValue(p.taglia);
    });
    if (so) {
      const sh = ss.getSheetByName('Soci');
      const n = Math.max(1, sh.getLastRow() - 4);
      const nomi = sh.getRange(5, 1, n, 1).getValues();
      for (let i = 0; i < nomi.length; i++) if (String(nomi[i][0]).trim() === so.nome) { sh.getRange(i + 5, 6).setValue('Sì'); break; }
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
  if (socio154_(nome)) return { errore: nome + ' esiste già' };
  const cat = s.categoria === 'Navigante' ? 'Navigante' : 'Altro';
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Soci');
    const row = primaRigaLiberaCol154_(sh, 1);
    copiaFormule154_(sh, row);
    sh.getRange(row, 1).setValue(nome);
    sh.getRange(row, 3).setValue(cat);
    sh.getRange(row, 4).setValue(oggi154_());
    sh.getRange(row, 5).setValue('Attivo');
    sh.getRange(row, 6).setValue('No');
    sh.getRange(row, 13).setValue('aggiunto dall\'app da ' + String(s.chi || '').slice(0, 60));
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
  console.log('Venditori: ' + venditori154_().join(', '));
}

// ====== DA QUI IN GIÙ: pagine e foto dell'app (non serve toccarle) ======

// ---------- velocità: tiene le foto sempre pronte in memoria ----------
// Da eseguire UNA volta dall'editor (menu funzioni > attivaVelocita > Esegui) e autorizzare.
function attivaVelocita() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'mantieniPronta154') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('mantieniPronta154').timeBased().everyMinutes(10).create();
  mantieniPronta154();
  Logger.log('OK: app tenuta pronta ogni 10 minuti');
}
// Ogni 10 minuti: ricarica da Drive solo le foto uscite dalla memoria (scadono dopo 6 ore).
function mantieniPronta154() {
  const ps = prodotti154_();
  const fm = fotoMolte154_(ps.map(function (x) { return x.fotoLink; }));
  ps.forEach(function (x, i) { if (fm[i] == null && x.fotoLink) fotoDaDrive154_(x.fotoLink); });
}
