/* which lake the menu shows: morning, day, evening or night. Runs first, so the right one is there at once */
self.lake={
  ink:{dawn:'#33284f',day:'#0c3a72',dusk:'#141a38',night:'#080d22'},
  now(){let p='';try{p=localStorage.getItem('nafuda-time')||''}catch{}p=p||lake.kept||'';if(lake.ink[p])return p;const h=new Date().getHours();return h>4&&h<10?'dawn':h>9&&h<17?'day':h>16&&h<21?'dusk':'night'},
  src:(p,wide)=>`menu-${wide?'wide':'tall'}${p==='dusk'?'':'-'+p}.webp`
};
if(!/^#w=/.test(location.hash)){document.documentElement.dataset.t=lake.now();lake.first=new Image;lake.first.src=lake.src(lake.now(),matchMedia('(min-aspect-ratio:3/4)').matches);document.querySelector('meta[name=theme-color]').content=lake.ink[lake.now()]}
