// Prova del guscio leggero: cosa parte alla prima apertura, cosa resta sul telefono, cosa succede se manca la rete.
const fs=require('fs'),vm=require('vm');process.chdir(__dirname);const TMP=fs.mkdtempSync(require('os').tmpdir()+'/dati154-');
const {chromium}=require('playwright'),S=__dirname+'/../sorgenti/';
let u=fs.readFileSync('ui.js','utf8').split('(async()=>{')[0].replace("'approva',","'approva','registraTutto','aggiorna',").replace("var x;try","var x;window.CHIAMATE=(window.CHIAMATE||[]).concat(n);if(window.OFF)return k({message:'rete'});try").replace("o(x);","(window.PESI=window.PESI||[]).push([n,JSON.stringify(x).length]);o(x);");
let br=eval(u.slice(u.indexOf('const br=')+9).trim().replace(/;$/,''));
const app=fs.readFileSync(S+'app.html','utf8'),J=o=>JSON.stringify(o).replace(/</g,'\\u003c');
let ko=0;const t=(n,c,d)=>{console.log((c?'✔ ':'✖ ')+n+(c?'':' '+JSON.stringify(d)));if(!c)ko++;};
const pagina=(html,extra)=>{const x={console};vm.createContext(x);const a={P:html};
 vm.runInContext(fs.readFileSync('mock.js','utf8')+'\n'+fs.readFileSync(S+'server.gs','utf8')+';PAGINA_APP_154='+JSON.stringify(html)+';var OUT={g:GUSCIO_154,p:pezzi154_()};',x);
 const {g,p}=x.OUT,mock=br.replace('</script>',()=>';PAGINA_APP_154='+J(html)+";FOTO_154={COIN:'data:image/gif;base64,R0lGODlhAQABAAAAACw=','MAG-VERDE':'data:image/gif;base64,R0lGODlhAQABAAAAACwB'};"+(extra||'')+'</script>');
 fs.writeFileSync(TMP+'/page.html',g.replace('__VER__',p.v).replace('__INIT__',J({url:'https://x',vr:p.vr,prodotto:'',pin:'',chi:'',venditori:[]})).replace('<body>',()=>'<body>'+mock));return p;};
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:390,height:800},timezoneId:'Europe/Rome'});
const apri=async()=>{const p=await ctx.newPage();p.er=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>p.er.push(e.message));await p.clock.setFixedTime(new Date('2026-12-23T12:00:00+01:00'));await p.goto('file://'+TMP+'/page.html');return p;};
const ch=p=>p.evaluate('(window.CHIAMATE||[]).join()'),W=(p,m)=>p.waitForTimeout(m||400);
let pz=pagina(app);t('Responsabile separata',/function vStat/.test(pz.resp)&&!/function vStat/.test(pz.js)&&pz.resp.length>40000,pz.resp.length);
let p=await apri();await p.waitForSelector('#pub .tile img');await W(p);t('prima apertura: codice, magazzino, foto',await ch(p)==='avvio,immagini',await ch(p));t('foto mostrate',await p.locator('#pub .tile img').count()===2);t('niente errori',!p.er.length,p.er);await p.close();
p=await apri();await p.waitForSelector('#pub .tile img');await W(p);t('riapertura: solo i numeri',await ch(p)==='vetrina',await ch(p));
await p.click('#adm');await p.click('[data-v="Rossi Capo"]');await p.fill('#pin','1111');await p.click('#entra');await p.waitForSelector('#pR');await W(p);const pr=await ch(p);await p.click('#pR');await p.waitForSelector('.fondo, .kpi');await W(p);
t('Responsabile caricata entrando',(await ch(p)).replace(pr,'')===',codiceResp,cruscotto',[pr,await ch(p)]);await p.click('nav [data-t=statistiche]');await W(p);t('Statistiche: nessuna richiesta in più',(await ch(p)).endsWith('codiceResp,cruscotto'));
await p.evaluate('leggiResp()');await W(p);let w=await p.evaluate("PESI.filter(function(x){return x[0]==='cruscotto'})");t('niente di nuovo: risposta minima',w[1][1]<60&&w[0][1]>1000,w);
await p.evaluate("DB.Riepilogo[16][3]=777;leggiResp()");await W(p);t('dato cambiato: arriva',await p.evaluate('S.R.paypal.reale')===777);t('niente errori 2',!p.er.length&&!await p.evaluate('window.ERR'),p.er);await p.close();
p=await apri();await p.waitForSelector('#pub .tile img');await p.click('#adm');await p.click('#pR');await p.waitForSelector('.kpi, .fondo');await W(p);t('Responsabile: codice già sul telefono',!/codiceResp|avvio|immagini/.test(await ch(p)),await ch(p));
await p.click('[data-vai=vendite]');await p.waitForSelector('.tile img');await p.click('nav [data-t=ordini]');await p.click('#nuovoO');t('richiesta da Vendite',await p.locator('#qc').count()===1);t('niente errori 3',!p.er.length,p.er);await p.close();
p=await ctx.newPage();await p.close();p=await apri();await p.click('#adm');await p.click('#pV');await p.waitForSelector('.tile img');await p.click('nav [data-t=ordini]');await p.click('#nuovoO');await W(p);t('richiesta senza passare da Responsabile',await p.locator('#qc').count()===1&&!p.er.length&&!await p.evaluate('!!window.renderResp'),p.er);await p.close();
pagina(app.replace('Disponibilità in magazzino</h2>','Magazzino nuovo</h2>'));p=await apri();await p.waitForSelector('#pub .tile img');t('versione nuova: si aggiorna subito',/Magazzino nuovo/.test(await p.innerText('#pub h2'))&&(await ch(p))==='avvio',await ch(p));await p.close();
pagina(app.replace('Disponibilità in magazzino</h2>','Magazzino tre</h2>'),'window.OFF=true;');p=await apri();await p.waitForSelector('#gu button');t('senza rete: Riprova',true);await p.evaluate('OFF=false');await p.click('#gu button');await p.waitForSelector('#pub .tile');t('riprova funziona',true);await p.close();
await ctx.newPage().then(async q=>{await q.goto('file://'+TMP+'/page.html');await q.evaluate("localStorage.setItem('c154_codice','{rotto');localStorage.setItem('c154_foto','x')");await q.close();});pagina(app);p=await apri();await p.waitForSelector('#pub .tile img');t('memoria rovinata: si ripara',!p.er.length,p.er);
// ordini dal guscio: un tocco sul nome apre la scheda e basta, ogni pulsante fa solo la sua cosa
const cons=q=>q.evaluate("(window.CHIAMATE||[]).filter(function(x){return /consegna/.test(x)}).length");
for(const pagato of [true,false]){const h=pagato?'già pagato':'da pagare';p=await apri();await p.click('#adm');await p.click('#pV');await p.waitForSelector('.tile img');await p.click('nav [data-t=ordini]');await p.waitForSelector('#ord [data-k]');
if(pagato)await p.evaluate("S.ordini.forEach(function(o){o.dare=0;});disegnaOrdini()");else await p.evaluate("S.ordini.forEach(function(o){if(!o.ritiro&&!o.annullato)o.dare=5;});disegnaOrdini()");
await p.click('#ord [data-k]');await W(p,100);t(h+': il nome apre la scheda',!(await p.$('#si'))&&!!(await p.$('#soloR')),await p.innerText('#sbox'));
if(await p.$('#soloR')){await p.click('#soloR');await W(p,100);t(h+': conferma solo del ritiro',(await p.innerText('#si'))===(pagato?'Sì, ha ritirato':'Sì, ritira senza pagare'),await p.innerText('#si'));await p.click('#no');await W(p,100);t(h+': No torna alla scheda',!(await p.$('#si'))&&!!(await p.$('#soloR')));}
await p.click('#chiudi');await p.click('nav [data-t=vendi]');await W(p,100);await p.click('nav [data-t=ordini]');await W(p,700);t(h+': dopo, gli altri tocchi non segnano niente',!(await p.$('#si'))&&await cons(p)===0&&!p.er.length,[await cons(p),p.er]);await p.close();}
const idG=(fs.readFileSync(S+'server.gs','utf8').split('const GUSCIO_154')[1].split('</html>`')[0].match(/<div id="[^"]+"/g)||[]).map(x=>x.slice(9,-1));t('nomi del guscio mai usati dall\'app',idG.length===2&&idG.every(i=>!app.includes('id="'+i+'"')),idG);
console.log(ko?ko+' FALLITI':'tutto ok');await b.close();process.exit(ko?1:0);})().catch(e=>{console.error(String(e).slice(0,600));process.exit(1);});
