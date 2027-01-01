/* ===== 20 app languages. Roman Urdu / English / Urdu / Arabic / Punjabi are built in. For every other language (and for any text not yet translated) the app translates ITSELF in the background over the internet the first time the user picks a language, caches the result on the phone (IndexedDB) and then works offline. Arabic text is never touched. ===== */
const CORE_L=['rom','en','ur','ar','pa'];
[['rom','Roman Urdu'],['en','English'],['ur','اردو'],['ar','العربية'],['hi','हिन्दी'],['pa','پنجابی'],['fa','فارسی'],['tr','Türkçe'],['bn','বাংলা'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['fr','Français'],['es','Español'],['de','Deutsch'],['ru','Русский'],['sw','Kiswahili'],['ps','پښتو'],['sd','سنڌي'],['gu','ગુજરાતી'],['zh','中文']].forEach(([k,n])=>{if(!LANGS[k])LANGS[k]=[n,LANGS.en[1]];else LANGS[k][0]=n});
RTL=['ur','ar','pa','fa','ps','sd'];
Object.assign(LOCALE,{bn:'bn-BD',id:'id-ID',ms:'ms-MY',fr:'fr-FR',es:'es-ES',de:'de-DE',ru:'ru-RU',sw:'sw-KE',ps:'ps-AF',sd:'sd-PK',gu:'gu-IN',zh:'zh-CN'});
for(const k of Object.keys(LANGS))if(!LTX[k])LTX[k]=LTX.en;
/* ---- background auto-translation engine ---- */
const GCODE={zh:'zh-CN',pa:'pa',sd:'sd',ps:'ps'};
let AT=new Map(),ATL='',ATq=new Map(),ATrun=0,ATtot=0,ATdone=0,ATfail=0,ATsave=0,ATrender=0;
const atNeeds=t=>/[A-Za-z]{2}/.test(t)&&!/^(darul uloom|chishtia rizvia|darul uloom chishtia rizvia)$/i.test(t.trim())&&t.length<500&&!/[\u0600-\u06FF]/.test(t);
async function atLoad(g){AT=new Map();ATq=new Map();ATL=g;ATtot=ATdone=ATfail=0;if(g==='rom')return;try{const j=await kv('at2_'+g);if(j)AT=new Map(Object.entries(j).filter(([k,v])=>v&&!atJunk(v)))}catch(e){}}
function atBar(){let b=document.getElementById('atp');if(!ATtot||ATdone>=ATtot){if(b)setTimeout(()=>b.remove(),900);return}
 if(!b){b=document.createElement('div');b.id='atp';b.style.cssText='position:fixed;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);z-index:99;padding:6px 14px;border-radius:99px;background:var(--s2,#222);color:var(--tx,#fff);font:600 12px Inter,system-ui;box-shadow:0 4px 18px #0006;direction:ltr';document.body.appendChild(b)}
 b.textContent='🌐 '+Math.min(99,Math.round(ATdone*100/ATtot))+'%'}
function atQueue(key,src,sl){if(ATq.has(key)||AT.has(key))return;ATq.set(key,[src.replace(/\s*\n\s*/g,' '),sl]);ATtot++;clearTimeout(ATrun);ATrun=setTimeout(atWork,250)}
const atJunk=t=>/PLEASE SELECT TWO DISTINCT|MYMEMORY|INVALID (SOURCE )?LANGUAGE|QUERY LENGTH|NO QUERY SPECIFIED|IS AN INVALID|TRANSLATED\.NET/i.test(t||'');
async function gtx(lines,sl,tl){let last;for(const h of['https://translate.googleapis.com','https://translate.google.com']){try{
  const r=await fetch(h+'/translate_a/single?client=gtx&dt=t&sl='+sl+'&tl='+tl+'&q='+encodeURIComponent(lines.join('\n')));
  if(!r.ok)throw 0;const j=await r.json();const out=j[0].map(x=>x[0]).join('').split('\n');if(out.length!==lines.length)throw 1;if(out.some(atJunk))throw 2;return out}catch(e){last=e}}throw last}
async function mymem(t,sl,tl){if(sl==='auto')sl='en';if(sl===tl||(tl==='en'&&sl==='en'))throw 0;const r=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(t)+'&langpair='+sl+'|'+tl);const j=await r.json();const v=j?.responseData?.translatedText;if(!v||atJunk(v))throw 0;return v}
async function atWork(){if(ATbusy())return;ATbusy.on=1;const g=ATL,tl=GCODE[g]||g;
 try{while(ATq.size&&lang()===g&&navigator.onLine!==false){
  const sl0=[...ATq.values()][0][1],keys=[];let n=0;
  for(const [k,v] of ATq){if(v[1]!==sl0)continue;if(keys.length>=25||n+encodeURIComponent(v[0]).length+3>1500)break;keys.push(k);n+=encodeURIComponent(v[0]).length+3}
  const srcs=keys.map(k=>ATq.get(k)[0]);let out;
  try{out=await gtx(srcs,sl0,tl)}catch(e){try{out=[];for(const t of srcs)out.push(await mymem(t,sl0,tl))}catch(e2){ATfail++;if(ATfail>4)break;await new Promise(r=>setTimeout(r,4000));continue}}
  keys.forEach((k,i)=>{ATq.delete(k);if(g===ATL){const v=(out[i]||'').trim();AT.set(k,v&&!atJunk(v)?v:srcs[i]);ATdone++}});
  atBar();clearTimeout(ATsave);ATsave=setTimeout(()=>kv('at2_'+g,Object.fromEntries(AT)).catch(()=>0),1200);
  clearTimeout(ATrender);ATrender=setTimeout(()=>{if(lang()===g&&!document.activeElement?.matches?.('input,textarea'))render(true)},700)}
 }finally{ATbusy.on=0;atBar()}}
const ATbusy=()=>ATbusy.on;
addEventListener('online',()=>{ATfail=0;if(ATq.size)atWork()});
/* what to show for a text: built-in translation, else the cached auto-translation (queueing it if missing) */
const atText=(s,base)=>{const g=lang();if(g==='rom'||!atNeeds(base)||(CORE_L.includes(g)&&base!==s))return base;const v=AT.get(s);if(v)return v;if(ATL===g)atQueue(s,base,base!==s?'en':'auto');return base};
{const tr0=tr;tr=s=>{const g=lang();if(g==='rom')return s;return atText(s,tr0(s))}}
{const T0=T;T=k=>{const g=lang(),v=T0(k);if(CORE_L.includes(g)||g==='rom')return v;const r=LANGS.rom[1].split('|')[KEYS.indexOf(k)];return atText(r,v)}}
function atPrefetch(){const g=lang();if(g==='rom')return;for(const [k] of MAP)tr(k);KEYS.forEach(k=>T(k))}
/* ---- fonts: 10 famous fonts per language ---- */
const LAT=['Inter','Roboto','Open Sans','Lato','Poppins','Montserrat','Nunito','Merriweather','Playfair Display','Source Sans 3'];
const ARB=['Noto Naskh Arabic','Amiri','Scheherazade New','Lateef','Cairo','Tajawal','Almarai','Harmattan','Noto Sans Arabic','Reem Kufi'];
const UFONTS={rom:LAT,en:LAT,fr:LAT,es:LAT,de:LAT,id:LAT,ms:LAT,sw:LAT,tr:LAT,
 ur:['Noto Nastaliq Urdu','Gulzar','Lateef','Noto Naskh Arabic','Scheherazade New','Amiri','Harmattan','Mirza','Noto Sans Arabic','Almarai'],
 pa:['Noto Nastaliq Urdu','Gulzar','Lateef','Noto Naskh Arabic','Scheherazade New','Amiri','Harmattan','Mirza','Noto Sans Arabic','Cairo'],
 ar:['Amiri','Cairo','Tajawal','Almarai','Noto Naskh Arabic','Scheherazade New','Reem Kufi','Aref Ruqaa','Lateef','Changa'],
 fa:['Vazirmatn','Noto Naskh Arabic','Markazi Text','Lalezar','Harmattan','Amiri','Cairo','Tajawal','Noto Sans Arabic','Almarai'],
 ps:ARB,sd:['Noto Naskh Arabic','Lateef','Scheherazade New','Amiri','Harmattan','Noto Nastaliq Urdu','Gulzar','Noto Sans Arabic','Cairo','Almarai'],
 hi:['Noto Sans Devanagari','Noto Serif Devanagari','Hind','Mukta','Poppins','Tiro Devanagari Hindi','Baloo 2','Kalam','Laila','Martel'],
 bn:['Hind Siliguri','Noto Sans Bengali','Noto Serif Bengali','Baloo Da 2','Tiro Bangla','Anek Bangla','Atma','Mina','Galada','Bahiana'],
 gu:['Noto Sans Gujarati','Noto Serif Gujarati','Hind Vadodara','Mukta Vaani','Baloo Bhai 2','Rasa','Shrikhand','Anek Gujarati','Kumar One','Khand'],
 ru:['Roboto','Open Sans','PT Sans','PT Serif','Noto Sans','Fira Sans','Montserrat','Lora','Playfair Display','Exo 2'],
 zh:['Noto Sans SC','Noto Serif SC','Ma Shan Zheng','ZCOOL XiaoWei','ZCOOL KuaiLe','Long Cang','Liu Jian Mao Cao','Zhi Mang Xing','ZCOOL QingKe HuangYou','Noto Sans TC']};
const USAMPLE={rom:'Darul Uloom Chishtia Rizvia',en:'Darul Uloom Chishtia Rizvia',ur:'دارالعلوم چشتیہ رضویہ',ar:'دار العلوم الچشتية الرضوية',pa:'دارالعلوم چشتیہ رضویہ',fa:'دارالعلوم چشتیه رضویه',ps:'دارالعلوم چشتیه رضویه',sd:'دارالعلوم چشتيه رضويه',hi:'दारुल उलूम चिश्तिया रिज़विया',bn:'দারুল উলুম চিশতিয়া রিজভিয়া',gu:'દારુલ ઉલૂમ ચિશ્તિયા રિઝવિયા',ru:'Дарул Улюм Чиштия Ризвия',zh:'达鲁乌鲁姆 契斯提耶 里兹维亚',tr:'Darul Uloom Çiştiyye Rızviyye',id:'Darul Uloom Chishtiyah Rizviyah',ms:'Darul Uloom Chishtiyah Rizviyah',fr:'Darul Uloom Chishtiyya Rizviyya',es:'Darul Uloom Chishtiya Rizviya',de:'Darul Uloom Tschischtiya Rizviya',sw:'Darul Uloom Chishtiya Rizviya'};
const uf=()=>S.get('uif_'+lang(),UFONTS[lang()][0]);
const fontLink=n=>{const id='gf_'+n.replace(/\W/g,'');if(document.getElementById(id))return;const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(n).replace(/%20/g,'+')+'&display=swap';document.head.appendChild(l)};
function applyUiFont(){let st=document.getElementById('uifst');if(!st){st=document.createElement('style');st.id='uifst';document.head.appendChild(st)}
 const n=uf(),def=UFONTS[lang()][0]===n&&!S.get('uif_'+lang(),null);fontLink(n);
 st.textContent=def&&['rom','en'].includes(lang())?'':`#app{font-family:"${n}",Inter,system-ui,sans-serif}#app .ar,#app .keep.ar{font-family:var(--arf),serif}`;
 document.documentElement.lang=lang()}
function uiFontSheet(){const g=lang();sheet(tr('Zaban ka font'),`<div class="al">${UFONTS[g].map(n=>{fontLink(n);return `<button class="al pad gap fontopt ${uf()===n?'on':''}" onclick="S.set('uif_${g}','${n}');applyUiFont();render(true);uiFontSheet()"><small class="mu keep">${n}</small><div dir="${RTL.includes(g)?'rtl':'ltr'}" class="keep" style="font-family:'${n}';font-size:22px;line-height:1.9;text-align:center">${USAMPLE[g]}</div></button>`}).join('')}</div>`)}
[['Zaban ka font|Language font|زبان کا فونٹ|خط اللغة'],['Zaban chunein|Choose language|زبان منتخب کریں|اختر اللغة'],['Language download ho rahi hai…|Downloading language…|زبان ڈاؤنلوڈ ہو رہی ہے…|جارٍ تنزيل اللغة…'],['Is zaban ke liye pehli baar internet chahiye.|Internet is needed the first time for this language.|اس زبان کے لیے پہلی بار انٹرنیٹ چاہیے۔|يلزم الإنترنت لأول مرة لهذه اللغة.']].forEach(([l])=>{const p=l.split('|');MAP.set(p[0],p)});
langSheet=()=>sheet(T('language'),group(Object.entries(LANGS).map(([k,v])=>row('globe',v[0],'',`setLang('${k}')`,k===lang()?ic('check'):'')))+group([row('book',tr('Zaban ka font'),'','uiFontSheet()')]));

async function setLang(k){
 await atLoad(k);S.set('lang',k);closeSheet();applyUiFont();
 if(k!=='rom'&&!navigator.onLine&&!AT.size)toast('Internet needed once to download this language');
 render();atPrefetch()}
