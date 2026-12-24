const fs=require('fs');process.chdir(__dirname);const TMP=fs.mkdtempSync(require('os').tmpdir()+'/app154-');
// prepara ui.js v16
let u=fs.readFileSync('ui.js','utf8').split('(async()=>{')[0].replace("'approva',","'approva','registraTutto','aggiorna',").replace("},30);};});return r;}}};","},window.LENTO||30);};});return r;}}};").replace("var x;try","var x;window.CHIAMATE=(window.CHIAMATE||[]).concat(n);if(window.OFF)return k({message:'rete'});try");
const {chromium}=require('playwright');const S=__dirname+'/../sorgenti/';
const br=eval(u.slice(u.indexOf('const br=')+9).trim().replace(/;$/,''));
let ko=0;const t=(n,c,d)=>{console.log((c?'✔ ':'✖ ')+n+(c?'':' '+JSON.stringify(d)));if(!c)ko++;};
(async()=>{const b=await chromium.launch();
const apri=async(chi,pin,w,ctx)=>{ctx=ctx||await b.newContext({viewport:{width:w,height:800},timezoneId:'Europe/Rome'});const p=await ctx.newPage();p.er=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>p.er.push(e.message));p.ctx=ctx;
 let h=fs.readFileSync(S+'app.html','utf8').replace('__INIT__',JSON.stringify({url:'https://x',prodotto:'',pin,chi,venditori:[]})).replace('<header>',()=>br+'<header>');
 fs.writeFileSync(TMP+'/page.html',h);await p.clock.setFixedTime(new Date('2026-12-23T12:00:00+01:00'));await p.goto('file://'+TMP+'/page.html');await p.waitForSelector('.tile');return p;};
const W=(p,s)=>p.waitForTimeout(s||150);
const db=(p,f)=>p.evaluate(f);
const piene=p=>db(p,"[DB.Vendite,DB.Quote,DB.Carichi].map(function(d){return d.slice(4).filter(function(r){return r[1]!==''}).length}).concat((ricalcola(),[DB.Riepilogo[15][2],DB.Riepilogo[16][2]]))");
const parte=process.argv[2];
if(parte!=='responsabile'){let p=await apri('Verdi Banco','3333',360);const shot=n=>p.screenshot({path:TMP+'/v'+n+'.png'});
// 1 carrello
await p.click('[data-c=COIN]');await p.click('[data-c=COIN]');await p.click('[data-c=MAG-VERDE]');await p.click('#tgv [data-t=M]');await p.click('#tgv [data-t=L]');await p.click('#tgv [data-t=L]');await shot(1);
t('taglie',/×2/.test(await p.innerText('#tgv')));await p.click('#altri');await W(p);await shot(2);t('barra',/5 articoli\s*46 €/.test(await p.innerText('#cbar')),await p.innerText('#cbar'));
await p.click('#vai');await p.click('[data-g="0"]');await p.fill('#acq','BETA');await p.click('#pag [data-v=PayPal]');await W(p);await shot(3);
let prima=await piene(p);await p.click('#reg');t('scheda chiusa subito',!(await p.getAttribute('#sheet','class')));await W(p,300);
t('carrello salvato',JSON.stringify(await piene(p))==='[3,0,0,100,530]',[prima,await piene(p),p.er,await p.evaluate('window.ERR')]);t('toast annulla',/Registrata ✔[\s\S]*Annulla/.test(await p.innerText('#toast')),await p.innerText('#toast'));t('acquirente',await db(p,"DB.Vendite[4][9]")==='BETA');
await W(p,2800);t('riletto dal foglio',(await p.evaluate('CHIAMATE')).slice(-1)[0]==='aggiorna',await p.evaluate('CHIAMATE'));
// 2 rete assente e poi torna
await p.evaluate('OFF=true');await p.click('[data-c=COIN]');await p.click('#vai');await p.click('#pag [data-v=Contanti]');await p.click('#reg');await W(p,300);t('in attesa',/⏳ 1/.test(await p.innerText('#coda')));
let ctx=p.ctx;let p2=await apri('Verdi Banco','3333',360,ctx);await W(p2,400);t('ripresa dopo riapertura',(await piene(p2)).join()==='1,0,0,108,500'&&!(await p2.isVisible('#coda')),[await piene(p2),p2.er]);await p.close();p=p2;
// 3 stesso invio due volte (risposta persa)
await p.evaluate("google.script.run.registraTutto(S.chi+'|'+S.pin,{ref:'987654321',ts:Date.now(),righe:[{codice:'COIN',qta:1}],pagamento:'Contanti'});google.script.run.registraTutto(S.chi+'|'+S.pin,{ref:'987654321',ts:Date.now(),righe:[{codice:'COIN',qta:1}],pagamento:'Contanti'})").catch(()=>0);await W(p,200);t('doppio invio',(await piene(p))[0]===2,await piene(p));
// 4 errore dal foglio
await p.evaluate("metti('registraTutto',{righe:[{codice:'NONC',qta:1}]},'prova sbagliata')");await W(p,300);t('errore visibile',/⚠️ 1/.test(await p.innerText('#coda')));await p.click('#tb');await W(p);await shot(4);await p.click('[data-e]');await p.click('#chiudi');t('eliminata',!(await p.isVisible('#coda')));
// 5 nuovo socio
await p.click('nav [data-t=quote]');await W(p);await shot(5);await p.click('#nuovo');await p.fill('#nn','trombini');await p.click('#cat [data-v=Altro]');await W(p);await shot(6);
t('mesi predefiniti',await p.innerText('#dov .on')==='1');await p.click('#dov [data-m="3"]');t('pagati seguono',/^3/.test(await p.innerText('#mesi .on')));await p.click('#mesi [data-m="2"]');
await p.click('.tg[data-k=MAG-ROSSA] [data-t=M]');await p.click('.tg[data-k=MAG-NERA] [data-t=L]');await p.selectOption('#agg','COIN');await p.click('#pag [data-v=PayPal]');await W(p);t('totale nuovo',/50 €/.test(await p.innerText('.tot')),await p.innerText('.tot'));
await p.evaluate("$('sbox').scrollTop=350");await shot(7);await p.evaluate("$('sbox').scrollTop=9999");await shot(8);const a=await piene(p);await p.click('#reg');await W(p,300);const d=await piene(p);
t('nuovo socio tutto insieme',d[0]===a[0]+4&&d[1]===2&&d[4]===a[4]+50,[a,d,await p.innerText('#toast'),p.er,await p.evaluate('window.ERR')]);t('residuo giusto',await p.evaluate("trovaSocio('TROMBINI').residuo")===10&&await p.evaluate("DB.Soci[9][5]+DB.Soci[9][14]")==='Sì30',await p.evaluate("[trovaSocio('TROMBINI'),DB.Soci[9]]"));
await W(p,2800);t('residuo riletto',await p.evaluate("trovaSocio('TROMBINI').residuo")===10);
// 6 socio esistente: chi non ha iscrizione
await p.evaluate("google.script.run.registraTutto(S.chi+'|'+S.pin,{nuovo:{nome:'WALTERINI',mesiDovuti:2}})").catch(()=>0);await W(p,200);await p.evaluate("fresco(0)");await W(p,300);await p.click('[data-n=WALTERINI]');await W(p);await shot(9);
t('proposta pronta',await p.locator('#isc.on').count()===1&&await p.locator('#kitV.on').count()===1&&/^2/.test(await p.innerText('#mesi .on')));await p.click('.tg[data-k=MAG-ROSSA] [data-t=S]');await p.click('#reg');await W(p,300);t('saldato',await p.evaluate("ricalcola();DB.Soci[10][9]")===0,await p.evaluate('[DB.Soci[10],$("toast").innerText]'));
await p.click('[data-n=WALTERINI]');await W(p);t('gia fatto: niente iscrizione e kit',await p.locator('#isc').count()===0&&await p.locator('#kitV').count()===0);await shot(10);await p.click('#mesi [data-m="1"]');await p.click('#reg').catch(()=>0);await W(p,300);if(await p.getAttribute('#sheet','class'))await p.click('#chiudi');
// 7 carico per taglie
await p.click('nav [data-t=carico]');await p.click('[data-c=MAG-VERDE]');await p.fill('[data-tq=M]','5');await p.fill('[data-tq=XL]','2');await W(p);await shot(11);await p.click('#reg');await W(p,300);t('carico',(await piene(p))[2]===2,await p.innerText('#toast'));
// 8 ordini
await p.click('nav [data-t=ordini]');await p.waitForSelector('#tend');t('tendina chiusa con il conto',/Tutte le richieste\s*3 \(2 aperte\)/.test(await p.innerText('#tend'))&&!(await p.isVisible('#tend [data-r]')),await p.innerText('#tend'));const n0=await p.evaluate('S.ordini.length');
await p.click('#nuovoO');await p.fill('#qa','BETA');await p.selectOption('#qx','LUPETTO');await p.click('#qt [data-t=M]');await p.fill('#qn','Ace');await W(p);await shot(12);await p.click('#reg');await W(p,400);
t('richiesta nel foglio',await p.evaluate("DB.Richieste[7].slice(1,9).join()")==='BETA,LUPETTO,Lupetto,M,1,Da fare,,Ace'&&await p.evaluate('S.ordini.length')===n0,await p.evaluate("DB.Richieste[7]"));
await p.click('#tend summary');await W(p);await shot(21);t('tendina aperta',await p.locator('#tend [data-r]').count()===4&&/Ace/.test(await p.innerText('#tend')));
await p.click('#tend [data-r="8"]');await W(p);await p.click('#qo');await p.click('#nv [data-v=acconto]');await p.fill('#na','10');await W(p);await p.click('#reg');await W(p,3500);
t('richiesta trasformata in ordine',await p.evaluate('S.ordini.length')===n0+1&&await p.evaluate("DB.Richieste[7][6]")==='Ordinata',[await p.evaluate('S.ordini.length'),await p.innerText('#toast'),p.er,await p.evaluate('window.ERR')]);
await p.click('[data-k=S002]');await p.click('#altro');t('richiesta dalla scheda del socio',await p.inputValue('#qa')==='BETA');await p.click('#chiudi');
await p.click('[data-k=S002]');await W(p);await shot(13);const o0=JSON.stringify(await p.evaluate('DB.Ordini'));await p.click('#tutto');await W(p,100);await shot(131);t('ritiro: chiede conferma',/Controlla prima di salvare[\s\S]*Ha ritirato[\s\S]*Incassi/i.test(await p.innerText('#sbox'))&&await p.isDisabled('#si'),await p.innerText('#sbox'));await p.click('#no');await p.click('#soloR');await W(p,100);t('ritiro senza pagare: lo dice',/Restano da pagare/.test(await p.innerText('#sbox'))&&/senza pagare/.test(await p.innerText('#si')));await p.click('#chiudi');await W(p,300);t('senza conferma non si salva niente',JSON.stringify(await p.evaluate('DB.Ordini'))===o0);
await p.click('[data-k=S002]');await p.click('#tutto');await p.click('#si');await W(p,300);t('consegna',/Registrat/.test(await p.innerText('#toast')),await p.innerText('#toast'));await W(p,3500);t('ordini a zero',await p.evaluate("S.ordini.filter(function(o){return o.idSocio==='S002'&&!o.ritiro&&o.stato!=='Annullato'}).length")===0,await p.evaluate("S.ordini.map(o=>[o.socio,o.idSocio,o.stato,o.ritiro,o.dare])"));
// 8b stato del pagamento: per socio e per articolo, anche se ritirato
const lo=k=>p.innerText('#ord [data-k='+k+']');
await p.evaluate(`S.ordini=[['P1','PAGATONE','Già nel saldo iniziale','',10,0,'22/12/2026',0],['P1','PAGATONE','PayPal','23/12/2026',10,0,'',0],['P2','MISTO','PayPal','23/12/2026',20,0,'',0],['P2','MISTO','','',40,40,'',0],['P2','MISTO','Contanti','23/12/2026',30,20,'23/12/2026',0],['P3','SENZAP','','',null,0,'',0],['P4','ANNULL','','',10,0,'',1]].map(function(x,i){return {id:'O-9'+i,sid:x[0],socio:x[1],codice:'LUPETTO',nome:'Lupetto',taglia:'M',qta:1,pers:'',prezzo:x[4],totale:x[4]||0,acconto:0,dare:x[5],pagato:x[3],metodo:x[2],ritiro:x[6],annullato:!!x[7],stato:'',note:''};});S.of='tutti';S.oq='';disegnaOrdini()`);await W(p);await shot(19);
t('lista: pagato',/Pagato$/.test((await lo('P1')).trim())&&/Lupetto M · Pagato · ritirato/.test(await lo('P1'))&&!/Da pagare/.test(await lo('P1')),await lo('P1'));
t('lista: misto',/Da pagare 60 €$/.test((await lo('P2')).trim())&&/· Pagato/.test(await lo('P2'))&&/Da pagare 40 €/.test(await lo('P2')),await lo('P2'));
t('lista: senza prezzo e annullato',/Manca il prezzo$/.test((await lo('P3')).trim())&&/Annullato$/.test((await lo('P4')).trim()),[await lo('P3'),await lo('P4')]);
await p.click('#of [data-f=pagati]');t('filtro pagati',await p.locator('#ord [data-k]').count()===1&&/PAGATONE/.test(await p.innerText('#ord')));await p.click('#of [data-f=saldare]');t('filtro da pagare',await p.locator('#ord [data-k]').count()===1&&/MISTO/.test(await p.innerText('#ord')));
await p.click('[data-k=P2]');await W(p);await shot(20);const sb=await p.innerText('#sbox');t('scheda: ogni articolo',/Da pagare 60 €/.test(await p.innerText('#statoP'))&&/Pagato · PayPal il 23\/12\/2026/.test(sb)&&/Da pagare 20 € · già versati 10 €/.test(sb)&&/Ritirato il 23\/12\/2026/.test(sb)&&/Da ritirare/.test(sb),sb);await p.click('#chiudi');
await p.click('#of [data-f=tutti]');await p.click('[data-k=P1]');await W(p);t('scheda: pagato prima',await p.innerText('#statoP')==='Pagato'&&/Pagato · prima del 22\/12\/2026/.test(await p.innerText('#sbox')),await p.innerText('#sbox'));await p.click('#chiudi');
// 9 ultime
await p.click('nav [data-t=ultime]');await W(p,300);await p.click('[data-ap] >> nth=0');await W(p);await shot(14);
await p.click('.del:has-text("Annulla tutto") >> nth=0');await W(p);await p.click('#mp button >> nth=0');const v0=await piene(p);await p.click('#reg');await W(p,400);t('annulla gruppo',JSON.stringify(v0)!==JSON.stringify(await piene(p)),[v0,await p.innerText('#toast')]);
t('nessun errore JS',!p.er.length&&!(await p.evaluate('window.ERR||[]')).length,[p.er,await p.evaluate('window.ERR')]);
}
if(parte!=='vendite'){// 10 pagina pubblica, ingresso e sezione Responsabile
const pub=await (await b.newContext({viewport:{width:360,height:800},timezoneId:'Europe/Rome'})).newPage();pub.er=[];pub.on('pageerror',e=>pub.er.push(e.message));pub.setDefaultTimeout(5000);
let hp=fs.readFileSync(S+'app.html','utf8').replace('__INIT__',JSON.stringify({url:'https://x',prodotto:'',pin:'',chi:'',venditori:[]})).replace('<header>',()=>br+'<header>');fs.writeFileSync(TMP+'/pub.html',hp);
await pub.goto('file://'+TMP+'/pub.html');await pub.evaluate("DB.Prodotti[5][12]=5;DB.Venditori[7][1]=''");await pub.waitForSelector('#pub .tile');await pub.evaluate("CACHE={};leggiVetrina()");await W(pub,300);await pub.screenshot({path:TMP+'/v15.png'});
const pt=await pub.innerText('body');t('pubblica: niente prezzi, nomi o menu',!/€|Rossi|Verdi|ALFA/.test(pt)&&await pub.locator('nav,.bdg,.cbar.on').count()===0&&/In aggiornamento/.test(pt)&&/20 pezzi/.test(pt),pt);
t('toccare un prodotto non fa niente',await pub.locator('#pub .tile').first().click().then(async()=>!(await pub.getAttribute('#sheet','class'))));
await pub.click('#adm');await pub.click('[data-v="Neri Banco"]');await pub.waitForSelector('#cod');await pub.click('#tornaP');await pub.waitForSelector('#pub');
await pub.click('#adm');await pub.click('[data-v="Rossi Capo"]');await pub.fill('#pin','1111');await pub.click('#entra');await pub.waitForSelector('#pR');await W(pub,300);await pub.screenshot({path:TMP+'/v17.png'});
await pub.click('#pV');await pub.waitForSelector('nav');t('vendite: cinque schede',await pub.locator('nav button').count()===5&&await pub.locator('[data-vai]').count()===2);
await pub.click('[data-vai=pub]');await pub.waitForSelector('#pub .tile');await pub.click('#adm');await pub.click('#pR');await pub.waitForSelector('.fondo');const T=()=>pub.innerText('#rc'),sR=n=>pub.screenshot({path:TMP+'/r-'+n+'.png',fullPage:true});
t('responsabile: sette schede',await pub.locator('nav button').count()===7);t('oggi',/Nel fondo adesso\s*600 €/.test(await T())&&/PARZIALE|parziale/.test(await T())&&/2 richieste aperte/.test(await T()),await T());await sR('oggi');
const vai=async n=>{await pub.click('nav [data-t='+n+']');await W(pub,100);};
await vai('soldi');await sR('soldi');await pub.click('[data-sal=PayPal]');await pub.fill('#sv','519,50');t('differenza a vista',/\+19,50/.test(await pub.innerText('#sd')),await pub.innerText('#sd'));await pub.click('#reg');await W(pub,300);t('saldo vero salvato',/519,50/.test(await T())&&await pub.evaluate('DB.Riepilogo[16][3]')===519.5);
await vai('magazzino');await sR('magazzino');await pub.click('[data-p=COIN]');await pub.fill('#ei','9,5');await W(pub);await pub.screenshot({path:TMP+'/r-prodotto.png'});await pub.click('#reg');await W(pub,400);t('prezzo cambiato',await pub.evaluate('DB.Prodotti[4][7]')===9.5&&/9,50 €/.test(await T()),await T());
await pub.click('#mf [data-v=cos]');t('filtro senza costo',!/Coin/.test((await T()).split('Per categoria').pop()));await pub.fill('#rcerca','rossa');t('cerca articolo',await pub.locator('[data-p]').count()===1);
await pub.click('[data-p]');await pub.click('#pc');t('conta dal prodotto',await pub.getAttribute('#sheet','class')==='on'&&/rossa/i.test(await pub.innerText('#sbox')),await pub.innerText('#sbox'));await pub.click('#chiudi');
await vai('soci');await sR('soci');await pub.click('#sf [data-v=deve]');t('chi deve',await pub.locator('[data-s]').count()===3);await pub.click('[data-s=S001]');await pub.fill('#zn','nota di prova');await W(pub);await pub.screenshot({path:TMP+'/r-socio.png'});await pub.click('#reg');await W(pub,400);t('scheda socio salvata',await pub.evaluate('DB.Soci[4][12]')==='nota di prova');
await pub.click('[data-s=S001]');await pub.click('#sp');await W(pub);await pub.click('#pag [data-v=PayPal]');await pub.click('#reg');await W(pub,300);await W(pub,3200);t('pagamento dal responsabile',await pub.evaluate('S.R.soci[0].versato')===10,[await pub.evaluate('S.R.soci[0]'),await pub.innerText('#toast')]);
await vai('richieste');t('cosa manca',/Lupetto/.test(await T())&&/Mancano/i.test(await T()),await T());await sR('manca');await pub.click('#ro [data-v=lista]');await W(pub);await sR('ordini');t('ordini nel responsabile',await pub.locator('#ord .srow[data-k]').count()===2);await pub.click('#ro [data-v=rich]');await sR('richieste');await pub.click('[data-r="5"]');await pub.selectOption('#qs','Consegnata');await pub.click('#reg');await W(pub,400);t('richiesta chiusa',await pub.evaluate('DB.Richieste[4][6]')==='Consegnata'&&await pub.locator('[data-r]').count()===1);
await vai('statistiche');t('statistiche vuote',/Nessuna vendita/.test(await T()));
await pub.evaluate("S.R.stat=[['22/12/2026','COIN',3,24,12,'V','Verdi Banco'],['23/12/2026','MAG-NERA',5,50,null,'V','Rossi Capo'],['23/12/2026','LUPETTO',1,12,15,'O',''],['05/01/2027','COIN',1,8,4,'V','Verdi Banco'],['05/01/2027','COIN',2,0,8,'G','']];allineaStat();disegnaR()");await sR('statistiche');const st=await T();
t('statistiche',/Pezzi venduti\s*10/.test(st)&&/Ricavi\s*94 €/.test(st)&&/Utile\s*\+13 €\s*su 44 €/.test(st)&&/ricavi con utile ignoto/.test(st)&&/Lupetto · -25% del ricavo\s*−3 €/.test(st)&&/Pezzi regalati\s*2/.test(st)&&/partono dal 22\/12\/2026/.test(st)&&!/Verdi|Rossi|venditore/.test(st)&&!/Maglietta nera · \d+%/.test(st),st);
await pub.selectOption('#tp','01/2027');t('statistiche del mese',/Pezzi venduti\s*1\s/.test(await T()));await pub.selectOption('#tp','');await pub.selectOption('#ts','O');t('statistiche solo ordini',/Pezzi venduti\s*1\s/.test(await T())&&/−3 €/.test(await T()));await pub.selectOption('#ts','');
await pub.click('#tv [data-v=q]');await pub.click('[data-o=q]');t('ordina per pezzi',/Maglietta nera/.test(await pub.innerText('.st tr:nth-child(2)')));await pub.click('.lis[data-p=MAG-NERA] >> nth=0');t('metti il costo',await pub.isEditable('#ec'));await pub.click('#chiudi');
await vai('altro');await sR('altro');await pub.click('[data-acc]');await W(pub,200);t('codice mostrato',/\d{6}/.test(await pub.innerText('#sbox')));await pub.click('#chiudi');await pub.selectOption('#ru3','Solo vendite');await W(pub,400);t('accesso cambiato',await pub.evaluate('DB.Venditori[7][3]')==='Solo vendite'||await pub.evaluate('DB.Venditori[6][3]')==='Solo vendite');
await pub.click('[data-vai=vendite]');await pub.waitForSelector('.tile');t('cambio sezione',await pub.locator('nav button').count()===5);await pub.click('[data-vai=resp]');await pub.waitForSelector('nav [data-t=altro].on');
await pub.setViewportSize({width:1280,height:900});await vai('oggi');await sR('pc-oggi');await vai('magazzino');await sR('pc-magazzino');await vai('soldi');await sR('pc-soldi');
for(const w of [320,360,1280]){await pub.setViewportSize({width:w,height:800});for(const n of ['oggi','soldi','magazzino','soci','richieste','statistiche','altro']){await vai(n);const x=await pub.evaluate('document.documentElement.scrollWidth');if(x>w)t('niente sbordi '+w+' '+n,false,x);}}
t('pubblica: nessun errore JS',!pub.er.length&&!(await pub.evaluate('window.ERR||[]')).length,[pub.er,await pub.evaluate('window.ERR')]);console.log(TMP);}
console.log(ko?ko+' falliti':'tutto ok');await b.close();})().catch(e=>{console.error(String(e).slice(0,900));process.exit(1)});
