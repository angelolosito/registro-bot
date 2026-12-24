const fs=require('fs'),vm=require('vm');
const src=__dirname+'/../sorgenti/server.gs';
let T0=new Date(2026,11,22,12).getTime();
const RD=Date; class FD extends RD{constructor(...a){if(a.length)super(...a);else super(T0);} static now(){return T0;}}
const ctx={Date:FD,console}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('mock.js','utf8')+'\n'+fs.readFileSync(src,'utf8')+`
function go(f){VEND_CACHE154_=null;NOMI_CACHE154_=null;CHIUSO_CACHE154_=undefined;SS_CACHE154_=null;return JSON.parse(JSON.stringify(eval(f).apply(null,[].slice.call(arguments,1))));}
function riga(n,r){ricalcola();return DB[n][r-1];} function saldi(){ricalcola();return [DB.Riepilogo[15][2],DB.Riepilogo[16][2]];}`,ctx);
const go=ctx.go,saldi=()=>JSON.stringify(ctx.saldi()),riga=ctx.riga; let ok=0,ko=0;
const t=(n,c,x)=>{if(c)ok++;else{ko++;console.log('✖ '+n,JSON.stringify(x));}};
const C='Rossi Capo|1111',B='Bianchi Cassa|2222',V='Verdi Banco|3333',N='Neri Banco|4444'; let r;
for(const k of [C,B,V,N]){const [a,b]=k.split('|');t('pin '+a,go('impostaPin',a,b,'111111').ok);}
t('pin sbagliato',go('dati','Rossi Capo|9999').errore==='PIN');
r=go('dati',V);t('dati',r.ruolo==='Venditore'&&r.soci.length===5&&r.soci[0].id==='S001'&&r.chiuso==='30/11/2026',r);
// vendita
r=go('registraVendita',V,{codice:'COIN',qta:2,cliente:'Interno',pagamento:'Contanti',acquirente:'delta',venditore:'Rossi Capo'});const idv=r.id;
t('vendita',r.giacenza===18&&saldi()==='[116,500]',[r,saldi()]);
let v=riga('Vendite',5);t('nome canonico, ID, venditore vero',v[9]==="D'ELTA"&&v[15]==='S004'&&v[8]==='Verdi Banco',v);
ctx.DB.Prodotti[4][7]=99;t('prezzo fermo se cambia listino',saldi()==='[116,500]',saldi());ctx.DB.Prodotti[4][7]=8;
t('senza prezzo',/Prezzo/.test(go('registraVendita',V,{codice:'NUOVA',qta:1,cliente:'Interno',pagamento:'PayPal'}).errore));
t('annulla senza motivo',/motivo/.test(go('annulla',V,idv).errore));
t('annulla di altri',/registrato tu/.test(go('annulla',N,idv,'prova').errore));
r=go('modifica',V,idv,{qta:3,cliente:'Esterno',pagamento:'PayPal',motivo:'era esterno',acquirente:''});t('modifica',r.giacenza===17&&saldi()==='[100,530]',[r,saldi()]);
r=go('annulla',V,idv,'doppione');t('annulla',r.giacenza===20&&saldi()==='[100,500]'&&ctx.FO.Vendite[4][5]&&ctx.FO.Vendite[4][15],r);
v=riga('Registro modifiche',5);t('registro',v[3]==='Modificata'&&v[8]===14&&v[9]==='era esterno',v);t('registro2',riga('Registro modifiche',6)[3]==='Annullata');
// quote
r=go('registraQuota',V,{socio:'ALFA',tipo:'mesi',mesi:6,pagamento:'PayPal'});const idq=r.id;t('quota',r.residuo===60&&saldi()==='[100,560]',r);
T0+=11*60000;t('venditore non corregge quote dopo 10 min',/10 minuti/.test(go('annulla',V,idq,'errore').errore));
r=go('rinominaSocio',V,{id:'S001',nome:'ALFANO',motivo:'refuso'});t('rinomina vietata',/tesoriere/.test(r.errore));
r=go('rinominaSocio',B,{id:'S001',nome:'beta',motivo:'refuso'});t('rinomina doppia',/già usato/.test(r.errore),r);
r=go('rinominaSocio',B,{id:'S001',nome:'ALFANO',motivo:'refuso'});t('rinomina',r.soci&&r.soci[0].residuo===60&&saldi()==='[100,560]',r);
t('nome vecchio ancora valido',go('registraQuota',B,{socio:'ALFA',tipo:'mesi',mesi:1,pagamento:'Contanti'}).residuo===50);
r=go('modifica',B,idq,{quota:true,tipo:'mesi',mesi:1,pagamento:'PayPal',motivo:'mesi sbagliati'});t('modifica quota',r.residuo===100&&saldi()==='[110,510]',[r,saldi()]);
// soci
t('socio uguale',/esiste già/.test(go('aggiungiSocio',V,{nome:"D ELTA"}).errore));
r=go('aggiungiSocio',V,{nome:'BETTA'});t('simile avvisa',r.simili&&r.simili[0]==='BETA',r);
r=go('aggiungiSocio',V,{nome:'BETTA',sicuro:true,reparto:'OPS'});t('socio nuovo ID',r.socio&&r.socio.id==='S006'&&riga('Nomi soci',riga('Nomi soci',11)[0]?11:10)[1]==='S006',r);
t('nome vecchio non riusabile',/esiste già/.test(go('aggiungiSocio',V,{nome:'alfa'}).errore));
r=go('registraQuota',V,{socio:'BETTA',tipo:'iscrizione',pagamento:'Contanti'});t('iscrizione',r.residuo===0,r);t('iscrizione doppia',/già pagato/.test(go('registraQuota',V,{socio:'BETTA',tipo:'iscrizione'}).errore));
// ordini
let s0=saldi();r=go('ordini',V);t('ordini',r.length===3&&r[0].socio==='ALFANO',r);
r=go('consegnaOrdini',V,{conf:true,ids:['O-0001'],ritira:true});t('ritiro senza pagare chiede conferma',r.conferma&&r.dare===30&&riga('Ordini',5)[18]==='',r);
r=go('consegnaOrdini',V,{conf:true,ids:['O-0001','O-0002'],paga:true,ritira:true,pagamento:'Contanti'});t('incassa e consegna',saldi()==='[190,510]'&&r.ordini[0].stato==='Ritirato',[s0,saldi(),r]);
t('giacenza taglia scesa',riga('Taglie',5)[10]===0&&riga('Taglie',6)[11]===3);
t('doppio incasso no',/già ritirato/.test(go('consegnaOrdini',V,{conf:true,ids:['O-0001'],paga:true,ritira:true,pagamento:'Contanti'}).errore));
t('venditore non toglie ritiro',/tesoriere/.test(go('correggiOrdine',V,{id:'O-0001',cosa:'ritiro',motivo:'errore'}).errore));
go('correggiOrdine',B,{id:'O-0001',cosa:'ritiro',motivo:'errore'});t('ritiro tolto',riga('Taglie',5)[10]===3);
t('annulla serve metodo',/restituisci/.test(go('correggiOrdine',B,{id:'O-0001',cosa:'ordine',motivo:'non lo vuole'}).errore));
r=go('correggiOrdine',B,{id:'O-0001',cosa:'ordine',metodo:'PayPal',motivo:'non lo vuole'});t('rimborso',saldi()==='[190,480]'&&r.ordini[0].stato==='Annullato',[saldi(),r.ordini&&r.ordini[0]]);
r=go('nuovoOrdine',V,{socio:'beta',codice:'LUPETTO',taglia:'M',qta:2,pers:'Bee',versa:10,pagamento:'PayPal',prezzo:1});t('nuovo ordine con acconto, prezzo di listino',r.id==='O-0004'&&r.ordini[3].totale===42&&r.ordini[3].dare===32&&r.ordini[3].stato==='Acconto'&&saldi()==='[190,490]',r);
t('non socio',/elenco/.test(go('nuovoOrdine',V,{socio:'PIPPO',codice:'COIN',qta:1}).errore));
r=go('nuovoOrdine',V,{socio:'BETA',codice:'NUOVA',qta:1});t('senza prezzo si ordina',r.ordini[4].stato==='Manca il prezzo',r);
t('senza prezzo non si consegna',/manca il prezzo/.test(go('consegnaOrdini',V,{conf:true,ids:['O-0005'],ritira:true}).errore));
r=go('consegnaOrdini',V,{conf:true,ids:['O-0004'],paga:true,pagamento:'Contanti'});t('saldo dopo acconto',r.ordini[3].stato==='Pagato'&&saldi()==='[222,490]',[r,saldi()]);
{const p=JSON.stringify(ctx.DB.Ordini);r=go('consegnaOrdini',V,{ids:['O-0004'],ritira:true,ts:T0});t('senza conferma non si scrive',/senza conferma/.test(r.errore)&&JSON.stringify(ctx.DB.Ordini)===p,r);
const L=ctx.DB['Registro modifiche'],k=L.length;L.push([new FD(T0+60000),'x','','Tolto ritiro','Ordini','O-0004','','',0,'','','']);ctx.FO['Registro modifiche'].push(Array(12).fill(''));r=go('consegnaOrdini',V,{conf:true,ids:['O-0004'],ritira:true,ts:T0});t('invio più vecchio della correzione: fermo',/già stato corretto/.test(r.errore)&&JSON.stringify(ctx.DB.Ordini)===p,r);L.pop();ctx.FO['Registro modifiche'].pop();}
// carico e approvazioni
go('registraCarico',V,{codice:'COIN',qta:20,costo:4,pagato:'Contanti'});t('carico da firmare',riga('Carichi',5)[9]===''&&saldi()==='[142,490]');
t('gestione aperta a tutti e cinque',go('gestione',V).accessi.length===4);
r=go('movimentoCassa',B,{tipo:'uscita',conto:'PayPal',importo:'60,50',categoria:'Altra uscita',descrizione:'cena'});t('spesa',saldi()==='[142,429.5]',[r.errore,saldi()]);
let ap=r.approva;t('da approvare',ap.some(x=>x.foglio==='Prima nota'&&x.mio)&&ap.some(x=>x.foglio==='Carichi'&&x.da==='Verdi Banco'),ap);
let mia=ap.find(x=>x.foglio==='Prima nota');t('non approvo la mia',/altra persona/.test(go('approva',B,mia).errore));r=go('approva',C,mia);t('approva',!r.approva.some(x=>x.foglio==='Prima nota'),r);
// inventario
r=go('contaMagazzino',B,{codice:'LUPETTO',taglia:'L',contati:1,motivo:'conta'});t('conta',riga('Taglie',6)[11]===3);let inv=r.approva.find(x=>x.foglio==='Inventario');go('approva',C,inv);t('rettifica dopo firma',riga('Taglie',6)[11]===1);
// solleciti
r=go('registraSollecito',B,{id:'S003'});t('sollecito',r.debitori.find(d=>d.id==='S003').fatti===1,r);t('troppo presto',/aspetta/.test(go('registraSollecito',C,{id:'S003'}).errore));
// chiusura
t('spiegazione',/spiegazione/.test(go('salvaConteggio',B,{contanti:140,paypal:429.5}).errore));
r=go('salvaConteggio',B,{contanti:140,paypal:429.5,spC:'resto'});t('conteggio',r.chiusura.da==='Bianchi Cassa',r);
t('troppo presto',/si può chiudere dal/.test(go('chiudiMese',C).errore));
T0=new Date(2027,0,3,10).getTime();
t('stessa persona no',/diversa/.test(go('chiudiMese',B).errore));
r=go('chiudiMese',C);t('chiuso',r.chiuso==='31/12/2026'&&r.pdf&&r.chiusura.mese==='gennaio 2027',r);
fs.writeFileSync('rend.html',vm.runInContext('ULTIMO_HTML',ctx));
t('pdf senza soci',!/ALFANO|GAMMA|BETA/.test(vm.runInContext('ULTIMO_HTML',ctx)));
t('mese chiuso non si tocca',/chiusi fino/.test(go('annulla',C,idq,'prova').errore));
t('pagamento ordine chiuso',/chiusi/.test(go('correggiOrdine',C,{id:'O-0004',cosa:'pagamento',motivo:'errore'}).errore));
r=go('registraVendita',V,{codice:'COIN',qta:1,cliente:'Interno',pagamento:'Contanti'});t('gennaio aperto',r.id,r);
r=go('registraKit',V,{socio:'BETTA',taglie:{'MAG-ROSSA':'M','MAG-NERA':'L'}});t('kit',r.id&&riga('Soci',10)[5]==='Sì',r);r=go('annulla',V,r.id,'errore');t('annulla kit',r.giacenze&&r.giacenze['PATCH-GRUPPO']===9,r);
t('ultime',go('ultime',V).length>3);

// ===== v16 =====
{ const src2=fs.readFileSync('mock.js','utf8')+'\n'+fs.readFileSync(src,'utf8')+`
function go(f){VEND_CACHE154_=null;NOMI_CACHE154_=null;CHIUSO_CACHE154_=undefined;SS_CACHE154_=null;return JSON.parse(JSON.stringify(eval(f).apply(null,[].slice.call(arguments,1))));}
function riga(n,r){ricalcola();return DB[n][r-1];} function saldi(){ricalcola();return JSON.stringify([DB.Riepilogo[15][2],DB.Riepilogo[16][2]]);} function piene(n){return DB[n].slice(4).filter(function(r){return r[1]!=='';}).length;}`;
T0=new Date(2026,11,23,12).getTime(); const c2={Date:FD,console}; vm.createContext(c2); vm.runInContext(src2,c2); const g=c2.go;
for(const k of [C,B,V]){const [a,b]=k.split('|');g('impostaPin',a,b,'111111');}
let r=g('registraTutto',V,{ref:'111111111',pagamento:'PayPal',cliente:'Interno',acquirente:'beta',righe:[{codice:'COIN',qta:2},{codice:'MAG-VERDE',taglia:'M',qta:1},{codice:'MAG-VERDE',taglia:'L',qta:2},{codice:'NUOVA',qta:1,omaggio:true}]});
t('carrello',c2.saldi()==='[100,546]'&&c2.piene('Vendite')===4&&r.giacenze.COIN===18&&r.gts['MAG-VERDE'].L===2&&r.giacenze.NUOVA===2&&r.totale===46,[r,c2.saldi()]);
t('giacenze calcolate = foglio',JSON.stringify(g('aggiorna',V).g.filter(x=>r.giacenze[x[0]]!==undefined).map(x=>x[1]))===JSON.stringify([18,18,2])||g('aggiorna',V).g.every(x=>r.giacenze[x[0]]===undefined||r.giacenze[x[0]]===x[1]),[r.giacenze,g('aggiorna',V).g]);
let r2=g('registraTutto',V,{ref:'111111111',pagamento:'PayPal',righe:[{codice:'COIN',qta:2}]});t('stesso invio due volte',r2.id===r.id&&c2.piene('Vendite')===4,r2);
c2.CACHE['ref_111111111']=undefined;g('registraTutto',V,{ref:'111111111',pagamento:'PayPal',righe:[{codice:'COIN',qta:2}]});t('stesso invio, memoria persa',c2.piene('Vendite')===4&&c2.saldi()==='[100,546]');
t('un errore = niente scritto',/Scegli la taglia/.test(g('registraTutto',V,{pagamento:'PayPal',righe:[{codice:'COIN',qta:1},{codice:'LUPETTO',qta:1}]}).errore)&&c2.piene('Vendite')===4);
t('senza metodo no',/contanti o PayPal/.test(g('registraTutto',V,{righe:[{codice:'COIN',qta:1}]}).errore));
let u=g('ultime',V);t('ultime insieme',u.length===1&&u[0].tipo==='insieme'&&u[0].parti.length===4&&u[0].dettaglio==='46 € · PayPal',u);
let sub=u[0].parti[1];let m=g('modifica',V,sub.id,{qta:3,cliente:'Interno',pagamento:'PayPal',taglia:'M',motivo:'errore'});t('modifica una voce',c2.saldi()==='[100,566]'&&!m.errore,[m,c2.saldi()]);
m=g('annulla',V,u[0].parti[0].id,'errore');t('togli una voce',c2.saldi()==='[100,550]'&&c2.piene('Vendite')===3&&m.giacenze.COIN===20,[m,c2.saldi()]);
m=g('annulla',V,u[0].id,'errore');t('annulla tutto',c2.saldi()==='[100,500]'&&c2.piene('Vendite')===0,m);
// socio nuovo tutto insieme
r=g('registraTutto',V,{ref:'222222222',pagamento:'Contanti',nuovo:{nome:'trombini',categoria:'Altro',reparto:'OPS',mesiDovuti:3},iscrizione:true,mesi:2,kit:{taglie:{'MAG-ROSSA':'M','MAG-NERA':'L'}},righe:[{codice:'COIN',qta:1,omaggio:true}]});
let so=g('aggiorna',V).soci.find(x=>x.nome==='TROMBINI');
t('nuovo socio insieme',r.nuovo&&so&&so.id===r.nuovo.id&&so.residuo===10&&r.residuo===10&&so.kit&&c2.saldi()==='[150,500]'&&c2.piene('Vendite')===4&&c2.piene('Quote')===2,[r,so,c2.saldi()]);
t('note e ID',c2.riga('Vendite',5)[15]===r.nuovo.id&&/\/1$/.test(c2.riga('Vendite',5)[10])&&/kit iscrizione \(rossa M, nera L\)/.test(c2.riga('Vendite',6)[10])&&/\/3$/.test(c2.riga('Quote',5)[8])&&c2.riga('Soci',10)[14]===30,[c2.riga('Vendite',6),c2.riga('Quote',5),c2.riga('Soci',10)]);
r2=g('registraTutto',V,{ref:'222222222',pagamento:'Contanti',nuovo:{nome:'trombini'},iscrizione:true});t('nuovo ripetuto',r2.id===r.id&&c2.piene('Quote')===2);
u=g('ultime',V);t('ultime socio',u[0].tipo==='insieme'&&u[0].nome==='TROMBINI'&&u[0].parti.length===4&&u[0].parti.some(x=>x.tipo==='kit'),u[0]);
m=g('annulla',V,u[0].id,'prova');so=g('aggiorna',V).soci.find(x=>x.nome==='TROMBINI');t('annulla tutto socio',c2.saldi()==='[100,500]'&&so.residuo===60&&!so.kit&&m.soci.TROMBINI===60&&c2.piene('Vendite')===0&&c2.piene('Quote')===0,[m,so]);
r=g('registraTutto',V,{socio:so.id,iscrizione:true,mesi:3,pagamento:'PayPal'});t('socio esistente in regola',r.residuo===0&&g('aggiorna',V).soci.find(x=>x.nome==='TROMBINI').residuo===0,r);
t('iscrizione doppia',/già pagato/.test(g('registraTutto',V,{socio:so.id,iscrizione:true,pagamento:'PayPal'}).errore));
r=g('registraTutto',V,{nuovo:{nome:'OMEGA',mesiDovuti:1}});t('nuovo senza pagamento',r.nuovo&&r.residuo===40,r);
t('kit senza taglia: non crea il socio',g('registraTutto',V,{nuovo:{nome:'KAPPA'},kit:{taglie:{}}}).errore&&!g('aggiorna',V).soci.some(x=>x.nome==='KAPPA'));
t('simile',g('registraTutto',V,{nuovo:{nome:'OMEGAA'}}).simili[0]==='OMEGA');
// carico per taglie
r=g('registraCarico',V,{ref:'333333333',codice:'MAG-VERDE',righe:[{taglia:'M',qta:5},{taglia:'XL',qta:2}],costo:9,pagato:'Contanti'});t('carico taglie',r.gt.M===8&&r.gt.XL===7&&c2.piene('Carichi')===2&&c2.riga('Carichi',5)[9]===''&&g('aggiorna',V).g.find(x=>x[0]==='MAG-VERDE')[2].M===8,r);
m=g('annulla',V,r.id,'prova');t('annulla carico',c2.piene('Carichi')===0,m);
// ordine con piu' articoli
let s1=c2.saldi();r=g('nuovoOrdine',V,{ref:'444444444',socio:'BETA',articoli:[{codice:'LUPETTO',taglia:'M',qta:1,pers:'Bee'},{codice:'MAG-VERDE',taglia:'L',qta:2}],versa:30,pagamento:'PayPal',veloce:true});
let oo=g('ordini',V).filter(o=>r.ids.indexOf(o.id)>-1);t('ordine multiplo',oo.length===2&&oo[0].dare===0&&oo[1].acconto===9&&oo[1].dare===11&&!r.ordini,[r,oo,s1,c2.saldi()]);
delete c2.CACHE['ref_444444444'];g('nuovoOrdine',V,{ref:'444444444',socio:'BETA',articoli:[{codice:'COIN',qta:1}],veloce:true});t('ordine ripetuto',g('ordini',V).length===5);
r=g('consegnaOrdini',V,{conf:true,ref:'555555555',ids:oo.map(o=>o.id),paga:true,ritira:true,pagamento:'PayPal',veloce:true});r2=g('consegnaOrdini',V,{conf:true,ref:'555555555',ids:oo.map(o=>o.id),paga:true,ritira:true,pagamento:'PayPal',veloce:true});t('consegna ripetuta',!r2.errore&&r2.messaggio===r.messaggio&&g('ordini',V).filter(o=>oo.some(x=>x.id===o.id)).every(o=>o.ritiro&&o.dare===0),r2);
// invio rimasto in attesa da ieri
r=g('registraTutto',V,{ts:T0-86400000,righe:[{codice:'COIN',qta:1}],pagamento:'PayPal'});const vv=c2.DB.Vendite.slice(4).find(x=>x[1]==='COIN');t('data dell\'invio',vv[0].getDate()===22,vv);
// foglio pieno: aggiunge righe
c2.DB.Vendite.length=8;c2.FO.Vendite.length=8;r=g('registraTutto',V,{righe:Array(6).fill({codice:'COIN',qta:1}),pagamento:'PayPal'});t('foglio pieno',r.id&&c2.piene('Vendite')===7,[r,c2.piene('Vendite')]);
// 2027: i mesi li conta il foglio da solo
T0=new Date(2027,2,10,12).getTime();const mm=vm.runInContext("JSON.stringify(mesiAutomatici154_(D0('18/12/2026').getTime(),new Date(2027,2,10)))",c2);t('mesi automatici 2027',mm==='{"anno":10,"ora":1}',mm);
}
// ===== pagina pubblica e accessi =====
{ const c3={Date:FD,console}; vm.createContext(c3); vm.runInContext(fs.readFileSync('mock.js','utf8')+'\n'+fs.readFileSync(src,'utf8')+`
var ContentService={MimeType:{JSON:1},createTextOutput:function(t){return {setMimeType:function(){return t;}};}};
function go(f){VEND_CACHE154_=null;SS_CACHE154_=null;return JSON.parse(JSON.stringify(eval(f).apply(null,[].slice.call(arguments,1))));}`,c3); const h=c3.go;
h('impostaPin','Rossi Capo','1111','111111');h('impostaPin','Verdi Banco','3333','111111');
c3.DB.Prodotti[4+1][12]=5; let v=h('vetrina'),txt=JSON.stringify(v),q=n=>v.prodotti.find(x=>x.nome===n);
t('vetrina: solo i campi pubblici',v.prodotti.every(p=>Object.keys(p).every(k=>['nome','cat','ord','n','gt','h','emoji'].includes(k)))&&Object.keys(v).join()==='ora,taglie,prodotti'&&!/ALFA|Rossi|"pi"|"pe"|COIN/.test(txt),txt);
t('vetrina: numeri',q('Coin').n===20&&q('Maglietta verde').gt.L===4&&q('Lupetto').n===null&&!q('Lupetto').gt&&!q('Personalizzazione'),v.prodotti);
c3.CACHE={};c3.DB.Prodotti[4][11]=0;v=h('vetrina');t('contato zero = 0',q('Coin').n===0);
c3.CACHE={};c3.DB.Prodotti[4][11]='';v=h('vetrina');t('mai contato',q('Coin').n===null);
c3.DB.Venditori[7][1]='';t('senza codice non si prende un nome libero',/Codice/.test(h('impostaPin','Neri Banco','4444').errore)&&/Codice/.test(h('impostaPin','Neri Banco','4444','').errore));
t('codice solo da chi gestisce',h('nuovoAccesso','Verdi Banco|3333','Neri Banco').errore&&h('nuovoAccesso','x|1','Neri Banco').errore);
r=h('nuovoAccesso','Rossi Capo|1111','Neri Banco');t('codice',/^\d{6}$/.test(r.codice)&&h('nuovoAccesso','Rossi Capo|1111','Neri Banco').codice===r.codice&&h('dati','Neri Banco|'+r.codice).errore==='NOPIN',r);
t('entra col codice',h('impostaPin','Neri Banco','4444',r.codice).ok&&h('dati','Neri Banco|4444').ruolo==='Venditore'&&h('impostaPin','Neri Banco','5555',r.codice).errore);
t('nome già preso',/già un PIN/.test(h('nuovoAccesso','Rossi Capo|1111','Neri Banco').errore));
c3.DB.Venditori[7][1]='codice 222222';for(let i=0;i<5;i++)h('impostaPin','Neri Banco','4444','9'+i+'0000');t('troppi tentativi',/Troppi/.test(h('impostaPin','Neri Banco','4444','222222').errore));
for(const a of ['wprodotti','wvendi','wannulla'])t('widget spento '+a,/sospeso/.test(h('doGet',{parameter:{azione:a,p:'COIN',cliente:'Interno',pag:'Contanti'}})));
}
{ // sezione Responsabile (v19)
const c4={Date:FD,console};vm.createContext(c4);vm.runInContext(fs.readFileSync('mock.js','utf8')+'\n'+fs.readFileSync(src,'utf8')+`function go(f){VEND_CACHE154_=NOMI_CACHE154_=SS_CACHE154_=null;CHIUSO_CACHE154_=undefined;return JSON.parse(JSON.stringify(eval(f).apply(null,[].slice.call(arguments,1))));}`,c4);
const h=c4.go,D=c4.DB,reg=()=>D['Registro modifiche'].slice(4).filter(x=>x[0]!=='').length;for(const k of [C,B,V,N]){const [a,b]=k.split('|');h('impostaPin',a,b,'111111');}
t('entra',h('entra',V).area===true&&h('entra','Rossi Capo|0').errore);
let q=h('cruscotto',V);t('cruscotto',q.anno===2026&&q.paypal.calc===500&&q.conto.costo===-40&&/PARZIALE/.test(q.conto.nota)&&q.mesi.length===12&&q.mesi[11].acq===50&&q.categorie.length===2&&q.soci.length===5&&q.ordini.length===3&&q.richieste.length===3&&q.missioni.riepilogo.length===1&&q.missioni.articoli.length===1&&q.missioni.movimenti.length===1&&q.progetti.length===1&&q.gest.controlli.length===1,q);
{ // statistiche: costo di riga, ordini ritirati con personalizzazione, regali a parte, costo mancante
const VZ=JSON.stringify(D.Vendite),OZ=JSON.stringify(D.Ordini.map(x=>x.slice()));const v0=(i,x)=>x.forEach(([c,y])=>D.Vendite[i][c]=y);
D.Vendite[4][0]=new FD(2026,11,22);v0(4,[[1,'COIN'],[3,2],[4,'Interno'],[6,16],[8,'Verdi Banco'],[11,'']]);D.Vendite[5][0]=new FD(2026,11,23);v0(5,[[1,'COIN'],[3,1],[4,'Omaggio'],[6,0],[8,'Verdi Banco'],[11,5]]);D.Vendite[6][0]=new FD(2026,11,23);v0(6,[[1,'MAG-NERA'],[3,1],[4,'Interno'],[6,10],[11,'']]);
D.Ordini[5][18]=new FD(2026,11,23);const cp=D.Prodotti.filter(x=>x[0]==='PERSONALIZZ')[0];cp[6]=2;
const st=h('cruscotto',V).stat;t('statistiche',st.length===4&&st[0].slice(1,6).join()==='COIN,2,16,8,V'&&st[1].slice(1,6).join()==='COIN,1,0,5,G'&&st[2][4]===null&&st[3].slice(1,6).join()==='LUPETTO,1,20,17,O'&&st[3][0]==='23/12/2026',st);
cp[6]='';for(let i=4;i<7;i++)for(let c=0;c<16;c++)D.Vendite[i][c]='';D.Ordini[5][18]='';}
t('cruscotto senza PIN',h('cruscotto','x|1').errore);
r=h('saldoReale',V,{conto:'PayPal',importo:'519,50'});t('saldo vero',D.Riepilogo[16][3]===519.5&&h('cruscotto',V).paypal.reale===519.5&&h('cruscotto',V).paypal.calc===500,r);t('saldo vero sbagliato',h('saldoReale',V,{conto:'PayPal',importo:''}).errore&&h('saldoReale',V,{conto:'Altro',importo:1}).errore);
// prodotto
h('registraVendita',V,{codice:'COIN',qta:2,cliente:'Interno',pagamento:'Contanti'});
r=h('salvaProdotto',V,{codice:'COIN',prima:{pi:8,pe:10,soglia:5,nome:'Coin',costo:4},nuovi:{pi:9,pe:10,soglia:5,nome:'Coin',costo:'4,5'}});t('prezzo e costo',D.Prodotti[4][7]===9&&D.Prodotti[4][4]===4.5&&D.Prodotti[4][8]===10,[r,D.Prodotti[4]]);c4.ricalcola();t('le vendite fatte tengono il vecchio prezzo',D.Vendite[4][6]===16,D.Vendite[4]);
t('conflitto',/altra persona/.test(h('salvaProdotto',V,{codice:'COIN',prima:{pi:8},nuovi:{pi:12}}).errore)&&D.Prodotti[4][7]===9);
t('numero sbagliato',/non valido/.test(h('salvaProdotto',V,{codice:'COIN',prima:{pi:9},nuovi:{pi:-1}}).errore));
r=h('salvaProdotto',V,{codice:'LUPETTO',prima:{pi:18,costo:null},nuovi:{pi:18,costo:20}});t('il costo dai carichi non si tocca',D.Prodotti[6][4]==='',[r,D.Prodotti[6]]);
r=h('salvaProdotto',V,{codice:'NUOVA',prima:{pi:null},nuovi:{pi:''}});t('niente da cambiare',D.Prodotti[11][7]==='',r);
// socio
r=h('salvaSocio',V,{id:'S002',prima:{stato:'Attivo',reparto:'SSTL',cat:'Altro',kit:'No',contatto:'',note:''},nuovi:{stato:'Trasferito',reparto:'OPS',cat:'Navigante',kit:'Sì',contatto:'+39 333',note:'=1+1'}});const sb=D.Soci[5];t('scheda socio',sb[2]==='Navigante'&&sb[4]==='Trasferito'&&sb[5]==='Sì'&&sb[11]==='+39 333'&&sb[12]==='=1+1'&&sb[13]==='OPS',[r,sb]);
t('stato inventato',/non valido/.test(h('salvaSocio',V,{id:'S001',prima:{stato:'Attivo'},nuovi:{stato:'Boh'}}).errore));t('socio inesistente',h('salvaSocio',V,{id:'S099',prima:{},nuovi:{}}).errore);
// richieste
const ref='12345678901';r=h('salvaRichiesta',N,{da:'alfa',cosa:'Portachiavi nuovo',qta:2,note:'blu',ref});h('salvaRichiesta',N,{da:'alfa',cosa:'Portachiavi nuovo',qta:2,note:'blu',ref});t('richiesta una volta sola',D.Richieste[7][1]==='ALFA'&&D.Richieste[7][6]==='Da fare'&&D.Richieste[7][5]===2&&D.Richieste[8][0]==='',[r,D.Richieste.slice(7,9)]);
r=h('salvaRichiesta',V,{da:'BETA',codice:'LUPETTO',cosa:'',taglia:'XL',qta:1});t('richiesta con codice',D.Richieste[8][2]==='LUPETTO'&&D.Richieste[8][3]==='Lupetto'&&D.Richieste[8][4]==='XL',D.Richieste[8]);
t('richiesta vuota',h('salvaRichiesta',V,{da:'',cosa:'x y',qta:1}).errore&&h('salvaRichiesta',V,{da:'ALFA',cosa:'',qta:1}).errore);
r=h('salvaRichiesta',V,{riga:5,da:'BETA',cosa:'Tagname da rifare',prima:{stato:'Da fare',presa:'',note:''},nuovi:{stato:'Ordinata',presa:'Verdi Banco',note:''}});t('richiesta avanti',D.Richieste[4][6]==='Ordinata'&&D.Richieste[4][7]==='Verdi Banco',r);
t('richiesta spostata',h('salvaRichiesta',V,{riga:5,da:'ALFA',cosa:'altro',prima:{},nuovi:{stato:'Consegnata'}}).errore);
t('elenco richieste',h('richieste',N).length===5&&h('richieste','x|1').errore);
r=h('nuovoOrdine',V,{socio:'ALFA',articoli:[{codice:'LUPETTO',taglia:'M',qta:2}],versa:0,veloce:true,richiesta:{riga:6,da:'ALFA',cosa:'Lupetto'}});t('richiesta che diventa ordine',r.ids.length===1&&D.Richieste[5][6]==='Ordinata'&&D.Richieste[5][8]==='per Natale · Ordine '+r.ids[0],[r,D.Richieste[5]]);
// ruoli
t('ruoli: solo il responsabile',h('cambiaRuolo',V,{nome:'Neri Banco',ruolo:'Solo vendite'}).errore&&h('cambiaRuolo',B,{nome:'Neri Banco',ruolo:'Solo vendite'}).errore&&h('cambiaRuolo',C,{nome:'Rossi Capo',ruolo:'Venditore'}).errore);
r=h('cambiaRuolo',C,{nome:'Neri Banco',ruolo:'Solo vendite'});t('solo vendite',D.Venditori[7][3]==='Solo vendite'&&c4.CONVALIDA[3].length===4&&h('entra',N).area===false&&h('dati',N).area===false&&h('dati',N).ruolo,[r,h('entra',N)]);
for(const [f,x] of [['cruscotto'],['gestione'],['saldoReale',{conto:'PayPal',importo:1}],['salvaProdotto',{codice:'COIN',prima:{},nuovi:{}}],['salvaSocio',{id:'S001',prima:{},nuovi:{}}],['movimentoCassa',{}],['contaMagazzino',{}],['creaRendiconto'],['registraSollecito','S001'],['salvaConteggio',{}],['approva','x']])t('solo vendite fuori da '+f,h(f,N,x).errore,h(f,N,x));
t('solo vendite vende e chiede',h('registraVendita',N,{codice:'COIN',qta:1,cliente:'Interno',pagamento:'Contanti'}).id&&!h('salvaRichiesta',N,{da:'ALFA',cosa:'Zaino',qta:1}).errore);
t('mese e accessi restano di chi gestisce',h('chiudiMese',V).errore&&h('nuovoAccesso',V,'Neri Banco').errore&&h('rinominaSocio',V,{id:'S001',nome:'ZZ',motivo:'xx'}).errore);
t('registro delle modifiche',reg()===5&&D['Registro modifiche'].slice(4,4+reg()).every(x=>x[8]===0),reg());
t('pagina pubblica: niente richieste e costi',!/richiest|costo|Tagname/i.test(JSON.stringify(h('vetrina'))));
}
console.log(ok+' ok, '+ko+' falliti');
