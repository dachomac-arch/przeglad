/* Przegląd · codzienny przegląd wiadomości z asystentem Heroldem */
"use strict";
const BUILD="__BUILD__";

/* ---------- Teksty ---------- */
const TX={
 appName:["Przegląd","Briefing","Обзор"],
 tabToday:["Dziś","Today","Сегодня"],tabAll:["Wszystko","All","Все"],tabSaved:["Zapisane","Saved","Сохранённые"],tabMore:["Więcej","More","Ещё"],
 searchPh:["Szukaj w wiadomościach","Search the news","Поиск по новостям"],askPh:["Zapytaj Herolda","Ask Herold","Спросите Герольда"],
 heroldSub:["Twój asystent od wiadomości","Your news assistant","Ваш помощник по новостям"],
 hello:["Dzień dobry, tu Herold. Znam dzisiejsze wiadomości z twoich źródeł i mogę poszukać więcej w sieci. Zapytaj o dowolny wątek.","Good day, Herold here. I know today's news from your sources and can search the web for more. Ask me about any thread.","Добрый день, это Герольд. Я знаю сегодняшние новости из ваших источников и могу поискать больше в сети."],
 thinking:["Przeglądam wiadomości…","Going through the news…","Просматриваю новости…"],listen:["Słucham…","Listening…","Слушаю…"],
 sug1:["Co najważniejsze dziś w Azji Środkowej?","What matters today in Central Asia?","Что важного сегодня в Центральной Азии?"],
 sug2:["Co nowego w Zatoce i Iranie?","What's new in the Gulf and Iran?","Что нового в Заливе и Иране?"],
 sug3:["Co ważnego dla Creotechu w sektorze kosmicznym?","Anything relevant for Creotech in space?","Что важного для Creotech в космосе?"],
 sug4:["Streść mi dzisiejszy przegląd w pięciu zdaniach","Sum up today in five sentences","Кратко изложи сегодняшний обзор"],
 langH:["Język","Language","Язык"],keyH:["Klucz API Anthropic","Anthropic API key","Ключ API Anthropic"],
 keyP:["Ten sam klucz co w Bibliotece. Potrzebny do opracowania przeglądu i do rozmowy z Heroldem.","The same key as in the Library. Needed for the briefing and for Herold.","Тот же ключ, что и в Библиотеке."],
 keyOn:["Klucz zapisany","Key saved","Ключ сохранён"],keyOff:["Brak klucza","No key","Нет ключа"],save:["Zapisz","Save","Сохранить"],saved:["Zapisano","Saved","Сохранено"],
 liH:["LinkedIn","LinkedIn","LinkedIn"],liP:["Poranny przegląd LinkedIna zapisuje się w twoim prywatnym repozytorium na GitHubie. Wpisz repozytorium i token, a aplikacja pobierze go sama.","The morning LinkedIn review is saved in your private GitHub repository. Enter the repository and token.","Утренний обзор LinkedIn сохраняется в вашем приватном репозитории GitHub."],
 syncNow:["Pobierz teraz","Fetch now","Загрузить"],ghOff:["Wyłączone","Off","Выключено"],ghNone:["Na dziś nie ma jeszcze przeglądu LinkedIna","No LinkedIn review yet today","Обзора LinkedIn пока нет"],ghOk:["Przegląd LinkedIna z dnia","LinkedIn review from","Обзор LinkedIn от"],ghAuth:["Token nie działa albo nie ma dostępu do repozytorium","The token doesn't work or has no access","Токен не работает"],
 srcH:["Źródła","Sources","Источники"],srcP:["Wyłącz te, których nie chcesz. Status pokazuje wynik ostatniego pobrania.","Switch off the ones you don't want. Status shows the last fetch.","Отключите ненужные."],
 addSrc:["Dodaj źródło","Add a source","Добавить источник"],nsName:["Nazwa","Name","Название"],nsUrl:["Adres RSS albo strona (np. osw.waw.pl)","RSS address or site (e.g. osw.waw.pl)","Адрес RSS или сайт"],add:["Dodaj","Add","Добавить"],
 autoH:["Przegląd dnia","Daily briefing","Обзор дня"],autoP:["Opracuj przegląd automatycznie przy pierwszym otwarciu w ciągu dnia","Prepare the briefing automatically on first opening each day","Готовить обзор автоматически"],redo:["Opracuj przegląd od nowa","Prepare the briefing again","Подготовить заново"],
 fetching:["Pobieram wiadomości…","Fetching news…","Загружаю новости…"],digesting:["Herold opracowuje przegląd…","Herold is preparing the briefing…","Герольд готовит обзор…"],
 updated:["Zaktualizowano","Updated","Обновлено"],items:["wiadomości","items","новостей"],fromSrc:["z","from","из"],srcs:["źródeł","sources","источников"],
 top:["Najważniejsze dziś","Today's key stories","Главное сегодня"],fromLi:["Z twojego LinkedIna","From your LinkedIn","Из вашего LinkedIn"],posts:["Propozycje postów","Post ideas","Идеи постов"],copy:["Kopiuj","Copy","Копировать"],copied:["Skopiowane","Copied","Скопировано"],
 noDigH:["Przegląd jeszcze nieopracowany","Briefing not prepared yet","Обзор ещё не готов"],noDigP:["Poniżej najnowsze wiadomości według kategorii. Herold może wybrać najważniejsze i opisać je krótko.","Below, the latest news by category. Herold can pick the key stories and summarise them.","Ниже последние новости по категориям."],makeDig:["Opracuj przegląd","Prepare briefing","Подготовить обзор"],
 emptyH:["Jeszcze nic tu nie ma","Nothing here yet","Пока пусто"],emptyP:["Pociągnij odświeżanie u góry ekranu Dziś.","Tap refresh on the Today screen.","Нажмите обновить."],
 savedEmpty:["Gwiazdką zapisujesz wiadomości, do których chcesz wrócić.","Star the stories you want to come back to.","Отмечайте звёздочкой новости."],
 all:["Wszystkie","All","Все"],noKey:["Najpierw wpisz klucz API w zakładce Więcej","Enter the API key in More first","Сначала введите ключ API"],
 offline:["Brak internetu, pokazuję zapisane wiadomości","Offline, showing saved news","Нет сети, показываю сохранённое"],
 askAbout:["Rozwiń ten temat i poszukaj szczegółów w innych źródłach","Expand on this and look for details in other sources","Раскрой эту тему и найди подробности"],
 gNews:["przez Google News","via Google News","через Google News"],min:["min temu","min ago","мин назад"],h:["godz. temu","h ago","ч назад"],d:["dni temu","days ago","дн назад"],
 grpA:["Analityczne","Think tanks","Аналитика"],grpB:["Agencje i dzienniki","Wires and papers","Агентства и газеты"],grpC:["Regionalne","Regional","Региональные"],grpD:["Kosmos i obronność","Space and defence","Космос и оборона"],grpE:["Twoje","Yours","Ваши"]
};
let LG=localStorage.getItem("px_lang")||"pl";
const LI={pl:0,en:1,ru:2};
const t=k=>{const a=TX[k];return a?(a[LI[LG]]||a[0]):k};

/* ---------- Kategorie ---------- */
const CATS=[
 {id:"ca",c:"#c8963e",n:["Azja Środkowa","Central Asia","Центральная Азия"],k:["kazakh","kazach","астан","казах","uzbek","узбек","kyrgyz","kirgis","кыргыз","киргиз","бишкек","bishkek","tajik","tadżyk","тадж","turkmen","туркмен","tashkent","taszkent","ташкент","astana","almaty","ałmaty","алматы","middle corridor","korytarz środkowy","средний коридор","central asia","azja środkowa","azji środkowej","центральн азии","caspian","kaspij","каспи","mirziyoyev","tokayev","tokajew","japarov","dżaparow","rahmon"]},
 {id:"cau",c:"#9c5a8a",n:["Kaukaz Południowy","South Caucasus","Южный Кавказ"],k:["armenia","armeni","армен","ереван","yerevan","erywań","georgia","gruzj","грузи","tbilisi","тбилиси","azerbaijan","azerbejdżan","азербайдж","baku","баку","karabakh","karabach","карабах","pashinyan","paszynian","пашинян","aliyev","alijew","алиев","ivanishvili","iwaniszwili","georgian dream","gruzińskie marzenie","abkhaz","abchaz","ossetia","osetia","zangezur","trump route","tripp"]},
 {id:"ua",c:"#3f6fb0",n:["Ukraina, Rosja, Białoruś","Ukraine, Russia, Belarus","Украина, Россия, Беларусь"],k:["ukrain","украин","kyiv","kijów","киев","київ","zelensk","zełensk","зеленск","russia","rosj","росси","kremlin","kreml","кремл","putin","путин","moscow","moskw","москв","belarus","białoruś","białorus","беларус","lukashenk","łukaszenk","лукашенк","donbas","донбас","crimea","krym","крым","zaporizh","zaporoż","peace talks","rozmowy pokojowe","shadow fleet","flota cieni"]},
 {id:"me",c:"#b5653a",n:["Zatoka, Iran, Bliski Wschód","Gulf, Iran, Middle East","Залив, Иран, Ближний Восток"],k:["iran","иран","tehran","teheran","тегеран","qatar","katar","катар","doha","dauha","dausze","saudi","saudyj","саудов","emirat","эмират","uae","abu dhabi","abu zabi","dubai","dubaj","oman","bahrain","bahrajn","kuwait","kuwejt","gulf","zatok","залив","israel","izrael","израил","gaza","газа","hamas","хамас","hezbollah","hezbollach","lebanon","liban","ливан","syria","syri","сири","iraq","irak","ирак","yemen","jemen","йемен","houthi","huti","jordan","jordani","egypt","egipt","египет","turkey","turcj","турци","erdogan","erdoğan","эрдоган","hormuz","ormuz","ормуз","middle east","bliski wsch","ближн восток","netanyahu","netanjahu"]},
 {id:"af",c:"#7d8b3a",n:["Afryka","Africa","Африка"],k:["africa","afryk","африк","ghana","ghan","гана","nigeria","nigeri","kenya","keni","ethiopia","etiopi","sahel","mali","niger","burkina","sudan","senegal","morocco","marok","марокк","algeria","algier","tunisia","tunezj","egypt","congo","kongo","rwanda","ruand","uganda","tanzania","tanzani","mozambi","angola","namibi","botswan","zambia","zimbabw","south africa","rpa","ecowas","african union","unia afrykańsk","accra","akra","lagos","nairobi","addis","wagner","africa corps"]},
 {id:"gs",c:"#4c8a6b",n:["Globalne Południe","Global South","Глобальный Юг"],k:["india","indi","индия","modi","brics","брикс","brazil","brazyl","бразил","lula","argentin","argentyn","аргентин","milei","mexico","meksyk","мексик","chile","peru","colombia","kolumbi","venezuel","wenezuel","latin america","ameryk łaci","латинск","global south","globaln południ","глобальн юг","g20","pakistan","пакистан","bangladesh","bangladesz","indonesia","indonezj","cop31","cop 31","sco","szos","шос"]},
 {id:"eu",c:"#2b6378",n:["NATO i bezpieczeństwo Europy","NATO and European security","НАТО и безопасность Европы"],k:["nato","нато","jef","joint expeditionary","nordic","nordyc","baltic","bałtyk","bałty","балти","estonia","estoni","latvia","łotw","lithuania","litw","finland","finlandi","sweden","szwecj","norway","norweg","denmark","dani","arctic","arktyk","high north","daleka północ","eastern flank","wschodnia flank","flanka wschodnia","rearm","deterrence","odstraszan","sdrah","safe instrument","european defence","obronność europ","europejsk obron","defence spending","wydatki na obron","rutte","hague summit"]},
 {id:"sp",c:"#5a5f9e",n:["Kosmos i obronność","Space and defence","Космос и оборона"],k:["satellit","satelit","спутник","space","kosmos","kosmicz","космос","earth observation","obserwacj ziemi","sar ","radar","iceye","creotech","esa ","spacex","starlink","launch","rakiet","drone","dron","дрон","uav","bezzałog","missile","pocisk","ракет","air defence","obrona powietrz","пво","defence industry","przemysł obronn","wb group","pgz","rheinmetall","saab","lockheed","anduril","helsing","edge group","f-35","patriot","himars","k2","borsuk","piorun"]},
 {id:"as",c:"#a2484f",n:["Tajwan i Azja Wschodnia","Taiwan and East Asia","Тайвань и Восточная Азия"],k:["taiwan","tajwan","тайван","taipei","tajpej","china","chin","китай","beijing","pekin","пекин","xi jinping","si dzinping","japan","japoni","япони","korea","корея","asean","thailand","tajlandi","таиланд","vietnam","wietnam","вьетнам","philippin","filipin","malaysia","malezj","singapore","singapur","myanmar","mjanma","cambodia","kambodż","south china sea","morze południowochińskie","indo-pacific","indopacyf"]},
 {id:"in",c:"#55534e",n:["Wywiad i hybryda","Intelligence and hybrid","Разведка и гибридные угрозы"],k:["intelligence","wywiad","разведк","espionage","szpieg","шпион","spy ","sabotage","sabotaż","диверси","disinformation","dezinformac","дезинформ","hybrid","hybrydow","гибридн","cyber","кибер","hacker","haker","хакер","agent","abw","sww","gru ","гру","fsb","фсб","svr","свр","cia","mi6","mossad","counterintelligence","kontrwywiad"]},
 {id:"pl",c:"#c0504d",n:["Polska i UE","Poland and the EU","Польша и ЕС"],k:["poland","polsk","польш","warsaw","warszaw","варшав","tusk","туск","nawrocki","навроцкий","sikorski","сикорски","kosiniak","brussels","bruksel","брюссел","european commission","komisj europ","еврокомисс","von der leyen","european union","unii europ","unia europ","евросоюз","weimar","weimarsk","three seas","trójmorz","трёх морей"]},
 {id:"cu",c:"#b8860b",n:["Rynek sztuki i filantropia","Art market and philanthropy","Арт рынок и филантропия"],k:["art market","rynek sztuki","арт рынок","auction","aukcj","аукцион","christie","sotheby","art basel","philanthrop","filantrop","филантроп","foundation","fundacj","charity","dobroczynn","donor","darczyń","unesco","museum","muzeum","музей","gallery","galeri"]},
 {id:"x",c:"#9a8c7c",n:["Inne","Other","Другое"],k:[]}
];
const CAT=Object.fromEntries(CATS.map(c=>[c.id,c]));
const cname=id=>(CAT[id]||CAT.x).n[LI[LG]];
function classify(txt){const h=" "+txt.toLowerCase()+" ";const sc=[];
 for(const c of CATS){if(!c.k.length)continue;let s=0;for(const k of c.k)if(h.includes(k))s+=k.length>4?2:1;if(s)sc.push([s,c.id])}
 sc.sort((a,b)=>b[0]-a[0]);return sc.length?sc.slice(0,2).filter((x,i)=>i===0||x[0]>=sc[0][0]-1).map(x=>x[1]):["x"]}

/* ---------- Źródła ---------- */
const gn=(site,lang="en")=>lang==="pl"?`https://news.google.com/rss/search?q=site:${site}+when:2d&hl=pl&gl=PL&ceid=PL:pl`:lang==="ru"?`https://news.google.com/rss/search?q=site:${site}+when:2d&hl=ru&gl=RU&ceid=RU:ru`:`https://news.google.com/rss/search?q=site:${site}+when:2d&hl=en-US&gl=US&ceid=US:en`;
const SRC0=[
 ["osw","OSW","A",gn("osw.waw.pl","pl")],["pism","PISM","A",gn("pism.pl","pl")],["ecfr","ECFR","A",gn("ecfr.eu")],["carnegie","Carnegie","A",gn("carnegieendowment.org")],
 ["crisis","Crisis Group","A",gn("crisisgroup.org")],["rusi","RUSI","A",gn("rusi.org")],["isw","ISW","A",gn("understandingwar.org")],
 ["reuters","Reuters","B",gn("reuters.com")],["ap","AP","B",gn("apnews.com")],["bbc","BBC","B","https://feeds.bbci.co.uk/news/world/rss.xml"],["aj","Al Jazeera","B","https://www.aljazeera.com/xml/rss/all.xml"],
 ["ft","Financial Times","B",gn("ft.com")],["rp","Rzeczpospolita","B",gn("rp.pl","pl")],["pap","PAP","B",gn("pap.pl","pl")],
 ["eurasianet","Eurasianet","C",gn("eurasianet.org")],["kun","Kun.uz","C",gn("kun.uz")],["kg24","24.kg","C",gn("24.kg")],["civil","Civil.ge","C",gn("civil.ge")],
 ["azat","Azatutyun","C",gn("azatutyun.am")],["national","The National","C",gn("thenationalnews.com")],["afr","The Africa Report","C",gn("theafricareport.com")],["fides","Agenzia Fides","C",gn("fides.org")],
 ["spacenews","SpaceNews","D","https://spacenews.com/feed/"],["bdef","Breaking Defense","D","https://breakingdefense.com/feed/"],["dnews","Defense News","D","https://www.defensenews.com/arc/outboundfeeds/rss/?outputType=xml"],["esf","European Spaceflight","D","https://europeanspaceflight.com/feed/"]
].map(([id,name,g,url])=>({id,name,g,url}));
const GRP={A:"grpA",B:"grpB",C:"grpC",D:"grpD",E:"grpE"};
let SRCCFG=jget("px_src",{off:[],custom:[],st:{}});
const sources=()=>SRC0.concat(SRCCFG.custom||[]);
const srcOn=s=>!(SRCCFG.off||[]).includes(s.id);

/* ---------- Narzędzia ---------- */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=(window.Capacitor&&window.Capacitor.Plugins)||{};
const ico=n=>`<svg><use href="#i-${n}"/></svg>`;
function jget(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast("Pamięć telefonu jest pełna")}}
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return(h>>>0).toString(36)}
function errMsg(e){return(e&&e.body&&e.body.error&&e.body.error.message)||(e&&e.message)||String(e)}
async function http(url,{method="GET",headers={},data=null,type="json"}={}){
 if(P.CapacitorHttp){
  const r=await P.CapacitorHttp.request({url,method,headers,data:data||undefined,responseType:type==="text"?"text":"json",connectTimeout:15000,readTimeout:120000});
  if(r.status>=400){const e=new Error("HTTP "+r.status);e.status=r.status;e.body=r.data;throw e}
  return r.data}
 const r=await fetch(url,{method,headers,body:data?JSON.stringify(data):undefined});
 if(!r.ok){const e=new Error("HTTP "+r.status);e.status=r.status;try{e.body=await r.json()}catch(x){}throw e}
 return type==="text"?r.text():r.json()}
function hap(kind="light"){try{if(P.Haptics){if(kind==="ok")P.Haptics.notification({type:"SUCCESS"});else P.Haptics.impact({style:"LIGHT"})}}catch(e){}}
let toastT;function toast(m){const el=$("#toast");el.textContent=m;el.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove("on"),2600)}
function ago(iso){const m=Math.max(1,Math.round((Date.now()-new Date(iso))/60000));if(!isFinite(m))return"";if(m<60)return m+" "+t("min");const h=Math.round(m/60);if(h<36)return h+" "+t("h");return Math.round(h/24)+" "+t("d")}
function strip(html){const d=document.createElement("div");d.innerHTML=String(html||"");return(d.textContent||"").replace(/\s+/g," ").trim()}
async function openUrl(u){if(!u)return;try{if(P.Browser){await P.Browser.open({url:u});return}}catch(e){}window.open(u,"_blank")}
async function copyTxt(s){try{await navigator.clipboard.writeText(s)}catch(e){const a=document.createElement("textarea");a.value=s;document.body.append(a);a.select();document.execCommand("copy");a.remove()}hap("ok");toast(t("copied"))}

/* ---------- Dane ---------- */
let items=jget("px_items",[]);           // {id,src,sn,title,link,date,desc,cats,read,star}
let digs=jget("px_dig",{});              // {data: {lang,made,top,secs}}
let li=jget("px_li",null);               // przegląd LinkedIna z repozytorium
const byId=()=>new Map(items.map(x=>[x.id,x]));
function saveItems(){const lim=Date.now()-4*864e5;items=items.filter(x=>x.star||new Date(x.date)>lim).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,1200);jset("px_items",items)}

/* ---------- Pobieranie RSS ---------- */
function parseFeed(xml,s){
 const doc=new DOMParser().parseFromString(xml,"text/xml");const out=[];
 const nodes=[...doc.getElementsByTagName("item")].concat([...doc.getElementsByTagName("entry")]);
 const g=(n,tag)=>{const e=n.getElementsByTagName(tag)[0];return e?e.textContent.trim():""};
 for(const n of nodes.slice(0,60)){
  let title=strip(g(n,"title"));if(!title)continue;
  let link=g(n,"link");if(!link){const l=n.getElementsByTagName("link")[0];link=l?l.getAttribute("href"):""}
  let date=g(n,"pubDate")||g(n,"published")||g(n,"updated")||g(n,"dc:date");let d=new Date(date);if(isNaN(d))d=new Date();
  let desc=strip(g(n,"description")||g(n,"summary")||g(n,"content"));
  let sn=s.name;
  if(/news\.google\./.test(s.url)){const src=g(n,"source");if(src&&title.endsWith(" - "+src))title=title.slice(0,-(src.length+3));desc=desc.startsWith(title.slice(0,40))?"":desc}
  if(desc.length>420)desc=desc.slice(0,400).replace(/\s\S*$/,"")+"…";
  out.push({id:hash(s.id+"|"+title.toLowerCase()),src:s.id,sn,title,link,date:d.toISOString(),desc,cats:classify(title+" "+desc)})}
 return out}
let busy=false;
async function refresh(manual){
 if(busy)return;busy=true;$("#refresh").classList.add("spin");setStatus(t("fetching"));
 const list=sources().filter(srcOn);let ok=0,fresh=0;const old=byId();const seen=new Set(items.map(x=>x.title.toLowerCase().slice(0,90)));
 let i=0;const worker=async()=>{while(i<list.length){const s=list[i++];
  try{const xml=await http(s.url,{type:"text",headers:{"User-Agent":"Mozilla/5.0 (Linux; Android 14) Przeglad","Accept":"application/rss+xml, application/atom+xml, application/xml, text/xml, */*"}});
   const got=parseFeed(String(xml),s);SRCCFG.st[s.id]={ok:true,n:got.length,at:new Date().toISOString()};ok++;
   for(const x of got){if(old.has(x.id))continue;const k=x.title.toLowerCase().slice(0,90);if(seen.has(k))continue;seen.add(k);items.push(x);old.set(x.id,x);fresh++}}
  catch(e){SRCCFG.st[s.id]={ok:false,err:errMsg(e),at:new Date().toISOString()}}}};
 await Promise.all(Array.from({length:6},worker));
 jset("px_src",SRCCFG);saveItems();localStorage.setItem("px_last",new Date().toISOString());
 await syncLi(true);
 busy=false;$("#refresh").classList.remove("spin");
 if(!ok&&list.length)toast(t("offline"));else if(manual)hap("ok");
 drawStatus();renderAll();
 if(ok&&jget("px_auto",true)&&!digs[today()]&&localStorage.getItem("px_key"))makeDigest();
}

/* ---------- Przegląd dnia (Herold) ---------- */
const MODEL="claude-sonnet-5-5";
async function claude(body){
 const key=localStorage.getItem("px_key");if(!key)throw new Error(t("noKey"));
 return await http("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":key,"anthropic-version":"2023-06-01","content-type":"application/json","anthropic-dangerous-direct-browser-access":"true"},data:Object.assign({model:MODEL,max_tokens:4000},body)})}
const LGN={pl:"polskim",en:"angielskim",ru:"rosyjskim"};
const PROFILE=`Maciej Dachowski kieruje Programem Polityki Zagranicznej i Integracji Europejskiej w Fundacji im. Kazimierza Pułaskiego (Warszawa), koordynuje Warsaw Security Forum, doradza Creotech Instruments (sektor kosmiczny, obserwacja Ziemi, SAR) w sprawie rynków pozaeuropejskich (Azja Środkowa, Zatoka, Azja Południowo-Wschodnia, Afryka, Ameryka Łacińska) i współpracuje z Fundacją Omenaa (Afryka, Ghana, filantropia). Wcześniej ONZ (UNAMA, UNOCT w Dausze), OBWE w Kirgistanie, MSZ (ambasada w Gruzji). Zajmuje się obszarem postsowieckim, Kaukazem, Azją Środkową, Zatoką i Iranem, architekturą bezpieczeństwa europejskiego (NATO, JEF), wywiadem i zagrożeniami hybrydowymi.`;
const STYLE="Pisz rzeczowo i zwięźle, bez myślników i dwukropków jako znaków interpunkcyjnych, bez pogrubień. Oceny stopniuj, nie przesadzaj.";
let digBusy=false;
async function makeDigest(force){
 if(digBusy)return;if(!localStorage.getItem("px_key")){toast(t("noKey"));return}
 digBusy=true;setStatus(t("digesting"));renderToday();
 try{
  const lim=Date.now()-30*36e5;let pool=items.filter(x=>new Date(x.date)>lim);if(pool.length<60)pool=items.slice(0,250);
  pool=pool.slice(0,260);
  const lines=pool.map((x,i)=>`${i}|${x.sn}|${x.cats.join(",")}|${x.title}${x.desc?" || "+x.desc.slice(0,160):""}`).join("\n");
  const cats=CATS.filter(c=>c.id!=="x").map(c=>`${c.id}=${c.n[0]}`).join("; ");
  const prompt=`${PROFILE}\n\nPoniżej wiadomości z ostatniej doby z jego źródeł (format: numer|źródło|wstępna kategoria|tytuł || opis). Przygotuj dla niego poranny przegląd w języku ${LGN[LG]}.\n\nWybierz 5 najważniejszych wiadomości dnia z punktu widzenia jego pracy. Potem dla każdej kategorii (${cats}) wybierz do 6 najważniejszych pozycji, pomijając powtórzenia tego samego wydarzenia z różnych źródeł (wybierz najlepsze źródło). Pomijaj sport, rozrywkę, wiadomości lokalne bez znaczenia międzynarodowego. Kategorię bez wartościowych pozycji pomiń. Do każdej pozycji napisz jedno lub dwa zdania, co się stało i dlaczego to istotne. Do każdej kategorii jedno zdanie wstępu o głównym wątku dnia. ${STYLE}\n\nOdpowiedz wyłącznie w JSON:\n{"top":[{"i":numer,"tekst":"..."}],"sekcje":[{"kat":"id kategorii","wstep":"...","pozycje":[{"i":numer,"tekst":"..."}]}]}\n\n${lines}`;
  const r=await claude({max_tokens:9000,messages:[{role:"user",content:prompt}]});
  const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("");const m=txt.match(/\{[\s\S]*\}/);if(!m)throw new Error("Brak odpowiedzi");
  const j=JSON.parse(m[0]);const map=p=>({id:(pool[p.i]||{}).id,tekst:p.tekst});
  const d={lang:LG,made:new Date().toISOString(),n:pool.length,top:(j.top||[]).filter(p=>pool[p.i]).map(map),secs:(j.sekcje||[]).map(s=>({kat:s.kat,wstep:s.wstep,poz:(s.pozycje||[]).filter(p=>pool[p.i]).map(map)})).filter(s=>s.poz.length)};
  digs={[today()]:d};jset("px_dig",digs);hap("ok")}
 catch(e){toast(errMsg(e))}
 digBusy=false;drawStatus();renderToday()}

/* ---------- LinkedIn z prywatnego repozytorium ---------- */
const gh=()=>jget("px_gh",{repo:"",tok:""});
async function syncLi(quiet){const {repo,tok}=gh();if(!repo||!tok){drawGh();return}
 try{const raw=await http(`https://api.github.com/repos/${repo}/contents/linkedin/latest.json`,{headers:{"Authorization":"Bearer "+tok,"Accept":"application/vnd.github.raw+json","X-GitHub-Api-Version":"2022-11-28"},type:"text"});
  const j=typeof raw==="string"?JSON.parse(raw):raw;li=j;jset("px_li",j);localStorage.removeItem("px_gherr")}
 catch(e){localStorage.setItem("px_gherr",e.status===404?"none":(e.status===401||e.status===403)?"auth":errMsg(e));if(!quiet)toast(errMsg(e))}
 drawGh();if(!quiet)renderToday()}
function drawGh(){const {repo,tok}=gh();const er=localStorage.getItem("px_gherr");let s;
 if(!repo||!tok)s=t("ghOff");else if(er==="none")s=t("ghNone");else if(er==="auth")s=t("ghAuth");else if(er)s=er;else if(li&&li.data)s=t("ghOk")+" "+li.data;else s="";
 $("#ghState").textContent=s}

/* ---------- Rysowanie ---------- */
function itemHtml(x,txt,opt={}){if(!x)return"";
 const cats=opt.cats?x.cats.filter(c=>c!=="x").map(c=>`<span class="cat" style="background:${CAT[c].c}22;color:${CAT[c].c}">${esc(cname(c))}</span>`).join(""):"";
 return `<div class="it${x.read?" read":""}" data-id="${esc(x.id)}">
  <div class="t" data-open>${esc(x.title)}</div>${txt?`<div class="s">${esc(txt)}</div>`:(opt.desc&&x.desc?`<div class="s">${esc(x.desc)}</div>`:"")}
  <div class="m"><span class="src">${esc(x.sn)}</span><span>· ${esc(ago(x.date))}</span>${cats}
   <span class="acts"><button data-ask aria-label="Herold">${ico("chat")}</button><button data-share aria-label="share">${ico("share")}</button><button data-star class="${x.star?"on":""}" aria-label="star">${ico("star")}</button></span></div></div>`}
function bindItems(root){const M=byId();
 root.querySelectorAll(".it[data-id]").forEach(el=>{const x=M.get(el.dataset.id);if(!x)return;
  el.querySelector("[data-open]").onclick=()=>{x.read=true;el.classList.add("read");saveItems();openUrl(x.link)};
  el.querySelector("[data-star]").onclick=e=>{x.star=!x.star;e.currentTarget.classList.toggle("on",x.star);hap();saveItems();if(cur==="saved")renderSaved()};
  el.querySelector("[data-share]").onclick=async()=>{try{if(P.Share)await P.Share.share({title:x.title,text:x.title,url:x.link});else copyTxt(x.title+"\n"+x.link)}catch(e){}};
  el.querySelector("[data-ask]").onclick=()=>{go("ask");ask(`${t("askAbout")}: „${x.title}” (${x.sn}, ${x.link})`)}})}
function drawStatus(){const last=localStorage.getItem("px_last");const n=sources().filter(srcOn).length,ok=Object.entries(SRCCFG.st).filter(([k,v])=>v.ok&&sources().some(s=>s.id===k&&srcOn(s))).length;
 setStatus(last?`${t("updated")} ${new Date(last).toLocaleTimeString(LG,{hour:"2-digit",minute:"2-digit"})} · ${items.length} ${t("items")} ${t("fromSrc")} ${ok}/${n} ${t("srcs")}`:"")}
function setStatus(s){$("#status").textContent=s}

function renderToday(){
 const d=new Date();$("#today-date").textContent=d.toLocaleDateString(LG,{weekday:"long",day:"numeric",month:"long"});
 const box=$("#digest");const M=byId();const dg=digs[today()];let h="";
 if(digBusy)h+=`<div class="lead"><h3>${esc(t("digesting"))}</h3><p class="mut">…</p></div>`;
 if(dg){
  h+=`<div class="lead"><h3>${esc(t("top"))}</h3>${dg.top.map(p=>itemHtml(M.get(p.id),p.tekst)).join("")}</div>`;
 }
 if(li&&li.sekcje&&li.data&&(Date.now()-new Date(li.data))<2.2*864e5){
  const n=li.sekcje.reduce((a,s)=>a+(s.pozycje||[]).length,0);
  h+=`<details class="sec" open><summary><span class="dot" style="background:#0a66c2"></span><h3>${esc(t("fromLi"))}</h3><span class="n">${n}</span>${ico("down")}</summary><div class="body">`+
   li.sekcje.map(s=>`<div class="srcg" style="padding:0 10px">${esc(s.kat||"")}</div>`+(s.pozycje||[]).map(p=>`<div class="it"><div class="s" style="margin:0">${esc(p.tekst)}</div><div class="m">${p.autor?`<span class="src">${esc(p.autor)}</span>`:""}${p.link?`<span class="acts"><button data-url="${esc(p.link)}">${ico("link")}</button></span>`:""}</div></div>`).join("")).join("")+
   ((li.posty||[]).length?`<div class="srcg" style="padding:0 10px">${esc(t("posts"))}</div>`+li.posty.map(p=>`<div class="post">${esc(p.tekst||p)}<br><button class="btn ghost" data-copy="${esc(p.tekst||p)}">${ico("copy")}${esc(t("copy"))}</button></div>`).join(""):"")+`</div></details>`}
 if(dg){
  h+=dg.secs.map((s,k)=>{const c=CAT[s.kat]||CAT.x;return `<details class="sec"${k<3?" open":""}><summary><span class="dot" style="background:${c.c}"></span><h3>${esc(cname(c.id))}</h3><span class="n">${s.poz.length}</span>${ico("down")}</summary>${s.wstep?`<div class="intro">${esc(s.wstep)}</div>`:""}<div class="body">${s.poz.map(p=>itemHtml(M.get(p.id),p.tekst)).join("")}</div></details>`}).join("");
 }else if(items.length){
  if(!digBusy)h+=`<div class="lead"><h3>${esc(t("noDigH"))}</h3><p class="mut">${esc(t("noDigP"))}</p><p><button class="btn acc" id="mk">${ico("sparkle")}${esc(t("makeDig"))}</button></p></div>`;
  const lim=Date.now()-30*36e5;
  h+=CATS.map(c=>{const arr=items.filter(x=>x.cats[0]===c.id&&new Date(x.date)>lim).slice(0,6);if(!arr.length||c.id==="x")return"";
   return `<details class="sec"><summary><span class="dot" style="background:${c.c}"></span><h3>${esc(cname(c.id))}</h3><span class="n">${arr.length}</span>${ico("down")}</summary><div class="body">${arr.map(x=>itemHtml(x,"",{desc:true})).join("")}</div></details>`}).join("");
 }else if(!busy) h+=`<div class="empty"><h3>${esc(t("emptyH"))}</h3><p>${esc(t("emptyP"))}</p></div>`;
 box.innerHTML=h;box.classList.remove("stagger");void box.offsetWidth;box.classList.add("stagger");
 bindItems(box);if($("#mk"))$("#mk").onclick=()=>makeDigest(true);
 box.querySelectorAll("[data-url]").forEach(b=>b.onclick=()=>openUrl(b.dataset.url));
 box.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>copyTxt(b.dataset.copy));
}
let fcat="";
function renderChips(){const counts={};items.forEach(x=>x.cats.forEach(c=>counts[c]=(counts[c]||0)+1));
 $("#chips").innerHTML=`<button data-c="" class="${fcat?"":"on"}">${esc(t("all"))}</button>`+CATS.filter(c=>counts[c.id]).map(c=>`<button data-c="${c.id}" class="${fcat===c.id?"on":""}"><span class="dot" style="background:${c.c}"></span>${esc(cname(c.id))}</button>`).join("");
 $$("#chips button").forEach(b=>b.onclick=()=>{fcat=b.dataset.c;hap();renderChips();renderList()})}
function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/ł/g,"l")}
function renderList(){const q=norm($("#q").value.trim());let arr=items;
 if(fcat)arr=arr.filter(x=>x.cats.includes(fcat));
 if(q){const w=q.split(/\s+/);arr=arr.filter(x=>{const h=norm(x.title+" "+x.desc+" "+x.sn);return w.every(y=>h.includes(y))})}
 $("#allCount").textContent=arr.length;
 $("#allList").innerHTML=arr.length?arr.slice(0,200).map(x=>itemHtml(x,"",{desc:true,cats:!fcat})).join(""):`<div class="empty"><h3>${esc(t("emptyH"))}</h3></div>`;
 bindItems($("#allList"))}
function renderSaved(){const arr=items.filter(x=>x.star);
 $("#savedList").innerHTML=arr.length?arr.map(x=>itemHtml(x,"",{desc:true,cats:true})).join(""):`<div class="empty"><h3>${esc(t("tabSaved"))}</h3><p>${esc(t("savedEmpty"))}</p></div>`;
 bindItems($("#savedList"))}
function renderSrc(){const st=SRCCFG.st||{};let h="";
 for(const g of ["A","B","C","D","E"]){const arr=sources().filter(s=>s.g===g);if(!arr.length)continue;
  h+=`<div class="srcg">${esc(t(GRP[g]))}</div>`+arr.map(s=>{const x=st[s.id];const stt=!srcOn(s)?"":x?(x.ok?`<span class="st ok">${x.n}</span>`:`<span class="st bad" title="${esc(x.err)}">${ico("alert")}</span>`):"";
   return `<div class="srow"><label class="tog" style="margin:0"><input type="checkbox" data-s="${s.id}" ${srcOn(s)?"checked":""}></label><div class="nm"><b>${esc(s.name)}</b><div>${/news\.google/.test(s.url)?esc(t("gNews")):esc(s.url.replace(/^https?:\/\//,""))}</div></div>${stt}${g==="E"?`<button data-del="${s.id}">${ico("trash")}</button>`:""}</div>`}).join("")}
 $("#srcList").innerHTML=h;
 $$("#srcList [data-s]").forEach(c=>c.onchange=()=>{const id=c.dataset.s;SRCCFG.off=(SRCCFG.off||[]).filter(x=>x!==id);if(!c.checked)SRCCFG.off.push(id);jset("px_src",SRCCFG);hap()});
 $$("#srcList [data-del]").forEach(b=>b.onclick=()=>{SRCCFG.custom=SRCCFG.custom.filter(s=>s.id!==b.dataset.del);jset("px_src",SRCCFG);renderSrc()})}
function renderAll(){renderToday();renderChips();renderList();renderSaved();renderSrc()}

/* ---------- Herold ---------- */
const TOOLS=[
 {name:"szukaj_wiadomosci",description:"Przeszukuje wiadomości pobrane dziś i w ostatnich dniach z jego źródeł (tytuł, opis, źródło). Można zawęzić do kategorii: "+CATS.map(c=>c.id+"="+c.n[0]).join(", ")+". Puste zapytanie z kategorią zwraca najnowsze z tej kategorii.",input_schema:{type:"object",properties:{zapytanie:{type:"string"},kategoria:{type:"string"}}}},
 {name:"przeglad_dnia",description:"Zwraca dzisiejszy opracowany przegląd (najważniejsze wiadomości i sekcje z krótkimi opisami) oraz przegląd jego LinkedIna, jeśli jest.",input_schema:{type:"object",properties:{}}},
 {type:"web_search_20250305",name:"web_search",max_uses:5}];
function runTool(name,inp){const M=byId();
 if(name==="szukaj_wiadomosci"){const q=norm(inp.zapytanie||"");const w=q.split(/\s+/).filter(x=>x.length>2);let arr=items;if(inp.kategoria)arr=arr.filter(x=>x.cats.includes(inp.kategoria));
  if(w.length)arr=arr.map(x=>{const h=norm(x.title+" "+x.desc);return[w.filter(y=>h.includes(y)).length,x]}).filter(z=>z[0]).sort((a,b)=>b[0]-a[0]).map(z=>z[1]);
  return arr.slice(0,25).map(x=>({tytul:x.title,opis:x.desc,zrodlo:x.sn,kiedy:x.date,link:x.link,kategorie:x.cats.map(c=>CAT[c].n[0])}))}
 if(name==="przeglad_dnia"){const d=digs[today()];return{przeglad:d?{najwazniejsze:d.top.map(p=>({tekst:p.tekst,tytul:(M.get(p.id)||{}).title,link:(M.get(p.id)||{}).link})),sekcje:d.secs.map(s=>({kategoria:CAT[s.kat]?CAT[s.kat].n[0]:s.kat,wstep:s.wstep,pozycje:s.poz.map(p=>({tekst:p.tekst,tytul:(M.get(p.id)||{}).title,zrodlo:(M.get(p.id)||{}).sn,link:(M.get(p.id)||{}).link}))}))}:"jeszcze nieopracowany",linkedin:li||"brak"}}
 return{blad:"nieznane narzędzie"}}
function sys(){return `Nazywasz się Herold. Jesteś osobistym asystentem od wiadomości Macieja Dachowskiego. ${PROFILE}\n\nMasz dostęp do wiadomości z jego źródeł (narzędzia szukaj_wiadomosci i przeglad_dnia) i do wyszukiwarki internetowej. Gdy pyta o wątek, najpierw sprawdź jego źródła, potem w razie potrzeby szukaj w sieci, porównuj źródła i zaznacz, czego nie da się potwierdzić. Podawaj źródła z nazwy, a przy ważnych faktach także link. Odpowiadaj w języku ${LGN[LG]}, krótko, jak w rozmowie, bo odpowiedzi mogą być czytane na głos (zwykle 3 do 8 zdań, bez list i formatowania markdown). ${STYLE} Dziś jest ${new Date().toLocaleDateString("pl-PL",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}.`}
let turns=[],speakOn=localStorage.getItem("px_spk")==="1";
const SPL={pl:"pl-PL",en:"en-US",ru:"ru-RU"};
function linkify(s){return esc(s).replace(/https?:\/\/[^\s)<]+/g,u=>`<a href="#" data-u="${u}">${u.replace(/^https?:\/\/(www\.)?/,"").slice(0,40)}…</a>`)}
function bub(txt,who){const d=document.createElement("div");d.className="bub "+who;d.textContent=txt;
 if(who==="ai"){const w=document.createElement("div");w.className="aiw";const a=document.createElement("i");a.className="av";w.append(a,d);$("#log").append(w);requestAnimationFrame(()=>w.scrollIntoView({block:"end",behavior:"smooth"}))}
 else{$("#log").append(d);requestAnimationFrame(()=>d.scrollIntoView({block:"end",behavior:"smooth"}))}return d}
async function ask(q){
 if(!q.trim())return;bub(q,"me");$("#askIn").value="";$("#suggest").hidden=true;hap();
 if(!localStorage.getItem("px_key")){bub(t("noKey"),"ai");return}
 const out=bub(t("thinking"),"ai");out.classList.add("typing");turns.push({role:"user",content:q});
 try{let msgs=turns.slice(-12);if(msgs[0].role!=="user")msgs=msgs.slice(1);
  for(let i=0;i<8;i++){
   const r=await claude({system:sys(),messages:msgs,tools:TOOLS,max_tokens:2500});msgs.push({role:"assistant",content:r.content});
   if(r.stop_reason==="tool_use"){const res=[];for(const c of r.content)if(c.type==="tool_use"){let v;try{v=runTool(c.name,c.input||{})}catch(e){v={blad:errMsg(e)}}res.push({type:"tool_result",tool_use_id:c.id,content:JSON.stringify(v).slice(0,24000)})}msgs.push({role:"user",content:res});continue}
   if(r.stop_reason==="pause_turn")continue;
   const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("").replace(/\*\*/g,"").trim();
   out.classList.remove("typing");out.innerHTML=linkify(txt||"…");out.querySelectorAll("[data-u]").forEach(a=>a.onclick=e=>{e.preventDefault();openUrl(a.dataset.u)});
   turns.push({role:"assistant",content:txt||"…"});out.parentElement.scrollIntoView({block:"end",behavior:"smooth"});
   if(speakOn&&P.TextToSpeech&&txt){P.TextToSpeech.stop().catch(()=>{});P.TextToSpeech.speak({text:txt.replace(/https?:\/\/\S+/g,"").slice(0,3500),lang:SPL[LG],rate:1.0}).catch(()=>{})}
   return}
  out.textContent="…"}
 catch(e){out.classList.remove("typing");out.textContent=(e.status===401?"Klucz API jest nieprawidłowy. ":"")+errMsg(e);turns.pop()}}
$("#send").onclick=()=>ask($("#askIn").value);
$("#askIn").addEventListener("keydown",e=>{if(e.key==="Enter")ask($("#askIn").value)});
function drawSpk(){$("#spk").innerHTML=ico(speakOn?"speaker":"mute");$("#spk").classList.toggle("on",speakOn)}
$("#spk").onclick=()=>{speakOn=!speakOn;localStorage.setItem("px_spk",speakOn?"1":"0");drawSpk();hap();if(!speakOn&&P.TextToSpeech)P.TextToSpeech.stop().catch(()=>{})};
$("#mic").onclick=async()=>{const R=P.SpeechRecognition;if(!R){toast("Mikrofon działa w aplikacji na telefonie");return}
 try{const p=await R.requestPermissions();if(p&&p.speechRecognition&&p.speechRecognition!=="granted")return;
  $("#mic").classList.add("rec");hap();const r=await R.start({language:SPL[LG],maxResults:1,prompt:t("listen"),partialResults:false,popup:true});
  $("#mic").classList.remove("rec");const s=r&&r.matches&&r.matches[0];if(s)ask(s)}catch(e){$("#mic").classList.remove("rec")}};
function drawSuggest(){$("#suggest").hidden=false;$("#suggest").innerHTML=["sug1","sug2","sug3","sug4"].map(k=>`<button>${esc(t(k))}</button>`).join("");$$("#suggest button").forEach(b=>b.onclick=()=>ask(b.textContent))}

/* ---------- Ustawienia ---------- */
function drawKey(){$("#keyState").textContent=localStorage.getItem("px_key")?t("keyOn"):t("keyOff")}
$("#keySave").onclick=()=>{const k=$("#apiKey").value.trim();if(k)localStorage.setItem("px_key",k);else localStorage.removeItem("px_key");$("#apiKey").value="";drawKey();hap("ok");toast(t("saved"))};
$("#ghSave").onclick=()=>{const r=$("#ghRepo").value.trim().replace(/^https?:\/\/github\.com\//,"").replace(/\/$/,""),k=$("#ghTok").value.trim();const o=gh();
 jset("px_gh",{repo:r||o.repo,tok:k||o.tok});$("#ghTok").value="";hap("ok");toast(t("saved"));syncLi(false)};
$("#ghNow").onclick=()=>syncLi(false);
$("#nsAdd").onclick=()=>{let name=$("#nsName").value.trim(),u=$("#nsUrl").value.trim();if(!u)return;
 if(!/^https?:\/\//.test(u))u=gn(u.replace(/^www\./,"").replace(/\/.*$/,""),LG==="pl"?"pl":"en");
 else if(!/rss|feed|xml|atom/i.test(u))u=gn(u.replace(/^https?:\/\/(www\.)?/,"").replace(/\/.*$/,""),LG==="pl"?"pl":"en");
 if(!name)name=u.replace(/^https?:\/\/(www\.)?/,"").split(/[\/?]/)[0];
 SRCCFG.custom=(SRCCFG.custom||[]).concat([{id:"c"+hash(u),name,g:"E",url:u}]);jset("px_src",SRCCFG);$("#nsName").value=$("#nsUrl").value="";renderSrc();hap("ok");toast(t("saved"))};
$("#autoDig").checked=jget("px_auto",true);$("#autoDig").onchange=e=>jset("px_auto",e.target.checked);
$("#redo").onclick=()=>{delete digs[today()];go("today");makeDigest(true)};
$$("#langSeg [data-l]").forEach(b=>b.onclick=()=>{LG=b.dataset.l;localStorage.setItem("px_lang",LG);hap();applyLang();$("#log").innerHTML="";turns=[];bub(t("hello"),"ai");drawSuggest()});

/* ---------- Nawigacja i start ---------- */
let cur="today";
function go(v){cur=v;$$(".view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));$$("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));window.scrollTo(0,0);
 if(v==="saved")renderSaved();if(v==="more"){renderSrc();drawGh()}}
$$("#tabs button").forEach(b=>b.onclick=()=>{hap();go(b.dataset.v)});
$("#refresh").onclick=()=>refresh(true);
function applyLang(){document.documentElement.lang=LG;
 $$("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));$$("[data-p]").forEach(el=>el.placeholder=t(el.dataset.p));
 $$("#langSeg button").forEach(b=>b.classList.toggle("on",b.dataset.l===LG));drawKey();drawStatus();renderAll()}
if(P.App){P.App.addListener("backButton",()=>{if(cur!=="today")go("today");else P.App.minimizeApp?P.App.minimizeApp():P.App.exitApp()});
 P.App.addListener("resume",()=>{const last=localStorage.getItem("px_last");if(!last||Date.now()-new Date(last)>45*6e4)refresh()})}
{const o=gh();$("#ghRepo").value=o.repo||"";}
$("#ver").textContent="Przegląd 1."+BUILD;
applyLang();drawSpk();bub(t("hello"),"ai");drawSuggest();
{const last=localStorage.getItem("px_last");if(!last||Date.now()-new Date(last)>45*6e4)refresh();else if(jget("px_auto",true)&&!digs[today()]&&localStorage.getItem("px_key")&&items.length)makeDigest()}
