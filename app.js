'use strict';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

/* small choices of this one device: language, sounds, the picture in the menu */
const pref=(k,v)=>{try{if(v===undefined)return localStorage.getItem('nafuda-'+k)??pref[k]??'';pref[k]=v;localStorage.setItem('nafuda-'+k,v)}catch{return pref[k]??''}};
let RU=pref('lang')==='ru';
const TEXT={"Credits":"Авторы",
"From {0}":"Источник: {0}",
"Nafuda finds titles and covers with the help of these open projects. It is not made or approved by them.":"Nafuda находит названия и обложки с помощью этих открытых проектов. Они не создавали и не одобряли приложение.",
"Manhwa and manga, collected from AniList, MyAnimeList, Kitsu, MangaUpdates and others":"Манхва и манга, собранные из AniList, MyAnimeList, Kitsu, MangaUpdates и других",
"Movies and games":"Фильмы и игры",
"Games and Russian names":"Игры и русские названия",
"Game covers":"Обложки игр",
"Covers belong to their owners.":"Обложки принадлежат их владельцам.",
"Fonts: Zen Antique, Zen Kaku Gothic New, Hahmlet, Chakra Petch, Bebas Neue, Playfair Display, Tektur and Oswald, under the SIL Open Font License.":"Шрифты: Zen Antique, Zen Kaku Gothic New, Hahmlet, Chakra Petch, Bebas Neue, Playfair Display, Tektur и Oswald, лицензия SIL Open Font License.",
"Designed by {0}, built with Claude.":"Дизайн: {0}. Сделано вместе с Claude.",
"Watching":"Смотрю",
"Reading":"Читаю",
"Playing":"Играю",
"To watch":"В планах",
"To read":"В планах",
"To play":"В планах",
"Finished":"Закончено",
"finished":"закончено",
"Dropped":"Брошено",
"Episode":"Серия",
"Chapter":"Глава",
"Hours":"Часы",
"Minute":"Минута",
"Anime":"Аниме",
"Manhwa":"Манхва",
"Games":"Игры",
"Movies":"Фильмы",
"Manga":"Манга",
"Manhua":"Маньхуа",
"Movie":"Фильм",
"By rank":"По оценке",
"Newest first":"Сначала новые",
"A to Z":"По алфавиту",
"Sunset":"Закат",
"Spring":"Весна",
"Neon city":"Неон",
"Space":"Космос",
"Menu":"Меню",
"Settings":"Настройки",
"sync has a problem":"проблема с синхронизацией",
"Your lists":"Твои списки",
"Search your titles":"Поиск по твоим названиям",
"This list in numbers":"Этот список в цифрах",
"Add a title":"Добавить название",
"Lists":"Списки",
"Back to the menu":"Назад в меню",
"Add a list":"Новый список",
"Share my wall":"Поделиться",
"Close":"Закрыть",
"Show covers":"Показать обложки",
"Show the wall":"Показать стену",
"All":"Все",
"average {0}":"средняя {0}",
"{0} in numbers":"{0} в цифрах",
"Your ratings":"Твои оценки",
"{0} rated {1}":"{0} с оценкой {1}",
"Tap to see only these":"Нажми, чтобы увидеть только их",
"Finished by year":"Закончено по годам",
"{0} without a date":"{0} без даты",
"Counted from {0} of {1} tags. The others have no number saved.":"Посчитано по {0} из {1} табличек. У остальных число не записано.",
"Just started":"Только начато",
"of":"из",
"One more":"Ещё одна",
"That was the last one":"Это была последняя",
"Finish it":"Закончить",
"Undo":"Отменить",
"No rank":"Без оценки",
"Favorites":"Любимое",
"Favorite":"Любимое",
"favorite":"любимое",
"{0} out of 10":"{0} из 10",
"The wall is empty":"Стена пустая",
"Every title you finish hangs here on its own tag, and one more bird joins the sky.":"Всё, что ты закончишь, повиснет здесь на своей табличке, и в небе станет на одну птицу больше.",
"Every title you finish hangs here on its own tag, and one more petal joins the wind.":"Всё, что ты закончишь, повиснет здесь на своей табличке, и на ветру станет на один лепесток больше.",
"Every title you finish hangs here on its own tag, and one more window lights up.":"Всё, что ты закончишь, повиснет здесь на своей табличке, и в городе загорится ещё одно окно.",
"Every title you finish hangs here on its own tag, and one more star comes out.":"Всё, что ты закончишь, повиснет здесь на своей табличке, и на небе появится ещё одна звезда.",
"Hang the first one":"Повесить первую",
"Nothing on this wall yet":"На этой стене пока пусто",
"Nothing here":"Здесь пусто",
"No title matches your search.":"Ничего не нашлось.",
"No tags with this state yet.":"Таких табличек пока нет.",
"Name of the title":"Название",
"Name of the game":"Название игры",
"Name of the movie":"Название фильма",
"Episode you are on":"Какая сейчас серия",
"Chapter you are on":"Какая сейчас глава",
"Hours you are on":"Сколько часов сыграно",
"Minute you are on":"Какая сейчас минута",
"Your rating":"Твоя оценка",
"Total":"Всего",
"Add one":"Прибавить один",
"Finished on":"Дата",
"Note":"Заметка",
"Episode you stopped at":"На какой серии бросил",
"Chapter you stopped at":"На какой главе бросил",
"Hours you stopped at":"Сколько часов сыграно",
"Minute you stopped at":"На какой минуте бросил",
"What made you drop it":"Почему бросил",
"ep {0}":"сер. {0}",
"ch {0}":"гл. {0}",
"{0} h":"{0} ч",
"min {0}":"мин. {0}",
"Searching…":"Ищу…",
"Best moment, how it ended, would you go back":"Лучший момент, чем закончилось, вернёшься ли ещё",
"Edit tag":"Табличка",
"New tag":"Новая табличка",
"Type to search":"Начни печатать",
"Save":"Сохранить",
"Hang it":"Повесить",
"Delete":"Удалить",
"Change the cover":"Сменить обложку",
"Add a cover from your photos":"Добавить обложку из фото",
"Add a cover":"Добавить обложку",
"Your title":"Название",
"That picture could not be opened":"Эта картинка не открылась",
"You already have this one":"Это уже есть в списке",
"Open it":"Открыть",
"Already on your wall":"Уже есть в списке",
"Add it anyway":"Всё равно добавить",
"Five favorites per list. Take one down first.":"Пять любимых на список. Сначала убери одно.",
"Not found online. Your own spelling is fine.":"В сети не нашлось. Можно оставить своё название.",
"Search is offline. You can still type the name yourself.":"Поиск не работает. Название можно вписать самому.",
"Give it a name first":"Сначала впиши название",
"Could not save. Your phone may be full.":"Не сохранилось. Возможно, на телефоне нет места.",
"Tag taken down":"Табличка снята",
"Edit {0}":"{0}",
"Name":"Название",
"World":"Мир",
"Words":"Слова",
"Watch episodes":"Смотрю серии",
"Watch movies":"Смотрю фильмы",
"Read":"Читаю",
"Play":"Играю",
"Place in the menu":"Место в меню",
"Move up":"Выше",
"Move down":"Ниже",
"This is your only list, so it can’t be deleted.":"Это твой единственный список, его нельзя удалить.",
"Delete this list":"Удалить список",
"Really delete {0}?":"Точно удалить «{0}»?",
"Really delete {0} and its {1} tag?":"Точно удалить «{0}»? Табличек: {1}",
"Really delete {0} and its {1} tags?":"Точно удалить «{0}»? Табличек: {1}",
"Back":"Назад",
"What you do with it":"Что ты с этим делаешь",
"Books, series, hobbies":"Книги, сериалы, хобби",
"Add this list":"Добавить список",
"Bring back":"Вернуть",
"Last backup {0}.":"Последняя копия: {0}.",
"No backup yet.":"Копии пока нет.",
"A backup is one file with everything in it.":"Копия это один файл, в котором есть всё.",
"Sync your devices":"Синхронизация",
"Moving pictures":"Живые картинки",
"On":"Вкл.",
"Off":"Выкл.",
"Lake in the menu":"Озеро в меню",
"Auto":"Авто",
"Auto follows the sun, so winter evenings come earlier.":"Авто следит за солнцем, поэтому зимой вечер наступает раньше.",
"Morning":"Утро",
"Day":"День",
"Evening":"Вечер",
"Night":"Ночь",
"Sounds":"Звуки",
"Language":"Язык",
"{0}, edit":"{0}, изменить",
"Back up":"Копия",
"Restore":"Вернуть",
"Backup made":"Копия готова",
"The backup did not work":"Копия не получилась",
"{0} tag restored":"Вернулась {0} табличка",
"{0} tags restored":"Табличек вернулось: {0}",
"That is not a Nafuda backup":"Это не копия Nafuda",
"Synced {0}":"Готово в {0}",
"Key no longer works":"Ключ больше не работает",
"Sync file is missing":"Файл не найден",
"GitHub says wait a bit":"GitHub просит подождать",
"Waiting for internet":"Нет интернета",
"Could not sync":"Не получилось",
"Changes travel by themselves whenever the app is open and online.":"Изменения уходят сами, когда приложение открыто и есть интернет.",
"To add another device, open Nafuda there, go to Sync your devices, and paste the same key.":"Чтобы добавить устройство, открой на нём Nafuda, зайди в «Синхронизацию» и вставь тот же ключ.",
"Sync now":"Обновить",
"Copy the key":"Копировать ключ",
"Treat the key like a password. It opens your GitHub gists, and nothing else.":"Береги ключ как пароль. Он открывает только твои GitHub gists.",
"Turn sync off on this device":"Выключить на этом устройстве",
"Your wall is kept as one unlisted file in your own GitHub account, and every device you connect stays the same.":"Твоя стена хранится одним скрытым файлом в твоём GitHub, и на всех твоих устройствах она одинаковая.",
"Open {0}. Only <b>gist</b> should be ticked.":"Открой {0}. Отмечен должен быть только <b>gist</b>.",
"GitHub’s key page":"страницу ключей GitHub",
"Choose how long it lasts, then tap <b>Generate token</b> and copy it.":"Выбери срок, нажми <b>Generate token</b> и скопируй ключ.",
"Paste it here.":"Вставь его сюда.",
"Your key":"Твой ключ",
"Connect":"Подключить",
"The key is saved only on this device. Never paste it in a chat.":"Ключ хранится только на этом устройстве. Никогда не отправляй его в чат.",
"Syncing":"Обновляю",
"Key copied":"Ключ скопирован",
"Copied":"Скопировано",
"Copy is blocked":"Копировать нельзя",
"Checking":"Проверяю",
"GitHub did not accept that key":"GitHub не принял этот ключ",
"That key has no gist permission":"У этого ключа нет доступа к gist",
"Could not reach GitHub. Try again.":"GitHub не отвечает. Попробуй ещё раз.",
"by {0}":"{0}",
"and {0} more":"и ещё {0}",
"Made with Nafuda":"Сделано в Nafuda",
"Your poster":"Твой постер",
"Share or save":"Отправить или сохранить",
"Save the picture":"Сохранить картинку",
"Hold the picture to save it":"Задержи палец на картинке",
"Share your wall":"Поделиться стеной",
"Which lists":"Какие списки",
"Make a poster":"Постер",
"Send as text":"Текстом",
"Name to show on the shared wall":"Имя на общей стене",
"Optional":"Необязательно",
"Include my notes":"Вместе с заметками",
"Anyone with the link can see these lists, but not change them. It keeps itself up to date.":"По ссылке можно смотреть списки, но не менять их. Она обновляется сама.",
"Save and share the link":"Сохранить и отправить",
"Make a link":"Сделать ссылку",
"Stop sharing":"Закрыть доступ",
"A link that keeps itself up to date needs sync first.":"Для ссылки, которая сама обновляется, нужна синхронизация.",
"Set up sync":"Настроить",
"Choose a list first":"Выбери список",
"One moment":"Секунду",
"Did not work, try again":"Не вышло, ещё раз",
"Your link is ready":"Ссылка готова",
"Link to your wall":"Ссылка на твою стену",
"Send the link":"Отправить ссылку",
"Try again":"Ещё раз",
"This browser blocks saving. Turn off Private mode.":"Браузер не даёт сохранять. Выключи приватный режим.",
"Put it on your Home Screen first":"Сначала добавь на экран «Домой»",
"Tap <b>Share</b> in Safari. If you don’t see it, tap <b>•••</b> first.":"Нажми <b>Поделиться</b> в Safari. Если не видно, сначала нажми <b>•••</b>.",
"Choose <b>Add to Home Screen</b>, then <b>Add</b>.":"Выбери <b>На экран «Домой»</b>, потом <b>Добавить</b>.",
"Open <b>Nafuda</b> from its icon and start there.":"Открой <b>Nafuda</b> с иконки и начни там.",
"The app keeps its own memory, so tags you make here in Safari would not move into it.":"У приложения своя память, поэтому таблички из Safari туда не перейдут."};
const say=(k,...a)=>((RU&&TEXT[k])||k).replace(/\{(\d)\}/g,(_,n)=>a[n]);
const dates=()=>RU?'ru':undefined;
/* 1 episode, 2 episodes, and the three Russian forms */
const many=(n,u)=>{const f={Episode:['серия','серии','серий'],Chapter:['глава','главы','глав'],Hours:['час','часа','часов'],Minute:['минута','минуты','минут']}[u];
  if(!RU)return u.toLowerCase().replace(/s$/,'')+(n===1?'':'s');const a=Math.floor(n)%100,b=a%10;return f[a>10&&a<20?2:b===1?0:b>1&&b<5?1:2]};
const nm=l=>RU&&START.some(d=>d.name===l.name)?say(l.name):l.name;

/* what kind of list it is decides the words it uses */
const KIND={
  watch:{now:'Watching',next:'To watch',unit:'Episode'},
  read:{now:'Reading',next:'To read',unit:'Chapter'},
  play:{now:'Playing',next:'To play',unit:'Hours'},
  film:{now:'Watching',next:'To watch',unit:'Minute'}
};
const START=[
  {id:'anime',name:'Anime',kind:'watch',sky:'sun',src:'ANIME'},
  {id:'manhwa',name:'Manhwa',kind:'read',sky:'moon',src:'MANGA'},
  {id:'games',name:'Games',kind:'play',sky:'eclipse',src:'steam'},
  {id:'movies',name:'Movies',kind:'film',sky:'film',src:'film'}
];
const SKIES=['sun','moon','eclipse','film'],SRC=['ANIME','MANGA','steam','film'];
const SORT={best:'By rank',new:'Newest first',az:'A to Z'};

/* storage: everything stays on this phone */
let dbp;
const open=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open('nafuda',1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('items',{keyPath:'id'});r.result.createObjectStore('kv')};
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(store,mode,fn)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction(store,mode),r=fn(t.objectStore(store));
  t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)})};
const RO=/^#w=([0-9a-f]{20,40})$/.exec(location.hash)?.[1]; /* someone else's wall, opened from a share link */
const putItem=x=>RO?0:tx('items','readwrite',s=>s.put(x));
const saveItem=x=>{x.mod=Date.now();delete S.gone[x.id];const p=putItem(x);later();return p};
const dropItem=async id=>{S.gone[id]=Date.now();S.items=S.items.filter(i=>i.id!==id);await tx('items','readwrite',s=>s.delete(id));await saveSet();later()};
const saveSet=()=>RO?0:tx('kv','readwrite',s=>s.put({lists:S.lists,list:S.list,view:S.view,sort:S.sort,backedUp:S.backedUp,still:S.still,look:2,gone:S.gone,goneL:S.goneL},'set'));

const S={items:[],lists:START,list:'anime',view:'tags',sort:'best',filter:'all',q:'',backedUp:0,gone:{},goneL:{},owner:''};
const L=()=>S.lists.find(l=>l.id===S.list)||S.lists[0];
const K=()=>KIND[L().kind]||KIND.watch;
const names=()=>({done:say('Finished'),now:say(K().now),next:say(K().next),drop:say('Dropped')});

/* three worlds: 'sun' is the samurai sunset, 'moon' the Korean spring, 'eclipse' the pixel city */
const WORLD={sun:'Sunset',moon:'Spring',eclipse:'Neon city',film:'Space'};
const GROUND={sun:'#33172b',moon:'#dfeae8',eclipse:'#0c0d20',film:'#070914'};
const SIDE=matchMedia('(min-width:960px) and (min-height:540px)'),shot=w=>`w-${w}${SIDE.matches?'-tall':''}.webp`;
const BAR={sun:'#7a3560',moon:'#58a3bd',eclipse:'#1b1638',film:'#080a18'};
const ICON={
  sun:'<path d="M1.5 4.500C7 6.3 15 6.3 20.5 4.5L21 7.2H1zM4 7.2h2.6L6.2 19H3.4zM15.4 7.2H18l.6 11.8h-2.8zM3.5 10.2h15v2h-15z" fill="currentColor"/>',
  moon:'<g fill="currentColor" transform="translate(11 11.5)">'+[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-1.500C-4.5-3.5-4-9.5-.9-9.8L0-8.6.9-9.800C4-9.5 4.5-3.5 0-1.5Z"/>`).join('')+'</g>',
  eclipse:'<path fill="currentColor" d="M5 5h12v2h2v2h2v8h-5v-2h-2v-2H8v2H6v2H1V9h2V7h2z"/><path fill="var(--bg)" d="M6 8h2v1.5h1.5v2H8V13H6v-1.5H4.5v-2H6zM14 8h2v2h-2zM16 10.5h2v2h-2z"/>',
  film:'<path fill="currentColor" d="M2 9.5h18V19H2zM1.7 6.3 18.7 2.6l.7 3L2.4 9.3z"/><path fill="var(--bg)" d="m5.2 5.6 2.3 2.5 2-.45-2.3-2.5zM10.6 4.4l2.3 2.5 2-.45-2.3-2.5zM9 11.7v5.2l4.6-2.6z"/>'
};
/* city windows, in the order they light up */
const LIGHTS=[[[1364,103],[1554,218],[1522,85],[1522,174],[1364,244],[1586,218],[1364,56],[1457,218],[1490,41],[1522,129],[1554,394],[1554,41],[1490,174],[1522,41],[1457,41],[1490,85],[1554,129],[1586,85],[1396,103],[1457,174],[1457,85],[1554,174],[1396,244],[1490,218],[1586,174],[1364,150],[1364,197],[1586,41]],[[678,70],[390,335],[558,266],[424,185],[626,360],[592,596],[390,235],[489,266],[592,360],[592,408],[424,435],[558,313],[626,266],[390,435],[558,219],[424,285],[523,172],[489,360],[489,172],[424,85],[592,219],[424,35],[523,266],[489,408],[626,219],[523,219],[523,408],[390,385],[592,313],[390,35],[626,408],[489,219],[523,360],[424,135],[558,360],[678,122],[390,85],[390,285]]];
const X='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const CROW=['M0 6C5 1 11 2 15 7 17 4 18 4 19 6L23 6 19 9C27 4 34 5 40 11 33 10 27 12 21 15 19 18 14 17 13 14 10 9 5 7 0 6Z',
 'M2 0C8 3 12 8 14 13L18 11C20 11 21 12 25 13L20 15C28 14 35 17 38 24 31 20 24 20 18 21L9 26 12 19C11 11 7 5 2 0Z',
 'M0 14C6 9 12 9 16 12 17 6 22 1 30 0 25 4 23 9 23 13L28 13 23 17C20 20 15 19 13 17 9 14 4 14 0 14Z'];

const rnd=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h^=h>>>13;return(h>>>0)/4294967296}};
const mine=()=>S.items.filter(i=>i.list===S.list);

/* the moving picture over the still one: every part only slides, turns or fades, so nothing is redrawn */
const LIVE={"sun": "<b class=\"lg\" style=\"--x:80.5%;--y:46%;--w:34%;--X:60%;--Y:40%;--W:90%;--c:#ffd98a;--t:5s\"></b>", "moon": "<b class=\"wr\" style=\"--x:66%;--y:86%;--X:38%;--Y:74%;--z:1;--t:7s;--d:-2s\"></b><b class=\"wr\" style=\"--x:92%;--y:80%;--X:88%;--Y:70%;--z:0.8;--t:9s;--d:-5s\"></b>", "eclipse": "<b class=\"rn\"></b><b class=\"lg\" style=\"--x:70%;--y:45%;--w:12%;--X:34%;--Y:44%;--W:30%;--c:#ff4f9a;--t:2.6s\"></b>", "film": "<b class=\"lg\" style=\"--x:74.5%;--y:26%;--w:34%;--X:55%;--Y:24%;--W:80%;--c:#ffb35a;--t:6s\"></b><b class=\"wr\" style=\"--x:83%;--y:93%;--X:66%;--Y:84%;--z:1.3;--t:6s;--d:-1s\"></b><b class=\"wr\" style=\"--x:60%;--y:88%;--X:30%;--Y:82%;--z:0.9;--t:9s;--d:-4s\"></b>"};
let liveT;
function alive(){
  const w=document.body.dataset.world;clearTimeout(liveT);
  for(const e of document.querySelectorAll('.mov'))if(e.dataset.s!==w||S.still){e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.remove()},400)}
  if(!LIVE[w]||S.still||still.matches||!CSS.supports('width:1cqw'))return;
  /* wait until the slide is over, then wake the picture up */
  liveT=setTimeout(async()=>{
    if(document.querySelector(`.mov[data-s=${w}]`))return;
    if(document.body.dataset.world!==w||S.still||document.querySelector(`.mov[data-s=${w}]`))return;
    const d=document.createElement('div');d.className='mov';d.dataset.s=w;d.innerHTML=LIVE[w];$('pics').append(d);
    await painted();d.classList.add('on')},480);
}
let lastCrow='';
function sky(){
  const l=L(),a=mine(),done=a.filter(i=>i.status==='done');
  const pic=document.querySelector(`.scene[data-s=${l.sky}]`);if(!pic.src)pic.src=shot(l.sky);
  if(document.body.dataset.world!==l.sky){document.body.dataset.world=l.sky;document.documentElement.style.background=GROUND[l.sky];document.querySelectorAll('.scene').forEach(e=>e.classList.toggle('on',e.dataset.s===l.sky));document.querySelector('meta[name=theme-color]').content=BAR[l.sky];alive()}
  $('n').textContent=done.length;
  $('name').textContent=nm(l);$('name').style.setProperty('--n',['44px','44px','44px','44px','44px','43px','36px','31px','27px','25px'][nm(l).length]||'20px');$('what').textContent=say('finished');const off=a.filter(i=>i.status==='drop').length;$('off').hidden=!off;$('off').textContent=off?off+' '+say('Dropped').toLowerCase():'';
  /* each finished title shows in the picture: a bird, a petal, or a lit window */
  const city=l.sky==='eclipse',film=l.sky==='film',spring=l.sky==='moon'||film;done.sort((x,y)=>x.at-y.at);
  $('art').setAttribute('viewBox',SIDE.matches?'0 0 800 1440':'0 0 1800 950');
  $('lights').innerHTML=city?LIGHTS[+SIDE.matches].slice(0,done.length).map(([x,y],k)=>`<g class="${done[k].id===lastCrow?'new':''}"><rect class="hz" x="${x-15}" y="${y-19}" width="30" height="38" rx="14"/><rect class="hy" x="${x-10}" y="${y-14}" width="20" height="28" rx="8"/><rect x="${x-6}" y="${y-9}" width="12" height="18" rx="5"/></g>`).join(''):'';
  const fly=city?[]:done.slice(-40).map((i,k,all)=>{
    const r=rnd(i.id),big=k===all.length-1,w=film?11+r()*11+(big?9:0):spring?9+r()*7+(big?5:0):13+r()*9+(big?14:0);
    const x=4+r()*(film?(innerWidth<700?31:46):spring?88:52),y=film?8+r()*42:spring?34+r()*42:18+r()*28;
    return `<svg class="${i.id===lastCrow?'new':''}" viewBox="${spring?'0 0 20 20':'0 0 40 26'}" width="${w.toFixed(0)}" style="left:${x.toFixed(1)}%;top:calc(var(--sat)*.7 + ${y.toFixed(1)}%);rotate:${(film?0:spring?r()*360:r()*26-13).toFixed(0)}deg${spring?`;color:${(film?['#fff6da','#ffe28a','#fff']:['#e0608c','#f08fb0','#fff'])[r()*3|0]}`:''}"><path d="${film?'M10 0C10.6 6.5 13.5 9.4 20 10 13.5 10.6 10.6 13.5 10 20 9.4 13.5 6.5 10.6 0 10 6.5 9.4 9.4 6.5 10 0Z':spring?'M10 19C2 14 1 6 7 1L10 4 13 1C19 6 18 14 10 19Z':CROW[r()*3|0]}"/></svg>`});
  $('crows').innerHTML=[0,1,2].map(g=>`<div>${fly.filter((_,k)=>k%3===g).join('')}</div>`).join('');
  lastCrow='';
}
SIDE.addEventListener('change',()=>{for(const e of document.querySelectorAll('.scene'))if(e.src)e.src=shot(e.dataset.s);if(!HOME)sky()});
function nav(){
  if(RO)$('nav').innerHTML=S.lists.map(l=>`<button data-l="${esc(l.id)}" data-w="${l.sky}" aria-current="${l.id===S.list}"><svg viewBox="0 0 22 22">${ICON[l.sky]}</svg><span>${esc(nm(l))}</span></button>`).join('');
  $('bHome').dataset.w=L().sky;
  $('bView').setAttribute('aria-label',S.view==='tags'?say('Show covers'):say('Show the wall'));
  $('bView').innerHTML=S.view==='tags'?'<svg viewBox="0 0 24 24"><path d="M4 4h6.5v7H4zM13.5 4H20v7h-6.5zM4 14h6.5v6H4zM13.5 14H20v6h-6.5z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 4h18M7 4v3.5M7 7.5 4.8 9v11h4.4V9zM17 4v3.5M17 7.5 14.8 9v11h4.4V9z"/></svg>';
  $('bSort').textContent=say(SORT[S.sort]);
  /* what this list adds up to */
  const a=mine(),c=k=>a.filter(i=>i.status===k).length,n=names(),rt=a.filter(i=>i.status==='done'&&i.rate);
  $('sum').innerHTML=a.length?`<span>${esc([...['now','next'].map(k=>c(k)&&`${c(k)} ${n[k].toLowerCase()}`),rt.length>1&&say('average {0}',(rt.reduce((t,i)=>t+i.rate,0)/rt.length).toFixed(1))].filter(Boolean).join(', ')||c('done')+' '+say('finished'))}</span><svg viewBox="0 0 24 24"><path d="M5 20v-6M12 20V5M19 20v-9"/></svg>`:'';
}
/* the numbers of one list, from what is already saved */
function numbers(){
  const a=mine(),n=names(),done=a.filter(i=>i.status==='done'),by=Array.from({length:10},(_,k)=>done.filter(i=>i.rate===k+1).length),top=Math.max(1,...by),rated=by.reduce((x,y)=>x+y,0);
  const c=k=>a.filter(i=>i.status===k).length,yr={};for(const i of done){const y=(i.date||'').slice(0,4);yr[y]=(yr[y]||0)+1}
  const years=Object.entries(yr).filter(([y])=>y).sort((x,y)=>y[0]-x[0]),most=Math.max(1,...years.map(y=>y[1]));
  const units=a.map(i=>i.status==='done'?i.total||i.cur||0:i.status==='next'?0:i.cur||0),sum=units.reduce((x,y)=>x+y,0),with_=units.filter(Boolean).length,u=K().unit,f=x=>x.toLocaleString(RU?'ru':'en');
  const long=u==='Minute'&&sum>=120,big=long?Math.round(sum/60):sum,word=many(big,long?'Hours':u);
  $('sheet').innerHTML=`<div class="in"><div class="hd"><h2>${say('{0} in numbers',esc(nm(L())))}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div>
   ${rated?`<div><div class="lab">${say('Your ratings')}${rated>1?', '+say('average {0}',(by.reduce((t,x,k)=>t+x*(k+1),0)/rated).toFixed(1)):''}</div><div class="hangs" role="img" aria-label="${by.map((x,k)=>x&&say('{0} rated {1}',x,k+1)).filter(Boolean).join(', ')}">${by.map((x,k)=>`<span><i class="r${k+1}" style="--l:${x?(.16+.84*x/top).toFixed(3):0};--i:${k}">${x?`<b>${x}</b>`:''}</i><small>${k+1}</small></span>`).join('')}</div></div>`:''}
   <div><div class="lab">${say('Tap to see only these')}</div><div class="four">${Object.entries(n).filter(([k])=>c(k)).map(([k,t])=>`<button type="button" data-k="${k}"><b>${c(k)}</b><small>${t}</small></button>`).join('')}</div></div>
   ${years.length?`<div><div class="lab">${say('Finished by year')}</div><div class="years">${years.map(([y,x])=>`<div><span>${y}</span><i style="--l:${(x/most).toFixed(3)}"></i><b>${x}</b></div>`).join('')}</div>${yr['']?`<p class="note">${say('{0} without a date',yr[''])}</p>`:''}</div>`:''}
   ${sum?`<p class="big"><b>${f(big)}</b> ${word}</p><p class="note" style="margin-top:-12px">${say('Counted from {0} of {1} tags. The others have no number saved.',with_,a.length)}</p>`:''}</div>`;
  if(with_===a.length&&sum)$('sheet').querySelector('.big+.note').remove();
  $('sheet').querySelector('.four').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;S.filter=b.dataset.k;$('sheet').close();$('findRow').hidden=false;chips();wall()};
  show($('sheet'));
}
function chips(){
  const n=names(),a=mine();
  $('chips').innerHTML=[['all',say('All')],...Object.entries(n)].filter(([k])=>k==='all'||a.some(i=>i.status===k)||S.filter===k).map(([k,t])=>`<button data-f="${k}" aria-pressed="${S.filter===k}">${k==='all'?'':`<i class="mini ${k}"></i>`}${t}</button>`).join('');
}
const shown=()=>{const q=S.q.trim().toLowerCase();
  const o={now:0,done:1,next:2,drop:3};
  return mine().filter(i=>(S.filter==='all'||i.status===S.filter)&&(!q||i.title.toLowerCase().includes(q)||(i.note||'').toLowerCase().includes(q)))
   .sort((a,b)=>(b.fav||0)-(a.fav||0)||(S.sort==='az'?a.title.localeCompare(b.title):S.sort==='best'?(b.rate||0)-(a.rate||0)||(a.status==='drop')-(b.status==='drop')||b.at-a.at:(S.filter==='all'?o[a.status]-o[b.status]:0)||(b.date||'').localeCompare(a.date||'')||b.at-a.at))};
const eye=self.IntersectionObserver&&new IntersectionObserver(a=>{for(const e of a)e.target.classList.toggle('live',e.isIntersecting)});
let hang='';
/* motion: each world opens in its own way */
const still=matchMedia('(prefers-reduced-motion:reduce)'),calm=()=>still.matches||document.hidden,R=(a,b)=>a+Math.random()*(b-a);
const SHAPE={moon:'<svg viewBox="0 0 20 20"><path d="M10 19C2 14 1 6 7 1L10 4 13 1C19 6 18 14 10 19Z"/></svg>',film:'<svg viewBox="0 0 20 20"><path d="M6 3C8-1 14 0 14 4 19 3 21 9 17 11 19 16 13 20 10 16 6 20 0 17 3 12-2 9 1 3 6 3Z"/></svg>'};
const painted=()=>new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k)));
/* the title screen and the lists: only one of them is awake at a time */
let HOME=!RO,want,moving=0;const VEIL=$('veil'),nap=t=>new Promise(k=>setTimeout(k,t));
if(RO)document.body.classList.remove('home');else document.body.dataset.world='menu';
const FONT={sun:'Antique',moon:'Hahmlet',eclipse:'Neon',film:'Bebas'};
const type=w=>document.fonts?.load(`20px ${FONT[w]}`,RU?'Aя':'A').catch(()=>{});
/* a small dot on the gear: green when every device has the same wall, red when something is wrong */
function dot(){const s=!Y.key?'':Y.err?navigator.onLine===false?'off':'bad':Y.msg?'ok':'';$('hSet').dataset.s=s;$('hSet').setAttribute('aria-label',say('Settings')+(s==='bad'?', '+say('sync has a problem'):''))}
/* the lake follows the clock */
const WIDE=matchMedia('(min-aspect-ratio:3/4)');let wk=0;
async function water(){
  if(RO)return;let t=lake.now(),u=lake.src(t,WIDE.matches);if(water.u===u)return;water.u=u;
  const load=async u=>{const im=new Image();im.className='lk';im.alt='';im.dataset.u=u;im.src=u;await im.decode();return im};let im;
  try{im=await load(u)}catch{if(water.u!==u)return;water.u='';if(document.querySelector('.lk').dataset.u)return;t='dusk';try{im=await load(lake.src(t,WIDE.matches))}catch{return}if(water.u)return}
  if(water.u&&water.u!==u)return; /* another one was asked for meanwhile */
  const old=[...document.querySelectorAll('.lk')],first=!old[0].dataset.u;document.documentElement.dataset.t=t;if(HOME)tint();old.at(-1).after(im);living(t);
  if(first||!HOME||calm())return old.forEach(e=>e.remove());
  im.animate([{opacity:0},{opacity:1}],{duration:900,easing:'ease-in-out'});setTimeout(()=>old.forEach(e=>e.remove()),920);
}
/* what moves on the lake at this hour: mist, sun on the ripples, a warm shimmer, fireflies */
function living(t){
  const e=$('lv');e.className=t;if(still.matches){e.innerHTML='';return}
  const dot=(n,f)=>Array.from({length:n},(_,k)=>{const v=f(k);return `<i style="${Object.entries(v).map(([a,b])=>`--${a}:${typeof b==='number'?+b.toFixed(3):b}`).join(';')}"></i>`}).join('');
  e.innerHTML=t==='dawn'?dot(4,k=>({x:[-.1,.12,-.05,.08][k],y:[50.5,55,58.5,63][k],w:[.62,.5,.56,.44][k],h:[.075,.06,.055,.05][k],o:[.66,.5,.4,.26][k],t:[34,27,41,31][k]+'s',d:-[9,17,4,22][k]+'s'}))
    :t==='day'?dot(16,k=>({x:R(-.2,.24),y:R(61,72),s:R(.5,1.15),t:R(1.8,3.6)+'s',d:-R(0,4)+'s'}))
    :t==='dusk'?dot(8,k=>({x:R(-.035,.035),y:62.2+k*1.15,w:R(.05,.12),t:R(2.2,4.2)+'s',d:-R(0,4)+'s'}))
    :dot(13,k=>({x:R(-.21,.21),y:R(44,66),a:R(-.05,.05),b:R(-.05,.02),c:R(-.05,.05),e:R(-.06,.03),s:R(.7,1.25),t:R(9,17)+'s',d:-R(0,16)+'s',f:R(2.6,4.6)+'s'}));
}
const tint=()=>{const c=lake.ink[document.documentElement.dataset.t];document.documentElement.style.background=c;document.querySelector('meta[name=theme-color]').content=c};
WIDE.addEventListener('change',water);setInterval(()=>{if(!document.hidden)water()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)water()});for(const e of['pageshow','focus'])addEventListener(e,()=>water());
/* sounds, made on the spot. Off until you turn them on, and they never stop your music */
let ear,earT;const wave=(f,to,at,len,vol,type='sine')=>{const o=ear.createOscillator(),g=ear.createGain(),t=ear.currentTime+.015+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(to,t+len*.6);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(g).connect(ear.destination);o.start(t);o.stop(t+len+.02)};
const SOUND={
  drop(){wave(430,1150,0,.13,.16);wave(700,1500,.1,.1,.06)},
  tick(){wave(1250,820,0,.05,.16,'triangle')},
  knock(){wave(330,150,0,.13,.34,'triangle');wave(1500,600,0,.03,.08,'triangle')},
  sun(){wave(120,52,0,.6,.5);[587,440,784,880].forEach((f,i)=>wave(f,f,.12+i*.11,.8,.11,'triangle'))},
  moon(){[784,988,1175,1568].forEach((f,i)=>{wave(f,f,i*.12,1.2,.1);wave(f*2.01,f*2.01,i*.12,.5,.03)})},
  eclipse(){[392,523,659,784,1047].forEach((f,i)=>wave(f,f,i*.075,.14,.05,'square'))},
  film(){wave(98,98,0,1.5,.3);wave(147,147,.08,1.4,.16);wave(294,294,.3,1.3,.08,'triangle');wave(440,440,.5,1.2,.06,'triangle')}
};
function sound(n){if(pref('snd')!=='1')return;try{if(navigator.audioSession)navigator.audioSession.type='ambient';ear??=new(self.AudioContext||self.webkitAudioContext)();
  const go=()=>SOUND[n]();if(ear.state==='running')go();else ear.resume().then(go).catch(()=>{});clearTimeout(earT);earT=setTimeout(()=>ear.suspend(),4000)}catch{}}
function home(){
  const n=l=>S.items.filter(i=>i.list===l.id&&i.status==='done').length;
  $('hList').innerHTML=S.lists.map(l=>`<button data-l="${esc(l.id)}" class="${l.id===S.list?'on':''}${nm(l).length>9?' long':''}"><b>${esc(nm(l))}</b><i>${n(l)}<u> ${say('finished')}</u></i></button>`).join('');
  $('hList').style.setProperty('--k',Math.max(4,S.lists.length));$('home').classList.toggle('calm',!!S.still);$('home').scrollLeft=0;dot();
}
/* touch the water and it answers */
$('home').addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.clientY<innerHeight*.55||calm()||S.still)return;
  const i=document.createElement('i');i.className='touch';i.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--z:${(.8+(e.clientY/innerHeight-.55)*3).toFixed(2)}`;$('stage').after(i);setTimeout(()=>i.remove(),1700)});
/* the back button steps aside while you scroll down */
{let y=0;addEventListener('scroll',()=>{const n=scrollY;if(Math.abs(n-y)>8){$('bHome').classList.toggle('away',n>y&&n>260);y=n}},{passive:true})}
const pick=b=>{for(const e of $('hList').querySelectorAll('button'))e.classList.toggle('on',e===b)};
async function room(id){ /* id of a list, or null for the menu */
  want=id;if(moving)return;moving=1;
  while(want!==undefined){const w=want;want=undefined;const l=S.lists.find(x=>x.id===w);
    for(const d of document.querySelectorAll('dialog[open]'))d.close();
    VEIL.className='on';if(!calm())await nap(170);
    HOME=!l;document.body.classList.toggle('home',HOME);
    if(l){S.list=l.id;S.filter='all';S.q=$('find').value='';$('findRow').hidden=true;draw();scrollTo(0,0);setTimeout(saveSet,500);
      await Promise.race([nap(900),Promise.all([type(l.sky),document.querySelector(`.scene[data-s=${l.sky}]`).decode().catch(()=>{})])])}
    else{document.body.dataset.world='menu';tint();alive();draw();scrollTo(0,0)}
    await painted();VEIL.className=''}
  moving=0;
}
const enter=id=>{sound('drop');try{history.pushState({l:id},'')}catch{}return room(id)};
const leave=()=>{if(history.state?.l)history.back();else room(null)};
if(!RO){try{history.replaceState(null,'')}catch{}addEventListener('popstate',e=>room(e.state?.l??null))}
let gliding=null;
function glide(from,o=0){const w=$('wall');gliding?.cancel();w.style.transform='';if(calm())return;
  gliding=w.animate([{transform:`translate3d(${from}px,0,0)`,opacity:o},{transform:'translate3d(0,0,0)',opacity:1}],{duration:320,easing:'cubic-bezier(.22,.8,.24,1)',fill:'backwards'})}
function go(id,dir=1){if(S.list===id||!S.lists.some(x=>x.id===id))return;
  S.list=id;S.filter='all';S.q=$('find').value='';$('findRow').hidden=true;draw();scrollTo(0,0);glide(64*dir);setTimeout(saveSet,500)}
/* bits that jump out of a tag */
/* a real throw: gravity worked out for ten points on the way */
const arc=(dx,up,tr)=>Array.from({length:11},(_,i)=>{const q=i/10;return{transform:`translate3d(${(dx*1.1*q).toFixed(1)}px,${(up*2.6*q+(300-up*2.6)*q*q).toFixed(1)}px,0) rotate(${(tr*q).toFixed(0)}deg)`,opacity:q<.6?1:+((1-q)/.4).toFixed(2)}});
function burst(x,y,n,world){
  if(calm())return;const f=$('fx');
  for(let k=0;k<n;k++){const e=document.createElement('s'),z=world==='eclipse'?[6,10,14][k%3]:R(12,26),a=R(-Math.PI*.95,-Math.PI*.05),v=R(90,260),dx=Math.cos(a)*v,up=Math.sin(a)*v,t=R(700,1200);
    e.style.cssText=`left:${x}px;top:${y}px;width:${z}px;height:${z}px;color:${({sun:['#ffd9a0','#ff7350','#fff'],moon:['#e0608c','#f7a9c1','#fff'],eclipse:['#ffd23f','#5ff0e0','#ff6b57'],film:['#fff6da','#ffeaa8','#fff']})[world][k%3]}`;
    e.innerHTML=SHAPE[world]||'';if(!SHAPE[world])e.style.background='currentColor';if(world==='sun')e.style.height='3px';
    f.append(e);const turnBy=world==='eclipse'?0:R(-540,540);
    e.animate(arc(dx,up,turnBy),{duration:t,easing:'linear'}).onfinish=()=>e.remove()}
}
function cheer(world){ /* a finished title */
  if(calm())return;const f=$('fx'),d=document.createElement('div');d.className='cheer '+world;
  d.innerHTML=world==='sun'?'<b></b>':world==='eclipse'?'<span>CLEAR!</span>':world==='film'?'<div class="clap"><i></i><u></u></div>':'';
  if(world==='moon')d.innerHTML=Array.from({length:20},()=>`<s style="left:${R(-30,70).toFixed(0)}%;top:${R(-25,60).toFixed(0)}%;--s:${R(12,34).toFixed(0)}px;--d:${R(0,.5).toFixed(2)}s;--t:${R(200,800).toFixed(0)}deg;color:${['#e0608c','#f7a9c1','#fff'][R(0,3)|0]}">${SHAPE.moon}</s>`).join('');
  f.append(d);setTimeout(()=>d.remove(),1900);
}
const tagEl=id=>[...document.querySelectorAll('#wall [data-i]')].find(e=>e.dataset.i===id);
function pop(id,n,world){const e=tagEl(id);if(!e)return;const b=e.getBoundingClientRect();if(b.top<innerHeight)burst(b.left+b.width/2,b.top+Math.min(b.height/2,innerHeight-b.top-40),n,world)}

const PIN='<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14.500v8"/><path d="M8 2h8l-1 6.500 3 3.500v2H6v-2l3-3.500z"/></svg>';
function tag(i,ranked){
  const r=rnd(i.id),n=i.title.length,fs=n<=11?23:n<=16?19:n<=34?(i.rate===10&&n>20?14:16):n<=54?14:13;
  const t=`<span><i>${esc(i.title)}</i></span>`;
  const seal=i.rate&&(i.status==='drop'||!(ranked&&i.rate<10))?`<em>${i.rate}</em>`:'';
  let f;
  if(i.status==='now'){const p=i.total?Math.min(1,(i.cur||0)/i.total):i.cur?.35:.12,e=i.cur?`<em class="p">${i.total&&String(i.cur).length+String(i.total).length<6?i.cur+'/'+i.total:i.cur}</em>`:'';
    f=`<span class="face">${t}${e}</span><span class="face inked" style="clip-path:inset(${(100-p*100).toFixed(1)}% 0 0)">${t}${e}</span>`}
  else if(i.status==='drop')f=`<span class="face a">${t}${seal}</span><span class="face b">${t}${seal}</span>`;
  else f=i.rate===10?`<span class="face">${t}</span>${seal}`:`<span class="face">${t}${seal}</span>`;
  return `<button class="tag ${i.status} ${i.rate&&i.status!=='now'&&i.status!=='next'?'r r'+i.rate:''} ${hang===i.id?'hang':''}${i.fav&&!ranked?' fv':''}" data-i="${esc(i.id)}" style="--fs:${fs}px;--r:${(r()*1.6-.8).toFixed(2)}deg" aria-label="${esc(i.title)}, ${names()[i.status].toLowerCase()}${i.status==='drop'&&i.cur?', '+spot(i):''}${i.rate?', '+say('{0} out of 10',i.rate):''}${i.fav?', '+say('favorite'):''}">${f}${i.fav?PIN:''}</button>`;
}
/* what you are in the middle of: a long plank, inked as far as you got */
const step=()=>L().kind==='film'?15:1;
const where=(i,u)=>{const n=i.cur+(i.total?` ${say('of')} ${i.total}`:'');return u==='Hours'?n+' '+many(i.total||i.cur,u):say(u)+' '+n};
const spot=i=>i.cur?say({Episode:'ep {0}',Chapter:'ch {0}',Hours:'{0} h',Minute:'min {0}'}[K().unit]||'{0}',i.cur):'';
const plank=i=>{const p=i.total?Math.min(1,(i.cur||0)/i.total):i.cur?.35:0,u=K().unit,t=`<b>${esc(i.title)}</b><small>${i.cur?where(i,u):say('Just started')}</small>`;
  return `<div class="plank ${hang===i.id?'hang':''}"><button class="long" data-i="${esc(i.id)}" aria-label="${esc(i.title)}, ${K().now.toLowerCase()}"><span>${t}</span><span class="ink" style="clip-path:inset(0 ${(100-p*100).toFixed(1)}% 0 0)" aria-hidden="true">${t}</span>${i.fav?PIN:''}</button>${RO?'':`<button class="one" data-p="${esc(i.id)}" aria-label="${esc(i.title)}, +${step()} ${many(step(),u)}">+${step()}</button>`}</div>`};
const undo={id:'',from:0,t:0};
async function more(id){const i=S.items.find(x=>x.id===id);if(!i)return;if(i.total&&i.cur>=i.total)return edit(id);
  sound('tick');const from=i.cur||0;if(undo.id!==id||Date.now()-undo.t>6000)undo.from=from;undo.id=id;undo.t=Date.now();
  i.cur=from+step();if(i.total)i.cur=Math.min(i.cur,i.total);const old=document.querySelector(`[data-p="${CSS.escape(id)}"]`).parentNode,d=document.createElement('div');d.innerHTML=plank(i);const nu=d.firstChild,a=old.querySelector('.ink').style.clipPath,k=nu.querySelector('.ink'),b=k.style.clipPath;
  old.querySelector('.long').replaceWith(nu.querySelector('.long'));if(!calm())k.animate([{clipPath:a},{clipPath:b}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
  if(i.total&&i.cur===i.total)toast(say('That was the last one'),say('Finish it'),()=>edit(id));
  else{const back=undo.from,u=K().unit;toast(u==='Hours'?`${i.cur} ${many(i.cur,u)}`:`${say(u)} ${i.cur}`,say('Undo'),async()=>{undo.id='';const x=S.items.find(j=>j.id===id);if(!x)return;x.cur=back;await saveItem(x);if(!HOME)draw()})}
  await saveItem(i)}
function ranks(a){
  const pins=a.filter(i=>i.fav&&i.status!=='now'),by=f=>a.filter(i=>!pins.includes(i)&&f(i)),g=[[say('Favorites'),pins]];for(let n=10;n;n--)g.push([n,by(i=>(i.status==='done'||i.status==='drop')&&i.rate===n)]);
  g.push([say('No rank'),by(i=>i.status==='done'&&!i.rate)],[say(K().next),by(i=>i.status==='next')],[say('Dropped'),by(i=>i.status==='drop'&&!i.rate)]);
  const now=by(i=>i.status==='now'),rest=g.filter(([,x])=>x.length);
  return (now.length?`<div class="planks">${now.map(plank).join('')}</div>`:'')+(rest.length?`<div class="tags ranked">${rest.map(([n,x])=>`<span class="pair">${n===10?'':`<span class="rank ${+n?'r'+n:'txt'}"><b>${n}</b></span>`}${tag(x[0],x!==pins)}</span>${x.slice(1).map(i=>tag(i,x!==pins)).join('')}`).join('')}</div>`:'')}
const src=i=>typeof i.cover==='string'&&/^(https:|data:image\/)/.test(i.cover)?i.cover:'';
const cov=i=>`<button class="cov ${i.status} ${i.rate?'r'+i.rate:''}" data-i="${esc(i.id)}"><span class="pic"><u>${esc(i.title)}</u>${src(i)?`<img src="${esc(pic(i))}" alt="" loading="lazy" style="position:relative" data-c="1">`:''}${i.rate?`<em>${i.rate}</em>`:''}</span>${i.fav?PIN:''}<span>${esc(i.title)}</span></button>`;
function wall(){
  const a=shown(),l=L();
  if(!mine().length&&!RO)$('wall').innerHTML=`<div class="pegs"></div><div class="empty"><h2>${say('The wall is empty')}</h2><p>${say('Every title you finish hangs here on its own tag, and '+{sun:'one more bird joins the sky.',moon:'one more petal joins the wind.',eclipse:'one more window lights up.',film:'one more star comes out.'}[l.sky])}</p><button class="btn" data-new>${say('Hang the first one')}</button></div>`;
  else if(!mine().length)$('wall').innerHTML='<div class="pegs"></div><div class="empty"><h2>'+say('Nothing on this wall yet')+'</h2></div>';
  else if(!a.length)$('wall').innerHTML=`<div class="empty"><h2>${say('Nothing here')}</h2><p>${S.q?say('No title matches your search.'):say('No tags with this state yet.')}</p></div>`;
  else $('wall').innerHTML=S.view==='tags'?(S.sort==='best'?ranks(a):`<div class="tags">${a.map(i=>tag(i)).join('')}</div>`):`<div class="covers">${a.map(cov).join('')}</div>`;
  hang='';
  if(eye){eye.disconnect();document.querySelectorAll('.done.r10').forEach(e=>eye.observe(e))}
}
const draw=()=>{if(HOME)return home();sky();nav();chips();wall()};

let tt;const TOAST=$('toast');
function toast(msg,label,fn){clearTimeout(tt);(document.querySelector('dialog[open]')||document.body).append(TOAST);TOAST.innerHTML=`<span></span>${label?'<button type="button"></button>':''}`;TOAST.firstChild.textContent=msg;
  if(label){const b=TOAST.lastChild;b.textContent=label;b.onclick=()=>{TOAST.className='';fn()}}
  void TOAST.offsetWidth;TOAST.className='on';tt=setTimeout(()=>TOAST.className='',label?6000:2600)}
function show(d){d.showModal();d.scrollTop=0;document.body.classList.add('lock')}
for(const d of document.querySelectorAll('dialog')){d.addEventListener('close',()=>{document.body.classList.remove('lock');if(d.contains(TOAST))document.body.append(TOAST)});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()})}

/* finding a title online. Only the words you type are sent. */
async function steam(q,signal,seen){
  const api='https://www.wikidata.org/w/api.php?origin=*&format=json&';
  const r=await(await fetch(api+'action=query&list=search&srnamespace=0&srlimit=8&srsearch='+encodeURIComponent(q+' haswbstatement:P1733'),{signal})).json();
  const ids=(r.query?.search||[]).map(x=>x.title);seen?.(ids.length);if(!ids.length)return[];
  const e=(await(await fetch(api+'action=wbgetentities&props=labels|claims&languages=en|mul&ids='+ids.join('|'),{signal})).json()).entities;
  return ids.map(id=>{const c=e[id]?.claims||{},app=c.P1733?.[0]?.mainsnak?.datavalue?.value;
    return{title:e[id]?.labels?.en?.value||e[id]?.labels?.mul?.value,year:(c.P577?.map(x=>x.mainsnak?.datavalue?.value?.time?.slice(1,5)).filter(Boolean).sort()[0])||'',cover:/^\d+$/.test(app)?`https://cdn.cloudflare.steamstatic.com/steam/apps/${app}/library_600x900.jpg`:''}}).filter(x=>x.title);
}
async function wiki(q,word,ok,no,signal,more){
  const j=await(await fetch('https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&generator=search&gsrlimit=12&prop=pageimages|description&piprop=thumbnail&pithumbsize=400&pilimit=20&pilicense=any&gsrsearch='+encodeURIComponent(q+' '+word),{signal})).json();
  return Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index).filter(x=>ok.test(x.description||'')&&!no.test(x.description))
    .slice(0,6).map(x=>({title:x.title.replace(/ \([^)]*(film|movie|game)[^)]*\)$/i,''),year:/\b(19|20)\d\d\b/.exec(x.description+' '+x.title)?.[0]||'',cover:(x.thumbnail?.source||'').split('?')[0],...(more?{about:x.description}:{})}));
}
const calmly=e=>{if(e.name==='AbortError')throw e;return[]};
/* a name typed in Russian: first find what it is called in English, then search as usual */
async function english(kind,q,signal){
  const ok={ANIME:/anime|manga|television series/i,MANGA:/manga|manhwa|webtoon|novel|comic/i,film:/\b(film|movie)/i,steam:/video game/i}[kind];
  const j=await(await fetch('https://www.wikidata.org/w/api.php?origin=*&format=json&action=wbsearchentities&language=ru&uselang=en&type=item&limit=25&search='+encodeURIComponent(q),{signal})).json();
  return[...new Set((j.search||[]).filter(x=>ok.test(x.description||'')&&!/franchise|soundtrack|character/i.test(x.description)).map(x=>x.label).filter(x=>x&&!/[а-яё]/i.test(x)))].slice(0,4);
}
async function lookup(kind,q,signal,early){
  if(!/[а-яё]/i.test(q))return find(kind,q,signal,early);
  const se=kind==='ANIME'&&(/^(.+?)[\s:,-]*(?:сезон|season)\s*(\d{1,2})$/i.exec(q)||/^(.+?)[\s:,-]*(\d{1,2})\s*(?:-?[а-я]{1,2})?\s*(?:сезон|season)$/i.exec(q));
  const out=[],put=a=>{for(const x of a)if(!out.some(y=>norm(y.title)===norm(x.title)&&y.year===x.year))out.push(x)},names=english(kind,se?se[1].trim():q,signal).catch(calmly);names.catch(()=>{});
  if(kind==='steam'||kind==='MANGA'){put(await(kind==='steam'?steam:find)(...(kind==='steam'?[q,signal]:[kind,q,signal])).catch(calmly));if(kind==='MANGA'&&out.length)return out.slice(0,8);if(out.length)early?.([...out])}
  const en=(await names).map(n=>se?n+' season '+se[2]:n);
  if(kind==='film')for(const a of await Promise.all(en.map(n=>find(kind,n,signal).catch(calmly).then(a=>a.filter(x=>norm(x.title).startsWith(norm(n))).slice(0,2)))))put(a);
  else if(out.length<(kind==='MANGA'?1:3)){ /* the two likeliest names are asked at the same time */
    const two=en.slice(0,2).map((n,k)=>find(kind,n,signal,k||kind!=='ANIME'?null:early));two.forEach(p=>p.catch(()=>{}));
    for(const[k,n]of en.entries()){put(await(two[k]||find(kind,n,signal)));if(out.length>2)break}}
  if(!out.length&&kind==='ANIME')put(await find(kind,q,signal));return out.slice(0,8);
}
/* what was already looked up is not asked twice */
const FOUND=new Map,key=(kind,q)=>kind+'|'+q.toLowerCase();
async function ask(kind,q,signal,early){
  const h=FOUND.get(key(kind,q))||await lookup(kind,q,signal,early);
  if(h.length&&!h[0].from){FOUND.set(key(kind,q),h);if(FOUND.size>40)FOUND.delete(FOUND.keys().next().value)}return h;
}
/* the line to a site is opened while the form opens, so the first search does not wait for it */
const HOSTS={ANIME:['api.tvmaze.com','en.wikipedia.org','static.tvmaze.com'],MANGA:['api.mangabaka.org','cdn.mangabaka.dev'],film:['en.wikipedia.org','upload.wikimedia.org'],steam:['www.wikidata.org','en.wikipedia.org','cdn.cloudflare.steamstatic.com']};
function near(kind){document.querySelectorAll('link[rel=preconnect]').forEach(e=>e.remove());
  for(const h of HOSTS[kind]||[]){const e=document.createElement('link');e.rel='preconnect';if(/^(api|en|www)\./.test(h))e.crossOrigin='anonymous';e.href='https://'+h;document.head.append(e)}}
async function find(kind,q,signal,early){
  if(kind==='steam'){
    /* console and phone games are not on Steam. Few hits there: ask Wikipedia right away */
    let w;const more=()=>w??=wiki(q,'video game',/\bvideo game\b/i,/series|franchise|soundtrack|list of|company|developer|character|genre|console|film|director|programmer|designer|composer|publisher|producer|writer|journalist|studio|streamer/i,signal);
    const a=await steam(q,signal,n=>{if(n<4)more().catch(()=>{})}).catch(e=>{if(e.name==='AbortError')throw e;return[]});if(a.length>3)return a;if(a.length)early?.(a);
    const b=await more().catch(e=>{if(e.name==='AbortError'||!a.length)throw e;return[]});
    const has=new Set(a.map(x=>x.title.toLowerCase()));return[...a,...b.filter(x=>!has.has(x.title.toLowerCase()))].slice(0,8);
  }

  if(kind==='film')return wiki(q,'film',/\b(film|movie|anime)\b/i,/series of|franchise|soundtrack|score|list of|festival|company|director|actor|actress|character|genre/i,signal);
  return kind==='ANIME'?anime(q,signal,early):manga(q,signal);
}
const get=async(u,signal)=>{const r=await fetch(u,{signal});if(!r.ok)throw Error(r.status);return r.json()};
/* anime: TVmaze keeps one show with all its seasons, so the seasons are offered one by one too */
async function anime(q,signal,early){
  const tv='https://api.tvmaze.com/',m=/^(.+?)[\s:,-]+(?:season|сезон|s)\s*(\d{1,2})$/i.exec(q)||/^(.+?)[\s:,-]*(\d{1,2})(?:st|nd|rd|th)?\s*(?:season|сезон)$/i.exec(q),base=m?m[1].trim():q,no=m?+m[2]:0;
  const row=x=>({id:x.id,title:x.name,year:(x.premiered||'').slice(0,4),total:0,cover:x.image?.original||x.image?.medium||'',thumb:x.image?.medium,type:''});
  const shows=async()=>{const a=(await get(tv+'search/shows?q='+encodeURIComponent(base),signal)).map(x=>x.show).filter(x=>x.genres?.includes('Anime')||x.type==='Animation'&&/^(Japanese|Chinese|Korean)$/.test(x.language||''));
    if(!no&&a[0]&&norm(a[0].name).startsWith(norm(base)))early?.([row(a[0])]); /* the best one at once, its seasons follow below it */
    const all=await Promise.all(a.slice(0,5).map((x,k)=>k===0||no?get(tv+`shows/${x.id}/seasons`,signal).catch(calmly):[]));
    const out=[];for(const[k,x]of a.slice(0,5).entries()){const main=row(x);let se=all[k];
      se=se.filter(z=>z.premiereDate);const each=z=>({title:x.name+' Season '+z.number,year:z.premiereDate.slice(0,4),total:z.episodeOrder||0,cover:z.image?.original||main.cover,thumb:z.image?.medium||main.thumb,type:''});
      if(no){const z=se.find(z=>z.number===no);if(z)out.push(no===1&&se.length===1?{...each(z),title:x.name}:each(z));continue}
      if(x.status==='Ended'&&se.length&&se.every(z=>z.episodeOrder))main.total=se.reduce((t,z)=>t+z.episodeOrder,0);
      out.push(main);if(se.length>1&&norm(x.name).includes(norm(base)))out.push(...se.filter(z=>z.number>1).slice(0,5).map(each))}
    return out};
  const films=async()=>no?[]:(await wiki(q,'anime film',/\bfilm\b/i,/series of|franchise|soundtrack|score|list of|festival|company|director|actor|actress|character|novel|album|song/i,signal,1)).filter(x=>norm(x.title).includes(norm(q))&&(/anim/i.test(x.about)||norm(x.title)===norm(q))).slice(0,3).map(x=>({...x,type:'Movie'}));
  let bad;const[a,b]=await Promise.all([shows().catch(e=>{if(e.name==='AbortError')throw e;bad=e;return[]}),films().catch(calmly)]);
  if(bad&&!b.length)throw bad;return(a.length&&norm(a[0].title)===norm(q)||!b.some(x=>norm(x.title)===norm(q))?[...a,...b]:[...b,...a]).slice(0,8);
}
/* manhwa, manga and manhua. Korean first, novels left out */
async function manga(q,signal){
  let a;try{a=(await get('https://api.mangabaka.org/v2/series/search?limit=12&content_rating=safe&content_rating=suggestive&q='+encodeURIComponent(q),signal)).data}
  catch(e){if(e.name==='AbortError')throw e;return(await wiki(q,'manhwa manga',/\b(manhwa|webtoon|manga|manhua|web comic|webcomic)\b/i,/character|list of|soundtrack|artist|author|magazine|publisher|film|television|anime/i,signal,1)).map(x=>({...x,type:/manhwa|korean|webtoon/i.test(x.about)?'Manhwa':'Manga',from:'Wikipedia'}))}
  const name=x=>{const t=x.titles||[],f=(l,o)=>t.find(y=>y.language===l&&(!o||y.traits?.includes('official')))?.title;return f('en',1)||f('en')||f('ko-Latn')||f('ja-Latn')||t[0]?.title};
  a=(a||[]).filter(x=>/^(manhwa|manga|manhua)$/.test(x.type)&&name(x));const hit=a.filter(x=>x.titles.some(t=>norm(t.title).includes(norm(q))));if(hit.length)a=hit;
  return[...a.filter(x=>x.type==='manhwa'),...a.filter(x=>x.type!=='manhwa')].slice(0,6).map(x=>({title:name(x).slice(0,120),year:(x.published?.start_date||'').slice(0,4),total:x.status==='completed'&&x.total_chapters||0,cover:x.cover?.x350||x.cover?.x250||'',thumb:x.cover?.x150,type:x.type[0].toUpperCase()+x.type.slice(1)}));
}
/* the same title twice: the letters decide, or the same picture from the search */
const norm=s=>String(s).toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu,'');
const twin=(title,cover,id)=>{const q=norm(title);return S.items.find(i=>i.list===S.list&&i.id!==id&&(q&&norm(i.title)===q||/^https:/.test(cover||'')&&(i.url===cover||i.cover===cover)&&!/season \d|part \d/i.test(title+i.title)))};
const shrink=blob=>new Promise((ok,no)=>{const u=URL.createObjectURL(blob),im=new Image();im.onload=()=>{const w=300,h=450,k=Math.max(w/im.width,h/im.height),c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.78))};im.onerror=no;im.src=u});
/* the small version of a cover that was just picked, until the good one is saved */
const SMALL=new Map,pic=i=>SMALL.get(i.cover)||src(i);
async function keepCover(id){ /* keep a copy so it shows with no internet. Never while a search may be going on */
  while($('sheet').open)await nap(500);
  const i=S.items.find(x=>x.id===id);if(!i||!/^https:/.test(i.cover||''))return;
  try{const u=i.cover,r=await fetch(u);if(!r.ok)return;const d=await shrink(await r.blob());const j=S.items.find(x=>x.id===id);if(j&&j.cover===u){j.url=u;j.cover=d;await putItem(j)}return true}catch{return false}
}

const FROM={ANIME:'TVmaze, Wikipedia',MANGA:'MangaBaka',film:'Wikipedia',steam:'Wikidata, Wikipedia'};
const badHost={};
async function covers(){ /* quietly, one at a time. A site that says no twice is left alone until next time */
  if(RO||navigator.onLine===false||covers.on)return;covers.on=1;
  for(const i of S.items.filter(i=>/^https:/.test(i.cover||'')).slice(0,40)){const h=new URL(i.cover).host;if(badHost[h]>1)continue;if(await keepCover(i.id)===false)badHost[h]=(badHost[h]||0)+1;await nap(300)}
  covers.on=0;
}
function edit(id){
  if(RO)return look(id);
  const old=S.items.find(i=>i.id===id),d=old?{...old}:{id:uid(),list:S.list,title:'',status:S.filter==='all'?'done':S.filter,rate:0,cur:0,total:0,date:today(),note:'',cover:'',at:Date.now()};
  const k=K(),n=names(),noun={play:'game',film:'movie'}[L().kind]||'title';
  $('sheet').innerHTML=`<form class="in" autocomplete="off">
   <div class="hd"><h2>${old?say('Edit tag'):say('New tag')}</h2><button type="button" class="x" aria-label="${say('Close')}">${X}</button></div>
   <div class="duo"><div id="prev" aria-hidden="true"></div><div><label for="fT">${say('Name of the '+noun)}</label><input id="fT" maxlength="120" enterkeyhint="done" autocapitalize="words" autocorrect="off" spellcheck="false" placeholder="${L().src||L().kind==='film'?say('Type to search'):''}"><p class="note" id="year"></p><button type="button" id="pick"></button></div></div>
   <input type="file" id="file" accept="image/*" hidden>
   <div id="dup" role="status" hidden></div>
   <div id="hits"></div>
   <div class="seg" id="seg">${Object.entries(n).map(([s,t])=>`<button type="button" data-s="${s}"><i class="mini ${s}"></i>${t}</button>`).join('')}</div>
   <div id="pProg"><label for="fC" id="lC"></label><div class="prog"><input id="fC" type="number" inputmode="numeric" min="0" placeholder="0"><span>${say('of')}</span><input id="fN" type="number" inputmode="numeric" min="0" placeholder="?" aria-label="${say('Total')}"><button type="button" id="plus" aria-label="${say('Add one')}">+1</button></div></div>
   <div id="pRate"><div class="lab">${say('Your rating')}</div><div class="rate" id="rate">${Array.from({length:10},(_,i)=>`<button type="button" data-r="${i+1}" aria-label="${say('{0} out of 10',i+1)}">${i+1}</button>`).join('')}</div></div>
   <div class="ticks"><button type="button" id="fv" aria-pressed="${!!d.fav}">${PIN}${say('Favorite')}</button></div>
   <div id="pDate"><label for="fD">${say('Finished on')}</label><input id="fD" type="date"></div>
   <div><label for="fO">${say('Note')}</label><textarea id="fO" maxlength="1000"></textarea></div>
   <div class="go"><button class="btn">${old?say('Save'):say('Hang it')}</button>${old?'<button type="button" class="btn q" id="del">'+say('Delete')+'</button>':''}</div></form>`;
  $('fT').value=d.title;$('fC').value=d.cur||'';$('fN').value=d.total||'';$('fD').value=d.date||'';$('fO').value=d.note||'';
  let paint=()=>{
    for(const b of $('seg').children)b.setAttribute('aria-pressed',b.dataset.s===d.status);
    [...$('rate').children].forEach((b,i)=>b.className=(i<d.rate?'on r':'off r')+(i+1));
    const off=d.status==='drop';$('pProg').hidden=d.status!=='now'&&!off;$('lC').textContent=say(k.unit+(off?' you stopped at':' you are on'));$('fO').placeholder=say(off?'What made you drop it':'Best moment, how it ended, would you go back');$('pDate').hidden=d.status!=='done';$('pRate').hidden=d.status==='next'||d.status==='now';
    $('year').textContent=[d.type&&say(d.type),d.year].filter(Boolean).join(', ');
    const p=$('pick'),s=pic(d);p.className=s?'has':'';p.setAttribute('aria-label',s?say('Change the cover'):say('Add a cover from your photos'));
    if(s){p.innerHTML='<img alt="">';p.firstChild.onerror=()=>{if(!SMALL.delete(d.cover))d.cover=d.url='';paint()};p.firstChild.src=s}else p.textContent=say('Add a cover');
  };
  const show1=()=>{const h=hang;hang='';$('prev').innerHTML=tag({...d,title:$('fT').value.trim()||say('Your title'),cur:+$('fC').value||0,total:+$('fN').value||0},0);hang=h;const b=$('prev').firstChild,x=document.createElement('div');x.className=b.className+' live';x.style.cssText=b.style.cssText;x.innerHTML=b.innerHTML;b.replaceWith(x);return x};
  const paint0=paint;paint=()=>{paint0();show1()};
  paint();$('sheet').firstChild.addEventListener('input',show1);
  $('seg').onclick=e=>{const b=e.target.closest('[data-s]');if(b){d.status=b.dataset.s;if(d.status==='done'&&!$('fD').value)$('fD').value=today();paint()}};
  $('rate').onclick=e=>{const b=e.target.closest('[data-r]');if(b){const v=+b.dataset.r;d.rate=d.rate===v?0:v;paint();if(!calm())$('prev').firstChild.animate([{transform:'rotate(6deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(2deg)'},{transform:'none'}],{duration:620,easing:'ease-out'})}};
  $('fv').onclick=()=>{if(!d.fav&&S.items.filter(i=>i.list===d.list&&i.fav&&i.id!==d.id).length>4)return toast(say('Five favorites per list. Take one down first.'));
    if(d.fav)delete d.fav;else d.fav=1;$('fv').setAttribute('aria-pressed',!!d.fav);sound('tick');paint()};
  /* already on this wall? Say so before it is added twice */
  let sure='';const hangIt=$('sheet').querySelector('.go .btn'),word0=hangIt.textContent;
  const check=()=>{const v=$('fT').value.trim(),x=old&&norm(v)===norm(old.title)?null:twin(v,old?'':d.url,d.id),b=$('dup');if(sure!==norm(v)){sure='';hangIt.textContent=word0}
    b.hidden=!x;if(!x)return null;const u=K().unit;
    b.innerHTML=`<span><b>${say('You already have this one')}</b><small>${esc([x.title!==v&&x.title,(x.title!==v?n[x.status].toLowerCase():n[x.status])+((x.status==='now'||x.status==='drop')&&x.cur?', '+where(x,u).toLowerCase():''),x.rate&&x.status!=='next'&&say('{0} out of 10',x.rate)].filter(Boolean).join(', '))}</small></span><button type="button">${say('Open it')}</button>`;
    b.lastChild.onclick=()=>{$('sheet').close();setTimeout(edit,80,x.id)};return x};
  $('plus').onclick=()=>$('fC').value=(+$('fC').value||0)+1;
  $('pick').onclick=()=>$('file').click();
  $('file').onchange=async e=>{const f=e.target.files[0];if(f)try{d.cover=await shrink(f);d.url='';paint()}catch{toast(say('That picture could not be opened'))}};
  let t,ac,got;if(!old)near(L().src||(L().kind==='film'?'film':''));
  $('fT').oninput=()=>{check();clearTimeout(t);ac?.abort();const q=$('fT').value.trim(),kind=L().src||(L().kind==='film'?'film':'');if(!kind||q.length<2){$('hits').innerHTML='';return}
    const rows=(h,busy)=>{
      $('hits').innerHTML=h.map((x,i)=>`<button type="button" data-h="${i}">${/^https:/.test(x.cover)?`<img src="${esc(x.thumb||x.cover)}" alt="" data-c="2">`:'<s></s>'}<span><b>${esc(x.title)}</b><small>${twin(x.title,x.cover,d.id)?`<em>${say('Already on your wall')}</em>`:esc([x.type&&say(x.type),x.year].filter(Boolean).join(', '))}</small></span></button>`).join('')||'<p>'+say(busy?'Searching…':'Not found online. Your own spelling is fine.')+'</p>';
      if(h.length&&(busy||FROM[kind]))$('hits').insertAdjacentHTML('beforeend',`<small class="from">${busy?say('Searching…'):say('From {0}',h[0].from||FROM[kind])}</small>`);
      $('hits').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const x=got=h[b.dataset.h];$('fT').value=x.title;if(x.cover){d.cover=d.url=x.cover;if(x.thumb&&x.thumb!==x.cover)SMALL.set(x.cover,x.thumb)}d.year=x.year;d.type=x.type||'';if(x.total)$('fN').value=x.total;$('hits').innerHTML='';$('fT').blur();paint();check()}};
    got=null;
    t=setTimeout(async()=>{ac=new AbortController();const mineAc=ac;
      try{if(!$('hits').firstChild)rows([],1);
        const h=await ask(kind,q,ac.signal,h=>{if(mineAc===ac&&!ac.signal.aborted&&!got)rows(h,1)});if(mineAc!==ac)return;
        if(!got)return rows(h); /* one was picked before the rest came: only its length may still be missing */
        const x=h.find(x=>x.title===got.title);if(x?.total&&!+$('fN').value){$('fN').value=x.total;show1()}
      }catch(e){if(e.name!=='AbortError'&&mineAc===ac&&!got)$('hits').innerHTML='<p>'+say('Search is offline. You can still type the name yourself.')+'</p>'}
    },FOUND.has(key(kind,q))?0:300)};
  $('sheet').firstChild.onsubmit=async e=>{e.preventDefault();clearTimeout(t);ac?.abort();
    const title=$('fT').value.trim();if(!title){$('fT').focus();return toast(say('Give it a name first'))}
    if(check()&&sure!==norm(title)){sure=norm(title);hangIt.textContent=say('Add it anyway');const b=$('dup');b.scrollIntoView({block:'center'});if(!calm())b.animate([{transform:'none'},{transform:'translateX(-9px)'},{transform:'translateX(8px)'},{transform:'translateX(-4px)'},{transform:'none'}],{duration:340});return}
    const was=old?.status;
    Object.assign(d,{title,cur:Math.max(0,+$('fC').value||0),total:Math.max(0,+$('fN').value||0),date:d.status==='done'?$('fD').value:'',note:$('fO').value.trim()});
    if(d.status==='next'||d.status==='now')d.rate=d.status==='now'?d.rate:0;
    if(d.status==='done'&&was!=='done')d.at=Date.now();
    try{await saveItem(d)}catch{return toast(say('Could not save. Your phone may be full.'))}
    const ix=S.items.findIndex(i=>i.id===d.id);ix<0?S.items.push(d):S.items[ix]=d;
    if(S.filter!=='all'&&S.filter!==d.status)S.filter='all';
    S.q='';$('find').value='';$('findRow').hidden=true;
    if(!old||was!==d.status)hang=d.id;
    $('sheet').close();
    const fin=d.status==='done'&&was!=='done',w=L().sky;sound(fin?w:'knock');if(fin){lastCrow=d.id;scrollTo(0,0)}
    draw();if(fin||!old||was!==d.status)painted().then(()=>{if(fin){cheer(w);const n=$('n');n.classList.remove('bump');void n.offsetWidth;n.classList.add('bump')}setTimeout(pop,fin?300:160,d.id,fin?18:9,w)});
    setTimeout(keepCover,2600,d.id);navigator.storage?.persist?.();
  };
  if(old)$('del').onclick=async()=>{$('sheet').close();const el=tagEl(d.id);if(el&&!calm())await el.animate([{transform:'none',opacity:1},{transform:'translateY(-8px) rotate(-5deg)',opacity:1,offset:.25},{transform:'translateY(420px) rotate(38deg)',opacity:0}],{duration:480,easing:'cubic-bezier(.5,0,.9,.6)'}).finished;await dropItem(d.id);draw();
    toast(say('Tag taken down'),say('Undo'),async()=>{await saveItem(old);S.items.push(old);hang=old.id;draw()})};
  show($('sheet'));if(!old&&matchMedia('(hover:hover)').matches)$('fT').focus();
}

const nextPos=()=>Math.max(0,...S.lists.map(l=>l.pos??0))+1;
function editList(id){
  const l=S.lists.find(x=>x.id===id),n=S.items.filter(i=>i.list===id).length,at=S.lists.indexOf(l),only=S.lists.length===1;let w=l.sky,k=l.kind;
  $('menu').innerHTML=`<form class="in" autocomplete="off"><div class="hd"><h2>${say('Edit {0}',esc(nm(l)))}</h2><button type="button" class="x" aria-label="${say('Close')}">${X}</button></div>
   <div><label for="en">${say('Name')}</label><input id="en" maxlength="16"></div>
   <div><div class="lab">${say('World')}</div><div class="three worlds" id="ew">${SKIES.map(x=>`<button type="button" data-w="${x}" style="background-image:url(w-${x}.webp)"><span>${say(WORLD[x])}</span></button>`).join('')}</div></div>
   ${l.src?'':`<div><div class="lab">${say('Words')}</div><div class="three two" id="ek"><button type="button" data-k="watch">${say('Watch episodes')}</button><button type="button" data-k="film">${say('Watch movies')}</button><button type="button" data-k="read">${say('Read')}</button><button type="button" data-k="play">${say('Play')}</button></div></div>`}
   ${only?'':`<div><div class="lab">${say('Place in the menu')}</div><div class="go" style="grid-template-columns:1fr 1fr"><button type="button" class="btn q" id="ml" ${at?'':'disabled'}>${say('Move up')}</button><button type="button" class="btn q" id="mr" ${at<S.lists.length-1?'':'disabled'}>${say('Move down')}</button></div></div>`}
   <button class="btn">${say('Save')}</button>${only?'<p class="note">'+say('This is your only list, so it can’t be deleted.')+'</p>':`<button type="button" class="btn q bad" id="rm">${say('Delete this list')}</button>`}
   <button type="button" class="back">${say('Back')}</button></form>`;
  $('en').value=nm(l);$('menu').scrollTop=0;const f=$('menu').firstChild;
  const paint=()=>{for(const b of $('ew').children)b.setAttribute('aria-pressed',b.dataset.w===w);if($('ek'))for(const b of $('ek').children)b.setAttribute('aria-pressed',b.dataset.k===k)};paint();
  const keep=async()=>{const v=$('en').value.trim();Object.assign(l,{name:v&&v!==nm(l)?v:l.name,sky:w,kind:k,mod:Date.now()});await saveSet();later();draw()};
  $('ew').onclick=e=>{const b=e.target.closest('[data-w]');if(b){w=b.dataset.w;paint()}};if($('ek'))$('ek').onclick=e=>{const b=e.target.closest('[data-k]');if(b){k=b.dataset.k;paint()}};
  const move=d=>async()=>{const a=[...S.lists];a.splice(at,1);a.splice(at+d,0,l);a.forEach((x,i)=>{if(x.pos!==i){x.pos=i;x.mod=Date.now()}});S.lists=a;await keep();editList(id)};
  if(!only){$('ml').onclick=move(-1);$('mr').onclick=move(1);
    $('rm').onclick=async()=>{const b=$('rm');if(!b.dataset.sure){b.dataset.sure=1;b.textContent=n?say(n>1?'Really delete {0} and its {1} tags?':'Really delete {0} and its {1} tag?',nm(l),n):say('Really delete {0}?',nm(l));b.classList.add('sure');return}
      for(const i of S.items.filter(i=>i.list===id))await dropItem(i.id);
      S.goneL[id]=Date.now();S.lists=S.lists.filter(x=>x!==l);if(S.list===id)S.list=S.lists[0].id;S.filter='all';await saveSet();later();draw();menu()}}
  f.querySelector('.back').onclick=menu;f.onsubmit=async e=>{e.preventDefault();await keep();menu()};
}
function addList(){
  let kind='watch',world=SKIES[S.lists.length%4];const back=START.filter(d=>!S.lists.some(l=>l.src===d.src));
  $('menu').innerHTML=`<form class="in" id="fl" autocomplete="off"><div class="hd"><h2>${say('Add a list')}</h2><button type="button" class="x" aria-label="${say('Close')}">${X}</button></div>
   ${back.length?`<div><div class="lab">${say('Bring back')}</div><div class="ticks">${back.map(d=>`<button type="button" data-back="${d.id}">${esc(nm(d))}</button>`).join('')}</div></div>`:''}
   <div><label for="ln">${say('Name')}</label><input id="ln" maxlength="16" placeholder="${say('Books, series, hobbies')}"></div>
   <div><div class="lab">${say('What you do with it')}</div><div class="three two" id="lk"><button type="button" data-k="watch">${say('Watch episodes')}</button><button type="button" data-k="film">${say('Watch movies')}</button><button type="button" data-k="read">${say('Read')}</button><button type="button" data-k="play">${say('Play')}</button></div></div>
   <div><div class="lab">${say('World')}</div><div class="three worlds" id="lw" style="margin-top:0">${SKIES.map(w=>`<button type="button" data-w="${w}" style="background-image:url(w-${w}.webp)"><span>${say(WORLD[w])}</span></button>`).join('')}</div></div>
   <button class="btn">${say('Add this list')}</button></form>`;
  const pk=()=>{for(const b of $('lk').children)b.setAttribute('aria-pressed',b.dataset.k===kind);for(const b of $('lw').children)b.setAttribute('aria-pressed',b.dataset.w===world)};pk();
  $('lw').onclick=e=>{const b=e.target.closest('[data-w]');if(b){world=b.dataset.w;pk()}};
  $('lk').onclick=e=>{const b=e.target.closest('[data-k]');if(b){kind=b.dataset.k;pk()}};
  const put=async l=>{S.lists=[...S.lists,l];await saveSet();later();home();enter(l.id)};
  $('fl').onsubmit=e=>{e.preventDefault();const name=$('ln').value.trim();if(!name)return $('ln').focus();put({id:uid(),name,kind,sky:world,pos:nextPos(),mod:Date.now()})};
  $('menu').querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{const d=START.find(x=>x.id===b.dataset.back);put({...d,id:S.goneL[d.id]?uid():d.id,pos:nextPos(),mod:Date.now()})});
  if(!$('menu').open)show($('menu'));
}
const TIMES={dawn:'Morning',day:'Day',dusk:'Evening',night:'Night'};
/* everyone whose work is in here */
function credits(){
  const a=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`,by=(u,t,x,l,lu)=>`<li>${a(u,t)}<span>${say(x)}${l?`. ${a(lu,l)}`:''}</span></li>`,cc='https://creativecommons.org/';
  $('menu').innerHTML=`<div class="in"><div class="hd"><h2>${say('Credits')}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div>
   <p class="note">${say('Nafuda finds titles and covers with the help of these open projects. It is not made or approved by them.')}</p>
   <ul class="cred">${by('https://www.tvmaze.com','TVmaze','Anime','CC BY-SA 4.0',cc+'licenses/by-sa/4.0/')}${by('https://mangabaka.org','MangaBaka','Manhwa and manga, collected from AniList, MyAnimeList, Kitsu, MangaUpdates and others','CC BY-NC-SA 4.0',cc+'licenses/by-nc-sa/4.0/')}${by('https://www.wikipedia.org','Wikipedia','Movies and games','CC BY-SA 4.0',cc+'licenses/by-sa/4.0/')}${by('https://www.wikidata.org','Wikidata','Games and Russian names','CC0',cc+'publicdomain/zero/1.0/')}${by('https://store.steampowered.com','Steam','Game covers')}</ul>
   <p class="note">${say('Covers belong to their owners.')}</p>
   <p class="note">${say('Fonts: Zen Antique, Zen Kaku Gothic New, Hahmlet, Chakra Petch, Bebas Neue, Playfair Display, Tektur and Oswald, under the SIL Open Font License.')}</p>
   <p style="margin:0">${say('Designed by {0}, built with Claude.','<b>Drystan</b>')}</p><button type="button" class="back">${say('Back')}</button></div>`;
  $('menu').scrollTop=0;$('menu').querySelector('.back').onclick=menu;
}
function menu(){ /* everything that belongs to no single list */
  const c=l=>S.items.filter(i=>i.list===l.id).length;
  const last=S.backedUp?say('Last backup {0}.',new Date(S.backedUp).toLocaleDateString(dates(),{day:'numeric',month:'long',year:'numeric'}).replace(/\s?г\.$/,'')):say('No backup yet.');
  $('menu').innerHTML=`<div class="in"><div class="hd"><h2>${say('Settings')}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div>
   <div class="rows acts"><button type="button" id="gSync"><b>${say('Sync your devices')}</b><small>${Y.key?esc(Y.msg||say('On')):say('Off')}</small></button>${still.matches||!CSS.supports('width:1cqw')?'':`<button type="button" id="gLive" aria-pressed="${!S.still}"><b>${say('Moving pictures')}</b><small>${S.still?say('Off'):say('On')}</small></button>`}<button type="button" id="gSnd" aria-pressed="${pref('snd')==='1'}"><b>${say('Sounds')}</b><small>${pref('snd')==='1'?say('On'):say('Off')}</small></button><button type="button" id="gLang"><b>${say('Language')}</b><small>${RU?'Русский':'English'}</small></button><button type="button" id="gCred"><b>${say('Credits')}</b><small></small></button></div>
   <div id="gTime"><div class="lab">${say('Lake in the menu')}</div><div class="seg">${['',...Object.keys(TIMES)].map(t=>`<button type="button" data-t2="${t}" aria-pressed="${(TIMES[pref('lake')]?pref('lake'):'')===t}">${say(TIMES[t]||'Auto')}</button>`).join('')}</div><p class="note">${say('Auto follows the sun, so winter evenings come earlier.')}</p></div>
   <div><div class="lab">${say('Your lists')}</div><div class="rows acts mine">${S.lists.map(l=>`<button type="button" data-e="${esc(l.id)}"><svg viewBox="0 0 22 22" style="color:var(--acc)">${ICON[l.sky]}</svg><b>${esc(nm(l))}</b><small>${say('{0}, edit',c(l))}</small></button>`).join('')}</div></div>
   <div style="display:grid;gap:10px"><p class="note">${last} ${say('A backup is one file with everything in it.')}</p>
   <div class="go" style="grid-template-columns:1fr 1fr"><button class="btn" id="out">${say('Back up')}</button><button class="btn q" id="inn">${say('Restore')}</button></div><input type="file" id="inf" accept=".json,application/json" hidden></div></div>`;
  if($('gLive'))$('gLive').onclick=()=>{S.still=!S.still;$('gLive').setAttribute('aria-pressed',!S.still);$('gLive').lastChild.textContent=S.still?say('Off'):say('On');saveSet();home()};
  $('gTime').onclick=e=>{const b=e.target.closest('[data-t2]');if(!b)return;const t=b.dataset.t2;pref('lake',t);lake.kept=t;for(const x of $('gTime').querySelectorAll('button'))x.setAttribute('aria-pressed',x===b);water()};
  $('gSnd').onclick=()=>{const on=pref('snd')!=='1';pref('snd',on?'1':'0');$('gSnd').setAttribute('aria-pressed',on);$('gSnd').lastChild.textContent=say(on?'On':'Off');sound('drop')};
  $('gLang').onclick=()=>{RU=!RU;pref('lang',RU?'ru':'en');words();draw();menu();if(Y.key){Y.msg='';sync().then(()=>{if($('gSync'))$('gSync').lastChild.textContent=Y.msg})}for(const w of SKIES)type(w)};
  $('gCred').onclick=credits;
  $('gSync').onclick=syncView;
  $('menu').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>editList(b.dataset.e));
  $('out').onclick=async()=>{const f=new File([JSON.stringify({app:'nafuda',v:1,lists:S.lists,items:S.items})],`nafuda-${today()}.json`,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});
      else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
      S.backedUp=Date.now();await saveSet();$('menu').close();toast(say('Backup made'))}catch(e){if(e.name!=='AbortError')toast(say('The backup did not work'))}};
  $('inn').onclick=()=>$('inf').click();
  $('inf').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(j.app!=='nafuda'||!Array.isArray(j.items))throw 0;
    const str=(v,n)=>String(v??'').slice(0,n),num=v=>Math.max(0,+v||0);
    for(const l of j.lists||[])if(l&&l.id&&l.name&&!S.lists.some(x=>x.id===l.id))S.lists=[...S.lists,{id:(delete S.goneL[l.id],str(l.id,40)),name:str(l.name,16),kind:KIND[l.kind]?l.kind:'watch',sky:SKIES.includes(l.sky)?l.sky:'sun',src:SRC.includes(l.src)?l.src:'',pos:nextPos(),mod:Date.now()}];
    const ok=j.items.filter(i=>i&&i.id&&i.title&&S.lists.some(l=>l.id===i.list)).map(i=>({id:str(i.id,40),list:i.list,title:str(i.title,120),status:names()[i.status]?i.status:'done',rate:Math.min(10,num(i.rate)|0),cur:num(i.cur),total:num(i.total),date:/^\d{4}-\d\d-\d\d$/.test(i.date)?i.date:'',note:str(i.note,1000),cover:src(i),url:/^https:/.test(i.url||'')?i.url:'',year:str(i.year,4),type:str(i.type,12),at:num(i.at)||Date.now(),...(i.fav?{fav:1}:{})}));
    const now=Date.now();for(const i of ok){i.mod=now;delete S.gone[i.id]}await tx('items','readwrite',s=>{for(const i of ok)s.put(i)});later();const m=new Map(S.items.map(i=>[i.id,i]));ok.forEach(i=>m.set(i.id,i));S.items=[...m.values()];await saveSet();$('menu').close();draw();toast(say(ok.length===1?'{0} tag restored':'{0} tags restored',ok.length))
  }catch{toast(say('That is not a Nafuda backup'))}};
  if(!$('menu').open)show($('menu'));else $('menu').scrollTop=0;
}

/* reading a tag on a shared wall */
function look(id){const i=S.items.find(x=>x.id===id);if(!i)return;
  const when=i.date?new Date(i.date+'T12:00').toLocaleDateString(dates(),{day:'numeric',month:'long',year:'numeric'}):'';
  $('sheet').innerHTML=`<div class="in"><div class="hd"><h2>${esc(i.title)}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div><div class="duo">${src(i)?`<span id="pick" class="has"><img src="${esc(src(i))}" alt="" data-c="1"></span>`:''}<div><p style="margin:0;font-weight:700">${names()[i.status]}${i.rate?', '+say('{0} out of 10',i.rate):''}</p><p class="note">${esc([(i.status==='now'||i.status==='drop')&&i.cur?where(i,K().unit):'',when].filter(Boolean).join(', '))}</p></div></div>${i.note?`<p style="margin:0;white-space:pre-wrap">${esc(i.note)}</p>`:''}</div>`;show($('sheet'))}

/* sync: one private file in your own GitHub gists. The key stays on this device. */
const Y={key:'',id:'',share:'',opt:null,last:'',msg:''};
const mark=t=>{let a=5381,b=52711;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a,33)^c;b=Math.imul(b,31)+c|0}return(a>>>0).toString(36)+(b>>>0).toString(36)+t.length};
const saveY=()=>tx('kv','readwrite',s=>s.put({key:Y.key,id:Y.id,share:Y.share,opt:Y.opt,last:Y.last},'sync'));
async function gh(path,method='GET',body,key=Y.key){
  const r=await fetch('https://api.github.com'+path,{method,cache:'no-store',headers:{Accept:'application/vnd.github+json',...(key?{Authorization:'Bearer '+key}:{})},body:body&&JSON.stringify(body)});
  if(!r.ok){const e=Error('HTTP '+r.status);e.code=r.status;throw e}
  return r.status===204?null:r.json();
}
const FILE='nafuda-sync.json',SFILE='nafuda-wall.json';
async function body(g,name){const f=g.files?.[name];if(!f)return null;return JSON.parse(f.truncated?await(await fetch(f.raw_url,{cache:'no-store'})).text():f.content)}
const slim=i=>{const c=clean(i);c.cover=c.url||c.cover;return c};
const sorted=o=>Object.fromEntries(Object.entries(o).sort((a,b)=>a[0]<b[0]?-1:1));
const pack=()=>({app:'nafuda',v:2,lists:S.lists.map(cleanList).sort((a,b)=>a.id<b.id?-1:1),items:S.items.map(slim).sort((a,b)=>a.id<b.id?-1:1),gone:sorted(S.gone),goneL:sorted(S.goneL)});
function clean(i){if(!i||!i.id||!i.title||!i.list)return null;const str=(v,n)=>String(v??'').slice(0,n),num=v=>Math.max(0,+v||0);
  return{id:str(i.id,40),list:str(i.list,40),title:str(i.title,120),status:['done','now','next','drop'].includes(i.status)?i.status:'done',rate:Math.min(10,num(i.rate)|0),cur:num(i.cur),total:num(i.total),date:/^\d{4}-\d\d-\d\d$/.test(i.date)?i.date:'',note:str(i.note,1000),cover:src(i),url:/^https:/.test(i.url||'')?str(i.url,400):'',year:str(i.year,4),type:str(i.type,12),at:num(i.at),mod:num(i.mod),...(i.fav?{fav:1}:{})}}
const cleanList=l=>{if(!l||!l.id||!l.name)return null;const d=START.find(s=>s.id===l.id),src=SRC.includes(l.src)?l.src:d?.src||'';
  return{id:String(l.id).slice(0,40),name:String(l.name).slice(0,16),kind:KIND[l.kind]?l.kind:'watch',sky:SKIES.includes(l.sky)?l.sky:'sun',src,pos:Number.isFinite(l.pos)?l.pos:d?START.indexOf(d):50,mod:Math.max(0,+l.mod||0)}};
const order=()=>S.lists=[...S.lists].sort((a,b)=>(a.pos??50)-(b.pos??50));
async function merge(o){ /* newest change to each tag wins */
  let ch=false;const m=new Map(S.items.map(i=>[i.id,i]));
  for(const[k,v]of Object.entries(o.gone||{}))if((+v||0)>(S.gone[k]||0)){S.gone[k]=+v}
  for(const[k,v]of Object.entries(o.goneL||{}))S.goneL[k]??=+v||1;
  for(const l of(o.lists||[]).map(cleanList)){if(!l||S.goneL[l.id])continue;const h=S.lists.find(x=>x.id===l.id);if(!h){S.lists=[...S.lists,l];ch=true}else if(l.mod>(h.mod||0)){S.lists=S.lists.map(x=>x===h?l:x);ch=true}}order();
  const nl=S.lists.filter(l=>!S.goneL[l.id]);if(nl.length&&nl.length!==S.lists.length){S.lists=nl;ch=true;if(!nl.some(l=>l.id===S.list))S.list=nl[0].id}
  for(const i of(o.items||[]).map(clean)){if(!i)continue;const h=m.get(i.id);if(h&&(h.mod||0)>=i.mod||(S.gone[i.id]||0)>=i.mod)continue;
    if(h&&h.url&&h.url===i.url)i.cover=h.cover;m.set(i.id,i);await putItem(i);ch=true;if(/^https:/.test(i.cover))setTimeout(keepCover,900,i.id)}
  for(const i of[...m.values()])if((S.gone[i.id]||0)>=(i.mod||1)||!S.lists.some(l=>l.id===i.list)){m.delete(i.id);await tx('items','readwrite',s=>s.delete(i.id));ch=true}
  S.items=[...m.values()];await saveSet();return ch;
}
let busy=0,again=0,lt;
async function sync(){
  if(!Y.key||RO)return;if(busy){again=1;return}busy=1;
  try{
    if(!Y.id){for(let p=1;p<6&&!Y.id;p++){const a=await gh('/gists?per_page=100&page='+p);Y.id=a.find(g=>g.files?.[FILE])?.id||'';if(a.length<100)break}
      if(!Y.id)Y.id=(await gh('/gists','POST',{description:'Nafuda sync. Made by the app, do not edit.',public:false,files:{[FILE]:{content:JSON.stringify(pack())}}})).id;await saveY()}
    const remote=await body(await gh('/gists/'+Y.id),FILE);
    if(remote?.app==='nafuda'&&await merge(remote)&&!$('sheet').open)draw();
    const mineNow=JSON.stringify(pack());
    if(JSON.stringify(remote)!==mineNow)await gh('/gists/'+Y.id,'PATCH',{files:{[FILE]:{content:mineNow}}});
    if(Y.share){const w=JSON.stringify(wallFile()),k=mark(w);if(k!==Y.last){await gh('/gists/'+Y.share,'PATCH',{files:{[SFILE]:{content:w}}});Y.last=k;await saveY()}}
    Y.msg=say('Synced {0}',new Date().toLocaleTimeString(dates(),{hour:'numeric',minute:'2-digit'}));
  }catch(e){Y.msg=e.code===401?say('Key no longer works'):e.code===404?say('Sync file is missing'):e.code===403||e.code===429?say('GitHub says wait a bit'):navigator.onLine===false?say('Waiting for internet'):say('Could not sync');if(e.code===404)Y.id='';Y.err=e.code||1;busy=0;dot();return false}
  busy=0;Y.err=0;dot();if(again){again=0;return sync()}return true;
}
function later(){clearTimeout(lt);if(Y.key)lt=setTimeout(sync,2800)}
addEventListener('online',()=>{sync();setTimeout(covers,5000)});document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});setInterval(()=>{if(!document.hidden)sync()},60000);

function syncView(){
  $('menu').innerHTML=Y.key?`<div class="in"><div class="hd"><h2>${say('Sync your devices')}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div>
    <p class="note">${esc(Y.msg||say('On'))}. ${say('Changes travel by themselves whenever the app is open and online.')}</p>
    <p class="note">${say('To add another device, open Nafuda there, go to Sync your devices, and paste the same key.')}</p>
    <div class="go" style="grid-template-columns:1fr 1fr"><button class="btn" id="now">${say('Sync now')}</button><button class="btn q" id="ck">${say('Copy the key')}</button></div>
    <p class="note">${say('Treat the key like a password. It opens your GitHub gists, and nothing else.')}</p>
    <button class="btn q" id="off">${say('Turn sync off on this device')}</button><button class="back">${say('Back')}</button></div>`
  :`<div class="in"><div class="hd"><h2>${say('Sync your devices')}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div>
    <p class="note">${say('Your wall is kept as one unlisted file in your own GitHub account, and every device you connect stays the same.')}</p>
    <ol><li>${say('Open {0}. Only <b>gist</b> should be ticked.',`<a href="https://github.com/settings/tokens/new?scopes=gist&description=Nafuda" target="_blank" rel="noopener">${say('GitHub’s key page')}</a>`)}</li><li>${say('Choose how long it lasts, then tap <b>Generate token</b> and copy it.')}</li><li>${say('Paste it here.')}</li></ol>
    <form id="kf" autocomplete="off"><label for="key">${say('Your key')}</label><div class="row"><input id="key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ghp_…"><button class="btn">${say('Connect')}</button></div></form>
    <p class="note">${say('The key is saved only on this device. Never paste it in a chat.')}</p><button class="back">${say('Back')}</button></div>`;
  $('menu').querySelector('.back').onclick=menu;$('menu').scrollTop=0;
  if(Y.key){
    $('now').onclick=async()=>{$('now').textContent=say('Syncing');await sync();syncView()};
    $('ck').onclick=async()=>{try{await navigator.clipboard.writeText(Y.key);toast(say('Key copied'));$('ck').textContent=say('Copied')}catch{$('ck').textContent=say('Copy is blocked')}};
    $('off').onclick=async()=>{Object.assign(Y,{key:'',id:'',share:'',opt:null,msg:''});await saveY();menu()};
  }else $('kf').onsubmit=async e=>{e.preventDefault();const k=$('key').value.trim();if(!k)return $('key').focus();
    const b=e.target.querySelector('.btn');b.textContent=say('Checking');Y.key=k;Y.id='';
    if(await sync()){await saveY();syncView()}else{const c=Y.err;Y.key='';b.textContent=say('Connect');e.target.querySelector('label').textContent=c===401?say('GitHub did not accept that key'):c===404||c===403?say('That key has no gist permission'):say('Could not reach GitHub. Try again.')}};
}

/* sharing */
const wallFile=()=>{const o=Y.opt||{lists:[],name:'',notes:false};return{app:'nafuda',v:2,name:o.name,lists:S.lists.filter(l=>o.lists.includes(l.id)),items:S.items.filter(i=>o.lists.includes(i.list)).sort((a,b)=>a.id<b.id?-1:1).map(i=>{const x=slim(i);if(!o.notes)delete x.note;return x})}};
const shareLink=()=>location.href.split('#')[0]+'#w='+Y.share;
async function send(d){try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share(d);else{await navigator.clipboard.writeText(d.url||d.text);returnsay('Copied')}}catch(e){return e.name==='AbortError'?'':say('Copy is blocked')}return''}
/* a poster of one list, drawn on the device. Nothing is sent anywhere. */
async function poster(id,who){
  const l=S.lists.find(x=>x.id===id),W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=FONT[l.sky];
  const probe=document.createElement('div');probe.hidden=true;document.body.append(probe);const was=document.body.dataset.world;document.body.dataset.world=l.sky;
  const v=(n,cl='')=>{probe.className=cl;return getComputedStyle(probe).getPropertyValue(n).trim()},ink=v('--ink'),bg=v('--bg'),hue=Array.from({length:11},(_,n)=>n?[v('--c','r'+n),v('--t','r'+n)]:[v('--nx'),v('--nxT')]);document.body.dataset.world=was;probe.remove();
  const im=new Image();im.src=`w-${l.sky}-tall.webp`;await Promise.all([im.decode(),document.fonts.load(`80px ${F}`,'Aя'),document.fonts.load('700 30px Kaku','Aя'),document.fonts.load('30px Kaku','Aя')]);
  g.fillStyle=bg;g.fillRect(0,0,W,H);const done=S.items.filter(i=>i.list===id&&i.status==='done').sort((a,b)=>(b.rate||0)-(a.rate||0)||b.at-a.at),rt=done.filter(i=>i.rate),Y0=done.length>7?1130:1486;
  g.drawImage(im,0,Y0>1130?-24:l.sky==='film'?-70:-330,W,W*im.height/im.width);
  const fade=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q},clear=bg+'00';
  g.fillStyle=fade(Y0-290,Y0-10,clear,bg);g.fillRect(0,Y0-290,W,H);const lt=l.sky==='moon';g.fillStyle=fade(0,430,lt?'#ffffffb0':'#000000a0',lt?'#ffffff00':'#00000000');g.fillRect(0,0,W,430);
  g.textBaseline='alphabetic';g.fillStyle=ink;let px=150;do g.font=`${px}px ${F}, Kaku`;while(g.measureText(nm(l)).width>900&&(px-=6)>60);g.fillText(nm(l),64,196);
  g.font='700 40px Kaku';g.fillText([done.length+' '+say('finished'),rt.length>1&&say('average {0}',(rt.reduce((t,i)=>t+i.rate,0)/rt.length).toFixed(1)),who&&say('by {0}',who)].filter(Boolean).join(', '),70,262);
  const lines=(t,max,size)=>{g.font=`${size}px ${F}, Kaku`;const o=[];let q='';for(const w of t.split(/\s+/)){const z=q?q+' '+w:w;if(g.measureText(z).width<=max||!q)q=z;else{o.push(q);q=w}}o.push(q);return o.every(x=>g.measureText(x).width<=max)?o:null};
  const TW=116,TH=292,X0=64,GAP=(W-2*X0-7*TW)/6,box=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
  for(let row=0;row<2;row++){const a=done.slice(row*7,row*7+7),y=Y0+row*356;if(!a.length&&row)break;
    g.fillStyle='#0000004d';g.fillRect(0,y+14,W,14);const rail={sun:['#f0b27c','#7c4228'],moon:['#8fe0d2','#1c6c65'],eclipse:['#ff9ccb','#8a1c5c'],film:['#eef1fa','#626a88']}[l.sky];g.fillStyle=fade(y,y+16,...rail);g.fillRect(0,y,W,16);
    a.forEach((i,k)=>{const x=X0+k*(TW+GAP),y0=y+34,[col,txt]=hue[i.rate||0];g.save();g.translate(x+TW/2,y0);g.rotate(((k*37+row*11)%7-3)*.0045);g.translate(-TW/2,0);
      g.strokeStyle=rail[0];g.lineWidth=4;g.beginPath();g.moveTo(TW/2,-22);g.lineTo(TW/2,14);g.stroke();
      g.shadowColor='#0008';g.shadowBlur=24;g.shadowOffsetX=6;g.shadowOffsetY=12;g.fillStyle=col;box(0,0,TW,TH,8);g.fill();g.shadowColor='#0000';
      const s=g.createLinearGradient(0,0,TW,0);s.addColorStop(0,'#ffffff66');s.addColorStop(.12,'#ffffff18');s.addColorStop(.6,'#ffffff00');s.addColorStop(1,'#00000040');g.fillStyle=s;g.fill();g.fillStyle=fade(0,TH,'#ffffff20','#0000003a');g.fill();
      if(i.rate===10){g.strokeStyle='#ffd97a';g.lineWidth=6;box(3,3,TW-6,TH-6,7);g.stroke()}
      const room=i.rate?TH-84:TH-40;let sz=36,ls;while(!((ls=lines(i.title,room,sz))&&ls.length*sz*1.12<=TW-20)&&sz>13)sz--;ls??=[i.title];
      g.fillStyle=txt;g.font=`${sz}px ${F}, Kaku`;g.save();g.translate(TW/2,20);g.rotate(Math.PI/2);g.textBaseline='middle';ls.forEach((t,m)=>g.fillText(t,0,(m-(ls.length-1)/2)*sz*1.12,room));g.restore();
      if(i.rate){g.font='700 34px Kaku';g.textAlign='center';g.textBaseline='middle';g.fillText(i.rate,TW/2,TH-32)}g.restore()})}
  g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=ink;g.globalAlpha=.8;g.font='30px Kaku';g.fillText(done.length>14?say('and {0} more',done.length-14):'',64,1862);g.textAlign='right';g.fillText(say('Made with Nafuda'),W-64,1862);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(new File([b],`nafuda-${l.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')||'wall'}.jpg`,{type:'image/jpeg'})):no(),'image/jpeg',.92));
}
async function posterView(id,who){
  const f=await poster(id,who),u=URL.createObjectURL(f),d=$('menu');
  d.innerHTML=`<div class="in"><div class="hd"><h2>${say('Your poster')}</h2><button type="button" class="x" aria-label="${say('Close')}">${X}</button></div><img id="post" alt="${esc(nm(S.lists.find(l=>l.id===id)))}"><button type="button" class="btn" id="ps">${navigator.canShare?.({files:[f]})?say('Share or save'):say('Save the picture')}</button><button type="button" class="back">${say('Back')}</button></div>`;d.scrollTop=0;$('post').src=u;
  d.addEventListener('close',()=>URL.revokeObjectURL(u),{once:true});d.querySelector('.back').onclick=shareView;
  $('ps').onclick=async()=>{try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=u;a.download=f.name;a.click()}}catch(e){if(e.name!=='AbortError')$('ps').textContent=say('Hold the picture to save it')}};
}
function shareView(){
  const o=Y.opt||{lists:[S.list],name:'',notes:false};
  $('menu').innerHTML=`<form class="in" autocomplete="off"><div class="hd"><h2>${say('Share your wall')}</h2><button type="button" class="x" aria-label="${say('Close')}">${X}</button></div>
    <div><div class="lab">${say('Which lists')}</div><div class="ticks" id="tk">${S.lists.map(l=>`<button type="button" data-t="${esc(l.id)}" aria-pressed="${o.lists.includes(l.id)}">${esc(nm(l))}</button>`).join('')}</div></div>
    <div class="go" style="grid-template-columns:1.2fr 1fr"><button type="button" class="btn" id="pp" style="white-space:nowrap;padding:0 8px">${say('Make a poster')}</button><button type="button" class="btn q" id="txt">${say('Send as text')}</button></div>
    <div><label for="who">${say('Name to show on the shared wall')}</label><input id="who" maxlength="24" placeholder="${say('Optional')}"></div>
    <div class="ticks"><button type="button" id="nt" aria-pressed="${!!o.notes}">${say('Include my notes')}</button></div>
    ${Y.key?`<div class="go"><button class="btn">${Y.share?say('Save and share the link'):say('Make a link')}</button>${Y.share?'<button type="button" class="btn q" id="stop">'+say('Stop sharing')+'</button>':''}</div><p class="note">${say('Anyone with the link can see these lists, but not change them. It keeps itself up to date.')}</p>`:'<p class="note">'+say('A link that keeps itself up to date needs sync first.')+'</p><button type="button" class="btn" id="ns">'+say('Set up sync')+'</button>'}</form>`;
  if(!$('menu').open)show($('menu'));
  $('who').value=o.name;$('menu').scrollTop=0;const f=$('menu').firstChild;
  const read=()=>({lists:[...$('tk').children].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.t),name:$('who').value.trim(),notes:$('nt').getAttribute('aria-pressed')==='true'});
  f.onclick=e=>{const b=e.target.closest('.ticks button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
  $('pp').onclick=async()=>{const w=read();if(!w.lists.length)return $('pp').textContent=say('Choose a list first');$('pp').textContent=say('One moment');
    try{await posterView(w.lists[0],w.name)}catch{$('pp').textContent=say('Did not work, try again')}};
  $('txt').onclick=async()=>{const w=read();if(!w.lists.length)return $('txt').textContent=say('Choose a list first');
    const t=S.lists.filter(l=>w.lists.includes(l.id)).map(l=>{const a=S.items.filter(i=>i.list===l.id&&i.status==='done').sort((x,y)=>(y.rate||0)-(x.rate||0)||x.title.localeCompare(y.title));return`${nm(l)}, ${say('finished')}: ${a.length}\n`+a.map(i=>'• '+i.title+(i.rate?`, ${i.rate}/10`:'')+(w.notes&&i.note?`\n  ${i.note}`:'')).join('\n')}).join('\n\n');
    $('txt').textContent=await send({text:t})||say('Send as text')};
  if($('ns'))$('ns').onclick=syncView;
  f.onsubmit=async e=>{e.preventDefault();if(!Y.key)return;const b=f.querySelector('.go .btn'),w=read();if(!w.lists.length)return b.textContent=say('Choose a list first');b.textContent=say('One moment');Y.opt=w;
    try{const wall1=JSON.stringify(wallFile()),files={[SFILE]:{content:wall1}};if(Y.share)await gh('/gists/'+Y.share,'PATCH',{files});else Y.share=(await gh('/gists','POST',{description:'A wall shared from Nafuda',public:false,files})).id;
      Y.last=mark(wall1);await saveY();f.innerHTML=`<div class="hd"><h2>${say('Your link is ready')}</h2><button type="button" class="x" aria-label="${say('Close')}">${X}</button></div><input id="lk2" readonly aria-label="${say('Link to your wall')}"><button type="button" class="btn" id="sl">${say('Send the link')}</button><button type="button" class="back">${say('Back')}</button>`;
      $('lk2').value=shareLink();$('lk2').onfocus=e=>e.target.select();f.querySelector('.back').onclick=shareView;$('sl').onclick=async()=>{$('sl').textContent=await send({title:'Nafuda',url:shareLink()})||say('Send the link')}
    }catch(x){if(x.code===404)Y.share='';b.textContent=say('Did not work, try again')}};
  if($('stop'))$('stop').onclick=async()=>{$('stop').textContent=say('One moment');try{await gh('/gists/'+Y.share,'DELETE')}catch(x){if(x.code!==404)return $('stop').textContent=say('Try again')}Y.share='';Y.last='';await saveY();shareView()};
}

document.addEventListener('error',e=>{const c=e.target.dataset?.c;if(c==='1')e.target.remove();else if(c==='2')e.target.style.visibility='hidden'},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!HOME&&!$('findRow').hidden&&!document.querySelector('dialog[open]')){e.preventDefault();$('findX').click();return}
  if(e.metaKey||e.ctrlKey||e.altKey||document.querySelector('dialog[open]')||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(HOME){const a=[...$('home').querySelectorAll('button')],i=a.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];
    if(d){e.preventDefault();const b=a[i<0?a.findIndex(x=>x.classList.contains('on')):(i+d+a.length)%a.length];b.focus();if(b.dataset.l)pick(b)}else if(S.lists[e.key-1])enter(S.lists[e.key-1].id);return}
  if(e.key==='Escape'&&!RO)leave();
  else if(e.key==='n'&&!RO){e.preventDefault();edit()}else if(e.key==='/'){e.preventDefault();$('bFind').click()}else if(RO&&S.lists[e.key-1])document.querySelectorAll('#nav button')[e.key-1].click()});
for(const t of['pointerover','pointerdown'])$('hList').addEventListener(t,e=>{const b=e.target.closest('[data-l]');if(b)pick(b)});
addEventListener('hashchange',()=>location.reload());
document.addEventListener('click',e=>{const t=e.target,b=t.closest('button');if(!b||b.closest('dialog'))return;
  if(b.dataset.i)edit(b.dataset.i);
  else if(b.dataset.p)more(b.dataset.p);
  else if(b.id==='add'||'new'in b.dataset)edit();
  else if(b.id==='bHome')leave();
  else if(b.id==='hAdd')addList();
  else if(b.id==='hShare')shareView();
  else if(b.id==='hSet')menu();
  else if(b.dataset.l&&!RO)enter(b.dataset.l);
  else if(b.dataset.l){const i=S.lists.findIndex(l=>l.id===S.list),j=S.lists.findIndex(l=>l.id===b.dataset.l);if(i!==j)go(b.dataset.l,j>i?1:-1);else scrollTo({top:0,behavior:'smooth'})}
  else if(b.dataset.f){S.filter=b.dataset.f;chips();wall()}
  else if(b.id==='bView'){S.view=S.view==='tags'?'covers':'tags';nav();wall();saveSet()}
  else if(b.id==='bSort'){const k=Object.keys(SORT);S.sort=k[(k.indexOf(S.sort)+1)%k.length];nav();wall();saveSet()}
  else if(b.id==='sum')numbers();
  else if(b.id==='bFind'){if($('findRow').hidden){$('findRow').hidden=false;$('find').focus()}else $('findX').click()}
  else if(b.id==='findX'){S.q=$('find').value='';S.filter='all';$('findRow').hidden=true;chips();wall()}
});
/* on a shared wall, swipe left or right to change the list */
{let x=0,y=0,t=0,ok=false,on=false,f=0;const W=()=>$('wall'),near=d=>S.lists[S.lists.findIndex(l=>l.id===S.list)+d];
document.addEventListener('touchstart',e=>{const p=e.touches[0];ok=RO&&e.touches.length===1&&!document.querySelector('dialog[open]')&&!e.target.closest('#chips,#nav,input');x=p.clientX;y=p.clientY;t=Date.now();on=false},{passive:true});
/* the wall follows the finger a little */
document.addEventListener('touchmove',e=>{if(!ok||calm())return;const p=e.touches[0],dx=p.clientX-x,dy=p.clientY-y;if(!on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){ok=false;return}if(Math.abs(dx)<12||Math.abs(dx)<Math.abs(dy)*1.6)return;on=true}
  const k=near(dx<0?1:-1)?.45:.14;cancelAnimationFrame(f);f=requestAnimationFrame(()=>{W().style.transform=`translate3d(${dx*k}px,0,0)`})},{passive:true});
document.addEventListener('touchcancel',()=>{if(on){on=false;glide(0,1)}},{passive:true});
document.addEventListener('touchend',e=>{if(!ok||(!on&&!still.matches))return;cancelAnimationFrame(f);const p=e.changedTouches[0],dx=p.clientX-x,dy=p.clientY-y,was=on;on=ok=false;
  const d=dx<0?1:-1,n=near(d),fast=Math.abs(dx)/(Date.now()-t+1)>.35;
  if(n&&Math.abs(dx)>(fast?36:80)&&Math.abs(dx)>Math.abs(dy)*1.4)go(n.id,d);else if(was)glide(dx*(n?.45:.14),1)},{passive:true})}
$('find').oninput=()=>{S.q=$('find').value;wall()};

/* nothing moves while the picture is out of sight */
new IntersectionObserver(([e])=>$('pics').classList.toggle('away',!e.isIntersecting)).observe($('sky'));still.addEventListener('change',alive);

/* the words that stand in the page itself */
function words(){document.documentElement.lang=RU?'ru':'en';
  for(const[k,t]of Object.entries({hAdd:'Add a list',hShare:'Share my wall',findX:'Close'}))$(k).textContent=say(t);
  for(const[k,t]of Object.entries({home:'Menu',hSet:'Settings',hList:'Your lists',bFind:'Search your titles',sum:'This list in numbers',find:'Search your titles',add:'Add a title',nav:'Lists',bHome:'Back to the menu'}))$(k).setAttribute('aria-label',say(t));
  $('find').placeholder=say('Search your titles')}
try{localStorage.removeItem('nafuda-time')}catch{}
words();water();

(async()=>{
  if(RO){document.body.classList.add('ro');
    try{const w=await body(await gh('/gists/'+RO,'GET',null,''),SFILE);if(w?.app!=='nafuda')throw 0;
      S.lists=w.lists.map(cleanList).filter(Boolean);S.items=w.items.map(clean).filter(Boolean);S.owner=String(w.name||'').slice(0,24);if(!S.lists.length)throw 0;S.list=S.lists[0].id;draw();if(S.owner)$('sky').insertAdjacentHTML('afterend',`<p class="who">The wall of <b>${esc(S.owner)}</b></p>`);document.title=(S.owner?S.owner+' on ':'')+'Nafuda'}
    catch{S.lists=[START[0]];S.items=[];draw();$('wall').innerHTML='<div class="pegs"></div><div class="empty"><h2>This wall is not here</h2><p>The link may be off, or there is no internet right now.</p></div>'}
    $('wall').insertAdjacentHTML('afterend',`<p class="own"><a href="${esc(location.pathname)}">Make your own wall</a></p>`);return}
  try{S.items=(await tx('items','readonly',s=>s.getAll()))||[];Object.assign(S,(await tx('kv','readonly',s=>s.get('set')))||{});
    S.lists=S.lists.map(cleanList).filter(Boolean);if(!RO&&!S.lists.some(l=>l.id==='movies')&&!S.goneL.movies){S.lists.push(cleanList(START[3]));await saveSet()}order();Object.assign(Y,(await tx('kv','readonly',s=>s.get('sync')))||{})}
  catch{toast(say('This browser blocks saving. Turn off Private mode.'))}
  if(S.look!==2)S.sort='best';
  draw();document.body.classList.add('up');sync();for(const w of SKIES)type(w);for(const e of document.querySelectorAll('.scene'))if(!e.src)setTimeout(()=>{e.src=shot(e.dataset.s);e.decode?.().catch(()=>{})},400);
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
  if(ios&&!app){$('install').innerHTML=`<div class="in"><div class="hd"><h2>${say('Put it on your Home Screen first')}</h2><button class="x" aria-label="${say('Close')}">${X}</button></div>
    <ol><li>${say('Tap <b>Share</b> in Safari. If you don’t see it, tap <b>•••</b> first.')}</li><li>${say('Choose <b>Add to Home Screen</b>, then <b>Add</b>.')}</li><li>${say('Open <b>Nafuda</b> from its icon and start there.')}</li></ol>
    <p class="note">${say('The app keeps its own memory, so tags you make here in Safari would not move into it.')}</p></div>`;show($('install'))}
  setTimeout(covers,9000);
  /* the other three lakes come quietly, so they are there with no internet too */
  if(!navigator.connection?.saveData)setTimeout(async()=>{for(const p of Object.keys(TIMES))await fetch(lake.src(p,WIDE.matches)).then(x=>x.blob()).catch(()=>{})},12000);
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
