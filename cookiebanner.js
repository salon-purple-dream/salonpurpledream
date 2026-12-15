/* Cookiebanner Salon Purple Dream. Bewaart de keuze in de browser en zet Google Analytics en de Meta Pixel alleen aan na "Prima". */
(function(){
  function keuze(){try{return localStorage.getItem('pd_cookies');}catch(e){return null;}}
  function bewaar(k){try{localStorage.setItem('pd_cookies',k);}catch(e){}}
  function toon(){
    if(document.getElementById('pd-cookies'))return;
    var css=document.createElement('style');
    css.textContent='#pd-cookies{position:fixed;left:16px;right:16px;bottom:16px;max-width:520px;margin:0 auto;background:#fefbf4;color:#3d2547;border:1px solid #dacee6;border-radius:14px;box-shadow:0 10px 30px rgba(61,37,71,.18);padding:18px 20px;font-family:"Jost","Avenir Next",Arial,sans-serif;font-size:15px;line-height:1.5;z-index:9999}#pd-cookies p{margin:0 0 14px}#pd-cookies a{color:#7f649d}#pd-cookies .knoppen{display:flex;gap:10px;flex-wrap:wrap}#pd-cookies button{font:inherit;cursor:pointer;border-radius:999px;padding:9px 20px;border:1px solid #3d2547}#pd-cookies .ja{background:#3d2547;color:#fff}#pd-cookies .nee{background:transparent;color:#3d2547}';
    document.head.appendChild(css);
    var d=document.createElement('div');d.id='pd-cookies';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookies');
    d.innerHTML='<p>Mag ik bijhouden hoe mijn website wordt bezocht? Dan zie ik wat je fijn vindt om te lezen, en kan ik je op Instagram en Facebook laten zien wat bij je past. Ik gebruik hiervoor Google Analytics en de Meta Pixel. <a href="/privacy">Lees meer</a></p><div class="knoppen"><button class="ja" type="button">Prima</button><button class="nee" type="button">Liever niet</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ja').onclick=function(){bewaar('ja');if(window.gtag)gtag('consent','update',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});if(window.fbq)fbq('consent','grant');d.remove();};
    d.querySelector('.nee').onclick=function(){bewaar('nee');if(window.gtag)gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});if(window.fbq)fbq('consent','revoke');d.remove();};
  }
  window.pdCookieInstellingen=function(){var b=document.getElementById('pd-cookies');if(b)b.remove();toon();};
  if(!keuze()){if(document.body)toon();else document.addEventListener('DOMContentLoaded',toon);}
})();

/* Metingen Salon Purple Dream (29 november 2026). Telt kliks op boeken, WhatsApp, cadeaubon en betalen, en de Rustcheck en formulieren. Alleen als Google Analytics er is; zonder toestemming stuurt Google geen cookies mee. */
(function(){
  function stuur(naam,extra){
    var d=extra||{};d.pagina=location.pathname;
    try{if(window.gtag)gtag('event',naam,d);}catch(e){}
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    var h=a.getAttribute('href')||'',t=(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,60);
    if(/salonround\.com|\/a\/bookings/i.test(h)){
      if(/gift|cadeau|voucher/i.test(h))stuur('cadeaubon_klik',{knop:t});else stuur('boeken_klik',{knop:t});
    }
    else if(/whatsapp\.com\/channel/i.test(h))stuur('whatsapp_kanaal_klik',{knop:t});
    else if(/wa\.me|api\.whatsapp\.com/i.test(h))stuur('whatsapp_klik',{knop:t});
    else if(/buy\.stripe\.com/i.test(h))stuur('betalen_klik',{knop:t});
    else if(/cadeaubon/i.test(h)&&!/cadeaubon(\.html)?$/.test(location.pathname))stuur('cadeaubon_klik',{knop:t});
  },true);
  document.addEventListener('submit',function(e){
    var f=e.target;if(!f||!f.tagName||f.tagName!=='FORM')return;
    if(f.id==='rcform')stuur('rustcheck_mail');
    else if(f.id==='contactform')stuur('contact_formulier');
    else if(f.classList.contains('welkomform'))stuur('welkom_aanmelding');
    else if(f.classList.contains('nbform'))stuur(f.name==='winterglow'?'winterglow_interesse':'nieuwsbrief_aanmelding');
  },true);
  /* Rustcheck: tellen wanneer iemand haar uitkomst ziet (het mailblok onder de uitkomst wordt dan zichtbaar) */
  function haakRustcheck(){
    var blok=document.getElementById('rcmailblok');if(!blok||!window.MutationObserver)return;
    var geteld=false;
    new MutationObserver(function(){
      if(blok.hidden){geteld=false;return;}
      if(geteld)return;geteld=true;
      var f=document.getElementById('rcform'),b=f&&f.querySelector('[name="behandeling"]');
      stuur('rustcheck_uitslag',{behandeling:b?b.value:''});
    }).observe(blok,{attributes:true,attributeFilter:['hidden']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',haakRustcheck);else haakRustcheck();
  /* Nieuwsbalk bovenaan elke pagina (15 december 2026). Eén bericht per periode; na de einddatum verdwijnt de balk vanzelf. Nieuw bericht: voeg een regel toe aan BERICHTEN. */
  var BERICHTEN=[
    {tot:'2026-12-25',tekst:'Nog een cadeau voor de kerst? Geef rust met een cadeaubon, ook digitaal.',link:'/cadeaubon',knop:'Bekijk de cadeaubon'}
  ];
  function nieuwsbalk(){
    if(document.getElementById('pd-nieuws'))return;
    var nu=new Date(),b=null;
    for(var i=0;i<BERICHTEN.length;i++){if(nu<new Date(BERICHTEN[i].tot+'T00:00:00')){b=BERICHTEN[i];break;}}
    if(!b)return;
    var pad=location.pathname.replace(/\.html$/,'').replace(/\/$/,'');
    if(pad===b.link)return;
    var css=document.createElement('style');
    css.textContent='#pd-nieuws{background:#3d2547;color:#fefbf4;text-align:center;padding:9px 16px;font-family:"Jost","Avenir Next",Arial,sans-serif;font-size:14px;line-height:1.45;border-bottom:1px solid rgba(184,151,90,.6)}#pd-nieuws a{color:#e2c98f;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;margin-left:6px}#pd-nieuws a:hover{color:#fefbf4}';
    document.head.appendChild(css);
    var d=document.createElement('div');d.id='pd-nieuws';d.setAttribute('role','note');
    d.innerHTML='<span>'+b.tekst+'</span><a href="'+b.link+'">'+b.knop+'</a>';
    document.body.insertBefore(d,document.body.firstChild);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nieuwsbalk);else nieuwsbalk();
})();
