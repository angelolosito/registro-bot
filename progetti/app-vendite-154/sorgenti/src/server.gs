/**
 * CALOTTINO 154 – APP VENDITE RAPIDE (web-app + QR + widget Android)
 *
 * Cosa fa: un'app dal telefono con un pulsante (e la foto) per ogni prodotto.
 * Tocchi uno o più prodotti, poi cliente e pagamento, e premi Registra una volta sola:
 * le righe finiscono nel foglio Vendite del Gestionale e la giacenza scende da sola.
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
  WIDGET_SENZA_PIN: false, // il link dell'app ora è pubblico: true riaccende vendite e listino senza PIN per chiunque lo conosca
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
// Ogni venditore sceglie il suo PIN al primo accesso, con un codice usa e getta che gli dà il responsabile
// (app > Responsabile > Altro > Accessi, oppure a mano in colonna B: codice 123456). Il link è pubblico: senza codice
// chiunque potrebbe prendersi un nome ancora libero. Per resettare un PIN: svuota la cella B e dai un codice nuovo.
const INTERNO154 = 'interno-' + Utilities.getUuid(); // chiave valida solo dentro lo script (widget)
let VEND_CACHE154_ = null;
function venditoriSheet154_() { return ss154_().getSheetByName('Venditori'); }
function venditoriPin154_() {
  if (VEND_CACHE154_) return VEND_CACHE154_;
  const sh = venditoriSheet154_(); const out = { nomi: [], hash: {}, cod: {}, riga: {}, ruolo: {} };
  if (!sh || sh.getLastRow() < 5) { out.nomi = APP154.VENDITORI.slice(); return (VEND_CACHE154_ = out); }
  sh.getRange(5, 1, sh.getLastRow() - 4, 4).getValues().forEach(function (r, i) {
    const n = String(r[0] || '').trim(); if (!n) return;
    out.ruolo[n] = RUOLI154.indexOf(String(r[3]).trim()) > -1 ? String(r[3]).trim() : 'Venditore';
    out.nomi.push(n); const b = String(r[1] || '').trim(), c = b.match(/^codice\s*:?\s*(\d{4,8})$/i);
    out.hash[n] = /^[0-9a-f]{64}$/.test(b) ? b : ''; out.cod[n] = c ? c[1] : ''; out.riga[n] = i + 5;
  });
  if (!out.nomi.length) out.nomi = APP154.VENDITORI.slice();
  return (VEND_CACHE154_ = out);
}
function venditori154_() { return venditoriPin154_().nomi; }
function venditoriVeloci154_() {
  const c = CacheService.getScriptCache(), v = c.get('venditori'); if (v) return JSON.parse(v);
  const n = venditori154_(); try { c.put('venditori', JSON.stringify(n), 1800); } catch (e) {} return n;
}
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
function impostaPin(chi, pin, codice) {
  chi = String(chi || '').trim(); pin = String(pin || '').trim();
  if (!/^\d{4,8}$/.test(pin)) return { errore: 'Il PIN deve avere da 4 a 8 cifre' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    VEND_CACHE154_ = null; const v = venditoriPin154_(), sh = venditoriSheet154_();
    if (!sh || !v.riga[chi]) return { errore: 'Venditore non trovato nel foglio Venditori' };
    if (v.hash[chi]) return { errore: 'Questo venditore ha già un PIN. Chiedi ad Angelo di resettarlo.' };
    const cache = CacheService.getScriptCache(), kc = 'cod_' + chi, n = Number(cache.get(kc) || 0);
    if (n >= 5) return { errore: 'Troppi tentativi: riprova tra 15 minuti' };
    if (!v.cod[chi] || String(codice || '').trim() !== v.cod[chi]) { cache.put(kc, String(n + 1), 900); return { errore: 'Codice di primo accesso non valido: chiedilo ad Angelo' }; }
    sh.getRange(v.riga[chi], 2).setValue(impronta154_(chi, pin));
    sh.getRange(v.riga[chi], 3).setValue(new Date());
    VEND_CACHE154_ = null;
    return { ok: true };
  } finally { lock.releaseLock(); }
}
// Codice di primo accesso per un venditore senza PIN: lo crea solo chi gestisce, vale una volta.
function nuovoAccesso(pin, nome) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!gestore154_(pin)) return { errore: SOLO_GESTORI154 };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    VEND_CACHE154_ = null; const v = venditoriPin154_();
    if (!v.riga[nome]) return { errore: 'Venditore non trovato' };
    if (v.hash[nome]) return { errore: nome + ' ha già un PIN' };
    const cod = v.cod[nome] || String(100000 + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000);
    venditoriSheet154_().getRange(v.riga[nome], 2).setValue('codice ' + cod); SpreadsheetApp.flush(); VEND_CACHE154_ = null;
    return { nome: nome, codice: cod };
  } finally { lock.releaseLock(); }
}
function json154_(o) { return JSON.stringify(o).replace(/</g, '\\u003c'); }

// ---------- pochi dati: il link apre un guscio di pochi KB, il codice dell'app resta sul telefono ----------
// e si riscarica solo quando cambia versione. La sezione Responsabile viaggia a parte. ?completa=1 dà la pagina intera.
function breve154_(s) { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (a * 33 ^ c) | 0; b = (b * 31 + c) | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); }
let PEZZI_CACHE154_ = null;
function pezzi154_() {
  if (PEZZI_CACHE154_) return PEZZI_CACHE154_;
  const resp = []; const h = PAGINA_APP_154.replace(/\/\*<RESP>\*\/([\s\S]*?)\/\*<\/RESP>\*\//g, function (_, x) { resp.push(x); return ''; });
  const t = function (a, b) { const i = h.indexOf(a) + a.length; return h.slice(i, h.indexOf(b, i)); };
  const o = { css: t('<style>', '</style>'), corpo: t('<body>', '<script>'), js: t('<script>', '<\/script>').replace('var INIT = __INIT__;', ''), resp: resp.join('\n') };
  o.v = breve154_(o.css + o.corpo + o.js); o.vr = breve154_(o.resp);
  return PEZZI_CACHE154_ = o;
}
// prima apertura: codice e magazzino in una sola risposta
function avvio(conVetrina) { const p = pezzi154_(), o = { v: p.v, css: p.css, corpo: p.corpo, js: p.js }; if (conVetrina) { try { o.vetrina = vetrina(); } catch (e) {} } return o; }
function codiceResp() { const p = pezzi154_(); return { v: p.vr, js: p.resp }; }
const GUSCIO_154 = `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><base target="_top">
<style>html,body{margin:0;background:#0e0e10;color:#f4f4f5;font:16px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}#gu{text-align:center;padding:80px 20px;color:#9a9aa3}#gu button{margin-top:16px;padding:12px 22px;border:0;border-radius:12px;background:#d71920;color:#fff;font:inherit;font-weight:700}</style></head>
<body><div id="gu">Carico il magazzino…</div><div id="app154"></div>
<script>
var INIT = __INIT__;
(function(){
  var V='__VER__', K='c154_codice', gu=document.getElementById('gu');
  function via(c){
    var s=document.createElement('style'); s.textContent=c.css; document.head.appendChild(s);
    document.getElementById('app154').innerHTML=c.corpo; gu.style.display='none';
    var j=document.createElement('script'); j.text=c.js+'\\n;window.PARTITA=1;'; document.body.appendChild(j);
    return !!window.PARTITA;
  }
  function male(){ try{localStorage.removeItem(K);}catch(e){} document.getElementById('app154').innerHTML=''; gu.style.display=''; gu.innerHTML='Non riesco a caricare: la rete è debole.<br><button>Riprova</button>'; gu.lastChild.onclick=chiedi; }
  function chiedi(){
    gu.textContent='Carico il magazzino…';
    google.script.run.withSuccessHandler(function(c){ INIT.vetrina=c.vetrina; delete c.vetrina; if(via(c)){ try{localStorage.setItem(K,JSON.stringify(c));}catch(e){} } else male(); })
      .withFailureHandler(male).avvio(!INIT.prodotto&&!INIT.pin);
  }
  var c=null; try{c=JSON.parse(localStorage.getItem(K)||'null');}catch(e){}
  if(!(c&&c.v===V&&via(c))) chiedi();
})();
<\/script></body></html>`;

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.azione === 'vendi') return venditaRapida154_(p);
  if (p.azione === 'wprodotti' || p.azione === 'wvendi' || p.azione === 'wannulla') return widgetClaude154_(p);
  const url = ScriptApp.getService().getUrl();
  const pinValido = !!p.pin && pinOk154_(String(p.chi || '') + '|' + String(p.pin));
  let html, titolo;
  if (p.pagina === 'qr') {
    titolo = 'QR e widget · Calottino 154';
    html = PAGINA_QR_154.replace('__INIT__', json154_({
      url: url,
      pin: pinValido ? String(p.pin).trim() : '',
      chi: venditori154_().indexOf(p.chi) > -1 ? p.chi : '',
      venditori: pinValido ? venditori154_() : [],
      prodotti: prodotti154_().map(function (x) { return { codice: x.codice, nome: x.nome }; })
    }));
  } else {
    titolo = 'Calottino 154';
    const pz = pezzi154_();
    html = (p.completa ? PAGINA_APP_154 : GUSCIO_154.replace('__VER__', pz.v)).replace('__INIT__', json154_({
      url: url, vr: pz.vr,
      prodotto: p.p || '',
      pin: pinValido ? String(p.pin).trim() : '',
      chi: p.chi && venditoriVeloci154_().indexOf(p.chi) > -1 ? p.chi : '',
      venditori: []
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
      soglia: num154_(r[15]), scorta: num154_(r[11]), car: num154_(r[12]),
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
// Impronta di ogni foto: l'app la confronta con quelle che ha già e chiede solo le mancanti con immagini().
function idFoto154_(l) { const m = String(l || '').match(/[-\w]{25,}/); return m ? m[0] : ''; }
function improntaSerie154_(codice) { return FOTO_154[codice] ? 's' + breve154_(FOTO_154[codice]) : ''; }
function impronte154_(ps) { // ps: prodotti con codice e fotoLink
  const cache = CacheService.getScriptCache(), ids = ps.map(function (p) { return idFoto154_(p.fotoLink); }), k = ids.filter(String).map(function (i) { return 'h3_' + i; });
  let n = {}; try { if (k.length) n = cache.getAll(k); } catch (e) {}
  return ps.map(function (p, i) {
    let h = ids[i] && n['h3_' + ids[i]];
    if (ids[i] && !h) h = segnaImpronta154_(ids[i], fotoDaDrive154_(p.fotoLink));
    return h || improntaSerie154_(p.codice);
  });
}
function segnaImpronta154_(id, foto) {
  if (!foto) return '';
  const h = breve154_(foto), o = {}; o['h3_' + id] = h; o['i3_' + h] = id;
  try { CacheService.getScriptCache().putAll(o, 21600); } catch (e) {}
  return h;
}
function immagini(chiavi) {
  const out = {}, ks = (Array.isArray(chiavi) ? chiavi : []).slice(0, 12).map(String).filter(function (k) { return /^s?[a-z0-9]{6,20}$/.test(k); });
  if (!ks.length) return out;
  const serie = {}; if (ks.some(function (k) { return k[0] === 's'; })) for (const c in FOTO_154) serie[improntaSerie154_(c)] = FOTO_154[c];
  const n = CacheService.getScriptCache().getAll(ks.map(function (k) { return 'i3_' + k; })), con = ks.filter(function (k) { return n['i3_' + k]; });
  const f = fotoMolte154_(con.map(function (k) { return n['i3_' + k]; }));
  con.forEach(function (k, i) { const x = f[i] != null ? f[i] : fotoDaDrive154_(n['i3_' + k]); if (x) out[k] = x; });
  ks.forEach(function (k) { if (!out[k] && serie[k]) out[k] = serie[k]; });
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
      cache.putAll(vals, 21600); cache.put(key, String(c), 21600); segnaImpronta154_(m[0], out);
    }
  } catch (e) {}
  return out;
}

// ---------- funzioni chiamate dall'app ----------
// ---------- pagina pubblica: solo nomi, foto e pezzi. Niente prezzi, soci, vendite o cassa. ----------
// n: null = mai contato né caricato, quindi il numero non si sa ancora.
function vetrina() {
  const cache = CacheService.getScriptCache(); let v = cache.get('vetrina2');
  if (v) v = JSON.parse(v);
  else {
    const tg = taglieGiac154_(), su = function (n) { return Math.max(0, n || 0); };
    v = { ora: Date.now(), taglie: APP154.TAGLIE, prodotti: prodotti154_().filter(function (p) { return p.giacenza !== null && (p.pi !== null || p.pe !== null); }).map(function (p) {
      const t = tg[p.codice], saputo = t ? p.scorta > 0 || p.car > 0 : p.scorta !== null || p.car > 0, o = { codice: p.codice, nome: p.nome, cat: p.cat, ord: p.ord, fotoLink: p.fotoLink, n: saputo ? su(p.giacenza) : null };
      if (t && saputo) { o.gt = {}; APP154.TAGLIE.forEach(function (k) { o.gt[k] = su(t[k]); }); }
      return o;
    }) };
    try { cache.put('vetrina2', JSON.stringify(v), 60); } catch (e) {}
  }
  const im = impronte154_(v.prodotti);
  v.prodotti.forEach(function (p, i) { p.h = im[i]; p.emoji = APP154.EMOJI[p.codice] || '📦'; delete p.fotoLink; delete p.codice; });
  return v;
}

function venditori() { return venditoriVeloci154_(); }

function dati(pin) {
  const e = verificaPin154_(pin); if (e) return { errore: e };
  return {
    venditori: venditori154_(),
    soci: soci154_(),
    ruolo: ruolo154_(pin), area: area154_(pin), chiuso: giorno154_(chiusoFino154_()),
    tariffe: tariffe154_(),
    kit: APP154.KIT, taglie: APP154.TAGLIE,
    prodotti: (function (ps) { const tg = taglieGiac154_(); ps.forEach(function (x) { if (tg[x.codice]) x.gt = tg[x.codice]; }); const im = impronte154_(ps); return ps.map(function (x, i) { x.h = im[i]; return x; }); })(prodotti154_()).map(function (x) {
      delete x.fotoLink;
      x.emoji = APP154.EMOJI[x.codice] || '📦';
      delete x.riga; delete x.scorta; delete x.car;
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

// ---------- registrazione unica: prodotti, iscrizione, mesi, kit e socio nuovo con una sola conferma ----------
// Ogni invio ha un numero (ref) scelto dal telefono: se lo stesso invio arriva due volte, si scrive una volta sola.
function refOk154_(r) { return /^\d{6,12}$/.test(String(r || '')) ? String(r) : ''; }
function giaFatto154_(ref) { if (!ref) return null; const v = CacheService.getScriptCache().get('ref_' + ref); return v ? JSON.parse(v) : null; }
function segnaFatto154_(ref, r) { try { if (ref) CacheService.getScriptCache().put('ref_' + ref, JSON.stringify(r), 21600); } catch (e) {} return r; }
// Giorno della registrazione: quello del telefono se l'invio è rimasto in attesa (al massimo 3 giorni), altrimenti oggi
function giornoInvio154_(ts) {
  const o = oggi154_(), t = Number(ts); if (!t) return o;
  const d = new Date(t), g = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return g < o && o.getTime() - g.getTime() < 3.5 * 86400000 ? g : o;
}
// Cerca righe vuote di fila (colonna B) e controlla se l'invio è già scritto nelle note
function righeLibere154_(sh, colNote, quante, ref) {
  const n = Math.max(1, sh.getMaxRows() - 4), v = sh.getRange(5, 2, n, colNote - 1).getValues();
  const re = ref ? new RegExp('#app-\\d+-' + ref + '(?!\\d)') : null;
  let inizio = -1, fila = 0;
  for (let i = 0; i < n; i++) {
    if (re && re.test(String(v[i][colNote - 2]))) return { doppio: true };
    if (v[i][0] === '') { fila++; if (fila === quante && inizio < 0) inizio = i - quante + 1; } else fila = 0;
  }
  if (inizio < 0) { sh.insertRowsAfter(sh.getMaxRows(), 100); inizio = n - fila; }
  return { row: inizio + 5 };
}
function assicuraFormule154_(sh, row, quante) {
  sh.getRange(row, 3, quante, 1).getFormulas().forEach(function (f, i) { if (!f[0]) copiaFormule154_(sh, row + i); });
}
function registraTutto(pin, x) { return registra154_(pin, x || {}, {}); }
function registra154_(pin, x, opz) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ref = refOk154_(x.ref); let fatto = giaFatto154_(ref); if (fatto) return fatto;
  const giorno = giornoInvio154_(x.ts), chiuso = meseChiuso154_(giorno); if (chiuso) return { errore: chiuso };
  const chi = opz.chi || chi154_(pin), pag = ['Contanti', 'PayPal'].indexOf(x.pagamento) > -1 ? x.pagamento : '';
  const cliente = ['Interno', 'Esterno', 'Omaggio'].indexOf(x.cliente) > -1 ? x.cliente : 'Interno';
  const righe = x.righe || [], mesi = Math.round(Number(x.mesi) || 0), nuovo = x.nuovo || null;
  if (righe.length > 60) return { errore: 'Troppi articoli insieme: dividili in due' };
  if (mesi < 0 || mesi > 12) return { errore: 'Mesi non validi (da 1 a 12)' };
  if (!righe.length && !mesi && !x.iscrizione && !x.kit && !nuovo) return { errore: 'Non c\'è niente da registrare' };

  // prima controllo tutto, poi scrivo: o passa tutto o niente
  const vend = [], parti = [], ps = {}, usciti = {}, uscitiT = {}; let totale = 0, voce = 0, tg = {};
  if (righe.length || x.kit) { prodotti154_().forEach(function (p) { ps[p.codice] = p; }); tg = taglieGiac154_(); }
  const esce = function (c, t, q) { usciti[c] = (usciti[c] || 0) + q; if (t) { uscitiT[c] = uscitiT[c] || {}; uscitiT[c][t] = (uscitiT[c][t] || 0) + q; } };
  for (let i = 0; i < righe.length; i++) {
    const r = righe[i], p = ps[String(r.codice)], q = Math.round(Number(r.qta));
    if (!p) return { errore: 'Prodotto sconosciuto: ' + r.codice };
    if (!(q >= 1 && q <= 500)) return { errore: 'Quantità non valida' };
    const cl = r.omaggio ? 'Omaggio' : cliente, t = tg[p.codice] ? tagliaOk154_(r.taglia) : '';
    if (tg[p.codice] && !t && !opz.widget) return { errore: 'Scegli la taglia' + (righe.length > 1 ? ': ' + p.nome : '') };
    const listino = cl === 'Esterno' ? (p.pe !== null ? p.pe : p.pi) : (p.pi !== null ? p.pi : p.pe);
    if (cl !== 'Omaggio' && listino === null) return { errore: 'Prezzo non ancora inserito nel Gestionale' + (righe.length > 1 ? ': ' + p.nome : '') };
    const pu = cl === 'Omaggio' ? 0 : listino; // prezzo fermo: se domani cambia il listino, questa vendita non cambia
    vend.push({ v: ++voce, codice: p.codice, qta: q, cliente: cl, pu: pu, taglia: t, kit: '' });
    totale += pu * q; esce(p.codice, t, q);
    parti.push(q + '× ' + p.nome + (t ? ' ' + t : '') + (cl === 'Omaggio' ? ' · omaggio' : ''));
  }
  let kitDesc = '';
  if (x.kit) {
    const tk = x.kit.taglie || {}, pz = []; voce++;
    for (let i = 0; i < APP154.KIT.length; i++) {
      const it = APP154.KIT[i], t = it.taglia ? String(tk[it.codice] || '') : '';
      if (!ps[it.codice]) return { errore: 'Prodotto del kit non trovato nel foglio Prodotti: ' + it.codice };
      if (it.taglia && APP154.TAGLIE.indexOf(t) < 0) return { errore: 'Scegli la taglia: ' + it.nome };
      if (t) pz.push(it.nome.replace(/^Maglietta /i, '') + ' ' + t);
      vend.push({ v: voce, codice: it.codice, qta: 1, cliente: 'Omaggio', pu: 0, taglia: t, kit: 'sì' }); esce(it.codice, t, 1);
    }
    kitDesc = pz.join(', '); parti.push('kit iscrizione' + (kitDesc ? ' (' + kitDesc + ')' : ''));
  }

  // il socio: già presente, oppure nuovo
  const quote = x.iscrizione || mesi; let so = null, acq = { nome: '', id: '' }, nn = null;
  if (nuovo) {
    nn = leggiNuovoSocio154_(nuovo); if (nn.errore || nn.simili) return nn;
    acq.nome = nn.nome;
  } else {
    so = x.socio ? socio154_(x.socio) || null : null; // dall'app arriva l'ID, che vale anche se il nome cambia
    acq = so ? { nome: so.nome, id: so.id } : socioDaTesto154_(x.socio || x.acquirente);
    if (!so && acq.id) so = soci154_().filter(function (y) { return y.id === acq.id; })[0];
    if (quote && !so) return { errore: 'Socio non trovato: ' + (x.socio || '') };
    if (x.kit && !acq.nome) return { errore: 'Scrivi a chi va il kit' };
    if (x.iscrizione && so.iscr === 'Sì') return { errore: so.nome + ' ha già pagato l\'iscrizione' };
  }
  const qq = [], tar = quote || nuovo ? tariffe154_() : null, perIscr = function (cat) { return cat === 'Navigante' ? tar.iscrNav : tar.iscrAltro; };
  let versato = 0;
  if (x.iscrizione) { const e = perIscr(nn ? nn.cat : so.cat); qq.push({ v: ++voce, tipo: 'Iscrizione', mesi: '', imp: e }); versato += e; parti.unshift('iscrizione'); }
  if (mesi) { const e = tar.mese * mesi; qq.push({ v: ++voce, tipo: 'Quota mensile', mesi: mesi, imp: e }); versato += e; parti.splice(x.iscrizione ? 1 : 0, 0, mesi + (mesi === 1 ? ' mese' : ' mesi')); }
  totale = Math.round((totale + versato) * 100) / 100;
  if (totale > 0 && !pag) return { errore: 'Scegli contanti o PayPal' };

  const id = ref ? 'app-' + Date.now() + '-' + ref : nuovoId154_();
  const nota = function (k) { return (opz.widget ? 'da widget' : 'da app') + ' #' + id + (voce > 1 ? '/' + k : ''); };
  let doppio = false, creato = null;
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    fatto = giaFatto154_(ref); if (fatto) return fatto;
    const ve = vend.length ? ss154_().getSheetByName('Vendite') : null, qs = qq.length ? ss154_().getSheetByName('Quote') : null;
    const rv = ve ? righeLibere154_(ve, 11, vend.length, ref) : {}, rq = qs ? righeLibere154_(qs, 9, qq.length, ref) : {};
    doppio = !!(rv.doppio || rq.doppio);
    if (!doppio) {
      if (nn) { const d = doppione154_(nn.nome, ''); if (d.uguale) return { errore: nn.nome + ' esiste già come ' + d.uguale }; creato = creaSocio154_(pin, nn, tar, !!x.kit, giorno); acq = { nome: creato.nome, id: creato.id }; }
      if (ve) {
        const n = vend.length, r = rv.row; assicuraFormule154_(ve, r, n);
        ve.getRange(r, 1, n, 2).setValues(vend.map(function (y) { return [giorno, y.codice]; }));
        ve.getRange(r, 4, n, 3).setValues(vend.map(function (y) { return [y.qta, y.cliente, y.pu]; }));
        ve.getRange(r, 8, n, 4).setValues(vend.map(function (y) { return [y.cliente === 'Omaggio' ? '' : pag, chi, acq.nome, (y.kit ? 'kit iscrizione' + (kitDesc ? ' (' + kitDesc + ')' : '') + ' · ' : '') + nota(y.v)]; }));
        ve.getRange(r, 15, n, 1).setValues(vend.map(function (y) { return [y.taglia]; }));
        if (acq.id) ve.getRange(r, 16, n, 1).setValues(vend.map(function () { return [acq.id]; }));
      }
      if (qs) qs.getRange(rq.row, 1, qq.length, 10).setValues(qq.map(function (y) { return [giorno, acq.nome, y.tipo, y.mesi, giorno.getFullYear(), y.imp, pag, chi, nota(y.v), acq.id]; }));
      if (x.kit && so) ss154_().getSheetByName('Soci').getRange(so.riga, 6).setValue('Sì');
      SpreadsheetApp.flush(); // le righe devono essere scritte prima di lasciare il posto al prossimo
    }
  } finally { lock.releaseLock(); }

  // giacenze e residuo calcolati qui, senza aspettare che il foglio ricalcoli
  const giacenze = {}, gts = {}, tolti = doppio ? 0 : 1;
  Object.keys(usciti).forEach(function (c) {
    giacenze[c] = ps[c].giacenza === null ? null : ps[c].giacenza - usciti[c] * tolti;
    if (tg[c]) { gts[c] = {}; Object.keys(tg[c]).forEach(function (t) { gts[c][t] = tg[c][t] - ((uscitiT[c] || {})[t] || 0) * tolti; }); }
  });
  const out = { id: id, giacenze: giacenze, gts: gts, totale: totale, voci: voce, messaggio: (acq.nome && (quote || x.kit || nuovo) ? acq.nome + ' · ' : '') + (parti.join(' · ') || 'aggiunto ai soci') + (totale ? ' · ' + totale + ' € ' + pag : '') };
  if (creato) { creato.residuo -= versato; if (x.iscrizione) creato.iscr = 'Sì'; out.nuovo = creato; out.socio = creato.nome; out.residuo = creato.residuo; }
  else if (so) { out.socio = so.nome; out.residuo = so.residuo === null ? null : so.residuo - versato * tolti; if (doppio) out.id = ''; }
  return segnaFatto154_(ref, out);
}

// Vendita singola (widget, QR e telefoni con la versione vecchia ancora aperta)
function registraVendita(pin, v) {
  const interno = pin === INTERNO154, r = registra154_(pin, { ref: v.ref, cliente: v.cliente, pagamento: v.pagamento || 'Contanti', acquirente: v.acquirente, righe: [{ codice: v.codice, qta: v.qta, taglia: v.taglia }] },
    { widget: !!v.widget, chi: interno ? (venditori154_().indexOf(v.venditore) > -1 ? v.venditore : 'Widget') : '' });
  if (r.errore) return r;
  const c = String(v.codice);
  return { id: r.id, codice: c, giacenza: r.giacenze[c], gt: r.gts[c] || null, messaggio: r.messaggio };
}
// Giacenze e soci freschi, senza foto: serve dopo le registrazioni
function aggiorna(pin) {
  const e = verificaPin154_(pin); if (e) return { errore: e };
  const tg = taglieGiac154_();
  return { g: prodotti154_().map(function (p) { return [p.codice, p.giacenza, tg[p.codice] || null]; }), soci: soci154_() };
}

function registraCarico(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ref = refOk154_(c.ref); let fatto = giaFatto154_(ref); if (fatto) return fatto;
  const prod = prodotti154_().filter(function (x) { return x.codice === String(c.codice); })[0];
  if (!prod) return { errore: 'Prodotto sconosciuto: ' + c.codice };
  const tg = taglieGiac154_()[prod.codice] || null, righe = [];
  const arr = c.righe && c.righe.length ? c.righe : [{ taglia: c.taglia, qta: c.qta }]; let pezzi = 0;
  for (let i = 0; i < arr.length; i++) {
    const q = Math.round(Number(arr[i].qta)), t = tg ? tagliaOk154_(arr[i].taglia) : '';
    if (!(q >= 1 && q <= 5000)) return { errore: 'Quantità non valida' };
    if (tg && !t) return { errore: 'Scegli la taglia' };
    righe.push({ t: t, q: q }); pezzi += q;
  }
  if (!tg && righe.length > 1) return { errore: 'Quantità non valida' };
  const pagato = ['Contanti', 'PayPal', 'Non dalla cassa'].indexOf(c.pagato) > -1 ? c.pagato : 'Non dalla cassa';
  const costo = c.costo !== '' && c.costo !== null && c.costo !== undefined && !isNaN(Number(c.costo)) ? Number(c.costo) : '';
  const giorno = giornoInvio154_(c.ts), chiuso = meseChiuso154_(giorno); if (chiuso) return { errore: chiuso };
  const chi = chi154_(pin), id = ref ? 'app-' + Date.now() + '-' + ref : nuovoId154_(), n = righe.length;
  // sopra soglia e pagato dalla cassa: "Approvato da" resta vuoto finché firma un'altra persona
  const daFirmare = pagato !== 'Non dalla cassa' && (costo || 0) * pezzi > soglia154_();
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  let doppio = false;
  try {
    fatto = giaFatto154_(ref); if (fatto) return fatto;
    const ca = ss154_().getSheetByName('Carichi'), rl = righeLibere154_(ca, 11, n, ref);
    doppio = !!rl.doppio;
    if (!doppio) {
      const r = rl.row; assicuraFormule154_(ca, r, n);
      ca.getRange(r, 1, n, 2).setValues(righe.map(function () { return [giorno, prod.codice]; }));
      ca.getRange(r, 4, n, 2).setValues(righe.map(function (y) { return [y.q, costo]; }));
      ca.getRange(r, 7, n, 1).setValues(righe.map(function () { return [String(c.fornitore || '').slice(0, 80)]; }));
      ca.getRange(r, 9, n, 4).setValues(righe.map(function (y, i) { return [pagato, daFirmare ? '' : chi, 'da app #' + id + (n > 1 ? '/' + (i + 1) : '') + ' · registrato da ' + chi, y.t]; }));
      SpreadsheetApp.flush();
    }
  } finally { lock.releaseLock(); }
  const gt = tg ? Object.assign({}, tg) : null; if (gt && !doppio) righe.forEach(function (y) { gt[y.t] = (gt[y.t] || 0) + y.q; });
  const g = prod.giacenza === null ? null : prod.giacenza + (doppio ? 0 : pezzi), giacenze = {}, gts = {}; giacenze[prod.codice] = g; if (gt) gts[prod.codice] = gt;
  return segnaFatto154_(ref, { id: id, codice: prod.codice, giacenza: g, gt: gt, giacenze: giacenze, gts: gts,
    messaggio: 'Carico registrato: +' + pezzi + ' ' + prod.nome + (tg ? ' (' + righe.map(function (y) { return y.q + ' ' + y.t; }).join(', ') + ')' : '') });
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
function trovaTutte154_(id) {
  const ss = ss154_(), out = [], re = new RegExp('#' + String(id).replace('/', '\\/') + '(?!\\d)');
  for (const nome in ANNULLA_154) {
    const sh = ss.getSheetByName(nome);
    const n = Math.max(1, sh.getLastRow() - 4);
    const righe = [];
    sh.getRange(5, 1, n, Math.min(16, sh.getMaxColumns())).getValues().forEach(function (r, i) {
      if (re.test(String(r[NOTE_154[nome] - 1]))) righe.push({ row: i + 5, v: r });
    });
    if (righe.length) out.push({ nome: nome, sh: sh, righe: righe });
  }
  return out;
}
function trovaRighe154_(id) { return trovaTutte154_(id)[0] || null; }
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
  if (!/^app-\d+-\d+(\/\d+)?$/.test(String(id))) return { errore: 'Registrazione non valida' };
  motivo = pin === INTERNO154 ? 'annullata dal widget' : motivo154_(motivo);
  if (motivo.length < 3) return { errore: 'Scrivi il motivo dell\'annullamento' };
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let tt;
  try {
    tt = trovaTutte154_(id);
    if (!tt.length) return { errore: 'Non trovata (forse già annullata)' };
    for (let i = 0; i < tt.length; i++) { const no = puoCorreggere154_(pin, id, tt[i]); if (no) return { errore: no }; }
    tt.forEach(function (t) {
      let tot = 0;
      t.righe.forEach(function (x) {
        ANNULLA_154[t.nome].forEach(function (c) { t.sh.getRange(x.row, c).clearContent(); });
        if (FORMULE_154[t.nome].length) rimettiFormule154_(t.sh, x.row, FORMULE_154[t.nome]);
        tot += Number(x.v[IMPORTO_154[t.nome] - 1]) || 0;
      });
      if (t.nome === 'Vendite') { // kit annullato: il socio torna "senza kit"
        const k = t.righe.filter(function (x) { return /^kit iscrizione/i.test(String(x.v[10])) && x.v[15]; })[0];
        const so = k && soci154_().filter(function (y) { return y.id === String(k.v[15]); })[0];
        if (so) ss154_().getSheetByName('Soci').getRange(so.riga, 6).setValue('No');
      }
      registro154_(pin, 'Annullata', t.nome, '#' + id, t.righe.map(function (x) { return descriviRiga154_(t.nome, x.v); }).join(' | '), 'riga svuotata', tot, motivo);
    });
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  const codici = [], soci = {}; let primo = '';
  tt.forEach(function (t) { t.righe.forEach(function (x) { if (t.nome === 'Quote') { primo = primo || String(x.v[1]); } else codici.push(String(x.v[1])); }); });
  if (primo) soci[primo] = residuo154_(primo);
  if (!codici.length) return { quota: true, socio: primo, residuo: soci[primo], soci: soci, messaggio: 'Annullata ✔' };
  const giacenze = {}, tg = taglieGiac154_(), gts = {}, ps = {};
  prodotti154_().forEach(function (p) { ps[p.codice] = p.giacenza; });
  codici.forEach(function (c) { giacenze[c] = ps[c]; if (tg[c]) gts[c] = tg[c]; });
  return { codice: codici[0], giacenza: giacenze[codici[0]], giacenze: giacenze, gts: gts, soci: soci, messaggio: 'Annullata ✔' };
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
      const m = String(r[10]).match(/#(app-(\d+)-\d+(?:\/\d+)?)/);
      if (!m || !r[1]) return;
      if (/^kit iscrizione/i.test(String(r[10]))) {
        if (visti[m[1]]) return;
        visti[m[1]] = 1;
        const t = String(r[10]).match(/\(([^)]*)\)/);
        out.push({ ts: Number(m[2]), id: m[1], tipo: 'kit', nome: 'Kit iscrizione', qta: '',
          quando: Utilities.formatDate(new Date(Number(m[2])), tz, 'dd/MM HH:mm'),
          imp: 0, dettaglio: [r[9], t ? t[1] : '', r[8]].filter(String).join(' · '), codice: '', cliente: '', pag: '', acquirente: String(r[9] || ''), costo: '', fornitore: '' });
        return;
      }
      const quando = Utilities.formatDate(new Date(Number(m[2])), tz, 'dd/MM HH:mm');
      out.push({
        ts: Number(m[2]), id: m[1], tipo: nome === 'Carichi' ? 'carico' : 'vendita',
        nome: (nomi[r[1]] || r[1]) + (String(r[nome === 'Vendite' ? 14 : 11] || '') ? ' ' + r[nome === 'Vendite' ? 14 : 11] : ''), qta: r[3], quando: quando,
        taglia: String(r[nome === 'Vendite' ? 14 : 11] || ''), imp: nome === 'Vendite' ? Number(r[6]) || 0 : 0,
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
      const m = String(r[8]).match(/#(app-(\d+)-\d+(?:\/\d+)?)/);
      if (!m || !r[1]) return;
      const isc = r[2] === 'Iscrizione';
      out.push({
        ts: Number(m[2]), id: m[1], tipo: 'quota', nome: String(r[1]), qta: isc ? '' : r[3],
        quando: Utilities.formatDate(new Date(Number(m[2])), tz, 'dd/MM HH:mm'),
        dettaglio: [isc ? 'iscrizione' : 'quota', (Number(r[5]) || 0) + ' €', r[6], r[7]].filter(String).join(' · '),
        imp: Number(r[5]) || 0, socio: String(r[1]), qtipo: isc ? 'iscrizione' : 'mesi', mesi: isc ? '' : Number(r[3]) || 1,
        pag: String(r[6] || ''), codice: '', cliente: '', acquirente: '', costo: '', fornitore: ''
      });
    });
  }
  // le voci registrate insieme (#id/1, #id/2...) diventano una riga sola
  const gruppi = {}, uno = [];
  out.forEach(function (r) { const k = r.id.split('/')[0]; if (gruppi[k]) gruppi[k].push(r); else { gruppi[k] = [r]; uno.push(k); } });
  return uno.map(function (k) {
    const g = gruppi[k]; if (g.length === 1) return g[0];
    g.sort(function (a, b) { return a.id.split('/')[1] - b.id.split('/')[1]; });
    const chi = g.map(function (r) { return r.socio || r.acquirente; }).filter(String)[0] || '', pag = g.map(function (r) { return r.pag; }).filter(String)[0] || '';
    return { ts: g[0].ts, id: k, tipo: 'insieme', nome: chi, qta: g.length, quando: g[0].quando, carico: g[0].tipo === 'carico', parti: g,
      dettaglio: [g[0].tipo === 'carico' ? 'carico' : g.reduce(function (s, r) { return s + r.imp; }, 0) + ' €', pag].filter(String).join(' · ') };
  }).sort(function (a, b) { return b.ts - a.ts; }).slice(0, 15);
}

// Modifica una registrazione fatta con l'app (quantità, cliente, pagamento, acquirente / costo, fornitore)
function modifica(pin, id, v) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!/^app-\d+-\d+(\/\d+)?$/.test(String(id))) return { errore: 'Registrazione non valida' };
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
  const v = ss154_().getSheetByName('Riepilogo').getRange(9, 3, 5, 1).getValues();
  return { mese: num154_(v[0][0]) || 10, iscrNav: num154_(v[1][0]) || 30, iscrAltro: num154_(v[2][0]) || 30, dal: v[4][0] instanceof Date ? v[4][0].getTime() : new Date(2026, 11, 18).getTime() };
}
// Il foglio Soci conta da solo un mese alla volta, dal mese dopo la data di partenza (Riepilogo C13).
// anno = mesi che conterà da qui a dicembre, ora = mesi già contati per chi entra oggi
function mesiAutomatici154_(dal, oggi) {
  const d = new Date(dal), base = new Date(d.getFullYear(), d.getMonth() + 1, 1), da = oggi > base ? oggi : base;
  return { anno: da.getFullYear() > oggi.getFullYear() ? 0 : 12 - da.getMonth(), ora: oggi >= base ? 1 : 0 };
}
function soci154_() {
  const sh = ss154_().getSheetByName('Soci');
  const n = Math.max(1, sh.getLastRow() - 4);
  const out = [];
  sh.getRange(5, 1, n, 16).getValues().forEach(function (r, i) {
    const nome = String(r[0]).trim();
    if (!nome || /ESEMPIO/i.test(nome)) return;
    out.push({ nome: nome, id: String(r[15] || ''), riga: i + 5, cat: String(r[2] || ''), stato: String(r[4] || ''), kit: String(r[5] || '') === 'Sì', iscr: String(r[6] || ''),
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
  const l = leggiQuota154_(q); if (l.errore) return l;
  const r = registra154_(pin, { ref: q.ref, socio: q.socio, iscrizione: l.tipo === 'iscrizione', mesi: l.mesi, pagamento: l.pag }, {});
  if (!r.errore) r.quota = true;
  return r;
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  return { quota: true, socio: socio, residuo: residuo154_(socio), messaggio: 'Modificata ✔' };
}

// Kit iscrizione: scala i pezzi del kit come omaggio (stesso #id su tutte le righe) e segna il kit nel foglio Soci
function registraKit(pin, k) {
  const r = registra154_(pin, { ref: k.ref, ts: k.ts, socio: String(k.socio || '').trim().slice(0, 80), kit: { taglie: k.taglie || {} } }, {});
  if (!r.errore) r.kit = true;
  return r;
}

// Nuovo socio dall'app (es. arrivato da poco): va in fondo al foglio Soci
function leggiNuovoSocio154_(s) {
  const nome = String(s.nome || '').trim().replace(/\s+/g, ' ').toUpperCase().slice(0, 60);
  if (nome.length < 2) return { errore: 'Scrivi il cognome' };
  const dop = doppione154_(nome, '');
  if (dop.uguale) return { errore: nome + ' esiste già come ' + dop.uguale + '. Se è un\'altra persona aggiungi l\'iniziale.' };
  if (dop.simili.length && !s.sicuro) return { simili: dop.simili, nome: nome };
  const m = s.mesiDovuti === '' || s.mesiDovuti === null || s.mesiDovuti === undefined ? null : Math.round(Number(s.mesiDovuti));
  if (m !== null && !(m >= 0 && m <= 12)) return { errore: 'Mesi dovuti non validi (da 0 a 12)' };
  return { nome: nome, cat: s.categoria === 'Navigante' ? 'Navigante' : 'Altro', reparto: String(s.reparto || '').toUpperCase().slice(0, 20), dovuti: m };
}
// Scrive la riga in Soci. Va chiamata con il lock preso.
function creaSocio154_(pin, n, tar, kit, giorno) {
  const sh = ss154_().getSheetByName('Soci'), row = primaRigaLiberaCol154_(sh, 1);
  const auto = mesiAutomatici154_(tar.dal, giorno), debito = n.dovuti === null ? 0 : (n.dovuti - auto.anno) * tar.mese; // colonna O: i mesi che il foglio non conta da solo
  copiaFormule154_(sh, row);
  let idS = String(sh.getRange(row, 16).getValue() || '');
  if (!idS) { idS = prossimoIdSocio154_(sh); sh.getRange(row, 16).setValue(idS); }
  ricordaNome154_(n.nome, idS, '');
  sh.getRange(row, 1).setValue(n.nome);
  sh.getRange(row, 3, 1, 4).setValues([[n.cat, giorno, 'Attivo', kit ? 'Sì' : 'No']]);
  sh.getRange(row, 13, 1, 3).setValues([['aggiunto dall\'app da ' + chi154_(pin) + (n.dovuti === null ? '' : ' · mesi dovuti nel ' + giorno.getFullYear() + ': ' + n.dovuti), n.reparto, debito]]);
  return { nome: n.nome, id: idS, riga: row, cat: n.cat, stato: 'Attivo', kit: !!kit, iscr: 'No', reparto: n.reparto,
    residuo: (n.cat === 'Navigante' ? tar.iscrNav : tar.iscrAltro) + debito + auto.ora * tar.mese };
}
function aggiungiSocio(pin, s) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const n = leggiNuovoSocio154_(s); if (n.errore || n.simili) return n;
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { creaSocio154_(pin, n, tariffe154_(), false, oggi154_()); SpreadsheetApp.flush(); } finally { lock.releaseLock(); }
  return { socio: socio154_(n.nome), soci: soci154_(), messaggio: n.nome + ' aggiunto ai soci ✔' };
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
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
// Uno o più articoli per lo stesso socio (o.articoli), con un solo versamento
function nuovoOrdine(pin, o) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ref = refOk154_(o.ref); let fatto = giaFatto154_(ref); if (fatto) return fatto;
  const so = socio154_(socioDaTesto154_(o.socio).nome);
  if (!so) return { errore: 'Scegli un socio dall\'elenco' };
  const ps = prodotti154_(), tg = taglieGiac154_(), pz = ps.filter(function (x) { return x.codice === 'PERSONALIZZ'; })[0];
  const art = o.articoli && o.articoli.length ? o.articoli : [o], rr = []; let tot = 0, manca = false;
  if (art.length > 30) return { errore: 'Troppi articoli insieme' };
  for (let i = 0; i < art.length; i++) {
    const a = art[i], prod = ps.filter(function (x) { return x.codice === String(a.codice); })[0];
    if (!prod) return { errore: 'Prodotto sconosciuto: ' + a.codice };
    const qta = Math.round(Number(a.qta)); if (!(qta >= 1 && qta <= 200)) return { errore: 'Quantità non valida' };
    const taglia = tg[prod.codice] ? tagliaOk154_(a.taglia) : '';
    if (tg[prod.codice] && !taglia) return { errore: 'Scegli la taglia' };
    const pers = String(a.pers || '').trim().slice(0, 60);
    let prezzo = num154_(prod.pi);
    if (prezzo !== null && pers) prezzo += pz && pz.pi ? pz.pi : 0;
    if (gestore154_(pin) && num154_(a.prezzo) !== null) prezzo = num154_(a.prezzo);
    if (prezzo !== null && !(prezzo >= 0 && prezzo <= 1000)) return { errore: 'Prezzo non valido' };
    const t = prezzo === null ? null : Math.round(prezzo * qta * 100) / 100;
    if (t === null) manca = true; else tot += t;
    rr.push({ prod: prod, qta: qta, taglia: taglia, pers: pers, prezzo: prezzo, tot: t });
  }
  tot = Math.round(tot * 100) / 100;
  const versa = num154_(o.versa) || 0, met = ['Contanti', 'PayPal'].indexOf(o.pagamento) > -1 ? o.pagamento : '';
  if (versa < 0 || (versa > 0 && (!met || (manca && rr.length === 1)))) return { errore: 'Pagamento non valido' };
  if (versa > tot + 0.001) return { errore: 'Il versamento supera il totale' };
  const giorno = giornoInvio154_(o.ts), chiuso = meseChiuso154_(giorno); if (chiuso) return { errore: chiuso };
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  const ids = [];
  try {
    fatto = giaFatto154_(ref); if (fatto) return fatto;
    const sh = ss154_().getSheetByName('Ordini');
    const ee = sh.getRange(5, 1, sh.getMaxRows() - 4, 26).getValues(), libere = [];
    if (ref && ee.some(function (r) { return String(r[25]).indexOf('#' + ref) > -1; })) return { id: '', ordini: o.veloce ? null : ordini(pin), messaggio: so.nome + ': ordine già registrato' };
    for (let i = 0; i < ee.length && libere.length < rr.length; i++) if (ee[i][4] === '' && ee[i][2] === '' && ee[i][0]) libere.push(i);
    if (libere.length < rr.length) return { errore: 'Il foglio Ordini è pieno: aggiungi righe copiando l\'ultima' };
    let resta = versa;
    rr.forEach(function (a, k) {
      const row = libere[k] + 5; ids.push(String(ee[libere[k]][0]));
      sh.getRange(row, 2, 1, 4).setValues([[giorno, so.nome, so.id, a.prod.codice]]);
      sh.getRange(row, 7, 1, 4).setValues([[a.taglia, a.qta, a.pers, a.prezzo === null ? '' : a.prezzo]]);
      const v = Math.round(Math.min(resta, a.tot || 0) * 100) / 100; resta = Math.round((resta - v) * 100) / 100; // il versamento copre gli articoli in ordine
      if (v > 0) {
        if (Math.abs(v - a.tot) < 0.005) sh.getRange(row, 15, 1, 3).setValues([[a.tot, met, giorno]]);
        else sh.getRange(row, 12, 1, 3).setValues([[v, met, giorno]]);
      }
      sh.getRange(row, 26).setValue('da app · ' + chi154_(pin) + (o.note ? ' · ' + String(o.note).slice(0, 120) : '') + (ref ? ' · #' + ref : ''));
    });
    if (o.richiesta) { // nato da una richiesta: resta scritto anche lì
      const q = richieste154_().filter(function (y) { return y.riga === Number(o.richiesta.riga); })[0];
      if (q && q.da === String(o.richiesta.da) && q.cosa === String(o.richiesta.cosa) && q.stato === 'Da fare') {
        const sr = ss154_().getSheetByName('Richieste');
        sr.getRange(q.riga, 7).setValue('Ordinata'); sr.getRange(q.riga, 9).setValue(testo154_([q.note, 'Ordine ' + ids.join(', ')].filter(String).join(' · '), 300));
      }
    }
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  const m = { id: ids[0], ids: ids, messaggio: so.nome + ' · ' + rr.map(function (a) { return a.qta + '× ' + a.prod.nome + (a.taglia ? ' ' + a.taglia : ''); }).join(', ') + (versa ? ' · versati ' + versa + ' € ' + met : '') };
  segnaFatto154_(ref, m);
  if (!o.veloce) m.ordini = ordini(pin);
  return m;
}
// Il punto unico della consegna: incassa e/o segna il ritiro di uno o più articoli insieme
// un ritiro tolto a mano non deve tornare perché il telefono rimanda un invio più vecchio della correzione
function toltoDopo154_(ids, ts) {
  const t = Number(ts); if (!t) return false;
  return righe154_('Registro modifiche', 6).some(function (r) { return r[0] instanceof Date && r[3] === 'Tolto ritiro' && ids.indexOf(String(r[5])) > -1 && r[0].getTime() > t; });
}
function consegnaOrdini(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ref = refOk154_(c.ref); let fatto = giaFatto154_(ref); if (fatto) return fatto;
  const giorno = giornoInvio154_(c.ts);
  const ids = (c.ids || []).map(String); if (!ids.length) return { errore: 'Scegli almeno un articolo' };
  // si scrive solo ciò che è stato confermato: gli invii delle app aperte da prima della v23 si fermano qui
  if (!c.conf) return { errore: 'ritiro o incasso senza conferma. Eliminalo da qui, chiudi l\'app, riaprila e, se serve, rifallo.' };
  if (c.ritira && toltoDopo154_(ids, c.ts)) return { errore: 'questo ritiro è già stato corretto: non risulta ritirato. Eliminalo da qui.' };
  const met = ['Contanti', 'PayPal'].indexOf(c.pagamento) > -1 ? c.pagamento : '';
  if (c.paga && !met) return { errore: 'Scegli contanti o PayPal' };
  const chiuso = meseChiuso154_(giorno); if (chiuso) return { errore: chiuso };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let tot = 0, pezzi = 0, socio = '';
  try {
    fatto = giaFatto154_(ref); if (fatto) return fatto;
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
      if (c.paga && oo[i].dare > 0) { sh.getRange(x.row, 15, 1, 3).setValues([[oo[i].dare, met, giorno]]); tot += oo[i].dare; }
      if (c.ritira) { sh.getRange(x.row, 19, 1, 2).setValues([[giorno, chi154_(pin)]]); pezzi += oo[i].qta; }
      socio = oo[i].socio;
    });
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  const m = { messaggio: socio + (tot ? ' · incassati ' + tot + ' € ' + met : '') + (pezzi ? ' · ' + pezzi + (pezzi === 1 ? ' pezzo ritirato' : ' pezzi ritirati') : '') };
  segnaFatto154_(ref, m);
  if (!c.veloce) m.ordini = ordini(pin);
  return m;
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  return { ordini: ordini(pin), messaggio: msg };
}

// ====================================================================
// GESTIONE (sezione Responsabile): chiusure, controlli, solleciti, inventario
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
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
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
  const vp = venditoriPin154_();
  return { accessi: vp.nomi.map(function (n) { return { nome: n, ok: !!vp.hash[n], ruolo: vp.ruolo[n] }; }), chiusura: c, chiuso: giorno154_(chiusoFino154_()), controlli: ctrl, debitori: deb, approva: daApprovare154_(io), categorie: elenchi, soglia: soglia154_(), pausa: APP154.GIORNI_TRA_SOLLECITI };
}

// Due persone: la prima conta, la seconda controlla e chiude. I saldi del momento restano scritti e fissi.
function salvaConteggio(pin, c) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  try { pdf = rendiconto154_(m.d); } catch (e) { pdf = ''; console.error('Rendiconto: ' + e.message); }
  const g = gestione(pin); g.pdf = pdf; g.messaggio = m.mese + ' chiuso ✔' + (pdf ? '' : ' (PDF non creato: riprova dal pulsante Rendiconto)'); return g;
}
function creaRendiconto(pin) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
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
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  const g = gestione(pin); g.messaggio = 'Sollecito segnato: ' + so.nome; return g;
}

function contaMagazzino(pin, r) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  const g = gestione(pin); g.messaggio = contati === ora ? 'Conta giusta: nessuna differenza ✔' : 'Differenza di ' + (contati - ora) + ': un\'altra persona deve approvarla'; return g;
}

function movimentoCassa(pin, m) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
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
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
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
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
  const io = chi154_(pin), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    // riga e testo devono essere quelli visti sullo schermo
    const x = daApprovare154_(io).filter(function (y) { return y.foglio === a.foglio && y.riga === Number(a.riga) && y.testo === a.testo; })[0];
    if (!x) return { errore: 'Già approvata o cambiata: aggiorna' };
    if (x.mio) return { errore: 'Serve l\'ok di un\'altra persona' };
    ss154_().getSheetByName(x.foglio).getRange(x.riga, FIRMA154[x.foglio]).setValue(io);
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  const g = gestione(pin); g.messaggio = 'Approvata ✔'; return g;
}

// ====================================================================
// SEZIONE RESPONSABILE: lettura completa del Gestionale e modifiche dirette
// Ci entrano tutti i venditori, tranne chi ha "Solo vendite" nel foglio Venditori, colonna D
// (si cambia anche dall'app: Responsabile > Altro > Accessi). Chiudere il mese, dare i codici
// e cambiare gli accessi resta a tesoriere e responsabile.
// ====================================================================
const RUOLI154 = ['Venditore', 'Tesoriere', 'Responsabile', 'Solo vendite'];
const NIENTE_AREA154 = 'La sezione Responsabile non è attiva per il tuo nome';
function area154_(tok) { return tok !== INTERNO154 && ruolo154_(tok) !== 'Solo vendite'; }
// Controllo del PIN all'ingresso, prima di scegliere la sezione
function entra(pin) {
  const e = verificaPin154_(pin); if (e) return { errore: e };
  return { ruolo: ruolo154_(pin), area: area154_(pin) };
}
// Il testo scritto a mano resta testo: "+39..." o "=..." non diventano numeri o formule
function testo154_(s, max) { s = String(s == null ? '' : s).trim().replace(/\s+/g, ' ').slice(0, max || 200); return /^[=+\-@']/.test(s) ? "'" + s : s; }
function righe154_(nome, cols, da) {
  const sh = ss154_().getSheetByName(nome); if (!sh) return [];
  da = da || 5; const n = sh.getLastRow() - da + 1; return n < 1 ? [] : sh.getRange(da, 1, n, Math.min(cols, sh.getMaxColumns())).getValues();
}
function n0154_(v) { return Math.round((Number(v) || 0) * 100) / 100; }
// Riepilogo: le voci si cercano dal nome in colonna B, non dal numero di riga
function riepilogo154_() {
  const v = ss154_().getSheetByName('Riepilogo').getRange(1, 1, 80, 8).getValues();
  return { v: v, riga: function (re, da) { for (let i = da || 0; i < v.length; i++) if (re.test(String(v[i][1]).trim())) return i; return -1; } };
}

// Una riga per ogni uscita di merce: [data, codice, pezzi, ricavo, costo o null, tipo V vendita / O ordine ritirato / G regalo o kit].
// Il costo è quello scritto sulla riga; se manca, quello attuale del prodotto. Gli ordini personalizzati portano anche il costo della personalizzazione.
function statistiche154_(prodotti) {
  const costo = {}, out = []; prodotti.forEach(function (p) { costo[p.c] = p.costo; });
  const riga = function (unit, c) { const u = num154_(unit); return u === null ? (costo[c] === undefined ? null : costo[c]) : u; };
  righe154_('Vendite', 16).forEach(function (r) {
    const c = String(r[1]).trim(), q = Number(r[3]) || 0; if (!c || !q) return;
    const u = riga(r[11], c); out.push([giorno154_(r[0]), c, q, n0154_(r[6]), u === null ? null : n0154_(u * q), r[4] === 'Omaggio' ? 'G' : 'V']);
  });
  righe154_('Ordini', 32).forEach(function (r) {
    const c = String(r[4]).trim(), q = Number(r[7]) || 0; if (!c || !q || r[18] === '' || r[20] === 'Sì' || num154_(r[9]) === null) return;
    const u = riga(r[29], c); out.push([giorno154_(r[18]), c, q, n0154_(r[10]), u === null ? null : n0154_((u + (r[8] ? costo.PERSONALIZZ || 0 : 0)) * q), 'O']);
  });
  return out;
}

// gia = impronta dei dati che il telefono ha già: se nel Gestionale non è cambiato niente si risponde solo "uguale"
function cruscotto(pin, gia) {
  const e = verificaPin154_(pin); if (e) return { errore: e };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
  const R = riepilogo154_(), c = function (re, k) { const i = R.riga(re); return i < 0 ? '' : R.v[i][k || 2]; };
  const saldo = function (re) { return { calc: n0154_(c(re)), reale: num154_(c(re, 3)) }; };
  const im = R.riga(/^ANDAMENTO MENSILE/i), ic = R.riga(/^USCITE E ENTRATE PER CATEGORIA/i), mesi = [], cat = [];
  if (im > -1) for (let i = im + 2; i < im + 14 && i < 80; i++) mesi.push({ m: String(R.v[i][1]), v: n0154_(R.v[i][2]), q: n0154_(R.v[i][3]), a: n0154_(R.v[i][4]), acq: n0154_(R.v[i][5]), u: n0154_(R.v[i][6]), n: n0154_(R.v[i][7]) });
  if (ic > -1) for (let i = ic + 2; i < (im > -1 ? im : ic + 14); i++) { const x = { n: String(R.v[i][1]), e: n0154_(R.v[i][2]), u: n0154_(R.v[i][3]) }; if (x.n && (x.e || x.u)) cat.push(x); }
  const out = {
    ora: Date.now(), chi: chi154_(pin), ruolo: ruolo154_(pin), url: 'https://docs.google.com/spreadsheets/d/' + APP154.SS_ID + '/edit',
    anno: Number(c(/^Anno di riferimento/i)) || new Date().getFullYear(), annoOggi: new Date().getFullYear(),
    contanti: saldo(/^Contanti$/i), paypal: saldo(/^PayPal$/i), merce: n0154_(c(/^Valore merce/i)),
    conto: { ricavi: n0154_(c(/^Ricavi vendite/i)), costo: n0154_(c(/Costo del venduto/i)), quote: n0154_(c(/^\+ Quote soci/i)), altre: n0154_(c(/^\+ Altre entrate/i)), uscite: n0154_(c(/^. Uscite \(/i)),
      risultato: n0154_(c(/RISULTATO DELL.ANNO/i)), nota: String(c(/RISULTATO DELL.ANNO/i, 3) || ''), merce: n0154_(c(/^Acquisti merce/i)) },
    quoteDa: n0154_(c(/^Quote ancora da incassare/i)), mesi: mesi, categorie: cat
  };
  const tg = taglieGiac154_(), tOrd = {};
  righe154_('Taglie', 22).forEach(function (r) { if (r[0]) { const o = {}; APP154.TAGLIE.forEach(function (t, k) { o[t] = Number(r[16 + k]) || 0; }); tOrd[String(r[0]).trim()] = o; } });
  out.prodotti = righe154_('Prodotti', 29).filter(function (r) { return String(r[0]).trim(); }).map(function (r) {
    const k = String(r[0]).trim(), senza = String(r[2]).indexOf('nessuna giacenza') > -1;
    return { c: k, nome: String(r[1] || k), var: String(r[2] || ''), costoM: num154_(r[4]), costoC: num154_(r[5]), costo: num154_(r[6]), pi: num154_(r[7]), pe: num154_(r[8]),
      iniz: num154_(r[11]), car: Number(r[12]) || 0, usc: Number(r[13]) || 0, g: senza ? null : Number(r[14]) || 0, soglia: num154_(r[15]), stato: String(r[16] || ''), valore: n0154_(r[17]),
      vend: Number(r[18]) || 0, ricavi: n0154_(r[19]), margine: num154_(r[20]), note: String(r[22] || ''), cat: String(r[24] || ''), ord: num154_(r[25]), imp: senza ? 0 : Number(r[27]) || 0, gt: tg[k] || null, go: tOrd[k] || null };
  });
  out.soci = righe154_('Soci', 16).filter(function (r) { return String(r[0]).trim() && !/ESEMPIO/i.test(r[0]); }).map(function (r) {
    return { id: String(r[15] || ''), nome: String(r[0]).trim(), cat: String(r[2] || ''), dal: giorno154_(r[3]), stato: String(r[4] || ''), kit: String(r[5]) === 'Sì', iscr: String(r[6] || ''),
      versato: n0154_(r[7]), dovuto: n0154_(r[8]), residuo: n0154_(r[9]), contatto: String(r[11] || ''), note: String(r[12] || ''), reparto: String(r[13] || '') };
  });
  out.movimenti = righe154_('Movimenti', 6).filter(function (r) { return r[0] instanceof Date && r[1]; }).map(function (r) { return [giorno154_(r[0]), String(r[1]), n0154_(r[2]), String(r[3]), String(r[4] || ''), String(r[5] || '')]; });
  out.vendite = righe154_('Vendite', 16).filter(function (r) { return r[1]; }).map(function (r) { return [giorno154_(r[0]), String(r[1]), Number(r[3]) || 0, String(r[4]), n0154_(r[6]), String(r[7] || ''), String(r[8] || ''), String(r[9] || ''), String(r[14] || ''), String(r[15] || '')]; });
  out.quote = righe154_('Quote', 10).filter(function (r) { return r[1]; }).map(function (r) { return [giorno154_(r[0]), String(r[9] || ''), String(r[2]), r[3] === '' ? '' : Number(r[3]), n0154_(r[5]), String(r[6] || '')]; });
  out.ordini = ordini(pin);
  out.stat = statistiche154_(out.prodotti);
  out.richieste = richieste154_();
  // Missioni: tre tabelle nello stesso foglio, si leggono fino alla prima riga vuota dopo ogni titolo
  const mi = righe154_('Missioni', 12, 1), tab = function (re, n) {
    let i = 0; while (i < mi.length && !re.test(String(mi[i][0]))) i++;
    const o = []; for (i += 2; i < mi.length && !/^\d+\. /.test(String(mi[i][0])); i++) if (mi[i][0] !== '') o.push(mi[i].slice(0, n).map(function (x) { return x instanceof Date ? giorno154_(x) : x; }));
    return o; };
  out.missioni = { riepilogo: tab(/^1\. /, 12), articoli: tab(/^2\. /, 11), movimenti: tab(/^3\. /, 11) };
  out.progetti = righe154_('Progetti', 16).filter(function (r) { return r[1]; }).map(function (r) { return r.slice(0, 16).map(function (x) { return x instanceof Date ? giorno154_(x) : x; }); });
  out.registro = righe154_('Registro modifiche', 12).filter(function (r) { return r[0]; }).slice(-60).reverse().map(function (r) { return [giorno154_(r[0]), String(r[1]), String(r[3]), String(r[4]), String(r[5]), String(r[6]), String(r[7]), String(r[9]), String(r[11])]; });
  out.gest = gestione(pin);
  const ora = out.ora; delete out.ora; out.h = breve154_(JSON.stringify(out)); out.ora = ora;
  return gia && gia === out.h ? { uguale: true, ora: ora } : out;
}

// Saldo vero letto sul conto (colonna "Contato / reale" di Riepilogo): non crea movimenti, serve a vedere se i conti tornano
function saldoReale(pin, x) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
  const conto = ['Contanti', 'PayPal'].indexOf(x.conto) > -1 ? x.conto : '', v = num154_(x.importo);
  if (!conto) return { errore: 'Scegli contanti o PayPal' };
  if (v === null || v < 0 || v > 1000000) return { errore: 'Scrivi il saldo vero' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const R = riepilogo154_(), i = R.riga(new RegExp('^' + conto + '$', 'i')); if (i < 0) return { errore: 'Non trovo la riga ' + conto + ' in Riepilogo' };
    const prima = num154_(R.v[i][3]);
    ss154_().getSheetByName('Riepilogo').getRange(i + 1, 4).setValue(v);
    registro154_(pin, 'Saldo reale', 'Riepilogo', conto, prima === null ? 'vuoto' : prima + ' €', v + ' €', 0, 'letto sul conto');
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  return { messaggio: 'Saldo vero di ' + conto + ' aggiornato ✔' };
}

// Modifica di alcune celle di una riga. campi: { chiave: { col, tipo } }. Se nel frattempo qualcuno ha cambiato il foglio, si ferma.
function cambiaCelle154_(sh, row, campi, prima, nuovi) {
  const r = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0], uguale = function (a, b, t) { return t === 'numero' ? num154_(a) === num154_(b) : String(a == null ? '' : a).trim() === String(b == null ? '' : b).trim(); };
  const da = [], a = [], scrivi = [];
  for (const k in campi) {
    if (!(k in nuovi)) continue;
    const f = campi[k], ora = r[f.col - 1]; let v = nuovi[k];
    if (f.tipo === 'numero') { v = v === '' || v === null ? null : num154_(v); if (nuovi[k] !== '' && nuovi[k] !== null && v === null || v !== null && !(v >= 0 && v <= 100000)) return { errore: f.nome + ': numero non valido' }; }
    else if (f.valori && f.valori.indexOf(v) < 0) return { errore: f.nome + ': valore non valido' };
    if (uguale(ora, v, f.tipo)) continue;
    if (!uguale(ora, prima[k], f.tipo)) return { errore: f.nome + ' è appena stato cambiato da un\'altra persona. Aggiorna e riprova.' };
    da.push(f.nome + ': ' + (ora === '' ? 'vuoto' : ora)); a.push(f.nome + ': ' + (v === null || v === '' ? 'vuoto' : v)); scrivi.push([f.col, v, f.tipo, k]);
  }
  scrivi.forEach(function (s) { const c = sh.getRange(row, s[0]); if (s[1] === null || s[1] === '') c.clearContent(); else c.setValue(s[2] === 'numero' ? s[1] : testo154_(s[1], 300)); });
  return { da: da.join(', '), a: a.join(', '), chiavi: scrivi.map(function (s) { return s[3]; }) };
}
function salvaProdotto(pin, x) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
  const n = x.nuovi || {}; if ('nome' in n && String(n.nome).trim().length < 2) return { errore: 'Scrivi il nome del prodotto' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let r, nome;
  try {
    const p = prodotti154_().filter(function (y) { return y.codice === String(x.codice); })[0]; if (!p) return { errore: 'Prodotto non trovato' };
    const sh = ss154_().getSheetByName('Prodotti'); nome = p.nome;
    if (num154_(sh.getRange(p.riga, 6).getValue()) !== null) delete n.costo; // costo già calcolato dai carichi: vince quello
    // Le vendite scritte a mano prendono il prezzo dal listino con una formula: prima di cambiarlo si fissa quello di allora
    if (('pi' in n && num154_(n.pi) !== p.pi) || ('pe' in n && num154_(n.pe) !== p.pe)) fermaPrezzi154_(p.codice);
    r = cambiaCelle154_(sh, p.riga, { nome: { col: 2, nome: 'Nome' }, costo: { col: 5, nome: 'Costo', tipo: 'numero' }, pi: { col: 8, nome: 'Prezzo interno', tipo: 'numero' }, pe: { col: 9, nome: 'Prezzo esterno', tipo: 'numero' }, soglia: { col: 16, nome: 'Soglia', tipo: 'numero' } }, x.prima || {}, n);
    if (r.errore) return r;
    if (!r.chiavi.length) return { messaggio: 'Nessuna modifica' };
    registro154_(pin, 'Prodotto', 'Prodotti', p.codice, r.da, r.a, 0, 'dalla sezione Responsabile');
    SpreadsheetApp.flush();
    try { CacheService.getScriptCache().remove('vetrina2'); } catch (e) {}
  } finally { lock.releaseLock(); }
  return { messaggio: nome + ' aggiornato ✔' };
}
function fermaPrezzi154_(codice) {
  const sh = ss154_().getSheetByName('Vendite'), n = sh.getLastRow() - 4; if (n < 1) return;
  const v = sh.getRange(5, 1, n, 6).getValues(), f = sh.getRange(5, 6, n, 1).getFormulas();
  v.forEach(function (r, i) { if (String(r[1]).trim() === codice && f[i][0] && r[5] !== '') sh.getRange(i + 5, 6).setValue(r[5]); });
}
function salvaSocio(pin, x) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (!area154_(pin)) return { errore: NIENTE_AREA154 };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  let so, r;
  try {
    so = soci154_().filter(function (y) { return y.id === String(x.id); })[0]; if (!so) return { errore: 'Socio non trovato' };
    r = cambiaCelle154_(ss154_().getSheetByName('Soci'), so.riga, { cat: { col: 3, nome: 'Categoria', valori: ['Navigante', 'Altro'] }, stato: { col: 5, nome: 'Stato', valori: STATI_SOCIO154 }, kit: { col: 6, nome: 'Kit', valori: ['Sì', 'No'] },
      contatto: { col: 12, nome: 'Contatto' }, note: { col: 13, nome: 'Note' }, reparto: { col: 14, nome: 'Reparto', valori: ['', 'PILOTI', 'OPS', 'SSTL'] } }, x.prima || {}, x.nuovi || {});
    if (r.errore) return r;
    if (!r.chiavi.length) return { messaggio: 'Nessuna modifica' };
    registro154_(pin, 'Scheda socio', 'Soci', so.id, r.da, r.a, 0, 'dalla sezione Responsabile');
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  return { messaggio: so.nome + ' aggiornato ✔' };
}
const STATI_SOCIO154 = ['Attivo', 'Sospeso (>6 mesi fuori)', 'Trasferito'];
const STATI_RICHIESTA154 = ['Da fare', 'Ordinata', 'Consegnata', 'Annullata'];
function richieste154_() {
  return righe154_('Richieste', 9).map(function (r, i) { return { riga: i + 5, data: giorno154_(r[0]), da: String(r[1] || ''), codice: String(r[2] || ''), cosa: String(r[3] || ''), taglia: String(r[4] || ''), qta: Number(r[5]) || 1, stato: String(r[6] || 'Da fare'), presa: String(r[7] || ''), note: String(r[8] || '') }; })
    .filter(function (x) { return x.da || x.cosa; });
}
// Le Richieste le leggono e le scrivono tutti i venditori, anche dalla scheda Ordini di Vendite
function richieste(pin) { return pinOk154_(pin) ? richieste154_() : { errore: 'PIN' }; }
// Senza riga = richiesta nuova; con la riga cambia stato, incaricato e note
function salvaRichiesta(pin, x) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  const ref = refOk154_(x.ref), fatto = giaFatto154_(ref); if (fatto) return fatto;
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = ss154_().getSheetByName('Richieste');
    if (x.riga) {
      const q = richieste154_().filter(function (y) { return y.riga === Number(x.riga); })[0];
      if (!q || q.da !== String(x.da) || q.cosa !== String(x.cosa)) return { errore: 'La richiesta è cambiata: aggiorna e riprova' };
      const r = cambiaCelle154_(sh, q.riga, { stato: { col: 7, nome: 'Stato', valori: STATI_RICHIESTA154 }, presa: { col: 8, nome: 'Incaricato' }, note: { col: 9, nome: 'Note' } }, x.prima || {}, x.nuovi || {});
      if (r.errore) return r;
      if (r.chiavi.length) registro154_(pin, 'Richiesta', 'Richieste', 'riga ' + q.riga, q.da + ', ' + q.cosa + ' · ' + r.da, r.a, 0, 'dall\'app');
      SpreadsheetApp.flush();
      return { messaggio: 'Richiesta aggiornata ✔' };
    }
    const da = socioDaTesto154_(x.da).nome, p = prodotti154_().filter(function (y) { return y.codice === String(x.codice || ''); })[0], cosa = p ? p.nome : String(x.cosa || '').trim(), q = Math.round(Number(x.qta));
    if (da.length < 2) return { errore: 'Scrivi chi la chiede' };
    if (cosa.length < 2) return { errore: 'Scrivi che cosa serve' };
    if (!(q >= 1 && q <= 500)) return { errore: 'Quantità non valida' };
    sh.getRange(primaRigaLiberaCol154_(sh, 1), 1, 1, 9).setValues([[oggi154_(), testo154_(da, 80), p ? p.codice : '', testo154_(cosa, 120), tagliaOk154_(x.taglia), q, 'Da fare', '', testo154_(x.note, 300)]]);
    SpreadsheetApp.flush();
    return segnaFatto154_(ref, { messaggio: 'Richiesta aggiunta ✔' });
  } finally { lock.releaseLock(); }
}
// Chi può entrare nella sezione e con che ruolo: lo decide solo un Responsabile, e non su se stesso
function cambiaRuolo(pin, x) {
  if (!pinOk154_(pin)) return { errore: 'PIN' };
  if (ruolo154_(pin) !== 'Responsabile') return { errore: 'Lo può fare solo il responsabile' };
  if (RUOLI154.indexOf(x.ruolo) < 0) return { errore: 'Ruolo non valido' };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    VEND_CACHE154_ = null; const v = venditoriPin154_(), nome = String(x.nome || '');
    if (!v.riga[nome]) return { errore: 'Venditore non trovato' };
    if (nome === chi154_(pin)) return { errore: 'Il tuo ruolo lo cambia un altro responsabile' };
    const prima = v.ruolo[nome], c = venditoriSheet154_().getRange(v.riga[nome], 4);
    c.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(RUOLI154, true).build());
    c.setValue(x.ruolo); VEND_CACHE154_ = null;
    registro154_(pin, 'Accesso', 'Venditori', nome, prima, x.ruolo, 0, 'dalla sezione Responsabile');
    SpreadsheetApp.flush();
    return { messaggio: nome + ': ' + x.ruolo + ' ✔' };
  } finally { lock.releaseLock(); }
}

// Copia di sicurezza del Gestionale, il primo di ogni mese
function copiaMensile154() {
  const cache = CacheService.getScriptCache(), nome = 'Copia Gestionale ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  if (cache.get('copia') || DriveApp.getFolderById(APP154.CARTELLA_BACKUP).getFilesByName(nome).hasNext()) { console.log(nome + ' già presente'); return; }
  cache.put('copia', '1', 21600);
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
  if (!APP154.WIDGET_SENZA_PIN) return ContentService.createTextOutput(JSON.stringify({ errore: 'Widget sospeso: usa l\'app' })).setMimeType(ContentService.MimeType.JSON);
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
  ['Ordini', 'Consegne', 'Da saldare', 'Solleciti', 'Chiusure', 'Movimenti', 'Inventario', 'Registro modifiche', 'Controlli', 'Nomi soci', 'Report capo', 'Richieste', 'Missioni', 'Progetti'].forEach(function (n) { if (!ss154_().getSheetByName(n)) throw new Error('Manca il foglio ' + n); });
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
  impronte154_(ps);
}
