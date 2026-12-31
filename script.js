
const el=id=>document.getElementById(id),app=el('app'),box=el('box'),num=n=>n.toLocaleString('pl-PL'),zl=n=>num(n)+' zł',pick=a=>a[Math.floor(Math.random()*a.length)],T=['🏎️ Motoryzacja','🎮 Gaming','📸 Lifestyle','💪 Fitness','😂 Humor','✈️ Podróże'],P=['TikTok','YouTube','Instagram'],G=[['Mikrofon',250,.15],['Lampy LED',500,.2],['Telefon',2800,.35],['Kamera',6500,.5],['Komputer',12000,.65],['Studio',45000,1],['Zegarek',3500,0],['BMW F30 330i',55000,0],['BMW M4',280000,0],['Penthouse',900000,0],['Willa',2500000,0]],F=['Krótki film','Duża produkcja','Live'],key='viralLife3';
let s,tab=0,ok=true;
try{s=JSON.parse(localStorage.getItem(key)||localStorage.getItem("viralLifeFix2"))}catch(e){ok=false}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch(e){ok=false}}
function esc(v){return v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function btn(t,a,d=false,c=''){return '<button class="'+c+'" onclick="'+a+'" '+(d?'disabled':'')+'>'+t+'</button>'}
function options(a,i){return a.map((v,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+v+'</option>').join('')}
function pop(t,m){box.innerHTML='<h2>'+t+'</h2>'+m+btn('Dalej','box.close()',false,'cta');box.showModal()}
function intro(){el('day').textContent='SYMULATOR TWÓRCY';app.innerHTML=`<article><p>18 LAT • PIERWSZY SEZON</p><h1>50 000 fanów<br>w 30 dni.</h1><p>Masz 18 lat. Zaczynasz z telefonem, 300 zł i 20 fanami. Po wyzwaniu grasz dalej bez limitu.</p></article><section><h2>Stwórz swój kanał</h2><label>Pseudonim<input id="nick" maxlength="20" value="Kacper"></label><label>Specjalizacja · +30% zasięgu<select id="niche">${options(T,0)}</select></label><button class="cta" onclick="begin()">Rozpocznij karierę →</button></section>`}
function begin(){let n=+el('niche').value;s={name:el('nick').value.trim()||'Creator',n,d:1,f:20,e:100,m:300,r:80,v:0,earn:0,h:[20],trend:n,items:[],used:[],skill:0,editor:false,net:[0,0,0],log:[],jobs:0,aw:[],count:0};init();go(0)}
function go(i){tab=i;draw();scrollTo(0,0)}
function quality(){return 1+s.skill+s.items.reduce((v,i)=>v+G[i][2],0)}
function draw(){save();el('day').textContent=age()+' lat · Dzień '+s.d;app.innerHTML=`<article><div class="row">@${esc(s.name)}<span>${T[s.n]}</span></div><h1>${num(s.f)}</h1>obserwujących · <strong>+${num(s.f-s.h.at(-1))} dziś</strong><progress max="50000" value="${s.f}"></progress><div class="row"><strong>${zl(s.m)}</strong><span>⚡ ${s.e}</span><span>❤ ${s.r}%</span></div></article><nav class="main">${['Studio','Oferty'+(s.o?' •':''),'Sklep','Profil','Ranking','Zapisy'].map((t,i)=>btn(t,'go('+i+')',false,i===tab?'on':'')).join('')}</nav>${[studio,offers,shop,profile,ranks,saves][tab]()}${btn('🌙 Zakończ dzień','next()')}<center><small>${ok?'Automatyczny zapis w przeglądarce':'Zapis niedostępny w tym podglądzie'}</small></center>`;if(tab===0)previewBonus()}
function studio(){return `<section><h2>🔥 ${T[s.trend]} · +60%</h2>${s.o?.active?'Kampania do dnia '+s.o.end+' · '+T[s.o.t]:''}<label>Temat<select id="topic" onchange="previewBonus()">${options(T,s.o?.active?s.o.t:s.trend)}</select></label><label>Platforma<select id="plat" onchange="formats()">${options(['TikTok · więcej virali','YouTube · większe zarobki','Instagram · więcej fanów'],s.plat||0)}</select></label><label>Format<select id="form" onchange="check()">${options(types(s.plat||0).map((v,i)=>v+' · '+cost(i)+' ⚡'),0)}</select></label>${extras()}<input id="title" placeholder="Tytuł filmu (opcjonalnie)" maxlength="65"><button id="pub" class="cta" onclick="post()" ${s.e<cost(0)?'disabled':''}>${s.e<cost(0)?'Za mało energii':'Opublikuj'}</button><small>Produkcja daje podwójny zasięg, live przynosi napiwki. Zmieniaj temat, bo powtórki tego samego dnia obniżają zasięg.</small></section><div class="grid">${['💬 Fani · −15 ⚡<br><small>+8 reputacji</small>','🎬 Nauka · −20 ⚡<br><small>+3% zasięgu na stałe</small>','💼 Praca · −40 ⚡<br><small>+150 zł</small>','☕ Kawa · 35 zł<br><small>+25 energii</small>'].map((t,i)=>btn(t,'act('+i+')',s.used.includes(i)||s.e<[15,20,40,0][i]||(i===3&&(s.m<35||s.e===100)))).join('')}</div>`}
function cost(i){return [30,65,45][i]-(s.editor?10:0)}
function check(){let b=el('pub');b.disabled=s.e<cost(+el("form").value)||+el("ad").value>s.m;b.textContent=b.disabled?'Brakuje energii lub pieniędzy':'Opublikuj'}
function act(i){s.used.push(i);s.e=Math.min(100,s.e-[15,20,40,-25][i]);if(i===0)s.r=Math.min(100,s.r+8);if(i===1)s.skill+=.03;if(i===2)s.m+=150;if(i===3)s.m-=35;draw()}
function offer(){if(!s.o&&s.f>=500)s.o={brand:pick(['Volt','Pixel Gear','DriveMax','FitFuel']),t:pick([s.n,s.trend]),pay:Math.round((150+s.f**.79)*(.5+s.r/100)),end:s.d+2}}
function post(){
let i=+el('form').value,t=+el('topic').value,p=+el('plat').value;if(s.e<cost(i)||s.m<+el("ad").value)return;s.e-=cost(i);s.plat=p;
let boost=bonus(t), ad=+el("ad").value;if(ad>s.m)return;s.m-=ad;let viral=Math.random()<(p===0?.14:.075),v=Math.round((1250+Math.pow(s.net[p]+s.f*.18,.78)*3.3)*quality()*boost*[1,2.1,.8][i]*(t===s.n?1.3:1)*(t===s.trend?1.6:1)*(.5+s.r/180)*(.55+Math.random())*(viral?4:1)/(1+.75*s.log.filter(x=>x.d===s.d&&x.t===t).length)+ad*18),g=Math.round(v*(.017+Math.random()*.016)*(p===2?1.35:1)),m=Math.round(v*[.0018,.0075,.003][p]*(i+1)+(i===2?Math.sqrt(v):0)),msg='';
if(s.o?.active&&s.o.t===t){m+=s.o.pay;msg='🤝 Kampania ukończona! ';s.jobs++;s.o=null;s.r=Math.max(10,s.r-3)}
if(i===2)s.r=Math.min(100,s.r+4);
s.f+=g;s.net[p]+=g;s.v+=v;s.count++;
for(let a of [100,1000,10000,50000,100000,1000000,10000000])if(s.f>=a&&!s.aw.includes(a)){s.aw.push(a);m+=Math.round(Math.sqrt(a)*15);msg+='🏆 '+num(a)+' fanów! '}
s.m+=m;s.earn+=m;s.log.unshift({t,d:s.d,title:el('title').value.trim()||types(p)[i]+' · '+T[t],p,v,g,base:v,delta:v,viral,likes:Math.round(v*.064),id:s.count,asset:selected(),i});offer();draw();pop(viral?'🔥 Viral!':'Opublikowano','<p>'+esc(s.log[0].title)+'</p><h2>'+num(v)+' wyświetleń</h2><strong>+'+num(g)+' fanów · +'+zl(m)+'</strong><p>'+msg+'</p>')}
function offers(){let o=s.o;return '<section><h2>Kampanie · '+s.jobs+' ukończonych</h2>'+(o?'<b>'+o.brand+' · '+zl(o.pay)+'</b><p>'+T[o.t]+' · do końca dnia '+o.end+'</p>'+(o.active?'Publikacja na ten temat automatycznie rozliczy umowę. Spóźnienie kosztuje 15 reputacji.'+btn('Nagraj','go(0)'):'Po przyjęciu masz trzy dni, wliczając dzisiaj. Reklama kosztuje 3 reputacji.'+btn('Przyjmij','s.o.active=true;s.o.end=s.d+2;draw()',false,'cta')+btn('Negocjuj +35%','deal()',o.neg)+'<small>Szansa '+Math.round(30+s.r*.45)+'%. Przy porażce oferta przepada.</small>'+btn('Odrzuć','s.o=null;draw()')):'Pierwsze marki odzywają się od 500 fanów. Nowe oferty pojawiają się po publikacji lub następnego dnia.')+'</section>'}
function deal(){if(Math.random()<.3+s.r*.0045){s.o.neg=true;s.o.pay=Math.round(s.o.pay*1.35)}else{s.o=null;pop('Odmowa','<p>Marka wycofała ofertę.</p>')}draw()}
function stats(){let h=s.h.slice(-29).concat(s.f);return '<section><h2>Rozwój kanału</h2><svg viewBox="0 0 300 90" preserveAspectRatio="none"><polyline stroke="#bbff68" stroke-width="3" fill="none" points="'+h.map((v,i)=>[300*i/(h.length-1),85-80*(v-h[0])/Math.max(1,s.f-h[0])].join(',')).join(' ')+'"/></svg><p>'+num(s.v)+' wyświetleń · '+s.count+' publikacji<br>Przychód z premiami '+zl(s.earn)+'</p>'+P.map((p,i)=>p+' · '+num(s.net[i])).join('<br>')+'<p>🏆 '+(s.aw.map(num).join(' · ')||'Pierwszy cel — 100 fanów')+'</p><h2>Ostatnie publikacje</h2>'+s.log.slice(0,5).map(x=>'<hr>'+esc(x.title)+'<br><small>'+P[x.p]+' · Dzień '+x.d+' · ▶ '+num(x.v)+' · +'+num(x.g)+' fanów</small>').join('')+'</section>'+btn('Nowa kariera','resetGame()')}
function resetGame(){pop('Nowa gra zastąpi autozapis. Masz kopię w slocie?',btn('Tak, zacznij od nowa','box.close();intro()'))}
function next(){s.h.push(s.f);s.d++;evolve();s.used=[];s.e=100;s.trend=Math.floor(Math.random()*6);let msg=(s.d%365===1?'Urodziny! Masz teraz '+age()+' lat. ':'')+(s.passive?'Dochód z wynajmu '+zl(s.passive)+'. ':'');
if(s.editor){if(s.m>=300)s.m-=300;else{s.editor=false;msg+='Montażysta odszedł. '}}
if(s.o&&s.d>s.o.end){if(s.o.active){s.r=Math.max(10,s.r-15);msg+='Termin minął. −15 reputacji. '}s.o=null}offer();
if(s.d!==31&&Math.random()<.22){if(Math.random()<.5){s.e=80;msg+='Krótka noc. −20 energii.'}else{s.m+=250;s.earn+=250;msg+='Widz przesłał Ci 250 zł!'}}
go(0);if(s.d===31)pop(s.f>=50000?'🏆 Wygrana!':'Koniec wyzwania','<p>'+num(s.f)+' fanów w 30 dni · '+zl(s.earn)+' przychodu. '+msg+' Możesz grać dalej.</p>');else if(msg)pop('Dzień '+s.d,'<p>'+msg+'</p>')}
G.push(['Golf IV',7500,0],['Audi A5',39000,0],['Porsche 911 GT3 RS',1450000,0],['Pagani Zonda R',12000000,0],['Kawalerka',180000,0],['Loft w centrum',480000,0],['Rezydencja nad morzem',7500000,0])
const cars=[11,12,7,8,13,14],homes=[15,16,9,10,17],groups=[[0,1,2,3,4,5,6],cars,homes],pct=i=>cars.includes(i)?[12,21,30,52,80,120][cars.indexOf(i)]:[10,20,35,55,90][homes.indexOf(i)],rent=i=>Math.round(G[i][1]/2000),age=()=>18+Math.floor((s.d-1)/365),types=p=>p===2?['Post','Rolka premium','Live']:p===1?['Short','Odcinek','Live']:F;
let channel=0,mode=0,category=0,board=0,limit=12;
function init(){
 s.rivals??='LunaSky NeoDrive KajaVlog BartekPro VeloFox OlaFit MikoPlay MiraWave AdiMoto ZuzkaGo RikoTV Xandra MaxFrame PixelWojtek ToJaLena LeoClip NikaSun TurboJan AdaLive CubeX'.split(' ').map((name,i)=>({name,v:[0,1,2,3].map(j=>Math.round((j===3?800:80)*2.02**((i*7+j*3)%20)))}))
 s.log.forEach((x,i)=>{x.id??=s.count-i;x.likes??=Math.round(x.v*.06);x.base??=x.v;x.delta??=(x.d===s.d?x.v:0)})
 channel=s.plat||0;mode=category=board=0;limit=12
}
function evolve(){
 s.passive=s.items.filter(i=>homes.includes(i)).reduce((a,i)=>a+rent(i),0)
 s.m+=s.passive;s.earn+=s.passive
 for(let x of s.log){
 let days=s.d-x.d;x.delta=0;if(days>6)break
 let v=Math.floor(x.base*(x.viral?.45:.15)*Math.random()/days),g=Math.round(v*.012)
 x.delta=v;x.v+=v;x.likes+=Math.round(v*.05);x.g+=g;s.v+=v;s.f+=g;s.net[x.p]+=g
 }
 for(let r of s.rivals)r.v=r.v.map(v=>v+Math.round(Math.sqrt(v)*Math.random()*1.8))
}
function selected(){return ['car','home'].map(id=>+el(id).value).filter(i=>i>=0)}
function bonus(t){return 1+selected().reduce((a,i)=>a+pct(i)*(cars.includes(i)&&t!==0?.4:1),0)/100}
function previewBonus(){el('bonus').textContent='Premia za plan zdjęciowy +'+Math.round((bonus(+el('topic').value)-1)*100)+'%';check()}
function formats(){el('form').innerHTML=options(types(+el('plat').value).map((v,i)=>v+' · '+cost(i)+' ⚡'),+el('form').value);check()}
function extras(){return [cars,homes].map((a,j)=>{
let owned=a.filter(i=>s.items.includes(i)).reverse()
return '<label>'+['Auto w kadrze','Miejsce nagrania'][j]+'<select onchange="previewBonus()" id="'+['car','home'][j]+'">'+owned.map(i=>'<option value="'+i+'">'+G[i][0]+'</option>').join('')+'<option value="-1">'+(j?'Pokój rodzinny':'Bez auta')+'</option></select></label>'}).join('')+'<strong id="bonus"></strong><label>Promowanie<select id="ad" onchange="check()"><option value="0">Organicznie</option><option value="100">100 zł · +1 800 odsłon</option><option value="1000">1 000 zł · +18 000 odsłon</option></select></label>'}
function tabs(a,v,k){return '<nav>'+a.map((x,i)=>btn(x,k+'='+i+';limit=12;draw()',false,v===i?'on':'')).join('')+'</nav>'}
function shop(){return '<section>'+tabs(['Sprzęt','Garaż','Domy'],category,'category')+'<p>'+['Sprzęt wzmacnia każdy materiał. Zegarek dodaje 5 reputacji.','Wybierz auto w studiu. Poza motoryzacją działa 40% premii.','Każda nieruchomość zarabia na wynajmie. W studiu wybierz jedną na plan zdjęciowy.'][category]+'</p>'+(category?'':btn(s.editor?'Zwolnij montażystę':'Montażysta · 300 zł/dzień','if(!s.editor)s.m-=300;s.editor=!s.editor;draw()',!s.editor&&s.m<300)+'<small>Oszczędzasz 10 energii na film.</small>')+groups[category].map(i=>{
let [n,m,q]=G[i],owned=s.items.includes(i)
return '<hr><div class="row"><b>'+n+'</b><strong>+'+(category?pct(i)+'%':q?Math.round(q*100)+'%':'5 ❤')+'</strong></div>'+(category===2?'<small>Wynajem +'+zl(rent(i))+'/dzień</small>':'')+(owned?btn('Sprzedaj · '+zl(Math.round(m*.75)),'sell('+i+')'):btn('Kup · '+zl(m),'buy('+i+')',s.m<m))}).join('')+'</section>'}
function buy(i){if(s.m<G[i][1]||s.items.includes(i))return;s.m-=G[i][1];s.items.push(i);if(i===6)s.r=Math.min(100,s.r+5);draw()}
function sell(i){if(!s.items.includes(i)||!confirm('Sprzedać '+G[i][0]+' za 75% ceny?'))return;s.m+=Math.round(G[i][1]*.75);s.items.splice(s.items.indexOf(i),1);draw()}
function worth(){return s.m+s.items.reduce((a,i)=>a+Math.round(G[i][1]*.75),0)}
function ranks(){
let a=s.rivals.concat({name:s.name,v:[...s.net,worth()],me:true}).sort((x,y)=>y.v[board]-x.v[board]),pos=a.findIndex(x=>x.me)+1
return '<section>'+tabs([...P,'Majątek'],board,'board')+'<p>Fikcyjna liga twórców · <strong>Twoje miejsce #'+pos+'</strong></p><small>'+['Obserwujący','Subskrybenci','Obserwujący','Gotówka + wartość odsprzedaży zakupów'][board]+'</small>'+a.map((r,i)=>'<div class="row rank '+(r.me?'mine':'')+'"><span>'+(['🥇','🥈','🥉'][i]||i+1+'.')+' @'+esc(r.name)+'</span><b>'+(board===3?zl:num)(r.v[board])+'</b></div>').join('')+'</section>'}
const logos=['<path d="M17 3v18a5 5 0 1 1-5-5M17 3q1 8 10 8" stroke="white" fill="none" stroke-width="5" style="filter:drop-shadow(-2px -1px cyan) drop-shadow(2px 1px #ff2550)"/>','<rect y="5" width="32" height="22" rx="7" fill="#ff0033"/><path d="M13 10L23 16L13 22Z" fill="white"/>','<rect width="32" height="32" rx="9" fill="#e33688"/><g stroke="white" stroke-width="2.4" fill="none"><rect x="5" y="5" width="22" height="22" rx="7"/><circle cx="16" cy="16" r="5"/></g><circle cx="23" cy="9" r="1.6" fill="white"/>'].map((l,i)=>'<svg class="logo" viewBox="0 0 32 32">'+l+'</svg>'+P[i])
function profile(){
 let a=s.log.filter(x=>x.p===channel),likes=a.reduce((n,x)=>n+x.likes,0),total=a.length
 if(mode===1)a.sort((x,y)=>y.v-x.v)
 if(mode===2)a=a.filter(x=>s.d-x.d<7&&x.delta>0).sort((x,y)=>y.delta-x.delta)
 return '<section class="social p'+channel+'">'+tabs(logos,channel,'channel')+'<div class="banner"><span class="avatar">'+esc(s.name.slice(0,1).toUpperCase())+'</span><div><h2>@'+esc(s.name)+'</h2>'+T[s.n]+' · '+age()+' lat</div></div><div class="row numbers">'+[total,s.net[channel],likes].map((n,i)=>'<div>'+num(n)+'<br><small>'+[channel===2?'Posty':'Filmy',channel===1?'Subskrybenci':'Obserwujący','Polubienia'][i]+'</small></div>').join('')+'</div>'+tabs(['Ostatnie','Najpopularniejsze','Na fali ↗'],mode,'mode')+'<p><small>'+['Od najnowszych','Według wszystkich wyświetleń','Dzisiejsze odsłony publikacji z ostatnich 7 dni'][mode]+'</small></p><div class="tiles">'+a.slice(0,limit).map(x=>'<button class="tile" onclick="detail('+x.id+')"><span class="cover" style="--h:'+((x.id*79+x.t*40)%360)+'"><span>'+T[x.t].split(' ')[0]+'</span><small>'+(mode===2?'↗ +'+num(x.delta):'▶ '+num(x.v))+'</small></span><span class="caption">'+esc(x.title)+'</span></button>').join('')+'</div>'+(!a.length?'Brak publikacji w tej sekcji.':'')+(a.length>limit?btn('Pokaż więcej','limit+=12;draw()'):'')+btn('Utwórz na '+P[channel],'s.plat=channel;go(0)')+'</section>'+stats()
}
function detail(id){let x=s.log.find(x=>x.id===id);pop(esc(x.title),'<p>'+P[x.p]+' · Dzień '+x.d+' · '+T[x.t]+'</p><p>▶ '+num(x.v)+' odsłon · ♥ '+num(x.likes)+'<br>+'+num(x.g)+' fanów · +'+num(x.delta)+' odsłon dziś</p><b>'+(x.asset||[]).map(i=>G[i][0]).join(' · ')+'</b>')}
function readSlot(i){try{return JSON.parse(localStorage.getItem(key+'slot'+i))}catch{return null}}
function saves(){return '<section><h2>Zapisy kariery</h2><p>Autozapis po każdej akcji. Trzy niezależne kopie w tej przeglądarce. Wczytanie zastępuje bieżącą karierę.</p>'+[1,2,3].map(i=>{let a=readSlot(i);return '<hr><b>Slot '+i+'</b><p>'+(a?'@'+esc(a.name)+' · dzień '+a.d+' · '+num(a.f)+' fanów · '+zl(a.m):'Pusty')+'</p><div class="grid">'+btn('Zapisz','storeSlot('+i+')')+btn('Wczytaj','restore('+i+')',!a)+'</div>'}).join('')+'</section>'}
function storeSlot(i){if(readSlot(i)&&!confirm('Nadpisać slot '+i+'?'))return;try{localStorage.setItem(key+'slot'+i,JSON.stringify(s));draw();pop('Zapisano','Slot '+i)}catch{pop('Brak zapisu','Pamięć jest pełna lub zablokowana.')}}
function restore(i){let a=readSlot(i);if(a&&confirm('Wczytać slot '+i+'?')){s=a;init();go(0)}}
if(s){init();draw()}else intro()
