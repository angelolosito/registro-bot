// ponte tra le schermate e il server finto: lo legge schermate.js
const {chromium}=require('playwright'),fs=require('fs');
const S=__dirname+'/../sorgenti/';
const br=`<script>${fs.readFileSync('mock.js','utf8')}
${fs.readFileSync(S+'server.gs','utf8')}
VEND_CACHE154_=null;impostaPin('Rossi Capo','1111','111111');impostaPin('Bianchi Cassa','2222','111111');impostaPin('Verdi Banco','3333','111111');
var __f={};['ordini','gestione','dati','venditori','statoPin','impostaPin','registraVendita','registraCarico','registraQuota','registraKit','aggiungiSocio','annulla','modifica','ultime','nuovoOrdine','consegnaOrdini','correggiOrdine','rinominaSocio','salvaConteggio','chiudiMese','creaRendiconto','registraSollecito','contaMagazzino','movimentoCassa','approva','vetrina','nuovoAccesso','entra','cruscotto','saldoReale','salvaProdotto','salvaSocio','salvaRichiesta','richieste','cambiaRuolo','avvio','immagini','codiceResp'].forEach(function(n){__f[n]=eval(n);});
window.google={script:{get run(){var o,k,r={withSuccessHandler:function(f){o=f;return r;},withFailureHandler:function(f){k=f;return r;}};Object.keys(__f).forEach(function(n){r[n]=function(){var a=[].slice.call(arguments);setTimeout(function(){VEND_CACHE154_=NOMI_CACHE154_=SS_CACHE154_=null;CHIUSO_CACHE154_=undefined;var x;try{x=JSON.parse(JSON.stringify(__f[n].apply(null,a)));}catch(e){window.ERR=(window.ERR||[]).concat(n+': '+e.message);return k(e);}o(x);},30);};});return r;}}};
</script>`;
(async()=>{})();
