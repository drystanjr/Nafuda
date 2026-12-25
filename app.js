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
const WORLD={sun:'Sunset',moon:'Spring',eclipse:'Pixel',film:'Cinema'};
const GROUND={sun:'#fbd79c',moon:'#fbeaec',eclipse:'#0c3346',film:'#141f50'};
const BAR={sun:'#d8412f',moon:'#7cc9d4',eclipse:'#0b4f74',film:'#14225c'};
const ICON={
  sun:'<path d="M1.5 4.500C7 6.3 15 6.3 20.5 4.5L21 7.2H1zM4 7.2h2.6L6.2 19H3.4zM15.4 7.2H18l.6 11.8h-2.8zM3.5 10.2h15v2h-15z" fill="currentColor"/>',
  moon:'<g fill="currentColor" transform="translate(11 11.5)">'+[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-1.500C-4.5-3.5-4-9.5-.9-9.8L0-8.6.9-9.800C4-9.5 4.5-3.5 0-1.5Z"/>`).join('')+'</g>',
  eclipse:'<path fill="currentColor" d="M5 5h12v2h2v2h2v8h-5v-2h-2v-2H8v2H6v2H1V9h2V7h2z"/><path fill="var(--bg)" d="M6 8h2v1.5h1.5v2H8V13H6v-1.5H4.5v-2H6zM14 8h2v2h-2zM16 10.5h2v2h-2z"/>',
  film:'<path fill="currentColor" d="M2 9.5h18V19H2zM1.7 6.3 18.7 2.6l.7 3L2.4 9.3z"/><path fill="var(--bg)" d="m5.2 5.6 2.3 2.5 2-.45-2.3-2.5zM10.6 4.4l2.3 2.5 2-.45-2.3-2.5zM9 11.7v5.2l4.6-2.6z"/>'
};
/* city windows, in the order they light up */
const LIGHTS=[[109,89],[132,76],[123,72],[132,84],[191,73],[126,80],[132,92],[123,84],[126,68],[109,85],[109,81],[123,80],[123,68],[106,89],[112,81],[106,85],[129,88],[132,68],[126,76],[129,68],[123,88],[115,85],[132,72],[126,84],[126,72],[129,92],[144,77],[123,76],[112,89],[129,84],[115,89],[126,88],[132,88],[138,77],[132,80],[129,80],[123,92],[106,81],[126,92],[141,77],[129,72],[112,85],[129,76],[191,77],[115,81],[191,69],[112,64],[147,68],[144,64],[135,71],[119,80],[119,84],[135,79],[119,64],[109,64],[195,65],[119,92],[135,75],[101,61],[135,67],[195,77],[198,65],[101,81],[135,91],[112,68],[144,68],[138,67],[147,64],[112,72],[147,72],[101,85],[101,73],[109,76],[195,69],[135,87],[122,60],[125,60],[104,73],[109,72],[104,61],[119,60],[119,76],[101,89],[119,68],[119,72],[101,69],[119,88],[135,83],[104,69],[109,68],[195,73],[101,77],[147,60],[112,76],[104,65],[101,65],[144,60],[2,84],[31,87],[21,79],[15,91],[15,83],[92,83],[5,92],[40,91],[8,92],[47,92],[18,83],[40,83],[69,78],[50,88],[72,74],[53,84],[95,91],[59,80],[12,87],[21,83],[56,88],[12,79],[59,92],[89,87],[31,83],[47,84],[92,87],[5,88],[56,76],[53,92],[50,92],[89,91],[75,74],[89,83],[34,79],[37,79],[69,86],[59,84],[21,91],[18,91],[75,90],[12,91],[50,72],[53,76],[53,80],[8,76],[31,91],[56,72],[53,88],[8,80],[75,70],[34,91],[5,68],[31,79],[8,72],[18,87],[37,83],[95,83],[95,87],[18,79],[92,91],[56,84],[72,86],[8,88],[8,84],[53,72],[34,87],[50,80],[75,78],[47,72],[37,87],[75,86],[2,68],[69,82],[15,87],[86,91],[40,87],[56,80],[47,80],[12,83],[59,88],[37,91],[21,87],[50,76],[56,92],[69,74],[72,70],[15,79],[69,70],[5,84],[5,76],[2,80],[34,83],[2,92],[72,82],[8,68],[5,72],[50,84],[2,76],[2,88],[86,83],[40,79],[72,90],[47,88],[86,87],[75,82],[47,68],[69,90],[5,80],[47,76],[2,72],[72,78],[24,64],[83,79],[46,55],[27,60],[36,71],[71,57],[19,73],[64,84],[83,87],[64,76],[74,57],[86,59],[98,61],[19,69],[64,92],[39,67],[46,59],[86,75],[92,59],[27,72],[33,67],[46,63],[83,91],[36,67],[83,83],[98,69],[92,71],[98,65],[27,76],[24,60],[27,84],[89,71],[74,61],[86,71],[16,69],[86,67],[64,88],[64,72],[89,67],[27,68],[92,67],[71,61],[27,80],[92,75],[24,72],[89,75],[89,59],[27,64],[33,71],[83,71],[83,63]];
const X='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const CROW=['M0 6C5 1 11 2 15 7 17 4 18 4 19 6L23 6 19 9C27 4 34 5 40 11 33 10 27 12 21 15 19 18 14 17 13 14 10 9 5 7 0 6Z',
 'M2 0C8 3 12 8 14 13L18 11C20 11 21 12 25 13L20 15C28 14 35 17 38 24 31 20 24 20 18 21L9 26 12 19C11 11 7 5 2 0Z',
 'M0 14C6 9 12 9 16 12 17 6 22 1 30 0 25 4 23 9 23 13L28 13 23 17C20 20 15 19 13 17 9 14 4 14 0 14Z'];

const rnd=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h^=h>>>13;return(h>>>0)/4294967296}};
const mine=()=>S.items.filter(i=>i.list===S.list);

/* the moving picture over the still one: every part only slides, turns or fades, so nothing is redrawn */
const LIVE={"sun":[["","left:0%;top:0%;width:100%;height:100%;background-size:100% 202.67%;background-position:0% 0%;"],["gl","left:62.813%;top:4.302%;width:37.375%;height:69.535%;background-size:267.56% 291.47%;background-position:0% 75.633%;--lo:0.15;animation-duration:5s;"],["dr","left:62.438%;top:21.279%;width:23.875%;height:9.535%;background-size:418.85% 2125.61%;background-position:0% 96.267%;--d:4.2;animation-duration:26s;animation-delay:-6s;"],["dr","left:-5.062%;top:16.163%;width:32.625%;height:10.93%;background-size:306.51% 1854.26%;background-position:73.933% 89.145%;--d:5;animation-duration:34s;animation-delay:-20s;"],["dr","left:28.688%;top:29.651%;width:28.875%;height:9.535%;background-size:346.32% 2125.61%;background-position:34.095% 96.267%;--d:5.5;animation-duration:30s;animation-delay:-3s;"],["dr","left:86.188%;top:49.186%;width:21.375%;height:8.837%;background-size:467.84% 2293.42%;background-position:68.045% 95.921%;--d:4;animation-duration:22s;animation-delay:-15s;"],["dr","left:4.938%;top:44.07%;width:23.875%;height:8.14%;background-size:418.85% 2490%;background-position:98.851% 95.577%;--d:4;animation-duration:38s;animation-delay:-9s;"],["ln","left:-0.938%;top:78.953%;width:5.875%;height:12.442%;background-size:1702.13% 1628.97%;background-position:46.282% 89.853%;--a:5;animation-duration:3.1s;animation-delay:-1s;transform-origin:75.53% 98.13%;"],["ln","left:35.25%;top:72.907%;width:29.938%;height:14.302%;background-size:334.03% 1417.07%;background-position:0% 90.741%;--a:4;animation-duration:3.6s;animation-delay:-2s;transform-origin:49.27% 98.37%;"],["ln","left:70.438%;top:63.488%;width:5.25%;height:13.488%;background-size:1904.76% 1502.59%;background-position:40.04% 90.35%;--a:6;animation-duration:2.8s;animation-delay:-0.4s;transform-origin:72.62% 93.1%;"],["ln","left:90.188%;top:59.535%;width:7.25%;height:14.186%;background-size:1379.31% 1428.69%;background-position:32.682% 90.685%;--a:6;animation-duration:3.3s;animation-delay:-1.7s;transform-origin:62.93% 98.36%;"],["","left:72.812%;top:43.488%;width:15.687%;height:29.884%;background-size:637.45% 678.21%;background-position:44.774% 58.277%;"],["ln","left:73.625%;top:51.395%;width:13.812%;height:19.07%;background-size:723.98% 1062.8%;background-position:76.215% 54.845%;--a:3.2;animation-duration:2.6s;transform-origin:60.09% 6.39%;"],["","left:76%;top:31.512%;width:11.5%;height:23.256%;background-size:869.57% 871.5%;background-position:60.805% 56.124%;"],["wv","left:67.52%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:-0.233% 100.32%;--y:0.845;--s:29.855;--e:-4.636;animation-duration:2.3s;animation-delay:-3.66s;"],["wv","left:68.258%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:0.513% 100.32%;--y:0.786;--s:28.086;--e:-4.569;animation-duration:2.3s;animation-delay:-3.84s;"],["wv","left:68.995%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:1.259% 100.32%;--y:0.727;--s:26.285;--e:-4.499;animation-duration:2.3s;animation-delay:-4.03s;"],["wv","left:69.733%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:2.005% 100.32%;--y:0.67;--s:24.456;--e:-4.426;animation-duration:2.3s;animation-delay:-4.21s;"],["wv","left:70.471%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:2.751% 100.32%;--y:0.613;--s:22.604;--e:-4.349;animation-duration:2.3s;animation-delay:-4.39s;"],["wv","left:71.208%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:3.497% 100.32%;--y:0.557;--s:20.737;--e:-4.267;animation-duration:2.3s;animation-delay:-4.58s;"],["wv","left:71.946%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:4.243% 100.32%;--y:0.503;--s:18.86;--e:-4.18;animation-duration:2.3s;animation-delay:-4.76s;"],["wv","left:72.683%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:4.989% 100.32%;--y:0.45;--s:16.981;--e:-4.088;animation-duration:2.3s;animation-delay:-4.94s;"],["wv","left:73.421%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:5.735% 100.32%;--y:0.397;--s:15.109;--e:-3.989;animation-duration:2.3s;animation-delay:-5.13s;"],["wv","left:74.159%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:6.481% 100.32%;--y:0.347;--s:13.253;--e:-3.882;animation-duration:2.3s;animation-delay:-5.31s;"],["wv","left:74.896%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:7.227% 100.32%;--y:0.297;--s:11.422;--e:-3.765;animation-duration:2.3s;animation-delay:-5.5s;"],["wv","left:75.634%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:7.973% 100.32%;--y:0.25;--s:9.626;--e:-3.636;animation-duration:2.3s;animation-delay:-5.68s;"],["wv","left:76.372%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:8.719% 100.32%;--y:0.204;--s:7.879;--e:-3.491;animation-duration:2.3s;animation-delay:-5.86s;"],["wv","left:77.109%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:9.465% 100.32%;--y:0.16;--s:6.194;--e:-3.326;animation-duration:2.3s;animation-delay:-6.05s;"],["wv","left:77.847%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:10.211% 100.32%;--y:0.118;--s:4.588;--e:-3.131;animation-duration:2.3s;animation-delay:-6.23s;"],["wv","left:78.585%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:10.956% 100.32%;--y:0.079;--s:3.082;--e:-2.892;animation-duration:2.3s;animation-delay:-6.41s;"],["wv","left:79.322%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:11.702% 100.32%;--y:0.044;--s:1.71;--e:-2.57;animation-duration:2.3s;animation-delay:-6.6s;"],["wv","left:80.06%;top:38.8%;width:1.113%;height:7.87%;background-size:8987.64% 2575.35%;background-position:12.448% 100.32%;--y:0.014;--s:0.54;--e:-2.041;animation-duration:2.3s;animation-delay:-6.78s;"],["wv","left:69.87%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:13.576% 99.065%;--y:0.962;--s:33.149;--e:-6.407;animation-duration:2.3s;animation-delay:-4.99s;"],["wv","left:70.553%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:14.266% 99.065%;--y:0.885;--s:31.025;--e:-6.303;animation-duration:2.3s;animation-delay:-5.16s;"],["wv","left:71.236%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:14.957% 99.065%;--y:0.811;--s:28.839;--e:-6.194;animation-duration:2.3s;animation-delay:-5.33s;"],["wv","left:71.919%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:15.647% 99.065%;--y:0.737;--s:26.6;--e:-6.078;animation-duration:2.3s;animation-delay:-5.5s;"],["wv","left:72.602%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:16.337% 99.065%;--y:0.665;--s:24.317;--e:-5.955;animation-duration:2.3s;animation-delay:-5.67s;"],["wv","left:73.285%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:17.027% 99.065%;--y:0.595;--s:21.999;--e:-5.824;animation-duration:2.3s;animation-delay:-5.84s;"],["wv","left:73.968%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:17.718% 99.065%;--y:0.526;--s:19.66;--e:-5.684;animation-duration:2.3s;animation-delay:-6.01s;"],["wv","left:74.651%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:18.408% 99.065%;--y:0.459;--s:17.312;--e:-5.532;animation-duration:2.3s;animation-delay:-6.18s;"],["wv","left:75.334%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:19.098% 99.065%;--y:0.394;--s:14.973;--e:-5.366;animation-duration:2.3s;animation-delay:-6.35s;"],["wv","left:76.017%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:19.789% 99.065%;--y:0.331;--s:12.658;--e:-5.183;animation-duration:2.3s;animation-delay:-6.52s;"],["wv","left:76.7%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:20.479% 99.065%;--y:0.27;--s:10.389;--e:-4.978;animation-duration:2.3s;animation-delay:-6.69s;"],["wv","left:77.383%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:21.169% 99.065%;--y:0.212;--s:8.187;--e:-4.743;animation-duration:2.3s;animation-delay:-6.86s;"],["wv","left:78.066%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:21.859% 99.065%;--y:0.157;--s:6.077;--e:-4.467;animation-duration:2.3s;animation-delay:-7.03s;"],["wv","left:78.749%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:22.55% 99.065%;--y:0.105;--s:4.093;--e:-4.127;animation-duration:2.3s;animation-delay:-7.2s;"],["wv","left:79.432%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:23.24% 99.065%;--y:0.059;--s:2.281;--e:-3.672;animation-duration:2.3s;animation-delay:-7.37s;"],["wv","left:80.115%;top:37.707%;width:1.058%;height:5.684%;background-size:9452.08% 3565.88%;background-position:23.93% 99.065%;--y:0.019;--s:0.73;--e:-2.925;animation-duration:2.3s;animation-delay:-7.54s;"],["","left:79.938%;top:39.07%;width:3.375%;height:3.256%;background-size:2962.96% 6225%;background-position:25.873% 98.367%;"],["sd","left:87.601%;top:65.146%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-41.129;--y:-3.705;animation-duration:10.42s;animation-delay:-1.07s;"],["sd","left:97.592%;top:62.822%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-47.773;--y:-4.441;animation-duration:14.51s;animation-delay:-11.61s;"],["sd","left:103.802%;top:72.682%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-37.859;--y:-12.202;animation-duration:10.04s;animation-delay:-1.07s;"],["sd","left:101.74%;top:73.575%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-39.577;--y:-8.897;animation-duration:13.8s;animation-delay:-2.67s;"],["sd","left:96.939%;top:60.982%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-44.905;--y:-9.389;animation-duration:14.28s;animation-delay:-1.24s;"],["sd","left:97.825%;top:63.26%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-50.823;--y:-11.52;animation-duration:11.84s;animation-delay:-1.06s;"],["sd","left:96.99%;top:65.376%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-49.882;--y:-11.328;animation-duration:14.45s;animation-delay:-8.27s;"],["sd","left:103.455%;top:58.479%;width:1.25%;height:0.93%;background-size:8000% 21787.5%;background-position:29.114% 97.233%;--x:-36.904;--y:-5.356;animation-duration:12.59s;animation-delay:-5.43s;"]],"moon":[["","left:0%;top:0%;width:100%;height:100%;background-size:100% 190.93%;background-position:0% 0%;"],["dr","left:7.438%;top:19.419%;width:27.625%;height:8.837%;background-size:361.99% 2160.53%;background-position:0% 100%;--d:5;animation-duration:30s;animation-delay:-6s;"],["dr","left:41.188%;top:34.767%;width:23.875%;height:8.14%;background-size:418.85% 2345.71%;background-position:36.782% 99.618%;--d:4.5;animation-duration:24s;animation-delay:-15s;"],["dr","left:52.438%;top:60.814%;width:30.125%;height:6.744%;background-size:331.95% 2831.03%;background-position:74.776% 98.864%;--d:6;animation-duration:28s;animation-delay:-4s;"],["ln","left:73.438%;top:58.023%;width:14.125%;height:17.209%;background-size:707.96% 1109.46%;background-position:86.245% 82.195%;--a:2.6;animation-duration:3.2s;transform-origin:57.08% 6.08%;"],["","left:77.188%;top:50.814%;width:10.375%;height:18.605%;background-size:963.86% 1026.25%;background-position:70.642% 82.861%;"],["sw","left:79.812%;top:49.186%;width:3.375%;height:2.674%;background-size:2962.96% 7139.13%;background-position:92.238% 96.726%;--a:8;animation-duration:2.4s;transform-origin:46.3% 404.35%;"],["","left:73.875%;top:42.326%;width:13.438%;height:30.465%;background-size:744.19% 626.72%;background-position:57.184% 88.986%;"],["sw","left:53.812%;top:-8.488%;width:52.812%;height:41.395%;background-size:189.35% 461.24%;background-position:0% 67.341%;--a:0.9;animation-duration:6.5s;transform-origin:96.92% 54.21%;"],["sw","left:56.188%;top:-6.86%;width:49.125%;height:38.605%;background-size:203.56% 494.58%;background-position:0% 93.74%;--a:1.5;animation-duration:5.2s;animation-delay:-1.6s;transform-origin:99.36% 41.87%;"],["fa","left:66.188%;top:28.703%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:84.224% 97.388%;--x:-14.274;--y:32.458;--r:-370deg;animation-duration:9.59s;animation-delay:-9.23s;"],["fa","left:63.496%;top:25.174%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:86.387% 97.388%;--x:-20.264;--y:29.438;--r:593deg;animation-duration:9.47s;animation-delay:-6.08s;"],["fa","left:98.101%;top:15.725%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:88.55% 97.388%;--x:-12.36;--y:27.201;--r:542deg;animation-duration:8.63s;animation-delay:-2.02s;"],["fa","left:86.341%;top:14.874%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:84.224% 97.388%;--x:-29.849;--y:24.757;--r:355deg;animation-duration:8.8s;animation-delay:-2.27s;"],["fa","left:57.263%;top:27.592%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:86.387% 97.388%;--x:-23.695;--y:34.816;--r:-610deg;animation-duration:12.84s;animation-delay:-6.39s;"],["fa","left:81.294%;top:25.687%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:88.55% 97.388%;--x:-29.029;--y:30.948;--r:446deg;animation-duration:11.42s;animation-delay:-2.21s;"],["fa","left:71.53%;top:21.268%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:84.224% 97.388%;--x:-22.824;--y:30.382;--r:659deg;animation-duration:10.98s;animation-delay:-1.74s;"],["fa","left:86.156%;top:24.705%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:86.387% 97.388%;--x:-17.558;--y:28.269;--r:561deg;animation-duration:11.46s;animation-delay:-7.15s;"],["fa","left:70.858%;top:13.376%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:88.55% 97.388%;--x:-21.809;--y:28.13;--r:-451deg;animation-duration:14.0s;animation-delay:-12.78s;"],["fa","left:73.443%;top:11.269%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:84.224% 97.388%;--x:-27.018;--y:34.698;--r:-636deg;animation-duration:10.96s;animation-delay:-4.13s;"],["fa","left:54.769%;top:23.788%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:86.387% 97.388%;--x:-15.633;--y:33.198;--r:359deg;animation-duration:12.64s;animation-delay:-12.32s;"],["fa","left:75.87%;top:16.539%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:88.55% 97.388%;--x:-19.841;--y:26.781;--r:588deg;animation-duration:10.39s;animation-delay:-1.77s;"],["fa","left:79.521%;top:15.329%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:84.224% 97.388%;--x:-13.712;--y:25.023;--r:-691deg;animation-duration:12.12s;animation-delay:-3.5s;"],["fa","left:54.951%;top:10.729%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:86.387% 97.388%;--x:-24.747;--y:35.761;--r:-397deg;animation-duration:13.65s;animation-delay:-6.89s;"],["fa","left:85.61%;top:18.235%;width:1.75%;height:3.953%;background-size:5714.29% 4829.41%;background-position:88.55% 97.388%;--x:-25.388;--y:28.217;--r:301deg;animation-duration:10.7s;animation-delay:-6.14s;"]],"eclipse":[["","left:0%;top:-0.465%;width:100%;height:100.465%;background-size:100% 186.11%;background-position:0% 0%;"],["gl","left:13%;top:6.977%;width:0.5%;height:0.93%;background-size:20000% 20100%;background-position:99.497% 96.5%;--lo:0.1;animation-duration:2.93s;animation-delay:-2.84s;"],["gl","left:31%;top:12.558%;width:1.5%;height:2.791%;background-size:6666.67% 6700%;background-position:27.411% 97.475%;--lo:0.1;animation-duration:1.49s;animation-delay:-0.25s;"],["gl","left:48%;top:5.116%;width:0.5%;height:0.93%;background-size:20000% 20100%;background-position:0% 100%;--lo:0.1;animation-duration:2.74s;animation-delay:-2.21s;"],["gl","left:66%;top:8.837%;width:1.5%;height:2.791%;background-size:6666.67% 6700%;background-position:29.442% 97.475%;--lo:0.1;animation-duration:2.47s;animation-delay:-0.92s;"],["gl","left:59%;top:27.442%;width:0.5%;height:0.93%;background-size:20000% 20100%;background-position:1.005% 100%;--lo:0.1;animation-duration:2.37s;animation-delay:-1.82s;"],["gl","left:27%;top:31.163%;width:1.5%;height:2.791%;background-size:6666.67% 6700%;background-position:31.472% 97.475%;--lo:0.1;animation-duration:2.33s;animation-delay:-0.48s;"],["gl","left:95%;top:14.419%;width:0.5%;height:0.93%;background-size:20000% 20100%;background-position:2.01% 100%;--lo:0.1;animation-duration:2.09s;animation-delay:-1.18s;"],["dr","left:4%;top:16.279%;width:15%;height:2.791%;background-size:666.67% 6700%;background-position:38.824% 97.475%;--d:5;animation-duration:30s;animation-delay:-6s;"],["dr","left:35%;top:25.581%;width:13%;height:2.791%;background-size:769.23% 6700%;background-position:55.747% 97.475%;--d:6;animation-duration:24s;animation-delay:-14s;"],["dr","left:54%;top:10.698%;width:9%;height:2.791%;background-size:1111.11% 6700%;background-position:68.132% 97.475%;--d:5;animation-duration:20s;animation-delay:-3s;"],["dr","left:20%;top:36.744%;width:11%;height:2.791%;background-size:909.09% 6700%;background-position:80.337% 97.475%;--d:6;animation-duration:34s;animation-delay:-9s;"],["dr","left:60%;top:44.186%;width:10%;height:2.791%;background-size:1000% 6700%;background-position:92.222% 97.475%;--d:4;animation-duration:26s;animation-delay:-19s;"],["orb","left:82%;top:31.163%;width:2%;height:3.721%;background-size:5000% 5025%;background-position:23.469% 97.97%;animation-duration:14s;"],["ship","left:103%;top:18.14%;width:6%;height:5.581%;background-size:1666.67% 3350%;background-position:0% 98.974%;animation-duration:24s;animation-delay:-9s;"],["sht","left:75%;top:1.395%;width:3.5%;height:2.791%;background-size:2857.14% 6700%;background-position:96.891% 97.475%;animation-duration:11s;animation-delay:-3s;"],["gl","left:12%;top:42.326%;width:70%;height:26.977%;background-size:142.86% 693.1%;background-position:0% 63.372%;--lo:0;animation-duration:1.1s;"],["gl","left:2%;top:44.186%;width:96.5%;height:23.256%;background-size:103.63% 804.0%;background-position:0% 94.886%;--lo:0;animation-duration:1.1s;animation-delay:-1.1s;"],["gr","left:25.5%;top:59.07%;width:1%;height:2.791%;background-size:10000% 6700%;background-position:98.485% 97.475%;animation-duration:1.4s;"],["gr","left:27%;top:57.209%;width:1%;height:4.651%;background-size:10000% 4020.0%;background-position:18.182% 98.469%;animation-duration:1.67s;animation-delay:-0.4s;"],["gr","left:28.5%;top:58.14%;width:1%;height:3.721%;background-size:10000% 5025%;background-position:25.758% 97.97%;animation-duration:1.94s;animation-delay:-0.8s;"],["gr","left:30%;top:55.349%;width:1%;height:6.512%;background-size:10000% 2871.43%;background-position:99.495% 86.082%;animation-duration:2.21s;animation-delay:-1.2s;"],["gr","left:31.5%;top:56.279%;width:1%;height:5.581%;background-size:10000% 3350%;background-position:6.566% 98.974%;animation-duration:2.48s;animation-delay:-1.6s;"],["gr","left:33%;top:53.488%;width:1%;height:8.372%;background-size:10000% 2233.33%;background-position:97.98% 86.979%;animation-duration:2.75s;animation-delay:-2s;"],["","left:76.5%;top:50.698%;width:17.5%;height:26.977%;background-size:571.43% 693.1%;background-position:85.455% 63.372%;"],["gl","left:82.5%;top:56.279%;width:3%;height:5.581%;background-size:3333.33% 3350%;background-position:8.247% 98.974%;--lo:0;animation-duration:1.3s;"],["bb","animation-duration:1.9s;",[["","left:76.5%;top:31.163%;width:17.5%;height:25.116%;background-size:571.43% 744.44%;background-position:0% 79.885%;"],["bk","left:82.5%;top:43.256%;width:6%;height:5.581%;background-size:1666.67% 3350%;background-position:12.234% 98.974%;animation-duration:4.6s;transform-origin:50% 50%;"],["gl","left:83.5%;top:31.163%;width:3%;height:4.651%;background-size:3333.33% 4020.0%;background-position:20.103% 98.469%;--lo:0;animation-duration:1.1s;"]]]],"film":[["","left:0%;top:0%;width:100%;height:100%;background-size:100% 336.98%;background-position:0% 0%;"],["gl","left:41.188%;top:-0.116%;width:55.125%;height:35.581%;background-size:181.41% 947.06%;background-position:0% 71.721%;--lo:0.25;animation-duration:2.6s;"],["gl","left:37.562%;top:0%;width:62.438%;height:33.14%;background-size:160.16% 1016.84%;background-position:0% 83.085%;--lo:0.2;animation-duration:3.7s;animation-delay:-2s;"],["sh2","left:42.562%;top:5.465%;width:10.375%;height:9.302%;background-size:963.86% 3622.5%;background-position:2.58% 99.929%;animation-duration:9s;animation-delay:-2s;"],["sp","left:69.188%;top:11.512%;width:24.125%;height:44.884%;background-size:414.51% 750.78%;background-position:53.707% 56.608%;animation-duration:3s;transform-origin:50% 50%;"],["no","left:76.812%;top:24.535%;width:8.812%;height:20.814%;background-size:1134.75% 1618.99%;background-position:98.903% 79.846%;animation-duration:12s;animation-delay:-12s;"],["no","left:76.812%;top:23.837%;width:9%;height:22.093%;background-size:1111.11% 1525.26%;background-position:69.025% 80.17%;animation-duration:12s;animation-delay:-9s;"],["no","left:78.438%;top:24.07%;width:5.25%;height:21.86%;background-size:1904.76% 1541.49%;background-position:76.187% 80.111%;animation-duration:12s;animation-delay:-6s;"],["no","left:75.25%;top:23.023%;width:12%;height:21.279%;background-size:833.33% 1583.61%;background-position:88.423% 79.963%;animation-duration:12s;animation-delay:-3s;"],["gl","left:61.062%;top:6.628%;width:40.375%;height:50.116%;background-size:247.68% 672.39%;background-position:0% 57.641%;--lo:0.08;animation-duration:0.9s;"],["gl","left:61.062%;top:6.628%;width:40.375%;height:55.116%;background-size:247.68% 611.39%;background-position:53.249% 35.726%;--lo:0.08;animation-duration:0.9s;animation-delay:-0.9s;"],["fl","left:32.688%;top:11.977%;width:31.375%;height:63.953%;background-size:318.73% 526.91%;background-position:0% 36.882%;animation-duration:4s;"],["hop","left:83.5%;top:66.279%;width:1.25%;height:2.326%;background-size:8000% 14490%;background-position:17.278% 97.846%;--x:1;animation-duration:5.2s;animation-delay:-1s;"],["hop","left:84.625%;top:66.279%;width:1.25%;height:2.326%;background-size:8000% 14490%;background-position:17.278% 97.846%;--x:-1;animation-duration:7.1s;animation-delay:-4s;"],["","left:72.562%;top:62.674%;width:13.938%;height:18.372%;background-size:717.49% 1834.18%;background-position:0% 89.854%;"],["sw","left:73.938%;top:48.372%;width:8.125%;height:17.093%;background-size:1230.77% 1971.43%;background-position:15.578% 89.495%;--a:2;animation-duration:3.8s;transform-origin:50% 92.52%;"],["sw","left:93.25%;top:72.558%;width:1.375%;height:3.256%;background-size:7272.73% 10350%;background-position:15.526% 98.118%;--a:11;animation-duration:1.7s;transform-origin:-72.73% 185.71%;"],["","left:90.688%;top:71.047%;width:1.938%;height:9.535%;background-size:5161.29% 3534.15%;background-position:0% 100%;"],["sw","left:88.062%;top:65.465%;width:4.375%;height:10.814%;background-size:2285.71% 3116.13%;background-position:23.856% 87.772%;--a:4;animation-duration:4.4s;animation-delay:-1s;transform-origin:50% 61.29%;"],["ln","left:0%;top:90.233%;width:100%;height:10.233%;background-size:100% 3293.18%;background-position:0% 96.868%;--a:5;animation-duration:3.4s;transform-origin:50% 95.45%;"],["ln","left:-1.375%;top:90%;width:99.688%;height:10.465%;background-size:100.31% 3220.0%;background-position:0% 93.519%;--a:6;animation-duration:2.7s;animation-delay:-1.3s;transform-origin:51.54% 95.56%;"],["fy","left:52.833%;top:90.847%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:-0.12;--y:-2.416;animation-duration:8.17s;animation-delay:-7.4s;"],["fy","left:65.084%;top:92.464%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:-1.015;--y:-4.195;animation-duration:6.88s;animation-delay:-6.84s;"],["fy","left:61.497%;top:89.577%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:0.306;--y:-3.887;animation-duration:7.92s;animation-delay:-3.73s;"],["fy","left:90.805%;top:87.042%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:2.427;--y:-3.9;animation-duration:8.22s;animation-delay:-2.39s;"],["fy","left:57.033%;top:85.432%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:2.438;--y:-3.058;animation-duration:5.37s;animation-delay:-7.2s;"],["fy","left:61.852%;top:90.761%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:3.611;--y:-3.56;animation-duration:7.54s;animation-delay:-2.62s;"],["fy","left:81.818%;top:91.255%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:3.276;--y:-3.301;animation-duration:6.44s;animation-delay:-8.39s;"],["fy","left:79.891%;top:86.678%;width:1.875%;height:3.488%;background-size:5333.33% 9660%;background-position:13.312% 98.187%;--x:-3.773;--y:-2.765;animation-duration:8.22s;animation-delay:-8.79s;"]]};
const livePart=([c,css,kids])=>`<i class="${c||'st'}" style="${css}">${kids?kids.map(livePart).join(''):''}</i>`;
let liveT;
function alive(){
  const w=document.body.dataset.world;clearTimeout(liveT);
  for(const e of document.querySelectorAll('.mov'))if(e.dataset.s!==w||S.still){e.classList.remove('on');setTimeout(()=>{if(!e.classList.contains('on'))e.remove()},400)}
  if(S.still||still.matches||!CSS.supports('width:1cqw'))return;
  /* wait until the slide is over, then wake the picture up */
  liveT=setTimeout(async()=>{
    if(document.querySelector(`.mov[data-s=${w}]`))return;
    const src=`live-${w}.webp`,im=new Image();im.src=src;try{await im.decode()}catch{return}
    if(document.body.dataset.world!==w||S.still||document.querySelector(`.mov[data-s=${w}]`))return;
    const d=document.createElement('div');d.className='mov';d.dataset.s=w;d.innerHTML=LIVE[w].map(livePart).join('');$('pics').append(d);
    await painted();d.classList.add('on')},480);
}
let lastCrow='';
function sky(){
  const l=L(),a=mine(),done=a.filter(i=>i.status==='done');
  const pic=document.querySelector(`.scene[data-s=${l.sky}]`);if(!pic.src)pic.src=`scene-${l.sky}.webp`;
  if(document.body.dataset.world!==l.sky){document.body.dataset.world=l.sky;document.documentElement.style.background=GROUND[l.sky];document.querySelectorAll('.scene').forEach(e=>e.classList.toggle('on',e.dataset.s===l.sky));document.querySelector('meta[name=theme-color]').content=BAR[l.sky];alive()}
  $('n').textContent=done.length;
  $('name').textContent=l.name;$('name').style.setProperty('--n',['44px','44px','44px','44px','44px','43px','36px','31px','27px','25px'][l.name.length]||'20px');$('what').textContent='finished';
  /* each finished title shows in the picture: a bird, a petal, or a lit window */
  const city=l.sky==='eclipse',film=l.sky==='film',spring=l.sky==='moon'||film;done.sort((x,y)=>x.at-y.at);
  $('lights').innerHTML=city?LIGHTS.slice(0,done.length).map(([x,y],k)=>`<rect class="${done[k].id===lastCrow?'new':''}" x="${x*4}" y="${y*4-2}" width="4" height="8"/>`).join(''):'';
  const fly=city?[]:done.slice(-40).map((i,k,all)=>{
    const r=rnd(i.id),big=k===all.length-1,w=film?11+r()*11+(big?9:0):spring?9+r()*7+(big?5:0):13+r()*9+(big?14:0);
    const x=4+r()*(film?(innerWidth<700?31:46):spring?88:52),y=film?8+r()*42:spring?34+r()*42:18+r()*28;
    return `<svg class="${i.id===lastCrow?'new':''}" viewBox="${spring?'0 0 20 20':'0 0 40 26'}" width="${w.toFixed(0)}" style="left:${x.toFixed(1)}%;top:calc(var(--sat)*.7 + ${y.toFixed(1)}%);rotate:${(film?0:spring?r()*360:r()*26-13).toFixed(0)}deg${spring?`;color:${(film?['#fff6da','#ffe28a','#fff']:['#e0608c','#f08fb0','#fff'])[r()*3|0]}`:''}"><path d="${film?'M10 0C10.6 6.5 13.5 9.4 20 10 13.5 10.6 10.6 13.5 10 20 9.4 13.5 6.5 10.6 0 10 6.5 9.4 9.4 6.5 10 0Z':spring?'M10 19C2 14 1 6 7 1L10 4 13 1C19 6 18 14 10 19Z':CROW[r()*3|0]}"/></svg>`});
  $('crows').innerHTML=[0,1,2].map(g=>`<div>${fly.filter((_,k)=>k%3===g).join('')}</div>`).join('');
  lastCrow='';
}
function nav(){
  $('nav').innerHTML=S.lists.map(l=>`<button data-l="${esc(l.id)}" data-w="${l.sky}" aria-current="${l.id===S.list}"><svg viewBox="0 0 22 22">${ICON[l.sky]}</svg><span>${esc(l.name)}</span></button>`).join('');
  $('bView').setAttribute('aria-label',S.view==='tags'?'Show covers':'Show the wall');
  $('bView').innerHTML=S.view==='tags'?'<svg viewBox="0 0 24 24"><path d="M4 4h6.5v7H4zM13.5 4H20v7h-6.5zM4 14h6.5v6H4zM13.5 14H20v6h-6.5z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 4h18M7 4v3.5M7 7.5 4.8 9v11h4.4V9zM17 4v3.5M17 7.5 14.8 9v11h4.4V9z"/></svg>';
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
const eye=self.IntersectionObserver&&new IntersectionObserver(a=>{for(const e of a)e.target.classList.toggle('live',e.isIntersecting)});
let hang='';
/* motion: each world opens in its own way */
const still=matchMedia('(prefers-reduced-motion:reduce)'),calm=()=>still.matches||document.hidden,R=(a,b)=>a+Math.random()*(b-a);
const SHAPE={moon:'<svg viewBox="0 0 20 20"><path d="M10 19C2 14 1 6 7 1L10 4 13 1C19 6 18 14 10 19Z"/></svg>',film:'<svg viewBox="0 0 20 20"><path d="M6 3C8-1 14 0 14 4 19 3 21 9 17 11 19 16 13 20 10 16 6 20 0 17 3 12-2 9 1 3 6 3Z"/></svg>'};
const painted=()=>new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k)));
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
  const r=rnd(i.id),n=i.title.length,fs=n<=11?23:n<=16?19:n<=34?16:n<=54?14:13;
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
const draw=()=>{sky();nav();chips();wall()};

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
   <div><div class="lab">World</div><div class="three worlds" id="ew">${SKIES.map(x=>`<button type="button" data-w="${x}" style="background-image:url(scene-${x}.webp)"><span>${WORLD[x]}</span></button>`).join('')}</div></div>
   ${l.src?'':`<div><div class="lab">Words</div><div class="three" id="ek"><button type="button" data-k="watch">Watch</button><button type="button" data-k="read">Read</button><button type="button" data-k="play">Play</button></div></div>`}
   ${only?'':`<div><div class="lab">Place in the bar</div><div class="go" style="grid-template-columns:1fr 1fr"><button type="button" class="btn q" id="ml" ${at?'':'disabled'}>Move left</button><button type="button" class="btn q" id="mr" ${at<S.lists.length-1?'':'disabled'}>Move right</button></div></div>`}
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
function menu(){
  let kind='watch',world=SKIES[S.lists.length%4];
  const c=l=>S.items.filter(i=>i.list===l.id).length;
  const last=S.backedUp?'Last backup '+new Date(S.backedUp).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})+'.':'No backup yet.';
  $('menu').innerHTML=`<div class="in"><div class="hd"><h2>Your lists</h2><button class="x" aria-label="Close">${X}</button></div>
   <div class="rows acts mine">${S.lists.map(l=>`<button type="button" data-e="${esc(l.id)}"><svg viewBox="0 0 22 22" style="color:var(--acc)">${ICON[l.sky]}</svg><b>${esc(l.name)}</b><small>${c(l)}, edit</small></button>`).join('')}</div>
   <form id="fl" autocomplete="off">${START.some(d=>!S.lists.some(l=>l.src===d.src))?`<div class="lab">Bring back</div><div class="ticks" style="margin-bottom:16px">${START.filter(d=>!S.lists.some(l=>l.src===d.src)).map(d=>`<button type="button" data-back="${d.id}">${d.name}</button>`).join('')}</div>`:''}<label for="ln">Start a new list</label><div class="row"><input id="ln" maxlength="16" placeholder="Books, series, hobbies"><button class="btn">Add</button></div>
   <div class="three" id="lk" style="margin-top:8px"><button type="button" data-k="watch">Watch</button><button type="button" data-k="read">Read</button><button type="button" data-k="play">Play</button></div><div class="three worlds" id="lw">${SKIES.map(w=>`<button type="button" data-w="${w}" style="background-image:url(scene-${w}.webp)"><span>${WORLD[w]}</span></button>`).join('')}</div></form>
   <div class="rows acts"><button type="button" id="gSync"><b>Sync your devices</b><small>${Y.key?esc(Y.msg||'On'):'Off'}</small></button><button type="button" id="gShare"><b>Share your wall</b><small>${Y.share?'Link is live':'Link or text'}</small></button>${still.matches||!CSS.supports('width:1cqw')?'':`<button type="button" id="gLive" aria-pressed="${!S.still}"><b>Moving pictures</b><small>${S.still?'Off':'On'}</small></button>`}</div>
   <div style="display:grid;gap:10px"><p class="note">${last} A backup is one file with everything in it.</p>
   <div class="go" style="grid-template-columns:1fr 1fr"><button class="btn" id="out">Back up</button><button class="btn q" id="inn">Restore</button></div><input type="file" id="inf" accept=".json,application/json" hidden></div></div>`;
  if($('gLive'))$('gLive').onclick=()=>{S.still=!S.still;$('gLive').setAttribute('aria-pressed',!S.still);$('gLive').lastChild.textContent=S.still?'Off':'On';saveSet();alive()};
  $('gSync').onclick=syncView;$('gShare').onclick=shareView;
  const pk=()=>{for(const b of $('lk').children)b.setAttribute('aria-pressed',b.dataset.k===kind);for(const b of $('lw').children)b.setAttribute('aria-pressed',b.dataset.w===world)};pk();
  $('lw').onclick=e=>{const b=e.target.closest('[data-w]');if(b){world=b.dataset.w;pk()}};
  $('lk').onclick=e=>{const b=e.target.closest('[data-k]');if(b){kind=b.dataset.k;pk()}};
  $('fl').onsubmit=async e=>{e.preventDefault();const name=$('ln').value.trim();if(!name)return $('ln').focus();
    const l={id:uid(),name,kind,sky:world,pos:nextPos(),mod:Date.now()};S.lists=[...S.lists,l];S.list=l.id;S.filter='all';await saveSet();later();$('menu').close();draw();scrollTo(0,0)};
  $('menu').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>editList(b.dataset.e));
  $('menu').querySelectorAll('[data-back]').forEach(b=>b.onclick=async()=>{const d=START.find(x=>x.id===b.dataset.back),l={...d,id:S.goneL[d.id]?uid():d.id,pos:nextPos(),mod:Date.now()};
    S.lists=[...S.lists,l];S.list=l.id;S.filter='all';await saveSet();later();$('menu').close();draw();scrollTo(0,0)});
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
  else if(b.dataset.p)more(b.dataset.p);
  else if(b.id==='add'||'new'in b.dataset)edit();
  else if(b.dataset.l){const i=S.lists.findIndex(l=>l.id===S.list),j=S.lists.findIndex(l=>l.id===b.dataset.l);if(i!==j)go(b.dataset.l,j>i?1:-1);else scrollTo({top:0,behavior:'smooth'})}
  else if(b.dataset.f){S.filter=b.dataset.f;chips();wall()}
  else if(b.id==='bView'){S.view=S.view==='tags'?'covers':'tags';nav();wall();saveSet()}
  else if(b.id==='bSort'){const k=Object.keys(SORT);S.sort=k[(k.indexOf(S.sort)+1)%k.length];nav();wall();saveSet()}
  else if(b.id==='bMenu')menu();
  else if(b.id==='bFind'){if($('findRow').hidden){$('findRow').hidden=false;$('find').focus()}else $('findX').click()}
  else if(b.id==='findX'){S.q=$('find').value='';S.filter='all';$('findRow').hidden=true;chips();wall()}
});
/* swipe left or right to change the list */
{let x=0,y=0,t=0,ok=false,on=false,f=0;const W=()=>$('wall'),near=d=>S.lists[S.lists.findIndex(l=>l.id===S.list)+d];
document.addEventListener('touchstart',e=>{const p=e.touches[0];ok=e.touches.length===1&&!document.querySelector('dialog[open]')&&!e.target.closest('#chips,#nav,input');x=p.clientX;y=p.clientY;t=Date.now();on=false},{passive:true});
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
  draw();sync();for(const e of document.querySelectorAll('.scene'))if(!e.src)setTimeout(()=>{e.src=`scene-${e.dataset.s}.webp`;e.decode?.().catch(()=>{})},400);
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
  if(ios&&!app){$('install').innerHTML=`<div class="in"><div class="hd"><h2>Put it on your Home Screen first</h2><button class="x" aria-label="Close">${X}</button></div>
    <ol><li>Tap <b>Share</b> in Safari. If you don’t see it, tap <b>•••</b> first.</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open <b>Nafuda</b> from its icon and start there.</li></ol>
    <p class="note">The app keeps its own memory, so tags you make here in Safari would not move into it.</p></div>`;show($('install'))}
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
