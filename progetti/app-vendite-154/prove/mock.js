// Finto Apps Script con dati inventati. Le formule sono simulate da ricalcola().
var __g=(typeof globalThis!=='undefined')?globalThis:window;
var DB={}, FO={}; // valori, formule
var D0=function(s){var a=s.split('/');return new Date(+a[2],a[1]-1,+a[0]);};
function mk(n,righe,cols){DB[n]=[];FO[n]=[];for(var i=0;i<righe;i++){DB[n].push(Array(cols).fill(''));FO[n].push(Array(cols).fill(''));}}
function put(n,r,c,v){v.forEach(function(x,i){DB[n][r-1][c-1+i]=x;});}
function fcol(n,c,da,a){for(var r=da;r<=a;r++)FO[n][r-1][c-1]='=F'+c;}
mk('Venditori',40,4);put('Venditori',5,1,['Rossi Capo','codice 111111','','Responsabile']);put('Venditori',6,1,['Bianchi Cassa','codice 111111','','Tesoriere']);put('Venditori',7,1,['Verdi Banco','codice 111111','','Venditore']);put('Venditori',8,1,['Neri Banco','codice 111111','','']);
mk('Riepilogo',100,8);put('Riepilogo',7,3,[100]);put('Riepilogo',8,3,[500]);put('Riepilogo',9,3,[10]);put('Riepilogo',10,3,[30]);put('Riepilogo',11,3,[30]);put('Riepilogo',12,3,[50]);put('Riepilogo',13,3,[D0('18/12/2026')]);
mk('Prodotti',74,29);put('Prodotti',4,1,['Codice','Prodotto','Variante / note']);DB.Prodotti[3][23]='Foto (link Drive)';DB.Prodotti[3][24]='Categoria';DB.Prodotti[3][25]='Ordine';
[['COIN','Coin',8,10,'Gadget',20],['MAG-VERDE','Maglietta verde',10,15,'Abbigliamento',0],['LUPETTO','Lupetto',18,25,'Abbigliamento',0],['PERSONALIZZ','Personalizzazione',3,3,'Abbigliamento',null],['MAG-ROSSA','Maglietta rossa',10,15,'Abbigliamento',0],['MAG-NERA','Maglietta nera',10,15,'Abbigliamento',0],['PATCH-GRUPPO','Patch di gruppo','','','Patch',9],['NUOVA','Patch nuova','','','Patch',3]].forEach(function(p,i){put('Prodotti',5+i,1,[p[0],p[1],p[5]===null?'nessuna giacenza':'']);put('Prodotti',5+i,8,[p[2],p[3]]);DB.Prodotti[4+i][11]=p[5]||0;DB.Prodotti[4+i][24]=p[4];DB.Prodotti[4+i][25]=i;DB.Prodotti[4+i][15]=5;});
mk('Taglie',40,24);put('Taglie',4,9,['XS','S','M','L','XL','XXL']);['MAG-VERDE','LUPETTO','MAG-ROSSA','MAG-NERA'].forEach(function(c,i){put('Taglie',5+i,1,[c,'',1,2,3,4,5,6]);});
mk('Vendite',60,26);fcol('Vendite',3,5,60);fcol('Vendite',6,5,60);fcol('Vendite',7,5,60);fcol('Vendite',16,5,60);
mk('Carichi',60,26);fcol('Carichi',3,5,60);fcol('Carichi',6,5,60);
mk('Quote',60,26);fcol('Quote',6,5,60);fcol('Quote',10,5,60);
mk('Prima nota',60,26);
mk('Soci',60,26);fcol('Soci',7,5,60);fcol('Soci',8,5,60);fcol('Soci',9,5,60);fcol('Soci',10,5,60);fcol('Soci',11,5,60);
mk('Nomi soci',60,4);fcol('Nomi soci',3,5,60);
for(var i=5;i<=60;i++)DB.Soci[i-1][15]='S'+('00'+(i-4)).slice(-3);
[['ALFA','OPS',120],['BETA','SSTL',0],['GAMMA (OPS)','OPS',210],["D'ELTA",'PILOTI',30],['EPSILON','SSTL',0]].forEach(function(s,i){put('Soci',5+i,1,[s[0],'','Altro','','Attivo','No']);DB.Soci[4+i][13]=s[1];DB.Soci[4+i][14]=s[2];put('Nomi soci',5+i,1,[s[0],'S00'+(i+1)]);});
mk('Ordini',30,32);for(i=5;i<=30;i++)DB.Ordini[i-1][0]='O-'+('000'+(i-4)).slice(-4);
[['ALFA','MAG-VERDE','M',3,'',10],['ALFA','LUPETTO','L',1,'Ace',20],['BETA','LUPETTO','S',2,'',17]].forEach(function(o,i){put('Ordini',5+i,2,[D0('03/11/2026'),o[0],'S00'+(o[0]==='ALFA'?1:2),o[1],'',o[2],o[3],o[4],o[5]]);});
mk('Consegne',10,5);mk('Movimenti',200,7);mk('Report capo',10,5);
mk('Da saldare',40,14);mk('Solleciti',40,8);DB.Solleciti[2][1]='Ciao {NOME}, risultano {IMPORTO}.';mk('Chiusure',64,16);for(i=0;i<60;i++)DB.Chiusure[4+i][0]=new Date(2026,11+i,1);
mk('Inventario',40,13);mk('Registro modifiche',80,12);fcol('Registro modifiche',12,5,80);mk('Controlli',40,5);put('Controlli',5,1,['Prodotti con giacenza negativa',1,'Da sistemare','Conta i pezzi']);
mk('Elenchi',30,9);['Incasso evento','Caffè / bar','Giroconto','Altra uscita'].forEach(function(x,i){DB.Elenchi[1+i][0]=x;});
// fogli letti dalla sezione Responsabile
[[5,'Anno di riferimento',2026],[16,'Contanti',''],[17,'PayPal',''],[19,'Valore merce in magazzino (al costo)',120],[23,'Ricavi vendite gadget (ordini compresi)',90],[24,'– Costo del venduto (solo prodotti con costo)',-40],[26,"+ Quote soci (incassate nell'anno)",60],[27,'+ Altre entrate (senza giroconti)',0],[28,'– Uscite (senza giroconti e merce)',10],[29,"► RISULTATO DELL'ANNO",100],[30,"Acquisti merce nell'anno (investimento)",50],[33,'USCITE E ENTRATE PER CATEGORIA (ANNO)',''],[34,'Categoria','Entrate'],[35,'Incasso evento',25],[36,'Caffè / bar',''],[47,'ANDAMENTO MENSILE (ANNO)',''],[48,'Mese','Vendite']].forEach(function(x){DB.Riepilogo[x[0]-1][1]=x[1];if(x[2]!=='')DB.Riepilogo[x[0]-1][2]=x[2];});
DB.Riepilogo[28][3]='PARZIALE: 5 articoli su 8 senza costo';DB.Riepilogo[35][3]=10;
['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'].forEach(function(m,i){put('Riepilogo',49+i,2,[m,i>9?40+i:0,i>9?30:0,0,i===11?50:0,0,i===10?80:i===11?31:0]);});
mk('Richieste',30,9);put('Richieste',5,1,[D0('20/12/2026'),'BETA','','Tagname da rifare','',1,'Da fare','','']);put('Richieste',6,1,[D0('21/12/2026'),'ALFA','LUPETTO','Lupetto','M',2,'Da fare','','per Natale']);put('Richieste',7,1,[D0('10/12/2026'),'BETA','COIN','Coin','',1,'Consegnata','','']);
mk('Missioni',30,12);put('Missioni',3,1,['1. RIEPILOGO']);put('Missioni',4,1,['Missione']);put('Missioni',5,1,['M-01','Prova','Missione di prova',100,'','',60,-40]);put('Missioni',8,1,['2. ARTICOLI']);put('Missioni',9,1,['Missione']);put('Missioni',10,1,['M-01','Patch missione','','',20,'',19]);put('Missioni',13,1,['3. MOVIMENTI']);put('Missioni',14,1,['Missione']);put('Missioni',15,1,['M-01',D0('20/12/2026'),'Vendita','Patch missione',1,10,'PayPal']);
mk('Progetti',20,16);put('Progetti',5,1,['P-01','Festa di prova','In corso']);DB.Progetti[4][7]=200;
for(i=4;i<12;i++){if(DB.Prodotti[i][0]==='COIN'){DB.Prodotti[i][4]=4;DB.Prodotti[i][6]=4;}if(DB.Prodotti[i][0]==='LUPETTO'){DB.Prodotti[i][5]=15;DB.Prodotti[i][6]=15;}}
function VV(n){return DB[n];}
function ricalcola(){
  var pr={};VV('Prodotti').slice(4).forEach(function(r){if(r[0])pr[r[0]]=r;});
  var nm={};VV('Nomi soci').slice(4).forEach(function(r){if(r[0])nm[r[0]]=r[1];});var so={};VV('Soci').slice(4).forEach(function(r){if(r[0])so[r[0]]=r[15];});
  VV('Vendite').forEach(function(r,i){if(i<4)return;if(FO.Vendite[i][5])r[5]=r[1]?(r[4]==='Omaggio'?0:pr[r[1]]?(r[4]==='Esterno'?pr[r[1]][8]:pr[r[1]][7]):0):'';if(FO.Vendite[i][6])r[6]=r[1]?r[3]*r[5]:'';if(FO.Vendite[i][15])r[15]=r[9]?(so[r[9]]||nm[r[9]]||''):'';});
  VV('Carichi').forEach(function(r,i){if(i<4)return;if(FO.Carichi[i][5])r[5]=r[1]?r[3]*(r[4]||0):'';r[2]=r[1]&&pr[r[1]]?pr[r[1]][1]:'';});
  VV('Quote').forEach(function(r,i){if(i<4)return;if(FO.Quote[i][5])r[5]=!r[1]?'':r[2]==='Iscrizione'?30:(r[3]||0)*10;if(FO.Quote[i][9])r[9]=r[1]?(so[r[1]]||nm[r[1]]||'ID?'):'';});
  VV('Soci').forEach(function(r,i){if(i<4||!r[0]){if(i>=4)for(var k=6;k<11;k++)r[k]='';return;}var p=0,isc=0;VV('Quote').slice(4).forEach(function(q){if(q[9]===r[15]){p+=+q[5]||0;if(q[2]==='Iscrizione')isc=1;}});r[6]=isc?'Sì':r[3]?'No':'Già socio';r[7]=p;r[8]=(+r[14]||0)+(r[3]?30:0);r[9]=r[8]-p;r[10]=r[9]<=0?'Sì':'No';});
  VV('Ordini').forEach(function(r,i){if(i<4||!r[4])return;r[5]=pr[r[4]]?pr[r[4]][1]:'Codice?';r[10]=r[9]===''?'':r[7]*r[9];var inc=(+r[11]||0)+(+r[14]||0)-(+r[21]||0);r[17]=(r[20]==='Sì'?0:+r[10]||0)-inc;r[24]=r[20]==='Sì'?(r[17]<0?'Annullato, da rimborsare':'Annullato'):r[9]===''?'Manca il prezzo':r[18]!==''?(r[17]>0?'Ritirato, da saldare':'Ritirato'):r[17]<=0?'Pagato':inc>0?'Acconto':'Ordinato';});
  VV('Inventario').forEach(function(r,i){if(i<4||!r[1])return;r[2]=pr[r[1]][1];r[7]=r[6]-r[5];r[11]=!r[7]?'Nessuna differenza':!r[8]?'Scrivi il motivo':!r[10]?'Da approvare':'Applicata';r[12]=r[11]==='Applicata'?r[7]:'';});
  VV('Registro modifiche').forEach(function(r,i){if(i<4||!r[0])return;r[11]=Math.abs(r[8])<=50?'Registrata':!r[10]?'Da approvare':r[10]===r[1]?"Approva un'altra persona":'Approvata';});
  Object.keys(pr).forEach(function(c){var r=pr[c],tg=VV('Taglie').filter(function(t,i){return i>3&&t[0]===c;})[0];
    function sum(t){var ok=function(x){return t==null||x===t;},s=0;VV('Carichi').slice(4).forEach(function(q){if(q[1]===c&&ok(q[11]))s+=+q[3]||0;});VV('Vendite').slice(4).forEach(function(q){if(q[1]===c&&ok(q[14]))s-=+q[3]||0;});VV('Ordini').slice(4).forEach(function(q){if(q[4]===c&&ok(q[6])&&q[18]!==''&&q[20]!=='Sì')s-=+q[7]||0;});VV('Inventario').slice(4).forEach(function(q){if(q[1]===c&&ok(q[3]))s+=+q[12]||0;});return s;}
    if(tg){var tot=0;['XS','S','M','L','XL','XXL'].forEach(function(t,k){tg[8+k]=tg[2+k]+sum(t);tot+=tg[8+k];});r[14]=tot;}else r[14]=(+r[11]||0)+sum();});
  var mv=[];VV('Vendite').slice(4).forEach(function(r){if(r[7]==='Contanti'||r[7]==='PayPal')mv.push([r[0],r[7],r[6],'Vendita']);});VV('Quote').slice(4).forEach(function(r){if(r[6]==='Contanti'||r[6]==='PayPal')mv.push([r[0],r[6],r[5],'Quota']);});
  VV('Prima nota').slice(4).forEach(function(r){if(r[3]&&r[4])mv.push([r[0],r[3],r[4],'Prima nota entrata']);if(r[3]&&r[5])mv.push([r[0],r[3],-r[5],'Prima nota uscita']);});VV('Carichi').slice(4).forEach(function(r){if((r[8]==='Contanti'||r[8]==='PayPal')&&r[5])mv.push([r[0],r[8],-r[5],'Carico merce']);});
  VV('Ordini').slice(4).forEach(function(r){[[13,12,11,'Ordine acconto',1],[16,15,14,'Ordine saldo',1],[23,22,21,'Ordine rimborso',-1]].forEach(function(k){if((r[k[1]]==='Contanti'||r[k[1]]==='PayPal')&&r[k[2]])mv.push([r[k[0]],r[k[1]],k[4]*r[k[2]],k[3]]);});});
  VV('Movimenti').forEach(function(r,i){if(i>3){r.fill('');if(mv[i-4])mv[i-4].forEach(function(x,k){r[k]=x;});}});
  var sal=function(c,a){return mv.reduce(function(s,m){return m[1]===c&&(!a||m[0]<a)?s+m[2]:s;},DB.Riepilogo[c==='Contanti'?6:7][2]);};
  DB.Riepilogo[15][2]=sal('Contanti');DB.Riepilogo[16][2]=sal('PayPal');
  var u=null;VV('Chiusure').forEach(function(r,i){if(i<4)return;var f=new Date(r[0].getFullYear(),r[0].getMonth()+1,1);if(r[0]>new Date()){r[1]=r[5]=r[14]='';return;}r[1]=sal('Contanti',f);r[5]=sal('PayPal',f);r[3]=r[2]===''?'':r[2]-(r[12]===''?r[1]:r[12]);r[7]=r[6]===''?'':r[6]-(r[13]===''?r[5]:r[13]);r[14]=r[2]===''&&r[6]===''&&r[11]===''?'Aperto':r[2]===''||r[6]===''?'Manca un conteggio':(r[3]&&!r[4])||(r[7]&&!r[8])?'Spiega la differenza':!r[9]||!r[10]?'Mancano le firme':r[11]===''?'Pronto da chiudere':r[12]===''?'Fissa':'Chiuso';if(r[14]==='Chiuso')u=new Date(f-1);});
  DB.Chiusure[2][1]=u?new Date(u.getFullYear(),u.getMonth(),u.getDate()):new Date(2026,10,30);
  var ds=VV('Soci').slice(4).filter(function(r){return r[0]&&r[9]>0;}).sort(function(a,b){return b[9]-a[9];});
  VV('Da saldare').forEach(function(r,i){if(i<4)return;r.fill('');var s=ds[i-4];if(!s)return;var sl=VV('Solleciti').slice(4).filter(function(x){return x[2]===s[15];});r[0]=s[15];r[1]=s[0];r[2]=s[13];r[3]=s[9];r[5]=s[9];r[11]=sl.length?sl[sl.length-1][0]:'mai';r[12]=sl.length;r[13]='Ciao '+s[0]+', risultano '+s[9]+' € ancora da saldare.';});
}
function apice(x){return typeof x==='string'&&x[0]==="'"?x.slice(1):x;} // come fa Sheets
function Rng(n,r,c,h,w){h=h||1;w=w||1;if(r+h-1>DB[n].length||c+w-1>DB[n][0].length||h<1)throw new Error('Range fuori dal foglio '+n+' '+[r,c,h,w]);
 return {getValues:function(){ricalcola();return DB[n].slice(r-1,r-1+h).map(function(x){return x.slice(c-1,c-1+w);});},getValue:function(){return this.getValues()[0][0];},
 getFormulas:function(){return FO[n].slice(r-1,r-1+h).map(function(x){return x.slice(c-1,c-1+w);});},getFormula:function(){return FO[n][r-1][c-1];},
 setValues:function(v){if(v.length!==h||v[0].length!==w)throw new Error('Dimensioni sbagliate '+n+' '+[h,w]+' vs '+[v.length,v[0].length]);for(var i=0;i<h;i++)for(var j=0;j<w;j++){DB[n][r-1+i][c-1+j]=apice(v[i][j]);FO[n][r-1+i][c-1+j]='';}},setDataValidation:function(d){__g.CONVALIDA=[n,r,c,d];},setValue:function(x){DB[n][r-1][c-1]=apice(x);FO[n][r-1][c-1]='';},
 clearContent:function(){for(var i=0;i<h;i++)for(var j=0;j<w;j++){DB[n][r-1+i][c-1+j]='';FO[n][r-1+i][c-1+j]='';}},copyTo:function(d){d._f(FO[n][r-1][c-1]);},_f:function(f){FO[n][r-1][c-1]=f;}};}
var SpreadsheetApp={newDataValidation:function(){var l;return {requireValueInList:function(v){l=v;return this;},build:function(){return l;}};},openById:function(){return {getSheetByName:function(n){if(!DB[n])return null;return {getRange:function(r,c,h,w){return Rng(n,r,c,h,w);},getMaxRows:function(){return DB[n].length;},getMaxColumns:function(){return DB[n][0].length;},getLastColumn:function(){return DB[n][0].length;},getLastRow:function(){ricalcola();for(var i=DB[n].length;i>0;i--)if(DB[n][i-1].some(function(x){return x!=='';}))return i;return 0;},insertRowsAfter:function(a,k){for(var i=0;i<k;i++){DB[n].push(Array(DB[n][0].length).fill(''));FO[n].push(Array(DB[n][0].length).fill(''));}}};}};},flush:function(){},CopyPasteType:{PASTE_FORMULA:1}};
var CACHE={};var CacheService={getScriptCache:function(){return {get:function(k){return CACHE[k]||null;},put:function(k,v){CACHE[k]=v;},remove:function(k){delete CACHE[k];},getAll:function(ks){var o={};ks.forEach(function(k){if(CACHE[k])o[k]=CACHE[k];});return o;},putAll:function(o){for(var k in o)CACHE[k]=o[k];}};}};
var LockService={getScriptLock:function(){return {waitLock:function(){},releaseLock:function(){}};}};
var Utilities={getUuid:function(){return '3fa9c1d2-aaaa';},DigestAlgorithm:{},Charset:{},computeDigest:function(a,s){var h=7,o=[];for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;for(i=0;i<32;i++)o.push((h>>(i%24))&255);return o;},formatDate:function(d,t,f){var p=function(n){return ('0'+n).slice(-2);};return f.replace('dd',p(d.getDate())).replace('MM',p(d.getMonth()+1)).replace('yyyy',d.getFullYear()).replace('HH',p(d.getHours())).replace('mm',p(d.getMinutes()));},sleep:function(){},newBlob:function(h){__g.ULTIMO_HTML=h;return {getAs:function(){return {setName:function(){return this;}};}};}};
var Session={getScriptTimeZone:function(){return 'Europe/Rome';}};var ScriptApp={getService:function(){return {getUrl:function(){return 'https://esempio';}};}};
var DriveApp={getFolderById:function(){return {getName:function(){return 'cartella';},createFile:function(){return {getUrl:function(){return 'https://esempio/pdf';}};}};},getFileById:function(){throw new Error('no');}};
var HtmlService={},ContentService={},FOTO_154={},PAGINA_APP_154='',PAGINA_QR_154='';
