'use strict';
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

/* what kind of list it is decides the words it uses */
const KIND={
  watch:{now:'Watching',unit:'Episode'},
  read:{now:'Reading',unit:'Chapter'},
  play:{now:'Playing',unit:'Hours'}
};
const START=[
  {id:'anime',name:'Anime',kind:'watch',sky:'sun',src:'ANIME'},
  {id:'manhwa',name:'Manhwa',kind:'read',sky:'moon',src:'MANGA'},
  {id:'games',name:'Games',kind:'play',sky:'eclipse',src:'steam'}
];
const SKIES=['sun','moon','eclipse'];
const SORT={new:'Newest',best:'Best first',az:'A to Z'};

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
const saveSet=()=>RO?0:tx('kv','readwrite',s=>s.put({lists:S.lists,list:S.list,view:S.view,sort:S.sort,backedUp:S.backedUp,gone:S.gone,goneL:S.goneL},'set'));

const S={items:[],lists:START,list:'anime',view:'tags',sort:'new',filter:'all',q:'',backedUp:0,gone:{},goneL:{},owner:''};
const L=()=>S.lists.find(l=>l.id===S.list)||S.lists[0];
const K=()=>KIND[L().kind]||KIND.watch;
const names=()=>({done:'Finished',now:K().now,next:'Next',drop:'Dropped'});

const DISC={
  sun:'<circle cx="208" cy="152" r="88" fill="#d63a22"/>',
  moon:'<circle cx="208" cy="152" r="88" fill="#e4e5ea"/><g fill="#c6c8d2"><path d="M160 120c14-18 34-10 40 4s-6 26-22 26-28-12-18-30Z"/><circle cx="232" cy="112" r="11"/><path d="M222 96c10-6 20 0 18 8Z"/><circle cx="146" cy="168" r="9"/><circle cx="262" cy="150" r="14"/></g>',
  eclipse:'<defs><radialGradient id="cor"><stop offset=".62" stop-color="#fff" stop-opacity=".75"/><stop offset=".72" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="208" cy="152" r="138" fill="url(#cor)"/><circle cx="208" cy="152" r="89" fill="#f4f3f1"/><circle cx="205.5" cy="154" r="87.5" fill="#2b2a2a"/>'
};
const ICON={
  sun:'<circle cx="11" cy="11" r="8" fill="#d63a22"/>',
  moon:'<path d="M14 3.500A8 8 0 1 0 18.5 14 7 7 0 0 1 14 3.500Z" fill="#e4e5ea"/>',
  eclipse:'<circle cx="11" cy="11" r="7.3" fill="none" stroke="#f4f3f1" stroke-width="1.8"/>'
};
const X='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const CROW=['M0 6C5 1 11 2 15 7 17 4 18 4 19 6L23 6 19 9C27 4 34 5 40 11 33 10 27 12 21 15 19 18 14 17 13 14 10 9 5 7 0 6Z',
 'M2 0C8 3 12 8 14 13L18 11C20 11 21 12 25 13L20 15C28 14 35 17 38 24 31 20 24 20 18 21L9 26 12 19C11 11 7 5 2 0Z',
 'M0 14C6 9 12 9 16 12 17 6 22 1 30 0 25 4 23 9 23 13L28 13 23 17C20 20 15 19 13 17 9 14 4 14 0 14Z'];

const rnd=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h^=h>>>13;return(h>>>0)/4294967296}};
const mine=()=>S.items.filter(i=>i.list===S.list);

let lastCrow='';
function sky(){
  const l=L(),a=mine(),done=a.filter(i=>i.status==='done'),now=a.filter(i=>i.status==='now').length,next=a.filter(i=>i.status==='next').length;
  $('sky').style.backgroundImage=`url(sky-${l.sky}.webp)`;
  if($('disc').dataset.k!==l.sky){$('disc').innerHTML=DISC[l.sky];$('disc').dataset.k=l.sky}
  $('n').textContent=done.length;
  $('what').textContent=l.name.toLowerCase()+' finished'+(RO&&S.owner?' by '+S.owner:'');
  $('more').textContent=[now&&`${now} ${K().now.toLowerCase()}`,next&&`${next} next`].filter(Boolean).join(', ');
  /* one crow for each finished title, the newest nearest */
  $('crows').innerHTML=done.sort((x,y)=>x.at-y.at).slice(-36).map((i,k,all)=>{
    const r=rnd(i.id),t=(k+.5)/all.length,w=13+r()*9+(k===all.length-1?14:0);
    const x=all.length===1?30:6+r()*56,y=all.length===1?30:17+r()*31;
    return `<svg class="${i.id===lastCrow?'new':''}" viewBox="0 0 40 26" width="${w.toFixed(0)}" style="left:${x.toFixed(1)}%;top:calc(var(--sat)*.7 + ${y.toFixed(1)}%);rotate:${(r()*26-13).toFixed(0)}deg"><path d="${CROW[r()*3|0]}"/></svg>`}).join('');
  lastCrow='';
}
function nav(){
  $('nav').innerHTML=S.lists.map(l=>`<button data-l="${esc(l.id)}" aria-current="${l.id===S.list}"><svg viewBox="0 0 22 22">${ICON[l.sky]}</svg><span>${esc(l.name)}</span></button>`).join('');
  $('bView').setAttribute('aria-label',S.view==='tags'?'Show covers':'Show the wall');
  $('bView').innerHTML=S.view==='tags'?'<svg viewBox="0 0 24 24"><path d="M4 4h6.500v7H4zM13.5 4H20v7h-6.500zM4 14h6.500v6H4zM13.5 14H20v6h-6.500z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 4h18M7 4v3.500M7 7.5 4.8 9v11h4.400V9zM17 4v3.500M17 7.5 14.8 9v11h4.400V9z"/></svg>';
  $('bSort').textContent=SORT[S.sort];
}
function chips(){
  const n=names(),a=mine();
  $('chips').innerHTML=[['all','All'],...Object.entries(n)].filter(([k])=>k==='all'||a.some(i=>i.status===k)||S.filter===k).map(([k,t])=>`<button data-f="${k}" aria-pressed="${S.filter===k}">${k==='all'?'':`<i class="mini ${k}"></i>`}${t}</button>`).join('');
}
const shown=()=>{const q=S.q.trim().toLowerCase();
  const o={now:0,done:1,next:2,drop:3};
  return mine().filter(i=>(S.filter==='all'||i.status===S.filter)&&(!q||i.title.toLowerCase().includes(q)||(i.note||'').toLowerCase().includes(q)))
   .sort((a,b)=>S.sort==='az'?a.title.localeCompare(b.title):S.sort==='best'?(b.rate||0)-(a.rate||0)||b.at-a.at:(S.filter==='all'?o[a.status]-o[b.status]:0)||(b.date||'').localeCompare(a.date||'')||b.at-a.at)};
let hang='';
function tag(i){
  const r=rnd(i.id),n=i.title.length,fs=n<=11?23:n<=16?19:n<=34?16:n<=54?14:13;
  const t=`<span><i>${esc(i.title)}</i></span>`;
  const seal=i.rate?`<em>${i.rate}</em>`:'';
  let f;
  if(i.status==='now'){const p=i.total?Math.min(1,(i.cur||0)/i.total):i.cur?.35:.12,e=i.cur?`<em class="p">${i.total&&String(i.cur).length+String(i.total).length<6?i.cur+'/'+i.total:i.cur}</em>`:'';
    f=`<span class="face">${t}${e}</span><span class="face inked" style="clip-path:inset(${(100-p*100).toFixed(1)}% 0 0)">${t}${e}</span>`}
  else if(i.status==='drop')f=`<span class="face a">${t}${seal}</span><span class="face b">${t}${seal}</span>`;
  else f=`<span class="face">${t}${seal}</span>`;
  return `<button class="tag ${i.status} ${i.status==='done'&&i.rate===10?'ten':''} ${hang===i.id?'hang':''}" data-i="${esc(i.id)}" style="--fs:${fs}px;--r:${(r()*1.6-.8).toFixed(2)}deg" aria-label="${esc(i.title)}, ${names()[i.status].toLowerCase()}${i.rate?', '+i.rate+' out of 10':''}">${f}</button>`;
}
const src=i=>typeof i.cover==='string'&&/^(https:|data:image\/)/.test(i.cover)?i.cover:'';
const cov=i=>`<button class="cov ${i.status}" data-i="${esc(i.id)}"><span class="pic"><u>${esc(i.title)}</u>${src(i)?`<img src="${esc(src(i))}" alt="" loading="lazy" style="position:relative" data-c="1">`:''}${i.rate?`<em>${i.rate}</em>`:''}</span><span>${esc(i.title)}</span></button>`;
function wall(){
  const a=shown(),l=L();
  if(!mine().length)$('wall').innerHTML=`<div class="pegs"></div><div class="empty"><h2>The wall is empty</h2><p>Every title you finish hangs here on its own tag, and one more crow joins the sky.</p><button class="btn" data-new>Hang the first one</button></div>`;
  if(!mine().length&&RO)$('wall').innerHTML='<div class="pegs"></div><div class="empty"><h2>Nothing on this wall yet</h2></div>';
  else if(mine().length&&!a.length)$('wall').innerHTML=`<div class="empty"><h2>Nothing here</h2><p>${S.q?'No title matches your search.':'No tags with this state yet.'}</p></div>`;
  else if(a.length)$('wall').innerHTML=S.view==='tags'?`<div class="tags">${a.map(tag).join('')}</div>`:`<div class="covers">${a.map(cov).join('')}</div>`;
  hang='';
}
const draw=()=>{sky();nav();chips();wall()};

let tt;
function toast(msg,label,fn){clearTimeout(tt);$('toast').innerHTML=`<span></span>${label?'<button></button>':''}`;$('toast').firstChild.textContent=msg;
  if(label){const b=$('toast').lastChild;b.textContent=label;b.onclick=()=>{$('toast').className='';fn()}}
  $('toast').className='on';tt=setTimeout(()=>$('toast').className='',label?6000:2600)}
function show(d){d.showModal();d.scrollTop=0;document.body.classList.add('lock')}
for(const d of document.querySelectorAll('dialog')){d.addEventListener('close',()=>document.body.classList.remove('lock'));d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()})}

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
  const k=K(),n=names(),noun={watch:'title',read:'title',play:'game'}[L().kind]||'title';
  $('sheet').innerHTML=`<form class="in" autocomplete="off">
   <div class="hd"><h2>${old?'Edit tag':'New tag'}</h2><button type="button" class="x" aria-label="Close">${X}</button></div>
   <div class="duo"><button type="button" id="pick"></button><div><label for="fT">Name of the ${noun}</label><input id="fT" maxlength="120" enterkeyhint="done" autocapitalize="words" autocorrect="off" spellcheck="false" placeholder="${L().src?'Type to search':''}"><p class="note" id="year" style="margin-top:9px"></p></div></div>
   <input type="file" id="file" accept="image/*" hidden>
   <div id="hits"></div>
   <div class="seg" id="seg">${Object.entries(n).map(([s,t])=>`<button type="button" data-s="${s}"><i class="mini ${s}"></i>${t}</button>`).join('')}</div>
   <div id="pProg"><label for="fC">${k.unit} you are on</label><div class="prog"><input id="fC" type="number" inputmode="numeric" min="0" placeholder="0"><span>of</span><input id="fN" type="number" inputmode="numeric" min="0" placeholder="?" aria-label="Total"><button type="button" id="plus" aria-label="Add one">+1</button></div></div>
   <div id="pRate"><div class="lab">Your rating</div><div class="rate" id="rate">${Array.from({length:10},(_,i)=>`<button type="button" data-r="${i+1}" aria-label="${i+1} out of 10">${i+1}</button>`).join('')}</div></div>
   <div id="pDate"><label for="fD">Finished on</label><input id="fD" type="date"></div>
   <div><label for="fO">Note</label><textarea id="fO" maxlength="1000" placeholder="Best moment, how it ended, would you go back"></textarea></div>
   <div class="go"><button class="btn">${old?'Save':'Hang it'}</button>${old?'<button type="button" class="btn q" id="del">Delete</button>':''}</div></form>`;
  $('fT').value=d.title;$('fC').value=d.cur||'';$('fN').value=d.total||'';$('fD').value=d.date||'';$('fO').value=d.note||'';
  const paint=()=>{
    for(const b of $('seg').children)b.setAttribute('aria-pressed',b.dataset.s===d.status);
    [...$('rate').children].forEach((b,i)=>b.className=i<d.rate?'on':'');
    $('pProg').hidden=d.status!=='now';$('pDate').hidden=d.status!=='done';$('pRate').hidden=d.status==='next'||d.status==='now';
    $('year').textContent=[d.type,d.year].filter(Boolean).join(', ');
    const p=$('pick'),s=src(d);p.className=s?'has':'';p.setAttribute('aria-label',s?'Change the cover':'Add a cover from your photos');
    if(s){p.innerHTML='<img alt="">';p.firstChild.onerror=()=>{d.cover=d.url='';paint()};p.firstChild.src=s}else p.textContent='Add a cover';
  };
  paint();
  $('seg').onclick=e=>{const b=e.target.closest('[data-s]');if(b){d.status=b.dataset.s;if(d.status==='done'&&!$('fD').value)$('fD').value=today();paint()}};
  $('rate').onclick=e=>{const b=e.target.closest('[data-r]');if(b){const v=+b.dataset.r;d.rate=d.rate===v?0:v;paint()}};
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
    if(d.status==='done'&&was!=='done'){lastCrow=d.id;scrollTo(0,0);if(!matchMedia('(prefers-reduced-motion:reduce)').matches){$('slash').className='on';setTimeout(()=>$('slash').className='',700)}}
    draw();keepCover(d.id);navigator.storage?.persist?.();
  };
  if(old)$('del').onclick=async()=>{await dropItem(d.id);$('sheet').close();draw();
    toast('Tag taken down','Undo',async()=>{await saveItem(old);S.items.push(old);hang=old.id;draw()})};
  show($('sheet'));if(!old&&matchMedia('(hover:hover)').matches)$('fT').focus();
}

function menu(){
  let kind='watch';
  const c=l=>S.items.filter(i=>i.list===l.id).length;
  const last=S.backedUp?'Last backup '+new Date(S.backedUp).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})+'.':'No backup yet.';
  $('menu').innerHTML=`<div class="in"><div class="hd"><h2>Lists and backup</h2><button class="x" aria-label="Close">${X}</button></div>
   <div class="rows">${S.lists.map(l=>`<div><span>${esc(l.name)} <small>${c(l)}</small></span>${START.some(s=>s.id===l.id)?'':`<button data-rm="${esc(l.id)}">Remove</button>`}</div>`).join('')}</div>
   <form id="fl" autocomplete="off"><label for="ln">Start a new list</label><div class="row"><input id="ln" maxlength="16" placeholder="Movies, books, series"><button class="btn">Add</button></div>
   <div class="three" id="lk" style="margin-top:8px"><button type="button" data-k="watch">Watch</button><button type="button" data-k="read">Read</button><button type="button" data-k="play">Play</button></div></form>
   <div class="rows acts"><button type="button" id="gSync"><b>Sync your devices</b><small>${Y.key?esc(Y.msg||'On'):'Off'}</small></button><button type="button" id="gShare"><b>Share your wall</b><small>${Y.share?'Link is live':'Link or text'}</small></button></div>
   <div style="display:grid;gap:10px"><p class="note">${last} A backup is one file with everything in it.</p>
   <div class="go" style="grid-template-columns:1fr 1fr"><button class="btn" id="out">Back up</button><button class="btn q" id="inn">Restore</button></div><input type="file" id="inf" accept=".json,application/json" hidden></div></div>`;
  $('gSync').onclick=syncView;$('gShare').onclick=shareView;
  const pk=()=>{for(const b of $('lk').children)b.setAttribute('aria-pressed',b.dataset.k===kind)};pk();
  $('lk').onclick=e=>{const b=e.target.closest('[data-k]');if(b){kind=b.dataset.k;pk()}};
  $('fl').onsubmit=async e=>{e.preventDefault();const name=$('ln').value.trim();if(!name)return $('ln').focus();
    const l={id:uid(),name,kind,sky:SKIES[S.lists.length%3]};S.lists=[...S.lists,l];S.list=l.id;S.filter='all';await saveSet();later();$('menu').close();draw();scrollTo(0,0)};
  $('menu').querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{const l=S.lists.find(x=>x.id===b.dataset.rm),n=c(l);
    if(n&&!b.dataset.sure){b.dataset.sure=1;b.textContent=`Delete it and ${n} tag${n>1?'s':''}?`;b.style.color='#ff7a63';return}
    for(const i of S.items.filter(i=>i.list===l.id))await dropItem(i.id);
    S.goneL[l.id]=Date.now();S.lists=S.lists.filter(x=>x!==l);if(S.list===l.id)S.list=S.lists[0].id;await saveSet();later();draw();$('menu').close()});
  $('out').onclick=async()=>{const f=new File([JSON.stringify({app:'nafuda',v:1,lists:S.lists,items:S.items})],`nafuda-${today()}.json`,{type:'application/json'});
    try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});
      else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
      S.backedUp=Date.now();await saveSet();$('menu').close();toast('Backup made')}catch(e){if(e.name!=='AbortError')toast('The backup did not work')}};
  $('inn').onclick=()=>$('inf').click();
  $('inf').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(j.app!=='nafuda'||!Array.isArray(j.items))throw 0;
    const str=(v,n)=>String(v??'').slice(0,n),num=v=>Math.max(0,+v||0);
    for(const l of j.lists||[])if(l&&l.id&&l.name&&!S.lists.some(x=>x.id===l.id))S.lists=[...S.lists,{id:(delete S.goneL[l.id],str(l.id,40)),name:str(l.name,16),kind:KIND[l.kind]?l.kind:'watch',sky:SKIES.includes(l.sky)?l.sky:'sun'}];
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
const cleanList=l=>l&&l.id&&l.name?{id:String(l.id).slice(0,40),name:String(l.name).slice(0,16),kind:KIND[l.kind]?l.kind:'watch',sky:SKIES.includes(l.sky)?l.sky:'sun',...(START.find(s=>s.id===l.id)?.src?{src:START.find(s=>s.id===l.id).src}:{})}:null;
async function merge(o){ /* newest change to each tag wins */
  let ch=false;const m=new Map(S.items.map(i=>[i.id,i]));
  for(const[k,v]of Object.entries(o.gone||{}))if((+v||0)>(S.gone[k]||0)){S.gone[k]=+v}
  for(const[k,v]of Object.entries(o.goneL||{}))S.goneL[k]??=+v||1;
  for(const l of(o.lists||[]).map(cleanList))if(l&&!S.goneL[l.id]&&!S.lists.some(x=>x.id===l.id)){S.lists=[...S.lists,l];ch=true}
  const nl=S.lists.filter(l=>!S.goneL[l.id]);if(nl.length!==S.lists.length){S.lists=nl;ch=true;if(!nl.some(l=>l.id===S.list))S.list=nl[0].id}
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
function later(){clearTimeout(lt);if(Y.key)lt=setTimeout(sync,1500)}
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
    ${Y.key?`<div class="go"><button class="btn">${Y.share?'Save and share the link':'Make a link'}</button>${Y.share?'<button type="button" class="btn q" id="stop">Stop sharing</button>':''}</div><p class="note">Anyone with the link can see these lists, but not change them. It keeps itself up to date.</p>`:'<p class="note">A link that keeps itself up to date needs sync first.</p><button type="button" class="btn" id="ns">Set up sync</button>'}
    <button type="button" class="back">Back</button></form>`;
  $('who').value=o.name;$('menu').scrollTop=0;const f=$('menu').firstChild;
  const read=()=>({lists:[...$('tk').children].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.t),name:$('who').value.trim(),notes:$('nt').getAttribute('aria-pressed')==='true'});
  f.onclick=e=>{const b=e.target.closest('.ticks button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
  f.querySelector('.back').onclick=menu;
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
  if(e.key==='n'&&!RO){e.preventDefault();edit()}else if(e.key==='/'){e.preventDefault();$('bFind').click()}else if(S.lists[e.key-1])document.querySelectorAll('#nav button')[e.key-1].click()});
addEventListener('hashchange',()=>location.reload());
document.addEventListener('click',e=>{const t=e.target,b=t.closest('button');if(!b||b.closest('dialog'))return;
  if(b.dataset.i)edit(b.dataset.i);
  else if(b.id==='add'||'new'in b.dataset)edit();
  else if(b.dataset.l){if(S.list!==b.dataset.l){S.list=b.dataset.l;S.filter='all';S.q=$('find').value='';$('findRow').hidden=true;draw();scrollTo(0,0);saveSet()}else scrollTo({top:0,behavior:'smooth'})}
  else if(b.dataset.f){S.filter=b.dataset.f;chips();wall()}
  else if(b.id==='bView'){S.view=S.view==='tags'?'covers':'tags';nav();wall();saveSet()}
  else if(b.id==='bSort'){const k=Object.keys(SORT);S.sort=k[(k.indexOf(S.sort)+1)%k.length];nav();wall();saveSet()}
  else if(b.id==='bMenu')menu();
  else if(b.id==='bFind'){$('findRow').hidden=false;$('find').focus()}
  else if(b.id==='findX'){S.q=$('find').value='';$('findRow').hidden=true;wall()}
});
$('find').oninput=()=>{S.q=$('find').value;wall()};

(async()=>{
  if(RO){document.body.classList.add('ro');
    try{const w=await body(await gh('/gists/'+RO,'GET',null,''),SFILE);if(w?.app!=='nafuda')throw 0;
      S.lists=w.lists.map(cleanList).filter(Boolean);S.items=w.items.map(clean).filter(Boolean);S.owner=String(w.name||'').slice(0,24);if(!S.lists.length)throw 0;S.list=S.lists[0].id;draw();document.title=(S.owner?S.owner+' on ':'')+'Nafuda'}
    catch{S.lists=[START[0]];S.items=[];draw();$('wall').innerHTML='<div class="pegs"></div><div class="empty"><h2>This wall is not here</h2><p>The link may be off, or there is no internet right now.</p></div>'}
    $('wall').insertAdjacentHTML('afterend',`<p class="own"><a href="${esc(location.pathname)}">Make your own wall</a></p>`);return}
  try{S.items=(await tx('items','readonly',s=>s.getAll()))||[];Object.assign(S,(await tx('kv','readonly',s=>s.get('set')))||{});Object.assign(Y,(await tx('kv','readonly',s=>s.get('sync')))||{})}
  catch{toast('This browser blocks saving. Turn off Private mode.')}
  draw();sync();
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
  if(ios&&!app){$('install').innerHTML=`<div class="in"><div class="hd"><h2>Put it on your Home Screen first</h2><button class="x" aria-label="Close">${X}</button></div>
    <ol><li>Tap <b>Share</b> in Safari. If you don’t see it, tap <b>•••</b> first.</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open <b>Nafuda</b> from its icon and start there.</li></ol>
    <p class="note">The app keeps its own memory, so tags you make here in Safari would not move into it.</p></div>`;show($('install'))}
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
