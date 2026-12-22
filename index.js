(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)');
var small=matchMedia('(max-width:700px)');
var touch=matchMedia('(pointer:coarse)');
var BORN=Date.parse('2005-02-25');
var MAIL=['poczta','mateusz-bieniek.xyz'].join('\u0040');
$('#maillink').href='mailto:'+MAIL;$('#mailtxt').textContent=MAIL;

/* ---------- settings ---------- */
var S={wp:'teal',crt:false,flat:false,snd:false};
try{Object.assign(S,JSON.parse(localStorage.getItem('r98')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('r98',JSON.stringify(S))}catch(e){}}

/* ---------- language: English is the source text, Polish is looked up by it ---------- */
var PL={
'System Properties':'Właściwości systemu','Task Manager — What I do':'Menedżer zadań — czym się zajmuję','Network Neighborhood':'Otoczenie sieciowe',
'Command Prompt':'Wiersz poleceń','Connecting to RADECZEK-NET':'Łączenie z RADECZEK-NET','Contact — Address Book':'Kontakt — książka adresowa',
'Recycle Bin':'Kosz','Notepad':'Notatnik','Display Properties':'Właściwości ekranu','Shut Down Radeczek 98':'Zamykanie systemu Radeczek 98',
'Error Deleting File':'Błąd podczas usuwania pliku',
'About me':'O mnie','What I do':'Czym się zajmuję','Network':'Sieć','Contact':'Kontakt','Display':'Ekran','Screen Saver':'Wygaszacz ekranu','Shut Down...':'Zamknij system...',
'Brewing your desktop...':'Parzenie pulpitu...',
'General':'Ogólne','Readme':'Czytaj to','Radeczek 98, Second Edition':'Radeczek 98, wydanie drugie','Build 2005.02':'Kompilacja 2005.02',
'Registered to:':'Zarejestrowano dla:','a.k.a. Radeczek':'znany jako Radeczek','Computer:':'Komputer:',
'IT by day, computer science student':'W dzień IT, do tego studia informatyczne','Homelab after hours':'Po godzinach homelab','Uptime:':'Czas pracy:','years':'lat',
"Hi! I'm Mateusz, known on the Internet as Radeczek.":'Cześć! Jestem Mateusz, w Internecie znany jako Radeczek.',
'I work in IT and study computer science. After hours I tinker with my homelab, networks, Linux, automation and AI.':'Pracuję w IT i studiuję informatykę. Po godzinach dłubię przy homelabie, sieciach, Linuksie, automatyzacji i AI.',
'It all started with hosting game servers, a bit of Python and writing websites in HTML. This one is hand-written too: no frameworks, no trackers.':'Zaczęło się od hostowania serwerów gier, odrobiny Pythona i pisania stron w HTML. Ta też jest napisana ręcznie: bez frameworków i bez trackerów.',
'Mateusz drinking coffee from a paper cup':'Mateusz pijący kawę z papierowego kubka','Cancel':'Anuluj',
'Image name':'Nazwa obrazu','Task':'Zadanie','Processes:':'Procesy:','CPU usage: ':'Użycie CPU: ','Sleep: low':'Sen: mało','CPU usage history graph':'Wykres historii użycia CPU',
'Networking':'Sieci','Automation':'Automatyzacja','Game servers':'Serwery gier','Computer science':'Informatyka','Coffee':'Kawa',
'Servers':'Serwery','Storage':'Dyski','HOMELAB workgroup — details classified':'Grupa robocza HOMELAB — szczegóły utajnione',
'Animated map of a home network: internet, firewall, switch, servers, storage, Wi-Fi and smart home':'Animowana mapa sieci domowej: internet, firewall, switch, serwery, dyski, Wi-Fi i smart home',
'Packets: ':'Pakiety: ','Link: up':'Łącze: aktywne','Coffee: flowing':'Kawa: płynie',
'Dialing 0-202122...':'Wybieranie numeru 0-202122...','Verifying user name and coffee level...':'Weryfikowanie nazwy użytkownika i poziomu kawy...',
'Negotiating handshake: bzzzt krrrrsh ding...':'Negocjowanie połączenia: bzzzt krrrrsz ding...','Logging on to RADECZEK-NET...':'Logowanie do RADECZEK-NET...',
'profile':'profil','5 object(s)':'Obiektów: 5','4 object(s)':'Obiektów: 4','Connected at 56 000 bps':'Połączono z szybkością 56 000 b/s','Empty Recycle Bin':'Opróżnij Kosz',
"Hi, I'm Mateusz, known on the Internet as Radeczek.\nI'm a teenager interested in computer science, mainly in managing and hosting game servers, simple programming in Python and writing websites in HTML.\n\n-- deleted: no longer a teenager. Everything else still true.":"Hi, I'm Mateusz, known on the Internet as Radeczek.\nI'm a teenager interested in computer science, mainly in managing and hosting game servers, simple programming in Python and writing websites in HTML.\n\n-- usunięto: już nie nastolatek. Cała reszta nadal aktualna.",
'/* A whole CSS framework, loaded from a CDN, to center one photo and one paragraph. Rest in peace. */':'/* Cały framework CSS ładowany z CDN, żeby wyśrodkować jedno zdjęcie i jeden akapit. Niech spoczywa w pokoju. */',
'// Five icons. One external script.\n// Replaced with a handful of hand-drawn pixels.':'// Pięć ikon. Jeden zewnętrzny skrypt.\n// Zastąpione garścią ręcznie rysowanych pikseli.',
'[binary data]\n\n723 616 bytes of coffee break.\nThe new one weighs 7 493 bytes and has a better background.':'[dane binarne]\n\n723 616 bajtów przerwy na kawę.\nNowy waży 7 493 bajty i ma lepsze tło.',
'Cannot delete old_bio.txt: nostalgia is currently in use by another program.':'Nie można usunąć old_bio.txt: nostalgia jest obecnie używana przez inny program.',
'Wallpaper:':'Tapeta:','Classic teal':'Klasyczny morski','Bathroom tiles':'Kafelki łazienkowe','Clouds':'Chmury','Blueprint':'Plan techniczny','Night shift':'Nocna zmiana',
'CRT monitor (scanlines)':'Monitor CRT (linie skanowania)','Flat title bars (95 style)':'Płaskie paski tytułu (styl 95)','Sounds':'Dźwięki',
'What do you want the computer to do?':'Co ma zrobić komputer?','Stand by (screensaver)':'Stan wstrzymania (wygaszacz)','Shut down':'Zamknij system','Restart':'Uruchom ponownie','Restart in unsafe mode':'Uruchom ponownie w trybie niebezpiecznym',
'Hide tip':'Ukryj podpowiedź','Coffee cup assistant, next tip':'Asystent kubek kawy, następna podpowiedź','Toggle sounds':'Przełącz dźwięki','Minimize':'Minimalizuj','Maximize':'Maksymalizuj','Close':'Zamknij','Command':'Polecenie',
'Hi! I am Mug. Double-click an icon to open it. On a phone, just tap.':'Cześć! Jestem Kubek. Kliknij dwukrotnie ikonę, żeby ją otworzyć. Na telefonie wystarczy dotknąć.',
'Windows can be dragged by the title bar. Stack them like it is 1998.':'Okna można przeciągać za pasek tytułu. Układaj je jak w 1998 roku.',
'Open the Command Prompt and type HELP. There are a few secrets in there.':'Otwórz Wiersz poleceń i wpisz HELP. Jest tam kilka sekretów.',
'Network Neighborhood shows the homelab. Sort of. The details are classified.':'Otoczenie sieciowe pokazuje homelab. Mniej więcej. Szczegóły są utajnione.',
'Check the Recycle Bin to see what the old website was made of.':'Zajrzyj do Kosza i zobacz, z czego była zrobiona stara strona.',
'Bored of teal? Start → Display lets you change the wallpaper and turn on a CRT.':'Znudził ci się morski? Start → Ekran pozwala zmienić tapetę i włączyć monitor CRT.',
'Leave me alone for 90 seconds and the screensaver kicks in.':'Zostaw mnie w spokoju na 90 sekund, a włączy się wygaszacz.',
'It looks like you are reading a personal website. Would you like some coffee with that?':'Wygląda na to, że czytasz stronę domową. Może kawy do tego?',
'Wolisz po polsku? Click the EN button next to the clock.':'Prefer English? Kliknij przycisk PL obok zegara.',
'A fatal exception 0xC0FFEE has occurred at 0028:HOMELAB in VXD COFFEE(01). The current mug will be terminated.':'Wystąpił wyjątek krytyczny 0xC0FFEE pod adresem 0028:HOMELAB w VXD COFFEE(01). Bieżący kubek zostanie zakończony.',
'* Press any key to refill the mug.':'* Naciśnij dowolny klawisz, aby dolać kawy.',
'* Press CTRL+ALT+DEL again to lose absolutely nothing, because this is a website.':'* Naciśnij ponownie CTRL+ALT+DEL, aby nie stracić absolutnie nic, bo to strona internetowa.',
'Press any key to continue _':'Naciśnij dowolny klawisz, aby kontynuować _',
'It is now safe to close this tab.':'Możesz teraz bezpiecznie zamknąć tę kartę.','Power on':'Włącz',
'Try: START NETWORK, TYPE ABOUT.TXT, PING HOMELAB, LANG PL':'Spróbuj: START NETWORK, TYPE ABOUT.TXT, PING HOMELAB, LANG EN',
'Mateusz Bieniek, a.k.a. Radeczek.\nI work in IT and study computer science.\nAfter hours: homelab, networks, Linux, automation, AI.':'Mateusz Bieniek, znany jako Radeczek.\nPracuję w IT i studiuję informatykę.\nPo godzinach: homelab, sieci, Linux, automatyzacja, AI.',
'(administrator, obviously)':'(administrator, rzecz jasna)',' Directory of ':' Katalog: ',
'       3 file(s), 9 dir(s), plenty of bytes free':'       Plików: 3, katalogów: 9, wolnych bajtów pod dostatkiem',
'       0 file(s)   Nothing to see here. No specifics on purpose.':'       Plików: 0   Nic tu nie ma. Celowo bez konkretów.',
'The system cannot find the path specified.':'System nie może odnaleźć określonej ścieżki.',
'Binary file. Run it instead: COFFEE':'Plik binarny. Lepiej go uruchom: COFFEE','File not found - ':'Nie znaleziono pliku - ',
'Usage: ':'Użycie: ','Or type: START CONTACT':'Albo wpisz: START CONTACT',
'Pinging {h} with 32 bytes of coffee:':'Badanie {h} z użyciem 32 bajtów kawy:','Reply from {h}: bytes=32 time={t}ms TTL=64':'Odpowiedź z {h}: bajtów=32 czas={t}ms TTL=64',
'Packets: Sent = 4, Received = 4, Lost = 0 (0% loss). As it should be.':'Pakiety: Wysłane = 4, Odebrane = 4, Utracone = 0 (0% straty). Tak ma być.',
'{a} years since last cold boot.':'{a} lat od ostatniego zimnego startu.',
'Radeczek 98 [Version 4.10.2005]':'Radeczek 98 [Wersja 4.10.2005]','Hand-written. No frameworks were harmed.':'Napisane ręcznie. Żaden framework nie ucierpiał.',
'Wake up, visitor...\nThe homelab has you.':'Obudź się, gościu...\nHomelab cię ma.','  Refilled. Productivity +10.':'  Dolane. Produktywność +10.',
'This is not that kind of terminal. Nice try though.':'To nie ten rodzaj terminala. Ale dobra próba.','This is not that kind of terminal. But fine:':'To nie ten rodzaj terminala. Ale niech będzie:',
"'{c}' is not recognized as an internal or external command.\nType HELP for the list.":"Nazwa '{c}' nie jest rozpoznawana jako polecenie wewnętrzne lub zewnętrzne.\nWpisz HELP, aby zobaczyć listę.",
'Type HELP and press Enter.':'Wpisz HELP i naciśnij Enter.','Language: English':'Język: polski'
};
var MENU_PL={File:'<u>P</u>lik',View:'<u>W</u>idok',Help:'Pomo<u>c</u>',Edit:'<u>E</u>dycja'};
if(S.lang!=='pl'&&S.lang!=='en')S.lang=/^pl/i.test(navigator.language||'')?'pl':'en';
function tr(s){return S.lang==='pl'&&Object.prototype.hasOwnProperty.call(PL,s)?PL[s]:s}
function lab(el,en){el.dataset.en=en;el.textContent=tr(en)}
var statics=[],sattrs=[],SKIP='#tiptxt,#procs,#cpuall,#pkc,#dialst,#notetxt,#msgtxt,#tout,#clock,#age,#mailtxt,#boot,#tps,#pcount,#langbtn,#tasks,.tb b,.menu,[data-en],script,style,noscript,defs';
function collect(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){
    var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(n.nodeValue);
    if(m[2]&&!n.parentElement.closest(SKIP))statics.push([n,m[1],m[2],m[3]]);
  }
  $$('[aria-label],[alt]').forEach(function(e){
    if(e.classList.contains('win')||e.id==='langbtn')return;
    var a=e.hasAttribute('alt')?'alt':'aria-label';sattrs.push([e,a,e.getAttribute(a)]);
  });
  $$('.menu span').forEach(function(s){s.dataset.m=s.textContent});
}
function applyLang(){
  document.documentElement.lang=S.lang;
  statics.forEach(function(s){s[0].nodeValue=s[1]+tr(s[2])+s[3]});
  sattrs.forEach(function(s){s[0].setAttribute(s[1],tr(s[2]))});
  $$('[data-en]').forEach(function(e){e.textContent=tr(e.dataset.en)});
  $$('.menu span').forEach(function(s){var k=s.dataset.m;s.innerHTML=S.lang==='pl'&&MENU_PL[k]?MENU_PL[k]:'<u>'+k.charAt(0)+'</u>'+k.slice(1)});
  for(var k in wins)renderTitle(k);
  $('#langbtn').textContent=S.lang.toUpperCase();
  $('#pkc').textContent=tr('Packets: ')+pkc;
  if($('#tiptxt').textContent)$('#tiptxt').textContent=tr(TIPS[ti]);
  if(curNote)$('#notetxt').textContent=tr(NOTES[curNote][1]);
  if(isOpen('tasks'))drawProcs();
}
function setLang(l){S.lang=l;save();applyLang()}


/* ---------- sound (synthesised, no files) ---------- */
var ac;
function tone(f,t,d,type,v){
  if(!S.snd)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    var o=ac.createOscillator(),g=ac.createGain(),at=ac.currentTime+(t||0);
    o.type=type||'square';o.frequency.value=f;
    g.gain.setValueAtTime(v||.04,at);g.gain.exponentialRampToValueAtTime(.0001,at+d);
    o.connect(g);g.connect(ac.destination);o.start(at);o.stop(at+d);
  }catch(e){}
}
var sfx={
  click:function(){tone(1200,0,.03)},
  open:function(){tone(660,0,.05);tone(880,.05,.06)},
  close:function(){tone(660,0,.05);tone(440,.05,.06)},
  err:function(){tone(180,0,.25,'sawtooth',.06)},
  chime:function(){[392,523,659,784,1047].forEach(function(f,i){tone(f,i*.14,.5,'triangle',.07)})},
  dial:function(){[941,1336,697,1209,852,1477,770].forEach(function(f,i){tone(f,i*.09,.07,'sine',.05)});tone(2100,.8,.5,'sine',.03);tone(1100,1.2,.4,'sawtooth',.02)}
};

/* ---------- window manager ---------- */
var desk=$('#desk'),tasks=$('#tasks'),zc=10,wins={},active=null;
function icon(n,s){return '<svg class="px" width="'+s+'" height="'+s+'" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
$$('.win').forEach(function(w,i){
  var id=w.dataset.id,tb=document.createElement('div');
  tb.className='tb';
  tb.innerHTML=icon(w.dataset.icon,16)+'<b></b><button class="out" data-a="min" aria-label="Minimize">_</button><button class="out bmax" data-a="max" aria-label="Maximize">□</button><button class="out" data-a="close" aria-label="Close">×</button>';
  $('b',tb).textContent=w.dataset.title;
  w.insertBefore(tb,w.firstChild);
  w.setAttribute('role','dialog');w.setAttribute('aria-label',w.dataset.title);
  wins[id]={el:w,tb:tb,task:null,title:w.dataset.title};
  w.addEventListener('pointerdown',function(){focus(id)},true);
  tb.addEventListener('click',function(e){
    var a=e.target.closest('button');if(!a)return;
    if(a.dataset.a==='close')close(id);
    if(a.dataset.a==='min')minimize(id);
    if(a.dataset.a==='max'){w.classList.toggle('max');sfx.click()}
  });
  tb.addEventListener('dblclick',function(e){if(!e.target.closest('button'))w.classList.toggle('max')});
  drag(w,tb);
});
function drag(w,tb){
  var sx,sy,ox,oy,on=false;
  tb.addEventListener('pointerdown',function(e){
    if(e.target.closest('button')||w.classList.contains('max')||small.matches)return;
    on=true;sx=e.clientX;sy=e.clientY;ox=w.offsetLeft;oy=w.offsetTop;tb.setPointerCapture(e.pointerId);
  });
  tb.addEventListener('pointermove',function(e){
    if(!on)return;
    var x=Math.max(-w.offsetWidth+60,Math.min(desk.clientWidth-60,ox+e.clientX-sx));
    var y=Math.max(0,Math.min(desk.clientHeight-22,oy+e.clientY-sy));
    w.style.setProperty('--x',x+'px');w.style.setProperty('--y',y+'px');
  });
  var end=function(){on=false};
  tb.addEventListener('pointerup',end);tb.addEventListener('pointercancel',end);
}
function focus(id){
  var W=wins[id];if(!W)return;
  if(active&&wins[active])wins[active].el.classList.remove('act');
  active=id;W.el.classList.add('act');W.el.style.zIndex=++zc;
  $$('button',tasks).forEach(function(b){b.classList.toggle('down',b.dataset.id===id)});
}
function isOpen(id){return !wins[id].el.hidden}
function open(id,quiet){
  var W=wins[id];if(!W)return;
  closeMenu();
  if(W.el.hidden){
    W.el.hidden=false;
    if(!calm.matches){W.el.classList.remove('pop');void W.el.offsetWidth;W.el.classList.add('pop')}
    W.task=document.createElement('button');W.task.className='out';W.task.dataset.id=id;
    W.task.innerHTML=icon(W.el.dataset.icon,16)+'<span></span>';
    W.task.onclick=function(){
      if(active===id&&!W.el.classList.contains('min'))minimize(id);
      else{W.el.classList.remove('min');focus(id)}
    };
    tasks.appendChild(W.task);renderTitle(id);
    if(!quiet)sfx.open();
    if(hooks[id]&&hooks[id].open)hooks[id].open();
  }
  W.el.classList.remove('min');focus(id);
}
function close(id){
  var W=wins[id];if(!W||W.el.hidden)return;
  W.el.hidden=true;W.el.classList.remove('max','min','act');
  if(W.task){W.task.remove();W.task=null}
  if(active===id)active=null;
  sfx.close();
  if(hooks[id]&&hooks[id].close)hooks[id].close();
  var top=null,tz=0;
  for(var k in wins){var e=wins[k].el;if(!e.hidden&&!e.classList.contains('min')&&+e.style.zIndex>tz){tz=+e.style.zIndex;top=k}}
  if(top)focus(top);
}
function minimize(id){
  wins[id].el.classList.add('min');wins[id].el.classList.remove('act');
  if(wins[id].task)wins[id].task.classList.remove('down');
  if(active===id)active=null;sfx.click();
}
function renderTitle(id){var W=wins[id],t=typeof W.title==='function'?W.title():tr(W.title);$('b',W.tb).textContent=t;W.el.setAttribute('aria-label',t);if(W.task)$('span',W.task).textContent=t}
function setTitle(id,t){wins[id].title=t;renderTitle(id)}
function msg(text,title){$('#msgtxt').textContent=tr(text);setTitle('msg',title||'Radeczek 98');open('msg',true);sfx.err()}
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-close]');if(c){close(c.closest('.win').dataset.id);return}
  var o=e.target.closest('[data-open]');if(o)launch(o.dataset.open);
});
var hooks={};

/* ---------- apps ---------- */
var APPS=[
  ['about','pc','About me'],['tasks','tasks','What I do'],['net','net','Network'],
  ['term','term','Command Prompt'],['contact','mail','Contact'],['disp','disp','Display'],['bin','bin','Recycle Bin']
];
function launch(id){
  if(id==='contact'&&!isOpen('contact')){dial();return}
  if(id==='saver'){startSaver();return}
  open(id);
}
var icons=$('#icons');
APPS.forEach(function(a){
  var b=document.createElement('button');b.className='ico';
  b.innerHTML=icon(a[1],32)+'<span></span>';lab($('span',b),a[2]);
  b.addEventListener('click',function(e){
    e.stopPropagation();
    $$('.ico').forEach(function(x){x.classList.toggle('sel',x===b)});
    if(touch.matches||small.matches||e.detail===0)launch(a[0]);else sfx.click();
  });
  b.addEventListener('dblclick',function(){launch(a[0])});
  icons.appendChild(b);
});
desk.addEventListener('click',function(e){if(e.target===desk||e.target===icons)$$('.ico').forEach(function(x){x.classList.remove('sel')})});

/* start menu */
var menu=$('#menu'),startBtn=$('#start');
APPS.concat([['saver','star','Screen Saver'],['shut','off','Shut Down...']]).forEach(function(a,i){
  var b=document.createElement('button');b.innerHTML=icon(a[1],24)+'<span></span>';lab($('span',b),a[2]);
  if(i===APPS.length+1)b.style.boxShadow='0 -1px var(--hi),0 -2px var(--lo)',b.style.marginTop='4px';
  b.onclick=function(){closeMenu();launch(a[0])};
  $('#mitems').appendChild(b);
});
function closeMenu(){menu.hidden=true;startBtn.classList.remove('down')}
startBtn.onclick=function(e){e.stopPropagation();menu.hidden=!menu.hidden;startBtn.classList.toggle('down',!menu.hidden);sfx.click();if(!menu.hidden)$('button',menu).focus()};
document.addEventListener('pointerdown',function(e){if(!menu.hidden&&!e.target.closest('#menu,#start'))closeMenu()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!menu.hidden)closeMenu();else if(active&&document.activeElement!==$('#tin'))close(active)}});

/* about: tabs + uptime */
$$('.tab').forEach(function(t){t.onclick=function(){
  $$('.tab').forEach(function(x){x.classList.toggle('on',x===t)});
  $$('[data-pane]').forEach(function(p){p.hidden=p.dataset.pane!==t.dataset.tab});sfx.click();
}});
var ageEl=$('#age');
function age(){return ((Date.now()-BORN)/31557600000)}
function tickAge(){ageEl.textContent=age().toFixed(calm.matches?2:8)}

/* task manager */
var PROCS=[['homelab.exe','HomeLab',12],['netstack.sys','Networking',9],['penguin.bin','Linux',8],['selfhost.srv','Self-hosting',7],
  ['automate.bat','Automation',6],['ai.dll','AI',11],['snake.py','Python',4],['www.htm','Web',3],['gamesrv.exe','Game servers',2],['studies.edu','Computer science',10],['coffee.exe','Coffee',27]];
var procsEl=$('#procs'),hist=Array.apply(null,Array(105)).map(function(_,i){return 60+Math.sin(i/6)*14+Math.random()*22}),gctx=$('#graph').getContext('2d'),ptimer;
$('#pcount').textContent=PROCS.length;
function drawProcs(){
  var raw=PROCS.map(function(p){return Math.max(1,p[2]+(Math.random()*8-4))}),sum=raw.reduce(function(a,b){return a+b},0);
  var load=72+Math.random()*27,rows=PROCS.map(function(p,i){return [p[0],tr(p[1]),Math.round(raw[i]/sum*load)]}).sort(function(a,b){return b[2]-a[2]});
  procsEl.innerHTML='';
  rows.forEach(function(r,i){var tr=document.createElement('tr');if(i===0)tr.className='hot';
    r.forEach(function(c,j){var td=document.createElement('td');td.textContent=j===2?('0'+c).slice(-2):c;if(j===2)td.className='n';tr.appendChild(td)});procsEl.appendChild(tr)});
  $('#cpuall').textContent=tr('CPU usage: ')+Math.round(load)+'%';
  hist.push(load);if(hist.length>106)hist.shift();
  gctx.fillStyle='#000';gctx.fillRect(0,0,210,35);gctx.fillStyle='#064d06';
  for(var x=0;x<210;x+=10)gctx.fillRect(x,0,1,35);for(var y=0;y<35;y+=7)gctx.fillRect(0,y,210,1);
  gctx.fillStyle='#33ff66';
  hist.forEach(function(v,i){var h=Math.round(v/100*32),p=Math.round((hist[i-1]||v)/100*32),t=Math.min(h,p);gctx.fillRect(210-(hist.length-i)*2,35-Math.max(h,p),2,Math.abs(h-p)+1);});
}
hooks.tasks={open:function(){drawProcs();clearInterval(ptimer);if(!calm.matches)ptimer=setInterval(drawProcs,900)},close:function(){clearInterval(ptimer)}};

/* network */
var pk=$('#pk'),pkc=0,ntimer,NS='http://www.w3.org/2000/svg',COL=['#000080','#c0392b','#0a8a0a','#b8860b'];
function packet(){
  var leg=2+Math.floor(Math.random()*4),up=Math.random()<.45,path=['p0','p1','p'+leg],c=COL[Math.floor(Math.random()*4)];
  if(up)path.reverse();
  var r=document.createElementNS(NS,'rect');r.setAttribute('width',6);r.setAttribute('height',6);r.setAttribute('x',-3);r.setAttribute('y',-3);r.setAttribute('fill',c);
  pk.appendChild(r);
  var i=0;(function hop(){
    if(i>=path.length||!isOpen('net')){r.remove();return}
    var p=$('#'+path[i]),len=p.getTotalLength(),t0=performance.now(),dur=len*5;
    (function step(now){
      var k=Math.min(1,(now-t0)/dur),pt=p.getPointAtLength((up?1-k:k)*len);
      r.setAttribute('transform','translate('+Math.round(pt.x)+' '+Math.round(pt.y)+')');
      if(k<1&&isOpen('net'))requestAnimationFrame(step);else{i++;hop()}
    })(t0);
  })();
  $('#pkc').textContent=tr('Packets: ')+(++pkc);
}
hooks.net={open:function(){clearInterval(ntimer);if(!calm.matches){packet();ntimer=setInterval(packet,650)}},close:function(){clearInterval(ntimer);pk.innerHTML=''}};

/* contact: dial-up first */
var dtimer;
function dial(){
  var steps=['Dialing 0-202122...','Verifying user name and coffee level...','Negotiating handshake: bzzzt krrrrsh ding...','Logging on to RADECZEK-NET...'].map(tr),i=0,bar=$('#dialbar'),st=$('#dialst');
  open('dial',true);sfx.dial();bar.style.width='0';st.textContent=steps[0];
  clearInterval(dtimer);
  if(calm.matches){close('dial');open('contact');return}
  dtimer=setInterval(function(){
    i++;bar.style.width=Math.min(100,i*8)+'%';st.textContent=steps[Math.min(3,Math.floor(i/3.4))];
    if(i>=13){clearInterval(dtimer);if(isOpen('dial')){close('dial');open('contact')}}
  },150);
}
hooks.dial={close:function(){clearInterval(dtimer)}};

/* recycle bin + notepad */
var NOTES={
  old:['old_bio.txt',"Hi, I'm Mateusz, known on the Internet as Radeczek.\nI'm a teenager interested in computer science, mainly in managing and hosting game servers, simple programming in Python and writing websites in HTML.\n\n-- deleted: no longer a teenager. Everything else still true."],
  pico:['pico.min.css','/* A whole CSS framework, loaded from a CDN, to center one photo and one paragraph. Rest in peace. */'],
  fa:['fontawesome.js','// Five icons. One external script.\n// Replaced with a handful of hand-drawn pixels.'],
  png:['avatar_723kB.png','[binary data]\n\n723 616 bytes of coffee break.\nThe new one weighs 7 493 bytes and has a better background.']
};
var curNote=null;
$$('[data-note]').forEach(function(b){b.onclick=function(){var n=NOTES[b.dataset.note];curNote=b.dataset.note;$('#notetxt').textContent=tr(n[1]);setTitle('note',function(){return n[0]+' — '+tr('Notepad')});open('note')}});
$('#empty').onclick=function(){msg('Cannot delete old_bio.txt: nostalgia is currently in use by another program.','Error Deleting File')};

/* display properties */
var WPS=[['teal','Classic teal'],['tiles','Bathroom tiles'],['sky','Clouds'],['blue','Blueprint'],['night','Night shift']];
function applyLook(){
  desk.className='wp-'+S.wp;$('#monprev').className='';$('#monprev').style.cssText='';
  var cs=getComputedStyle(desk);$('#monprev').style.background=S.wp==='teal'?'#008080':cs.background;
  $('#monprev').style.backgroundSize='auto';
  $('#crt').hidden=!S.crt;
  document.documentElement.style.setProperty('--tb',S.flat?'#000080':'linear-gradient(90deg,#000080,#1084d0)');
  document.documentElement.style.setProperty('--tbi',S.flat?'#808080':'linear-gradient(90deg,#808080,#b5b5b5)');
  $('#o-crt').checked=S.crt;$('#o-flat').checked=S.flat;$('#o-snd').checked=S.snd;
  $('#sndbtn').setAttribute('aria-pressed',S.snd);$('#sndbtn').style.opacity=S.snd?1:.35;
  $$('#wps input').forEach(function(r){r.checked=r.value===S.wp});
}
WPS.forEach(function(w){var l=document.createElement('label');l.className='opt';l.innerHTML='<input type="radio" name="wp"> <span></span>';
  $('input',l).value=w[0];lab($('span',l),w[1]);$('input',l).onchange=function(){S.wp=w[0];save();applyLook()};$('#wps').appendChild(l)});
$('#o-crt').onchange=function(){S.crt=this.checked;save();applyLook()};
$('#o-flat').onchange=function(){S.flat=this.checked;save();applyLook()};
function setSnd(v){S.snd=v;save();applyLook();if(v)sfx.chime()}
$('#o-snd').onchange=function(){setSnd(this.checked)};
$('#sndbtn').onclick=function(){setSnd(!S.snd)};

/* shut down */
$('#sdok').onclick=function(){
  var v=$('input[name=sd]:checked').value;close('shut');
  if(v==='saver')startSaver();
  if(v==='bsod')bsod();
  if(v==='reboot')boot();
  if(v==='off'){$('#off').hidden=false}
};
$('#pwr').onclick=function(){$('#off').hidden=true;boot()};
function bsod(){$('#bsod').hidden=false;sfx.err()}
function wake(e){
  if(!$('#bsod').hidden){$('#bsod').hidden=true;if(e)e.preventDefault()}
  if(!$('#saver').hidden)stopSaver();
}
$('#bsod').addEventListener('click',wake);

/* ---------- command prompt ---------- */
var tout=$('#tout'),tin=$('#tin'),term=$('#term'),cwd='C:\\',hst=[],hi=0;
function say(t,cls){var d=document.createElement('div');if(cls)d.className=cls;d.textContent=t;tout.appendChild(d);term.scrollTop=term.scrollHeight}
var ABOUT='Mateusz Bieniek, a.k.a. Radeczek.\nI work in IT and study computer science.\nAfter hours: homelab, networks, Linux, automation, AI.';
var FILES={'ABOUT.TXT':function(){return tr(ABOUT)},
  'CONTACT.TXT':function(){return 'GitHub     github.com/radeczekuwu\nInstagram  instagram.com/radeczekuwu\nSteam      steamcommunity.com/id/radeczekuwu\nE-mail     '+MAIL+'\n\n'+tr('Or type: START CONTACT')},
  'COFFEE.EXE':null};
var DIRS=['HOMELAB','NETWORKS','LINUX','SELFHOST','AUTOMATE','AI','PYTHON','WEB','GAMESRV'];
var CMD={
  help:function(){say('ABOUT    WHOAMI   DIR      CD       TYPE     START\nPING     UPTIME   VER      DATE     ECHO     COLOR\nCOFFEE   MATRIX   BSOD     SAVER    CLS      EXIT\nREBOOT   SHUTDOWN LANG','w');say(tr('Try: START NETWORK, TYPE ABOUT.TXT, PING HOMELAB, LANG PL'))},
  about:function(){say(tr(ABOUT),'w')},
  whoami:function(){say('radeczek-net\\mateusz  '+tr('(administrator, obviously)'),'w')},
  dir:function(){
    say(tr(' Directory of ')+cwd+'\n');
    if(cwd==='C:\\'){DIRS.forEach(function(d){say('<DIR>          '+d,'w')});Object.keys(FILES).forEach(function(f){say('       1 337  '+f,'w')});say(tr('       3 file(s), 9 dir(s), plenty of bytes free'))}
    else say('<DIR>          .\n<DIR>          ..\n'+tr('       0 file(s)   Nothing to see here. No specifics on purpose.'))
  },
  cd:function(a){
    var d=(a[0]||'').toUpperCase().replace(/\\/g,'');
    if(!d){say(cwd);return}
    if(d==='..'||d==='/'){cwd='C:\\'}else if(DIRS.indexOf(d)>-1){cwd='C:\\'+d}else{say(tr('The system cannot find the path specified.'));return}
    $('#tps').textContent=cwd+'>';
  },
  type:function(a){var f=(a[0]||'').toUpperCase();if(FILES[f])say(FILES[f](),'w');else if(f==='COFFEE.EXE')say(tr('Binary file. Run it instead: COFFEE'));else say(tr('File not found - ')+(a[0]||''))},
  start:function(a){var m={ABOUT:'about',TASKS:'tasks',NETWORK:'net',NET:'net',CONTACT:'contact',DISPLAY:'disp',BIN:'bin',SAVER:'saver',TASKMGR:'tasks'}[(a[0]||'').toUpperCase()];
    if(m)launch(m);else say(tr('Usage: ')+'START ABOUT | TASKS | NETWORK | CONTACT | DISPLAY | BIN | SAVER')},
  ping:function(a){
    var h=(a[0]||'homelab').toLowerCase(),n=0;say(tr('Pinging {h} with 32 bytes of coffee:').replace('{h}',h));
    tin.disabled=true;
    var t=setInterval(function(){
      say(tr('Reply from {h}: bytes=32 time={t}ms TTL=64').replace('{h}',h).replace('{t}',1+Math.floor(Math.random()*4)),'w');
      if(++n===4){clearInterval(t);say(tr('Packets: Sent = 4, Received = 4, Lost = 0 (0% loss). As it should be.'));tin.disabled=false;tin.focus()}
    },calm.matches?0:420);
  },
  uptime:function(){say(tr('{a} years since last cold boot.').replace('{a}',age().toFixed(8)),'w')},
  ver:function(){say(tr('Radeczek 98 [Version 4.10.2005]')+'\n'+tr('Hand-written. No frameworks were harmed.'),'w')},
  lang:function(a){var l=(a[0]||'').toLowerCase();if(l==='pl'||l==='en'){setLang(l);say(tr('Language: English'),'w')}else say(tr('Usage: ')+'LANG EN | PL')},
  date:function(){say(new Date().toString(),'w')},
  echo:function(a){say(a.join(' '),'w')},
  color:function(){term.classList.toggle('green')},
  matrix:function(){term.classList.add('green');say(tr('Wake up, visitor...\nThe homelab has you.'),'w')},
  coffee:function(){say('      ) )\n     ( (\n   .------.\n   |      |]\n   \\      /\n    `----\'\n'+tr('  Refilled. Productivity +10.'),'w');sfx.chime()},
  sudo:function(){say(tr('This is not that kind of terminal. Nice try though.'))},
  ls:function(){say(tr('This is not that kind of terminal. But fine:'));CMD.dir()},
  bsod:function(){bsod()},
  saver:function(){startSaver()},
  cls:function(){tout.innerHTML=''},
  exit:function(){close('term')},
  reboot:function(){boot()},
  shutdown:function(){open('shut')}
};
CMD.clear=CMD.cls;CMD.neofetch=CMD.ver;CMD['?']=CMD.help;CMD.cat=CMD.type;
$('#tform').addEventListener('submit',function(e){
  e.preventDefault();
  var line=tin.value.trim();tin.value='';say(cwd+'>'+line);
  if(!line)return;
  hst.push(line);hi=hst.length;
  var a=line.split(/\s+/),c=a.shift().toLowerCase();
  if(/^cd\.\.$/.test(c)){c='cd';a=['..']}
  if(CMD[c])CMD[c](a);else{say(tr("'{c}' is not recognized as an internal or external command.\nType HELP for the list.").replace('{c}',c));sfx.err()}
  say('');
});
tin.addEventListener('keydown',function(e){
  if(e.key==='ArrowUp'&&hi>0){tin.value=hst[--hi];e.preventDefault()}
  if(e.key==='ArrowDown'){tin.value=hst[++hi]||'';hi=Math.min(hi,hst.length);e.preventDefault()}
});
term.addEventListener('click',function(){if(!getSelection().toString())tin.focus({preventScroll:true})});
hooks.term={open:function(){if(!tout.childNodes.length){say(tr('Radeczek 98 [Version 4.10.2005]')+'\n(C) 2005-'+new Date().getFullYear()+' Mateusz Bieniek.\n\n'+tr('Type HELP and press Enter.')+'\n')}if(!touch.matches)setTimeout(function(){tin.focus({preventScroll:true})},60)}};

/* ---------- screensaver: starfield of pixels ---------- */
var saver=$('#saver'),sc=$('canvas',saver),sx=sc.getContext('2d'),stars=[],raf,idle;
function startSaver(){
  closeMenu();saver.hidden=false;
  var w=sc.width=Math.ceil(innerWidth/3),h=sc.height=Math.ceil(innerHeight/3);
  stars=[];for(var i=0;i<140;i++)stars.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()});
  var bx=20,by=20,vx=.35,vy=.25;
  cancelAnimationFrame(raf);
  (function f(){
    sx.fillStyle='#000';sx.fillRect(0,0,w,h);
    stars.forEach(function(s){
      s.z-=.006;if(s.z<=.02){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1}
      var px=w/2+s.x/s.z*w/2,py=h/2+s.y/s.z*h/2,sz=s.z<.3?2:1;
      sx.fillStyle=s.z<.5?'#fff':'#808080';sx.fillRect(px|0,py|0,sz,sz);
    });
    bx+=vx;by+=vy;if(bx<2||bx>w-92)vx=-vx;if(by<10||by>h-6)vy=-vy;
    sx.fillStyle='#ffd75e';sx.font='bold 14px Tahoma,sans-serif';sx.fillText('Radeczek98',bx|0,by|0);
    if(!saver.hidden&&!calm.matches)raf=requestAnimationFrame(f);
  })();
}
function stopSaver(){saver.hidden=true;cancelAnimationFrame(raf);poke()}
function poke(){clearTimeout(idle);if(!calm.matches)idle=setTimeout(function(){if($('#boot').hidden&&$('#off').hidden&&$('#bsod').hidden)startSaver()},90000)}
['pointerdown','keydown','pointermove','wheel'].forEach(function(ev){
  addEventListener(ev,function(e){
    if(!saver.hidden){if(ev==='pointermove'&&Math.abs(e.movementX)+Math.abs(e.movementY)<4)return;stopSaver();return}
    if(ev==='keydown'&&!$('#bsod').hidden){wake(e);return}
    poke();
  },true);
});

/* ---------- coffee cup assistant ---------- */
var TIPS=['Hi! I am Mug. Double-click an icon to open it. On a phone, just tap.','Windows can be dragged by the title bar. Stack them like it is 1998.','Open the Command Prompt and type HELP. There are a few secrets in there.',
  'Network Neighborhood shows the homelab. Sort of. The details are classified.','Check the Recycle Bin to see what the old website was made of.','Bored of teal? Start → Display lets you change the wallpaper and turn on a CRT.',
  'Leave me alone for 90 seconds and the screensaver kicks in.','It looks like you are reading a personal website. Would you like some coffee with that?','Wolisz po polsku? Click the EN button next to the clock.'],ti=0;
function tip(n){ti=(n+TIPS.length)%TIPS.length;$('#tiptxt').textContent=tr(TIPS[ti]);$('#tip').hidden=false}
$('#cup').onclick=function(){tip($('#tip').hidden?ti:ti+1);sfx.click()};
$('#tipx').onclick=function(){$('#tip').hidden=true};

/* ---------- clock ---------- */
function clock(){$('#clock').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}

/* ---------- boot ---------- */
var bootEl=$('#boot'),splash=$('#splash'),btimers=[];
function desktop(){
  btimers.forEach(clearTimeout);btimers=[];bootEl.hidden=true;splash.hidden=true;
  for(var k in wins)if(isOpen(k))close(k);
  open('about',true);tip(0);sfx.chime();poke();
}
function boot(){
  btimers.forEach(clearTimeout);btimers=[];closeMenu();
  if(calm.matches){desktop();return}
  var L=['<b>RADECZEK BIOS v2.1</b>, an Energy Drink Ally','Copyright (C) 2005, Mateusz Bieniek','','Main processor : Brain(TM) running on caffeine',
    'Memory test    : <i>65536K OK</i>','','Detecting homelab ........ <i>found</i>','Detecting network ........ <i>link up</i>','Detecting AI ............. <i>probably</i>','Detecting coffee ......... <i>refilling</i>','','Booting from C:\\RADECZEK98 ...'];
  bootEl.innerHTML='';bootEl.hidden=false;splash.hidden=true;
  L.forEach(function(l,i){btimers.push(setTimeout(function(){bootEl.insertAdjacentHTML('beforeend',l+'\n');tone(900,0,.02)},180*i))});
  bootEl.insertAdjacentHTML('beforeend','');
  btimers.push(setTimeout(function(){bootEl.hidden=true;splash.hidden=false},180*L.length+350));
  btimers.push(setTimeout(desktop,180*L.length+2000));
}
[bootEl,splash].forEach(function(el){el.addEventListener('click',desktop)});
addEventListener('keydown',function(){if(!bootEl.hidden||!splash.hidden)desktop()});

/* ---------- go ---------- */
collect();applyLang();applyLook();clock();tickAge();
$('#langbtn').onclick=function(){setLang(S.lang==='pl'?'en':'pl');sfx.click()};
setInterval(clock,5000);
setInterval(function(){if(isOpen('about')&&!calm.matches)tickAge()},100);
var seen=false;try{seen=sessionStorage.getItem('r98boot');sessionStorage.setItem('r98boot','1')}catch(e){}
if(seen)desktop();else boot();
})();
