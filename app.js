'use strict';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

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
const names=()=>({done:'Finished',now:K().now,next:K().next,drop:'Dropped'});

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
  $('name').textContent=l.name;$('name').style.setProperty('--n',['44px','44px','44px','44px','44px','43px','36px','31px','27px','25px'][l.name.length]||'20px');$('what').textContent='finished';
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
  if(RO)$('nav').innerHTML=S.lists.map(l=>`<button data-l="${esc(l.id)}" data-w="${l.sky}" aria-current="${l.id===S.list}"><svg viewBox="0 0 22 22">${ICON[l.sky]}</svg><span>${esc(l.name)}</span></button>`).join('');
  $('bHome').dataset.w=L().sky;
  $('bView').setAttribute('aria-label',S.view==='tags'?'Show covers':'Show the wall');
  $('bView').innerHTML=S.view==='tags'?'<svg viewBox="0 0 24 24"><path d="M4 4h6.5v7H4zM13.5 4H20v7h-6.5zM4 14h6.5v6H4zM13.5 14H20v6h-6.5z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 4h18M7 4v3.5M7 7.5 4.8 9v11h4.4V9zM17 4v3.5M17 7.5 14.8 9v11h4.4V9z"/></svg>';
  $('bSort').textContent=SORT[S.sort];
  /* what this list adds up to */
  const a=mine(),c=k=>a.filter(i=>i.status===k).length,n=names(),rt=a.filter(i=>i.status==='done'&&i.rate);
  $('sum').textContent=[...['now','next','drop'].map(k=>c(k)&&`${c(k)} ${n[k].toLowerCase()}`),rt.length>1&&`average ${(rt.reduce((t,i)=>t+i.rate,0)/rt.length).toFixed(1)}`].filter(Boolean).join(', ');
}
function chips(){
  const n=names(),a=mine();
  $('chips').innerHTML=[['all','All'],...Object.entries(n)].filter(([k])=>k==='all'||a.some(i=>i.status===k)||S.filter===k).map(([k,t])=>`<button data-f="${k}" aria-pressed="${S.filter===k}">${k==='all'?'':`<i class="mini ${k}"></i>`}${t}</button>`).join('');
}
const shown=()=>{const q=S.q.trim().toLowerCase();
  const o={now:0,done:1,next:2,drop:3};
  return mine().filter(i=>(S.filter==='all'||i.status===S.filter)&&(!q||i.title.toLowerCase().includes(q)||(i.note||'').toLowerCase().includes(q)))
   .sort((a,b)=>S.sort==='az'?a.title.localeCompare(b.title):S.sort==='best'?(b.rate||0)-(a.rate||0)||b.at-a.at:(S.filter==='all'?o[a.status]-o[b.status]:0)||(b.date||'').localeCompare(a.date||'')||b.at-a.at)};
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
const type=w=>document.fonts?.load(`20px ${FONT[w]}`).catch(()=>{});
function home(){
  const n=l=>S.items.filter(i=>i.list===l.id&&i.status==='done').length;
  $('hList').innerHTML=S.lists.map(l=>`<button data-l="${esc(l.id)}" class="${l.id===S.list?'on':''}${l.name.length>9?' long':''}"><b>${esc(l.name)}</b><i>${n(l)}<u> finished</u></i></button>`).join('');
  $('hList').style.setProperty('--k',Math.max(4,S.lists.length));$('home').classList.toggle('calm',!!S.still);
}
/* touch the water and it answers */
$('home').addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.clientY<innerHeight*.55||calm()||S.still)return;
  const i=document.createElement('i');i.className='touch';i.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--z:${(.8+(e.clientY/innerHeight-.55)*3).toFixed(2)}`;$('stage').after(i);setTimeout(()=>i.remove(),1700)});
/* the back button steps aside while you scroll down */
{let y=0;addEventListener('scroll',()=>{const n=scrollY;if(Math.abs(n-y)>8){$('bHome').classList.toggle('away',n>y&&n>260);y=n}},{passive:true})}
const pick=b=>{for(const e of $('hList').children)e.classList.toggle('on',e===b)};
async function room(id){ /* id of a list, or null for the menu */
  want=id;if(moving)return;moving=1;
  while(want!==undefined){const w=want;want=undefined;const l=S.lists.find(x=>x.id===w);
    for(const d of document.querySelectorAll('dialog[open]'))d.close();
    VEIL.className='on';if(!calm())await nap(170);
    HOME=!l;document.body.classList.toggle('home',HOME);
    if(l){S.list=l.id;S.filter='all';S.q=$('find').value='';$('findRow').hidden=true;draw();scrollTo(0,0);setTimeout(saveSet,500);
      await Promise.race([nap(900),Promise.all([type(l.sky),document.querySelector(`.scene[data-s=${l.sky}]`).decode().catch(()=>{})])])}
    else{document.body.dataset.world='menu';document.documentElement.style.background='#141a38';document.querySelector('meta[name=theme-color]').content='#141a38';alive();draw();scrollTo(0,0)}
    await painted();VEIL.className=''}
  moving=0;
}
const enter=id=>{try{history.pushState({l:id},'')}catch{}return room(id)};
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

function tag(i,ranked){
  const r=rnd(i.id),n=i.title.length,fs=n<=11?23:n<=16?19:n<=34?(i.rate===10&&n>20?14:16):n<=54?14:13;
  const t=`<span><i>${esc(i.title)}</i></span>`;
  const seal=i.rate&&!(ranked&&i.rate<10)?`<em>${i.rate}</em>`:'';
  let f;
  if(i.status==='now'){const p=i.total?Math.min(1,(i.cur||0)/i.total):i.cur?.35:.12,e=i.cur?`<em class="p">${i.total&&String(i.cur).length+String(i.total).length<6?i.cur+'/'+i.total:i.cur}</em>`:'';
    f=`<span class="face">${t}${e}</span><span class="face inked" style="clip-path:inset(${(100-p*100).toFixed(1)}% 0 0)">${t}${e}</span>`}
  else if(i.status==='drop')f=`<span class="face a">${t}${seal}</span><span class="face b">${t}${seal}</span>`;
  else f=i.rate===10?`<span class="face">${t}</span>${seal}`:`<span class="face">${t}${seal}</span>`;
  return `<button class="tag ${i.status} ${i.rate&&i.status!=='now'&&i.status!=='next'?'r r'+i.rate:''} ${hang===i.id?'hang':''}" data-i="${esc(i.id)}" style="--fs:${fs}px;--r:${(r()*1.6-.8).toFixed(2)}deg" aria-label="${esc(i.title)}, ${names()[i.status].toLowerCase()}${i.rate?', '+i.rate+' out of 10':''}">${f}</button>`;
}
/* what you are in the middle of: a long plank, inked as far as you got */
const plank=i=>{const p=i.total?Math.min(1,(i.cur||0)/i.total):0,u=K().unit,t=`<b>${esc(i.title)}</b><small>${i.cur?`${u==='Hours'?'':u+' '}${i.cur}${i.total?' of '+i.total:''}${u==='Hours'?' hours':''}`:'Just started'}</small>`;
  return `<div class="plank ${hang===i.id?'hang':''}"><button class="long" data-i="${esc(i.id)}" aria-label="${esc(i.title)}, ${K().now.toLowerCase()}"><span>${t}</span><span class="ink" style="clip-path:inset(0 ${(100-p*100).toFixed(1)}% 0 0)" aria-hidden="true">${t}</span></button>${RO||L().kind==='film'?'':`<button class="one" data-p="${esc(i.id)}" aria-label="One more ${u==='Hours'?'hour':u.toLowerCase()} of ${esc(i.title)}">+1</button>`}</div>`};
async function more(id){const i=S.items.find(x=>x.id===id);if(!i)return;if(i.total&&i.cur>=i.total)return edit(id);
  i.cur=(i.cur||0)+1;const old=document.querySelector(`[data-p="${CSS.escape(id)}"]`).parentNode,d=document.createElement('div');d.innerHTML=plank(i);const nu=d.firstChild,a=old.querySelector('.ink').style.clipPath,k=nu.querySelector('.ink'),b=k.style.clipPath;
  old.querySelector('.long').replaceWith(nu.querySelector('.long'));if(!calm())k.animate([{clipPath:a},{clipPath:b}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
  if(i.total&&i.cur===i.total)toast('That was the last one','Finish it',()=>edit(id));await saveItem(i)}
function ranks(a){
  const by=f=>a.filter(f),g=[];for(let n=10;n;n--)g.push([n,by(i=>i.status==='done'&&i.rate===n)]);
  g.push(['No rank',by(i=>i.status==='done'&&!i.rate)],[K().next,by(i=>i.status==='next')],['Dropped',by(i=>i.status==='drop')]);
  const now=by(i=>i.status==='now'),rest=g.filter(([,x])=>x.length);
  return (now.length?`<div class="planks">${now.map(plank).join('')}</div>`:'')+(rest.length?`<div class="tags ranked">${rest.map(([n,x])=>`<span class="pair">${n===10?'':`<span class="rank ${+n?'r'+n:'txt'}"><b>${n}</b></span>`}${tag(x[0],1)}</span>${x.slice(1).map(i=>tag(i,1)).join('')}`).join('')}</div>`:'')}
const src=i=>typeof i.cover==='string'&&/^(https:|data:image\/)/.test(i.cover)?i.cover:'';
const cov=i=>`<button class="cov ${i.status} ${i.rate?'r'+i.rate:''}" data-i="${esc(i.id)}"><span class="pic"><u>${esc(i.title)}</u>${src(i)?`<img src="${esc(src(i))}" alt="" loading="lazy" style="position:relative" data-c="1">`:''}${i.rate?`<em>${i.rate}</em>`:''}</span><span>${esc(i.title)}</span></button>`;
function wall(){
  const a=shown(),l=L();
  if(!mine().length)$('wall').innerHTML=`<div class="pegs"></div><div class="empty"><h2>The wall is empty</h2><p>Every title you finish hangs here on its own tag, and ${{sun:'one more bird joins the sky',moon:'one more petal joins the wind',eclipse:'one more window lights up',film:'one more star comes out'}[l.sky]}.</p><button class="btn" data-new>Hang the first one</button></div>`;
  if(!mine().length&&RO)$('wall').innerHTML='<div class="pegs"></div><div class="empty"><h2>Nothing on this wall yet</h2></div>';
  else if(mine().length&&!a.length)$('wall').innerHTML=`<div class="empty"><h2>Nothing here</h2><p>${S.q?'No title matches your search.':'No tags with this state yet.'}</p></div>`;
  else if(a.length)$('wall').innerHTML=S.view==='tags'?(S.sort==='best'?ranks(a):`<div class="tags">${a.map(i=>tag(i)).join('')}</div>`):`<div class="covers">${a.map(cov).join('')}</div>`;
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
async function lookup(kind,q,signal){
  if(kind==='steam'){
    const api='https://www.wikidata.org/w/api.php?origin=*&format=json&';
    const r=await(await fetch(api+'action=query&list=search&srnamespace=0&srlimit=8&srsearch='+encodeURIComponent(q+' haswbstatement:P1733'),{signal})).json();
    const ids=(r.query?.search||[]).map(x=>x.title);if(!ids.length)return[];
    const e=(await(await fetch(api+'action=wbgetentities&props=labels|claims&languages=en|mul&ids='+ids.join('|'),{signal})).json()).entities;
    return ids.map(id=>{const c=e[id]?.claims||{},app=c.P1733?.[0]?.mainsnak?.datavalue?.value;
      return{title:e[id]?.labels?.en?.value||e[id]?.labels?.mul?.value,year:(c.P577?.map(x=>x.mainsnak?.datavalue?.value?.time?.slice(1,5)).filter(Boolean).sort()[0])||'',cover:/^\d+$/.test(app)?`https://cdn.cloudflare.steamstatic.com/steam/apps/${app}/library_600x900.jpg`:''}}).filter(x=>x.title);
  }
  if(kind==='film'){
    const j=await(await fetch('https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&generator=search&gsrlimit=12&prop=pageimages|description&piprop=thumbnail&pithumbsize=400&pilimit=20&pilicense=any&gsrsearch='+encodeURIComponent(q+' film'),{signal})).json();
    return Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index).filter(x=>/\b(film|movie|anime)\b/i.test(x.description||'')&&!/series of|franchise|soundtrack|score|list of|festival|company|director|actor|actress|character|genre/i.test(x.description))
      .slice(0,6).map(x=>({title:x.title.replace(/ \([^)]*(film|movie)[^)]*\)$/i,''),year:/\b(19|20)\d\d\b/.exec(x.description+' '+x.title)?.[0]||'',cover:(x.thumbnail?.source||'').split('?')[0]}));
  }
  const query='query($s:String,$t:MediaType){Page(perPage:8){media(search:$s,type:$t,isAdult:false,sort:SEARCH_MATCH){title{english romaji}coverImage{large}episodes chapters countryOfOrigin format startDate{year}}}}';
  const r=await fetch('https://graphql.anilist.co',{method:'POST',signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({query,variables:{s:q,t:kind}})});
  if(!r.ok)throw Error(r.status);
  const land={KR:'Manhwa',JP:'Manga',CN:'Manhua',TW:'Manhua'};
  let m=(await r.json()).data.Page.media.filter(x=>x.format!=='NOVEL');
  if(kind==='MANGA')m=[...m.filter(x=>x.countryOfOrigin==='KR'),...m.filter(x=>x.countryOfOrigin!=='KR')];
  return m.slice(0,6).map(x=>({title:x.title.english||x.title.romaji,year:x.startDate?.year||'',total:x.episodes||x.chapters||0,cover:x.coverImage?.large||'',type:kind==='MANGA'?land[x.countryOfOrigin]:x.format==='MOVIE'?'Movie':''}));
}
const shrink=blob=>new Promise((ok,no)=>{const u=URL.createObjectURL(blob),im=new Image();im.onload=()=>{const w=300,h=450,k=Math.max(w/im.width,h/im.height),c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.78))};im.onerror=no;im.src=u});
async function keepCover(id){ /* keep a copy so it shows with no internet */
  const i=S.items.find(x=>x.id===id);if(!i||!/^https:/.test(i.cover||''))return;
  try{const u=i.cover,r=await fetch(u);if(!r.ok)return;const d=await shrink(await r.blob());const j=S.items.find(x=>x.id===id);if(j&&j.cover===u){j.url=u;j.cover=d;await putItem(j)}}catch{}
}

function edit(id){
  if(RO)return look(id);
  const old=S.items.find(i=>i.id===id),d=old?{...old}:{id:uid(),list:S.list,title:'',status:S.filter==='all'?'done':S.filter,rate:0,cur:0,total:0,date:today(),note:'',cover:'',at:Date.now()};
  const k=K(),n=names(),noun={watch:'title',read:'title',play:'game',film:'movie'}[L().kind]||'title';
  $('sheet').innerHTML=`<form class="in" autocomplete="off">
   <div class="hd"><h2>${old?'Edit tag':'New tag'}</h2><button type="button" class="x" aria-label="Close">${X}</button></div>
   <div class="duo"><div id="prev" aria-hidden="true"></div><div><label for="fT">Name of the ${noun}</label><input id="fT" maxlength="120" enterkeyhint="done" autocapitalize="words" autocorrect="off" spellcheck="false" placeholder="${L().src?'Type to search':''}"><p class="note" id="year"></p><button type="button" id="pick"></button></div></div>
   <input type="file" id="file" accept="image/*" hidden>
   <div id="hits"></div>
   <div class="seg" id="seg">${Object.entries(n).map(([s,t])=>`<button type="button" data-s="${s}"><i class="mini ${s}"></i>${t}</button>`).join('')}</div>
   <div id="pProg"><label for="fC">${k.unit} you are on</label><div class="prog"><input id="fC" type="number" inputmode="numeric" min="0" placeholder="0"><span>of</span><input id="fN" type="number" inputmode="numeric" min="0" placeholder="?" aria-label="Total"><button type="button" id="plus" aria-label="Add one">+1</button></div></div>
   <div id="pRate"><div class="lab">Your rating</div><div class="rate" id="rate">${Array.from({length:10},(_,i)=>`<button type="button" data-r="${i+1}" aria-label="${i+1} out of 10">${i+1}</button>`).join('')}</div></div>
   <div id="pDate"><label for="fD">Finished on</label><input id="fD" type="date"></div>
   <div><label for="fO">Note</label><textarea id="fO" maxlength="1000" placeholder="Best moment, how it ended, would you go back"></textarea></div>
   <div class="go"><button class="btn">${old?'Save':'Hang it'}</button>${old?'<button type="button" class="btn q" id="del">Delete</button>':''}</div></form>`;
  $('fT').value=d.title;$('fC').value=d.cur||'';$('fN').value=d.total||'';$('fD').value=d.date||'';$('fO').value=d.note||'';
  let paint=()=>{
    for(const b of $('seg').children)b.setAttribute('aria-pressed',b.dataset.s===d.status);
    [...$('rate').children].forEach((b,i)=>b.className=(i<d.rate?'on r':'off r')+(i+1));
    $('pProg').hidden=d.status!=='now';$('pDate').hidden=d.status!=='done';$('pRate').hidden=d.status==='next'||d.status==='now';
    $('year').textContent=[d.type,d.year].filter(Boolean).join(', ');
    const p=$('pick'),s=src(d);p.className=s?'has':'';p.setAttribute('aria-label',s?'Change the cover':'Add a cover from your photos');
    if(s){p.innerHTML='<img alt="">';p.firstChild.onerror=()=>{d.cover=d.url='';paint()};p.firstChild.src=s}else p.textContent='Add a cover';
  };
  const show1=()=>{const h=hang;hang='';$('prev').innerHTML=tag({...d,title:$('fT').value.trim()||'Your title',cur:+$('fC').value||0,total:+$('fN').value||0},0);hang=h;const b=$('prev').firstChild,x=document.createElement('div');x.className=b.className+' live';x.style.cssText=b.style.cssText;x.innerHTML=b.innerHTML;b.replaceWith(x);return x};
  const paint0=paint;paint=()=>{paint0();show1()};
  paint();$('sheet').firstChild.addEventListener('input',show1);
  $('seg').onclick=e=>{const b=e.target.closest('[data-s]');if(b){d.status=b.dataset.s;if(d.status==='done'&&!$('fD').value)$('fD').value=today();paint()}};
  $('rate').onclick=e=>{const b=e.target.closest('[data-r]');if(b){const v=+b.dataset.r;d.rate=d.rate===v?0:v;paint();if(!calm())$('prev').firstChild.animate([{transform:'rotate(6deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(2deg)'},{transform:'none'}],{duration:620,easing:'ease-out'})}};
  $('plus').onclick=()=>$('fC').value=(+$('fC').value||0)+1;
  $('pick').onclick=()=>$('file').click();
  $('file').onchange=async e=>{const f=e.target.files[0];if(f)try{d.cover=await shrink(f);d.url='';paint()}catch{toast('That picture could not be opened')}};
  let t,ac;
  $('fT').oninput=()=>{clearTimeout(t);ac?.abort();const q=$('fT').value.trim(),kind=L().src;if(!kind||q.length<2){$('hits').innerHTML='';return}
    t=setTimeout(async()=>{ac=new AbortController();const mineAc=ac;
      try{const h=await lookup(kind,q,ac.signal);if(mineAc!==ac)return;
        $('hits').innerHTML=h.map((x,i)=>`<button type="button" data-h="${i}">${/^https:/.test(x.cover)?`<img src="${esc(x.cover)}" alt="" data-c="2">`:'<s></s>'}<span><b>${esc(x.title)}</b><small>${esc([x.type,x.year].filter(Boolean).join(', '))}</small></span></button>`).join('')||'<p>Not found online. Your own spelling is fine.</p>';
        $('hits').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const x=h[b.dataset.h];$('fT').value=x.title;if(x.cover){d.cover=d.url=x.cover}d.year=x.year;d.type=x.type||'';if(x.total)$('fN').value=x.total;$('hits').innerHTML='';$('fT').blur();paint()}
      }catch(e){if(e.name!=='AbortError'&&mineAc===ac)$('hits').innerHTML='<p>Search is offline. You can still type the name yourself.</p>'}
    },380)};
  $('sheet').firstChild.onsubmit=async e=>{e.preventDefault();clearTimeout(t);ac?.abort();
    const title=$('fT').value.trim();if(!title){$('fT').focus();return toast('Give it a name first')}
    const was=old?.status;
    Object.assign(d,{title,cur:Math.max(0,+$('fC').value||0),total:Math.max(0,+$('fN').value||0),date:d.status==='done'?$('fD').value:'',note:$('fO').value.trim()});
    if(d.status==='next'||d.status==='now')d.rate=d.status==='now'?d.rate:0;
    if(d.status==='done'&&was!=='done')d.at=Date.now();
    try{await saveItem(d)}catch{return toast('Could not save. Your phone may be full.')}
    const ix=S.items.findIndex(i=>i.id===d.id);ix<0?S.items.push(d):S.items[ix]=d;
    if(S.filter!=='all'&&S.filter!==d.status)S.filter='all';
    S.q='';$('find').value='';$('findRow').hidden=true;
    if(!old||was!==d.status)hang=d.id;
    $('sheet').close();
    const fin=d.status==='done'&&was!=='done',w=L().sky;if(fin){lastCrow=d.id;scrollTo(0,0)}
    draw();if(fin||!old||was!==d.status)painted().then(()=>{if(fin){cheer(w);const n=$('n');n.classList.remove('bump');void n.offsetWidth;n.classList.add('bump')}setTimeout(pop,fin?300:160,d.id,fin?18:9,w)});
    setTimeout(keepCover,2600,d.id);navigator.storage?.persist?.();
  };
  if(old)$('del').onclick=async()=>{$('sheet').close();const el=tagEl(d.id);if(el&&!calm())await el.animate([{transform:'none',opacity:1},{transform:'translateY(-8px) rotate(-5deg)',opacity:1,offset:.25},{transform:'translateY(420px) rotate(38deg)',opacity:0}],{duration:480,easing:'cubic-bezier(.5,0,.9,.6)'}).finished;await dropItem(d.id);draw();
    toast('Tag taken down','Undo',async()=>{await saveItem(old);S.items.push(old);hang=old.id;draw()})};
  show($('sheet'));if(!old&&matchMedia('(hover:hover)').matches)$('fT').focus();
}

const nextPos=()=>Math.max(0,...S.lists.map(l=>l.pos??0))+1;
function editList(id){
  const l=S.lists.find(x=>x.id===id),n=S.items.filter(i=>i.list===id).length,at=S.lists.indexOf(l),only=S.lists.length===1;let w=l.sky,k=l.kind;
  $('menu').innerHTML=`<form class="in" autocomplete="off"><div class="hd"><h2>Edit ${esc(l.name)}</h2><button type="button" class="x" aria-label="Close">${X}</button></div>
   <div><label for="en">Name</label><input id="en" maxlength="16"></div>
   <div><div class="lab">World</div><div class="three worlds" id="ew">${SKIES.map(x=>`<button type="button" data-w="${x}" style="background-image:url(w-${x}.webp)"><span>${WORLD[x]}</span></button>`).join('')}</div></div>
   ${l.src?'':`<div><div class="lab">Words</div><div class="three" id="ek"><button type="button" data-k="watch">Watch</button><button type="button" data-k="read">Read</button><button type="button" data-k="play">Play</button></div></div>`}
   ${only?'':`<div><div class="lab">Place in the menu</div><div class="go" style="grid-template-columns:1fr 1fr"><button type="button" class="btn q" id="ml" ${at?'':'disabled'}>Move up</button><button type="button" class="btn q" id="mr" ${at<S.lists.length-1?'':'disabled'}>Move down</button></div></div>`}
   <button class="btn">Save</button>${only?'<p class="note">This is your only list, so it can’t be deleted.</p>':`<button type="button" class="btn q bad" id="rm">Delete this list</button>`}
   <button type="button" class="back">Back</button></form>`;
  $('en').value=l.name;$('menu').scrollTop=0;const f=$('menu').firstChild;
  const paint=()=>{for(const b of $('ew').children)b.setAttribute('aria-pressed',b.dataset.w===w);if($('ek'))for(const b of $('ek').children)b.setAttribute('aria-pressed',b.dataset.k===k)};paint();
  const keep=async()=>{Object.assign(l,{name:$('en').value.trim()||l.name,sky:w,kind:k,mod:Date.now()});await saveSet();later();draw()};
  $('ew').onclick=e=>{const b=e.target.closest('[data-w]');if(b){w=b.dataset.w;paint()}};if($('ek'))$('ek').onclick=e=>{const b=e.target.closest('[data-k]');if(b){k=b.dataset.k;paint()}};
  const move=d=>async()=>{const a=[...S.lists];a.splice(at,1);a.splice(at+d,0,l);a.forEach((x,i)=>{if(x.pos!==i){x.pos=i;x.mod=Date.now()}});S.lists=a;await keep();editList(id)};
  if(!only){$('ml').onclick=move(-1);$('mr').onclick=move(1);
    $('rm').onclick=async()=>{const b=$('rm');if(!b.dataset.sure){b.dataset.sure=1;b.textContent=n?`Really delete ${l.name} and its ${n} tag${n>1?'s':''}?`:`Really delete ${l.name}?`;b.classList.add('sure');return}
      for(const i of S.items.filter(i=>i.list===id))await dropItem(i.id);
      S.goneL[id]=Date.now();S.lists=S.lists.filter(x=>x!==l);if(S.list===id)S.list=S.lists[0].id;S.filter='all';await saveSet();later();draw();menu()}}
  f.querySelector('.back').onclick=menu;f.onsubmit=async e=>{e.preventDefault();await keep();menu()};
}
function addList(){
  let kind='watch',world=SKIES[S.lists.length%4];const back=START.filter(d=>!S.lists.some(l=>l.src===d.src));
  $('menu').innerHTML=`<form class="in" id="fl" autocomplete="off"><div class="hd"><h2>Add a list</h2><button type="button" class="x" aria-label="Close">${X}</button></div>
   ${back.length?`<div><div class="lab">Bring back</div><div class="ticks">${back.map(d=>`<button type="button" data-back="${d.id}">${d.name}</button>`).join('')}</div></div>`:''}
   <div><label for="ln">Name</label><input id="ln" maxlength="16" placeholder="Books, series, hobbies"></div>
   <div><div class="lab">What you do with it</div><div class="three" id="lk"><button type="button" data-k="watch">Watch</button><button type="button" data-k="read">Read</button><button type="button" data-k="play">Play</button></div></div>
   <div><div class="lab">World</div><div class="three worlds" id="lw" style="margin-top:0">${SKIES.map(w=>`<button type="button" data-w="${w}" style="background-image:url(w-${w}.webp)"><span>${WORLD[w]}</span></button>`).join('')}</div></div>
   <button class="btn">Add this list</button></form>`;
  const pk=()=>{for(const b of $('lk').children)b.setAttribute('aria-pressed',b.dataset.k===kind);for(const b of $('lw').children)b.setAttribute('aria-pressed',b.dataset.w===world)};pk();
  $('lw').onclick=e=>{const b=e.target.closest('[data-w]');if(b){world=b.dataset.w;pk()}};
  $('lk').onclick=e=>{const b=e.target.closest('[data-k]');if(b){kind=b.dataset.k;pk()}};
  const put=async l=>{S.lists=[...S.lists,l];await saveSet();later();home();enter(l.id)};
  $('fl').onsubmit=e=>{e.preventDefault();const name=$('ln').value.trim();if(!name)return $('ln').focus();put({id:uid(),name,kind,sky:world,pos:nextPos(),mod:Date.now()})};
  $('menu').querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{const d=START.find(x=>x.id===b.dataset.back);put({...d,id:S.goneL[d.id]?uid():d.id,pos:nextPos(),mod:Date.now()})});
  if(!$('menu').open)show($('menu'));
}
function menu(){ /* everything that belongs to no single list */
  const c=l=>S.items.filter(i=>i.list===l.id).length;
  const last=S.backedUp?'Last backup '+new Date(S.backedUp).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})+'.':'No backup yet.';
  $('menu').innerHTML=`<div class="in"><div class="hd"><h2>Settings</h2><button class="x" aria-label="Close">${X}</button></div>
   <div class="rows acts"><button type="button" id="gSync"><b>Sync your devices</b><small>${Y.key?esc(Y.msg||'On'):'Off'}</small></button>${still.matches||!CSS.supports('width:1cqw')?'':`<button type="button" id="gLive" aria-pressed="${!S.still}"><b>Moving pictures</b><small>${S.still?'Off':'On'}</small></button>`}</div>
   <div><div class="lab">Your lists</div><div class="rows acts mine">${S.lists.map(l=>`<button type="button" data-e="${esc(l.id)}"><svg viewBox="0 0 22 22" style="color:var(--acc)">${ICON[l.sky]}</svg><b>${esc(l.name)}</b><small>${c(l)}, edit</small></button>`).join('')}</div></div>
   <div style="display:grid;gap:10px"><p class="note">${last} A backup is one file with everything in it.</p>
   <div class="go" style="grid-template-columns:1fr 1fr"><button class="btn" id="out">Back up</button><button class="btn q" id="inn">Restore</button></div><input type="file" id="inf" accept=".json,application/json" hidden></div></div>`;
  if($('gLive'))$('gLive').onclick=()=>{S.still=!S.still;$('gLive').setAttribute('aria-pressed',!S.still);$('gLive').lastChild.textContent=S.still?'Off':'On';saveSet();home()};
  $('gSync').onclick=syncView;
  $('menu').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>editList(b.dataset.e));
  $('out').onclick=async()=>{const f=new File([JSON.stringify({app:'nafuda',v:1,lists:S.lists,items:S.items})],`nafuda-${today()}.json`,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});
      else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
      S.backedUp=Date.now();await saveSet();$('menu').close();toast('Backup made')}catch(e){if(e.name!=='AbortError')toast('The backup did not work')}};
  $('inn').onclick=()=>$('inf').click();
  $('inf').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(j.app!=='nafuda'||!Array.isArray(j.items))throw 0;
    const str=(v,n)=>String(v??'').slice(0,n),num=v=>Math.max(0,+v||0);
    for(const l of j.lists||[])if(l&&l.id&&l.name&&!S.lists.some(x=>x.id===l.id))S.lists=[...S.lists,{id:(delete S.goneL[l.id],str(l.id,40)),name:str(l.name,16),kind:KIND[l.kind]?l.kind:'watch',sky:SKIES.includes(l.sky)?l.sky:'sun',src:SRC.includes(l.src)?l.src:'',pos:nextPos(),mod:Date.now()}];
    const ok=j.items.filter(i=>i&&i.id&&i.title&&S.lists.some(l=>l.id===i.list)).map(i=>({id:str(i.id,40),list:i.list,title:str(i.title,120),status:names()[i.status]?i.status:'done',rate:Math.min(10,num(i.rate)|0),cur:num(i.cur),total:num(i.total),date:/^\d{4}-\d\d-\d\d$/.test(i.date)?i.date:'',note:str(i.note,1000),cover:src(i),url:/^https:/.test(i.url||'')?i.url:'',year:str(i.year,4),type:str(i.type,12),at:num(i.at)||Date.now()}));
    for(const i of ok)await saveItem(i);const m=new Map(S.items.map(i=>[i.id,i]));ok.forEach(i=>m.set(i.id,i));S.items=[...m.values()];await saveSet();$('menu').close();draw();toast(`${ok.length} tag${ok.length===1?'':'s'} restored`)
  }catch{toast('That is not a Nafuda backup')}};
  if(!$('menu').open)show($('menu'));else $('menu').scrollTop=0;
}

/* reading a tag on a shared wall */
function look(id){const i=S.items.find(x=>x.id===id);if(!i)return;
  const when=i.date?new Date(i.date+'T12:00').toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}):'';
  $('sheet').innerHTML=`<div class="in"><div class="hd"><h2>${esc(i.title)}</h2><button class="x" aria-label="Close">${X}</button></div><div class="duo">${src(i)?`<span id="pick" class="has"><img src="${esc(src(i))}" alt="" data-c="1"></span>`:''}<div><p style="margin:0;font-weight:700">${names()[i.status]}${i.rate?`, ${i.rate} out of 10`:''}</p><p class="note">${esc([i.status==='now'&&i.cur?`${K().unit} ${i.cur}${i.total?' of '+i.total:''}`:'',when].filter(Boolean).join(', '))}</p></div></div>${i.note?`<p style="margin:0;white-space:pre-wrap">${esc(i.note)}</p>`:''}</div>`;show($('sheet'))}

/* sync: one private file in your own GitHub gists. The key stays on this device. */
const Y={key:'',id:'',share:'',opt:null,msg:''};
const saveY=()=>tx('kv','readwrite',s=>s.put({key:Y.key,id:Y.id,share:Y.share,opt:Y.opt},'sync'));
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
  return{id:str(i.id,40),list:str(i.list,40),title:str(i.title,120),status:['done','now','next','drop'].includes(i.status)?i.status:'done',rate:Math.min(10,num(i.rate)|0),cur:num(i.cur),total:num(i.total),date:/^\d{4}-\d\d-\d\d$/.test(i.date)?i.date:'',note:str(i.note,1000),cover:src(i),url:/^https:/.test(i.url||'')?str(i.url,400):'',year:str(i.year,4),type:str(i.type,12),at:num(i.at),mod:num(i.mod)}}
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
    if(Y.share){const w=JSON.stringify(wallFile());if(w!==Y.last){await gh('/gists/'+Y.share,'PATCH',{files:{[SFILE]:{content:w}}});Y.last=w}}
    Y.msg='Synced '+new Date().toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
  }catch(e){Y.msg=e.code===401?'Key no longer works':e.code===404?'Sync file is missing':e.code===403||e.code===429?'GitHub says wait a bit':navigator.onLine===false?'Waiting for internet':'Could not sync';if(e.code===404)Y.id='';Y.err=e.code||1;busy=0;return false}
  busy=0;Y.err=0;if(again){again=0;return sync()}return true;
}
function later(){clearTimeout(lt);if(Y.key)lt=setTimeout(sync,2800)}
addEventListener('online',()=>sync());document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});setInterval(()=>{if(!document.hidden)sync()},60000);

function syncView(){
  $('menu').innerHTML=Y.key?`<div class="in"><div class="hd"><h2>Sync your devices</h2><button class="x" aria-label="Close">${X}</button></div>
    <p class="note">${esc(Y.msg||'On')}. Changes travel by themselves whenever the app is open and online.</p>
    <p class="note">To add another device, open Nafuda there, go to Sync your devices, and paste the same key.</p>
    <div class="go" style="grid-template-columns:1fr 1fr"><button class="btn" id="now">Sync now</button><button class="btn q" id="ck">Copy the key</button></div>
    <p class="note">Treat the key like a password. It opens your GitHub gists, and nothing else.</p>
    <button class="btn q" id="off">Turn sync off on this device</button><button class="back">Back</button></div>`
  :`<div class="in"><div class="hd"><h2>Sync your devices</h2><button class="x" aria-label="Close">${X}</button></div>
    <p class="note">Your wall is kept as one unlisted file in your own GitHub account, and every device you connect stays the same.</p>
    <ol><li>Open <a href="https://github.com/settings/tokens/new?scopes=gist&description=Nafuda" target="_blank" rel="noopener">GitHub’s key page</a>. Only <b>gist</b> should be ticked.</li><li>Choose how long it lasts, then tap <b>Generate token</b> and copy it.</li><li>Paste it here.</li></ol>
    <form id="kf" autocomplete="off"><label for="key">Your key</label><div class="row"><input id="key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ghp_…"><button class="btn">Connect</button></div></form>
    <p class="note">The key is saved only on this device. Never paste it in a chat.</p><button class="back">Back</button></div>`;
  $('menu').querySelector('.back').onclick=menu;$('menu').scrollTop=0;
  if(Y.key){
    $('now').onclick=async()=>{$('now').textContent='Syncing';await sync();syncView()};
    $('ck').onclick=async()=>{try{await navigator.clipboard.writeText(Y.key);toast('Key copied');$('ck').textContent='Copied'}catch{$('ck').textContent='Copy is blocked'}};
    $('off').onclick=async()=>{Object.assign(Y,{key:'',id:'',share:'',opt:null,msg:''});await saveY();menu()};
  }else $('kf').onsubmit=async e=>{e.preventDefault();const k=$('key').value.trim();if(!k)return $('key').focus();
    const b=e.target.querySelector('.btn');b.textContent='Checking';Y.key=k;Y.id='';
    if(await sync()){await saveY();syncView()}else{const c=Y.err;Y.key='';b.textContent='Connect';e.target.querySelector('label').textContent=c===401?'GitHub did not accept that key':c===404||c===403?'That key has no gist permission':'Could not reach GitHub. Try again.'}};
}

/* sharing */
const wallFile=()=>{const o=Y.opt||{lists:[],name:'',notes:false};return{app:'nafuda',v:2,name:o.name,lists:S.lists.filter(l=>o.lists.includes(l.id)),items:S.items.filter(i=>o.lists.includes(i.list)).map(i=>{const x=slim(i);if(!o.notes)delete x.note;return x})}};
const shareLink=()=>location.href.split('#')[0]+'#w='+Y.share;
async function send(d){try{if(navigator.share&&matchMedia('(pointer:coarse)').matches)await navigator.share(d);else{await navigator.clipboard.writeText(d.url||d.text);return'Copied'}}catch(e){return e.name==='AbortError'?'':'Copy is blocked'}return''}
function shareView(){
  const o=Y.opt||{lists:[S.list],name:'',notes:false};
  $('menu').innerHTML=`<form class="in" autocomplete="off"><div class="hd"><h2>Share your wall</h2><button type="button" class="x" aria-label="Close">${X}</button></div>
    <div><div class="lab">Which lists</div><div class="ticks" id="tk">${S.lists.map(l=>`<button type="button" data-t="${esc(l.id)}" aria-pressed="${o.lists.includes(l.id)}">${esc(l.name)}</button>`).join('')}</div></div>
    <button type="button" class="btn q" id="txt">Send as text</button>
    <div><label for="who">Name to show on the shared wall</label><input id="who" maxlength="24" placeholder="Optional"></div>
    <div class="ticks"><button type="button" id="nt" aria-pressed="${!!o.notes}">Include my notes</button></div>
    ${Y.key?`<div class="go"><button class="btn">${Y.share?'Save and share the link':'Make a link'}</button>${Y.share?'<button type="button" class="btn q" id="stop">Stop sharing</button>':''}</div><p class="note">Anyone with the link can see these lists, but not change them. It keeps itself up to date.</p>`:'<p class="note">A link that keeps itself up to date needs sync first.</p><button type="button" class="btn" id="ns">Set up sync</button>'}</form>`;
  if(!$('menu').open)show($('menu'));
  $('who').value=o.name;$('menu').scrollTop=0;const f=$('menu').firstChild;
  const read=()=>({lists:[...$('tk').children].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.t),name:$('who').value.trim(),notes:$('nt').getAttribute('aria-pressed')==='true'});
  f.onclick=e=>{const b=e.target.closest('.ticks button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
  $('txt').onclick=async()=>{const w=read();if(!w.lists.length)return $('txt').textContent='Choose a list first';
    const t=S.lists.filter(l=>w.lists.includes(l.id)).map(l=>{const a=S.items.filter(i=>i.list===l.id&&i.status==='done').sort((x,y)=>(y.rate||0)-(x.rate||0)||x.title.localeCompare(y.title));return`${l.name} finished: ${a.length}\n`+a.map(i=>'• '+i.title+(i.rate?`, ${i.rate}/10`:'')+(w.notes&&i.note?`\n  ${i.note}`:'')).join('\n')}).join('\n\n');
    $('txt').textContent=await send({text:t})||'Send as text'};
  if($('ns'))$('ns').onclick=syncView;
  f.onsubmit=async e=>{e.preventDefault();if(!Y.key)return;const b=f.querySelector('.go .btn'),w=read();if(!w.lists.length)return b.textContent='Choose a list first';b.textContent='One moment';Y.opt=w;
    try{const files={[SFILE]:{content:JSON.stringify(wallFile())}};if(Y.share)await gh('/gists/'+Y.share,'PATCH',{files});else Y.share=(await gh('/gists','POST',{description:'A wall shared from Nafuda',public:false,files})).id;
      await saveY();f.innerHTML=`<div class="hd"><h2>Your link is ready</h2><button type="button" class="x" aria-label="Close">${X}</button></div><input id="lk2" readonly aria-label="Link to your wall"><button type="button" class="btn" id="sl">Send the link</button><button type="button" class="back">Back</button>`;
      $('lk2').value=shareLink();$('lk2').onfocus=e=>e.target.select();f.querySelector('.back').onclick=shareView;$('sl').onclick=async()=>{$('sl').textContent=await send({title:'Nafuda',url:shareLink()})||'Send the link'}
    }catch(x){if(x.code===404)Y.share='';b.textContent='Did not work, try again'}};
  if($('stop'))$('stop').onclick=async()=>{$('stop').textContent='One moment';try{await gh('/gists/'+Y.share,'DELETE')}catch(x){if(x.code!==404)return $('stop').textContent='Try again'}Y.share='';Y.last='';await saveY();shareView()};
}

document.addEventListener('error',e=>{const c=e.target.dataset?.c;if(c==='1')e.target.remove();else if(c==='2')e.target.style.visibility='hidden'},true);
document.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||document.querySelector('dialog[open]')||/INPUT|TEXTAREA/.test(e.target.tagName))return;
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

(async()=>{
  if(RO){document.body.classList.add('ro');
    try{const w=await body(await gh('/gists/'+RO,'GET',null,''),SFILE);if(w?.app!=='nafuda')throw 0;
      S.lists=w.lists.map(cleanList).filter(Boolean);S.items=w.items.map(clean).filter(Boolean);S.owner=String(w.name||'').slice(0,24);if(!S.lists.length)throw 0;S.list=S.lists[0].id;draw();if(S.owner)$('beam').insertAdjacentHTML('afterend',`<p class="who">The wall of <b>${esc(S.owner)}</b></p>`);document.title=(S.owner?S.owner+' on ':'')+'Nafuda'}
    catch{S.lists=[START[0]];S.items=[];draw();$('wall').innerHTML='<div class="pegs"></div><div class="empty"><h2>This wall is not here</h2><p>The link may be off, or there is no internet right now.</p></div>'}
    $('wall').insertAdjacentHTML('afterend',`<p class="own"><a href="${esc(location.pathname)}">Make your own wall</a></p>`);return}
  try{S.items=(await tx('items','readonly',s=>s.getAll()))||[];Object.assign(S,(await tx('kv','readonly',s=>s.get('set')))||{});
    S.lists=S.lists.map(cleanList).filter(Boolean);if(!RO&&!S.lists.some(l=>l.id==='movies')&&!S.goneL.movies){S.lists.push(cleanList(START[3]));await saveSet()}order();Object.assign(Y,(await tx('kv','readonly',s=>s.get('sync')))||{})}
  catch{toast('This browser blocks saving. Turn off Private mode.')}
  if(S.look!==2)S.sort='best';
  draw();document.body.classList.add('up');sync();for(const w of SKIES)type(w);for(const e of document.querySelectorAll('.scene'))if(!e.src)setTimeout(()=>{e.src=shot(e.dataset.s);e.decode?.().catch(()=>{})},400);
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
  if(ios&&!app){$('install').innerHTML=`<div class="in"><div class="hd"><h2>Put it on your Home Screen first</h2><button class="x" aria-label="Close">${X}</button></div>
    <ol><li>Tap <b>Share</b> in Safari. If you don’t see it, tap <b>•••</b> first.</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open <b>Nafuda</b> from its icon and start there.</li></ol>
    <p class="note">The app keeps its own memory, so tags you make here in Safari would not move into it.</p></div>`;show($('install'))}
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
