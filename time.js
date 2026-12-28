/* which lake the menu shows: morning, day, evening or night. Runs first, so the right one is there at once */
self.lake={
  ink:{dawn:'#553f5c',day:'#0f4487',dusk:'#3a1630',night:'#070d22'},
  /* when the sun comes up and goes down today. The place is never asked for: the time zone only says north or south, the date does the rest */
  sun(d=new Date){const y=d.getFullYear(),z=m=>-new Date(y,m,1).getTimezoneOffset(),day=(Date.UTC(y,d.getMonth(),d.getDate())-Date.UTC(y,0,1))/864e5;let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}
    const south=/^(Australia|Antarctica|Indian\/(Mauritius|Reunion)|Pacific\/(Auckland|Fiji)|America\/(Argentina|Buenos_Aires|Sao_Paulo|Santiago|Montevideo|Asuncion|La_Paz)|Africa\/(Johannesburg|Harare|Maputo|Windhoek|Lusaka|Gaborone))/.test(tz),r=Math.PI/180,
      dec=-23.44*Math.cos(2*Math.PI*(day+10)/365)*r,half=Math.acos(-Math.tan((south?-32:41)*r)*Math.tan(dec))/r/15,noon=12.25+(-d.getTimezoneOffset()-Math.min(z(0),z(6)))/60;
    return[noon-half,noon+half]},
  now(d=new Date){let p='';try{p=localStorage.getItem('nafuda-lake')||''}catch{}p=p||lake.kept||'';if(lake.ink[p])return p;
    const h=d.getHours()+d.getMinutes()/60,[up,down]=lake.sun(d);return h<up-.75||h>=down+1?'night':h<up+2?'dawn':h<down-1.25?'day':'dusk'},
  src:(p,wide)=>`menu-${wide?'wide':'tall'}${p==='dusk'?'':'-'+p}.webp?v=27`
};
if(!/^#w=/.test(location.hash)){document.documentElement.dataset.t=lake.now();lake.first=new Image;lake.first.src=lake.src(lake.now(),matchMedia('(min-aspect-ratio:3/4)').matches);document.querySelector('meta[name=theme-color]').content=lake.ink[lake.now()]}
