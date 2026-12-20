/* ---------- automatic GPS location ---------- */
const mode=()=>S.get('mode',S.get('loc',null)&&!S.get('loc').auto?'manual':'auto');
let gpsState='',locating=false,lastTry=0,tab2=null;
const km=(a,b)=>{const x=rad(b.lat-a.lat),y=rad(b.lon-a.lon),h=Math.sin(x/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const deviceZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;
/* everything below works offline: no API is used for location or prayer times */
const allCities=()=>Object.values(PLACES).flatMap(v=>Object.keys(v[1])).map(placeOf);
const nearest=p=>allCities().map(c=>({...c,d:km(p,c)})).sort((a,b)=>a.d-b.d)[0];
function describe(p){const n=nearest(p),close=n.d<=15,zoneNear=n.d<=30;
 return{name:close?n.name:'GPS',near:n.name,nearKm:Math.round(n.d),country:n.d<=100?n.country:'',zone:zoneNear?n.zone:deviceZone(),zoneFrom:zoneNear?'shehar':'phone'}}
const validZone=z=>{try{new Intl.DateTimeFormat('en',{timeZone:z});return !!z}catch(e){return false}};
const redraw=()=>{if(S.get('in')&&!$('.sheet')&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&['home','namaz','naqsha','roza','qibla','location'].includes(stack.at(-1)[0]))render(true)};

function locate(force){
 if(mode()!=='auto'||locating)return;if(!force&&Date.now()-lastTry<60000)return;
 if(!navigator.geolocation){gpsState='Is device par location dastyab nahi';return redraw()}
 locating=true;lastTry=Date.now();gpsState='Location talash ho rahi hai…';redraw();
 navigator.geolocation.getCurrentPosition(pos=>{
  locating=false;perm.loc=1;gpsState='';if(mode()!=='auto')return;
  const c=pos.coords,prev=S.get('loc',null),now={lat:c.latitude,lon:c.longitude};
  const same=prev?.auto&&km(prev,now)<3;
  const base=same?{lat:prev.lat,lon:prev.lon}:now;
  S.set('loc',{...base,...describe(base),auto:true,alt:c.altitude??(same?prev.alt:null),acc:c.accuracy,at:Date.now()});
  redraw();if(!same)refresh();
 },err=>{locating=false;gpsState={1:'Location ki ijazat band hai. Phone ki settings se ijazat dein.',2:'GPS band ya dastyab nahi. Location on karein.',3:'GPS se jawab nahi aaya. Khuli jagah par dobara koshish karein.'}[err.code]||'Location nahi mili';redraw()},
 {enableHighAccuracy:true,timeout:30000,maximumAge:force?0:300000})}
const zawal=(d,l)=>calcTimes(d,l)[2][1]-1/60-(S.get('off',{}).Zuhr||0)/60;

/* ---------- location tab ---------- */
function gps(){S.set('mode','auto');tab2='auto';locate(true)}
function locSheet(){go('location')}
const info=(k,v)=>`<div class="row"><span class="m" style="font-weight:400;color:var(--mu)">${k}</span><b dir="ltr">${v||v===0?esc(v):'—'}</b></div>`;
function autoView(){const l=loc(),a=!l.none&&l.auto;
 return `<div class="al pad center">${gem('pin','big'+(a?' solid':''))}<h2 style="justify-content:center">${a?esc(l.name==='GPS'?l.near+' se '+l.nearKm+' km':l.name):'Location abhi nahi mili'}</h2>${gpsState?`<p class="mu">${gpsState}</p>`:''}<button class="btn" onclick="gps()">${ic('reset')}Abhi detect karein</button></div>${a?`<div class="gap">${group([info('Mulk',l.country),info('Qareebi shehar',l.near+' ('+l.nearKm+' km)'),info('Latitude',l.lat.toFixed(5)),info('Longitude',l.lon.toFixed(5)),info('Bulandi',l.alt==null?'':Math.round(l.alt)+' m'),info('GPS accuracy',l.acc?Math.round(l.acc)+' m':''),info('Time zone',l.zone),info('Time zone kahan se',l.zoneFrom==='phone'?'Phone ki setting':'Shehar ki list'),info('Wahan ka waqt',nowAt().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'})),info('Detect hua',when(l.at))])}</div>`:''}`}
function manualView(){const l=loc(),k=pickC||(PLACES[l.country]?l.country:'Pakistan');
 return `<label class="field al"><span>Mulk</span><select onchange="pickC=this.value;render(true)">${Object.keys(PLACES).map(c=>`<option ${c===k?'selected':''}>${c}</option>`).join('')}</select></label><label class="field al"><span>Shehar</span><select onchange="pickCity(this.value)"><option value="">Chunein…</option>${Object.keys(PLACES[k][1]).map(c=>`<option ${mode()==='manual'&&c===l.name?'selected':''}>${c}</option>`).join('')}</select></label>${mode()==='manual'?group([info('Chuni hui jagah',l.name),info('Latitude',l.lat?.toFixed(4)),info('Longitude',l.lon?.toFixed(4)),info('Time zone',l.zone)]):''}`}
function setTab(t){tab2=t;if(t==='auto'){S.set('mode','auto');locate(true)}render(true)}
function nudge(n,by){const o=S.get('off',{});o[n]=Math.max(-30,Math.min(30,(o[n]||0)+by));S.set('off',o);render(true)}
const offsetRows=()=>{const l=loc(),o=S.get('off',{});return group(times(nowAt(),l.none?placeOf('Lahore'):l).map(t=>`<div class="row"><span class="m">${t[0]}<small>${l.none?'':hm(t[1])+' • '}${o[t[0]]>0?'+':''}${o[t[0]]||0} min</small></span><button class="chip al" onclick="nudge('${t[0]}',-1)" aria-label="${t[0]} minus">−1</button><button class="chip al" onclick="nudge('${t[0]}',1)" aria-label="${t[0]} plus">+1</button></div>`))};
V.location=()=>{const t=tab2||mode();
 return head(T('location'),mode()==='auto'?'Auto (GPS)':'Manual')+`<div class="seg al"><button class="${t==='auto'?'on':''}" onclick="setTab('auto')">Auto (GPS)</button><button class="${t==='manual'?'on':''}" onclick="tab2='manual';render(true)">Manual</button></div>${t==='auto'?autoView():manualView()}
 <h2>Saalana naqsha</h2>${group([row('calendar','Naqsha dekhein','Poora saal, baghair internet',"go('naqsha')"),`<div class="row">${gem('mosque','sm')}<span class="m">Bulandi ka asar<small>Sirf Tulu aur Maghrib par</small></span>${sw(S.get('altadj',false),"S.set('altadj',!S.get('altadj',false));render(true)",'Altitude')}</div>`])}
 <h2>Masjid ke naqshe se milaan (minute)</h2>${offsetRows()}<p class="mu center gap">Hisaab phone ke andar hota hai: Hanafi Asr, Fajr aur Isha 18°. Kisi API ya internet ki zaroorat nahi.</p>`};

/* zawal row + no-location guard */
const baseNamaz=V.namaz;
V.namaz=()=>baseNamaz()+group([info('Zawal / Nisf-un-Nahar',hm(zawal(nowAt(),loc())))]);
const needLoc=()=>`<div class="al pad center">${gem('pin','big')}<h2 style="justify-content:center">Location on karein</h2><p class="mu">${gpsState||'Sahih auqat ke liye aap ki jagah chahiye.'}</p><button class="btn" onclick="gps()">${ic('pin')}Auto detect</button><button class="btn al" onclick="tab2='manual';go('location')">Khud chunein</button></div>`;
for(const k of ['namaz','naqsha','roza','qibla']){const f=V[k];V[k]=(...a)=>loc().none?head(k==='qibla'?T('qibla'):T('times'),'')+needLoc():f(...a)}
const baseHome=V.home;
V.home=()=>{const h=baseHome();if(!loc().none)return h;const d=document.createElement('div');d.innerHTML=h;d.querySelector('.hero').outerHTML=needLoc();const s=d.querySelector('.pt')?.parentElement;if(s){s.previousElementSibling.remove();s.remove()}return d.innerHTML};
const baseAlerts=tickAlerts;
tickAlerts=()=>{if(!loc().none)baseAlerts()};

