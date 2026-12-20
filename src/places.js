/* country: [timezone, {city:[lat,lon,zone?]}] */
const PLACES={
'Pakistan':['Asia/Karachi',{Lahore:[31.5204,74.3587],Sheikhupura:[31.7131,73.9783],Karachi:[24.8607,67.0011],Islamabad:[33.6844,73.0479],Rawalpindi:[33.5651,73.0169],Faisalabad:[31.4504,73.135],Multan:[30.1575,71.5249],Gujranwala:[32.1877,74.1945],Gujrat:[32.574,74.0789],Sialkot:[32.4945,74.5229],Sargodha:[32.0836,72.6711],Sahiwal:[30.6682,73.1114],Okara:[30.8081,73.4595],Pakpattan:[30.341,73.3866],Bahawalpur:[29.3956,71.6833],Peshawar:[34.0151,71.5249],Quetta:[30.1798,66.975],'Hyderabad (Sindh)':[25.396,68.3578],Sukkur:[27.7052,68.8574],Larkana:[27.559,68.212],'Mirpur Kashmir':[33.1478,73.7518],'Dera Ismail Khan':[31.8313,70.9019],Mianwali:[32.5853,71.5436],Attock:[33.766,72.3598],Vehari:[30.0445,72.3556]}],
'India':['Asia/Kolkata',{Delhi:[28.6139,77.209],Mumbai:[19.076,72.8777],Bareilly:[28.367,79.4304],Ajmer:[26.4499,74.6399],Lucknow:[26.8467,80.9462],'Hyderabad (Deccan)':[17.385,78.4867],Kolkata:[22.5726,88.3639],Bengaluru:[12.9716,77.5946],Ahmedabad:[23.0225,72.5714],Srinagar:[34.0837,74.7973]}],
'Saudi Arabia':['Asia/Riyadh',{Makkah:[21.4225,39.8262],Madina:[24.4686,39.6142],Riyadh:[24.7136,46.6753],Jeddah:[21.4858,39.1925],Dammam:[26.4207,50.0888]}],
'UAE':['Asia/Dubai',{Dubai:[25.2048,55.2708],'Abu Dhabi':[24.4539,54.3773],Sharjah:[25.3463,55.4209]}],
'Iran':['Asia/Tehran',{Tehran:[35.6892,51.389],Mashhad:[36.2605,59.6168],Zahedan:[29.4963,60.8629]}],
'Turkey':['Europe/Istanbul',{Istanbul:[41.0082,28.9784],Ankara:[39.9334,32.8597],Konya:[37.8746,32.4932],Izmir:[38.4237,27.1428]}],
'United Kingdom':['Europe/London',{London:[51.5072,-0.1276],Birmingham:[52.4862,-1.8904],Manchester:[53.4808,-2.2426],Bradford:[53.796,-1.7594]}],
'USA':['America/New_York',{'New York':[40.7128,-74.006],Chicago:[41.8781,-87.6298,'America/Chicago'],Houston:[29.7604,-95.3698,'America/Chicago'],'Los Angeles':[34.0522,-118.2437,'America/Los_Angeles']}]};
function placeOf(name){for(const[country,[zone,c]]of Object.entries(PLACES))if(c[name])return{name,country,lat:c[name][0],lon:c[name][1],zone:c[name][2]||zone}}
function zoneParts(date,zone){const p={};new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(date).forEach(x=>p[x.type]=+x.value);return p}
function offsetFor(date,zone){const noon=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate(),12));const p=zoneParts(noon,zone);return (Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-noon)/36e5}

/* ---------- imported yearly naqsha (repeats every year) ---------- */
const PN=['Fajr','Tulu','Zuhr','Asr','Maghrib','Isha'];
const imported=name=>S.get('tt_'+name,null);
const mmdd=d=>String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function times(date,l){const t=imported(l.name);if(t){const r=t[mmdd(date)]||(mmdd(date)==='02-29'&&t['02-28']);if(r)return PN.map((n,i)=>[n,r[i]])}return calcTimes(date,l)}
const sourceOf=(date,l)=>{const t=imported(l.name);return t&&(t[mmdd(date)]||mmdd(date)==='02-29')?'naqsha':'calc'};
function parseNaqsha(text){const out={};let bad=0;
 for(const line of text.split(/\r?\n/)){if(!line.trim()||/^\s*(date|tareekh|#)/i.test(line))continue;
  const c=line.split(/[,;\t]/).map(x=>x.trim()),d=/^(\d{1,2})-(\d{1,2})$/.exec(c[0]);
  const v=c.slice(1,7).map((x,i)=>{const m=/^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?$/.exec(x);if(!m||+m[1]>23)return NaN;let h=+m[1];if(i>=3&&h<12)h+=12;if(i===2&&h<6)h+=12;return h+m[2]/60+(m[3]||0)/3600});
  const real=d&&new Date(2024,d[1]-1,+d[2]).getMonth()===d[1]-1;
  if(!real||v.length!==6||v.some((x,i)=>isNaN(x)||(i&&x<=v[i-1]))){bad++;continue}
  out[d[1].padStart(2,'0')+'-'+d[2].padStart(2,'0')]=v}
 return{out,days:Object.keys(out).length,bad}}
