/* ================= v7 ================= */
const uid=()=>'x'+Date.now().toString(36)+Math.floor(Math.random()*99);
const area=(label,id)=>`<label class="field al"><span>${label}</span><textarea id="${id}" rows="3"></textarea></label>`;
const val=id=>$('#'+id).value.trim();
const addBtn=on=>ib('plus',on,'Add');

/* ---- clock and dates ---- */
const HM=['Muharram','Safar','Rabi-ul-Awwal','Rabi-ul-Aakhir','Jamadi-ul-Awwal','Jamadi-ul-Aakhir','Rajab','Shaban','Ramazan','Shawwal','Zul Qadah','Zul Hijjah'];
function hijri(){try{const d=nowAt();d.setDate(d.getDate()+S.get('hadj',0));const p={};new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d).forEach(x=>p[x.type]=parseInt(x.value));return `${p.day} ${HM[p.month-1]} ${p.year} Hijri`}catch(e){return ''}}
const clockText=()=>{const n=nowAt();return `${n.getHours()%12||12}:${String(n.getMinutes()).padStart(2,'0')}:${String(n.getSeconds()).padStart(2,'0')} <small>${n.getHours()<12?'AM':'PM'}</small>`};
let gregText=()=>nowAt().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' (Eeswi)';
function previous(){const n=nowAt(),h=n.getHours()+n.getMinutes()/60,t=times(n,loc());const past=t.filter(x=>x[1]<=h).at(-1);return past||['Isha',times(new Date(n.getTime()-864e5),loc())[5][1]]}
function tickClock(){const c=$('#clk');if(c){c.innerHTML=clockText();const d=$('#gd');if(d.textContent!==gregText()){render(true)}}}
const heroHTML=()=>{const n=next(),p=previous(),l=loc();return `<div class="hero">${SKY}<div class="center"><div class="clock" id="clk" dir="ltr">${clockText()}</div><b id="gd">${gregText()}</b><div>${hijri()}</div></div><div class="between gap"><span class="pill">${ic(PI[n.name])}${n.name} mein baqi</span><button class="pill" onclick="locSheet()">${ic('pin')}${esc(l.name==='GPS'?l.near:l.name)}</button></div><div class="count" id="cd" dir="ltr">${n.left}</div><div class="duo"><div>${gem(PI[p[0]],'sm')}<span><small>Pichla: ${p[0]}</small><b>${hm(p[1])}</b></span></div><div>${gem(PI[n.name],'sm')}<span><small>Agla: ${n.name}</small><b>${n.at}</b></span></div></div></div>`};

/* ---- category groups: all 100 ---- */
const GROUPS=[['Ibadat',[7,8,11,12,17,18,19,20,21,30,31,42,61]],['Quran o Hadith',[2,3,4,33]],['Aqeedah o Fiqh',[1,5,25,58,84]],['Seerat o Aulia',[6,9,10,13,14,15,16,23,24]],['Mausam-e-Ibadat',[22,66,67,68,85]],['Ilm o Talim',[32,34,35,65,71,72,80,81,82,93]],['Khandan',[27,28,29,56,57,60,62,63,100]],['Sehat o Sukoon',[38,39,50,51,59,64,69,86]],['Media',[41,44,45,46,47,48,73,74,76,90,94]],['Karobar',[26,52,53,54,55,70,79]],['Community',[36,40,43,75,91,92,95]],['Tools',[37,49,77,78,83,87,88,89,96,97,98,99]]];
let grp=0;
const NOUN=[[/fatawa/i,'Fatawa'],[/hadith/i,'Hadith'],[/tafsir/i,'Tafseer'],[/quran/i,'Quran'],[/aqaid/i,'Aqaid'],[/book|kitab|library/i,'Kitab'],[/dua/i,'Dua'],[/namaz/i,'Namaz'],[/naat/i,'Naat'],[/durood/i,'Durood'],[/tasbeeh|zikr/i,'Zikr'],[/aulia|silsila|urs|sahaba/i,'Taruf'],[/fiqh|virasat/i,'Masail'],[/quiz/i,'Quiz'],[/video|stream|podcast|tv|radio/i,'Media']];
const catCount=i=>CATS[i][1].length+(S.get('ci_'+i,[]).length);
const countLabel=i=>`${catCount(i)} ${(NOUN.find(n=>n[0].test(CATS[i][0]))||[0,nice(CATS[i][0].split(/ - |-O-| /)[0])])[1]} ke hisse`;
const card7=i=>`<button class="card al" onclick="go('cat',${i})">${gem(catIcon(CATS[i][0]))}<span class="corner">${ic('next')}</span><b>${esc(nice(CATS[i][0]))}</b><small>${countLabel(i)}</small></button>`;
const catFix=h=>h.replace(/<button class="card al" onclick="go\('cat',(\d+)\)">[\s\S]*?<\/button>/g,(m,i)=>card7(+i));
const homeBase=V.home;
V.home=()=>{const d=document.createElement('div');d.innerHTML=homeBase();
 if(!loc().none)d.querySelector('.hero').outerHTML=heroHTML();else d.querySelector('.brandbar').insertAdjacentHTML('afterend',`<div class="al pad center" style="margin-bottom:12px"><div class="temp" id="clk" dir="ltr">${clockText()}</div><b id="gd">${gregText()}</b><div>${hijri()}</div></div>`);
 const heads=[...d.querySelectorAll('h2')],h=heads.at(-1);while(h.nextSibling)h.nextSibling.remove();
 h.insertAdjacentHTML('afterend',`<div class="scroll" id="gs">${GROUPS.map((g,i)=>`<button class="chip al ${i===grp?'on':''}" onclick="setGroup(${i})">${g[0]} (${g[1].length})</button>`).join('')}</div><div class="two gap">${GROUPS[grp][1].map(n=>card7(n-1)).join('')}</div>`);
 const q=d.querySelectorAll('.app')[4];q.setAttribute('onclick',"go('calc')");q.lastElementChild.textContent=T('calc');
 return d.innerHTML};
function setGroup(i){const x=$('#gs').scrollLeft;grp=i;render(true);$('#gs').scrollLeft=x}
V.cats=()=>head(T('explore'),`${CATS.length} ${T('cats')}`,false)+find(T('search'),'cfind')+`<div id="res" class="two gap">${CATS.map((c,i)=>card7(i)).join('')}</div>`;
const findBase=window.cfind;window.cfind=q=>{findBase(q);if(!q.trim())$('#res').innerHTML=CATS.map((c,i)=>card7(i)).join('')};
/* user's own entries: no limit besides phone storage */
V.cat=i=>{const mine=S.get('ci_'+i,[]);return head(esc(nice(CATS[i][0])),countLabel(i),true,addBtn(`itemSheet(${i})`))+(mine.length?h2('Aap ke shamil kiye hue')+group(mine.map((m,j)=>row('pen',esc(m.t),'',`go('item',${i},${j})`)))+h2('Baqi hisse'):'')+group(CATS[i][1].map((f,j)=>featRow(i,j)))};
const itemSheet=i=>sheet('Naya shamil karein',field('Unwan','nt','type="text"')+area('Tafseel / matn','nx')+`<button class="btn" onclick="saveItem(${i})">${T('save')}</button>`);
function saveItem(i){if(!val('nt'))return toast('Unwan likhein');S.set('ci_'+i,[...S.get('ci_'+i,[]),{t:val('nt'),x:val('nx')}]);closeSheet();render(true)}
V.item=(i,j)=>{const m=S.get('ci_'+i,[])[j];return head(esc(m.t),esc(nice(CATS[i][0])))+`<div class="al pad" style="white-space:pre-wrap">${esc(m.x||'—')}</div><button class="btn al" onclick="delItem(${i},${j})">${ic('close')}Delete</button>`};
function delItem(i,j){const a=S.get('ci_'+i,[]);a.splice(j,1);S.set('ci_'+i,a);back()}

/* ---- custom tasbeeh ---- */
const dhikr=()=>[...DH.map((n,i)=>({id:i,n})),...S.get('dhx',[])];
const curD=()=>dhikr().find(d=>d.id===S.get('dh',0))||dhikr()[0];
const goalOf=d=>d.g||S.get('goal',33);
V.tas=()=>{const d=curD(),g=goalOf(d);return head(T('tasbeeh'),'Chishtia Zikr',false,addBtn('dhikrSheet()'))+`<div class="scroll">${dhikr().map(x=>`<button class="chip al ${x.id===d.id?'on':''}" onclick="S.set('dh',${typeof x.id==='number'?x.id:`'${x.id}'`});render(true)">${esc(x.n)}</button>`).join('')}<button class="chip al" onclick="dhikrSheet()">${ic('plus')}Nayi</button></div>${d.ar?`<div class="ar">${esc(d.ar)}</div>`:''}<button class="tasb gap" id="tb" onclick="count()" aria-label="Count">${beads(S.get('c'+d.id,0),g)}</button>${d.g?`<button class="btn al" onclick="delDhikr('${d.id}')">${ic('close')}Ye tasbeeh hatayein</button>`:`<div class="seg al">${[33,100,1000].map(x=>`<button class="${g===x?'on':''}" onclick="S.set('goal',${x});render(true)">${x}</button>`).join('')}</div>`}<button class="btn al" onclick="S.set('c'+curD().id,0);render(true)">${ic('reset')}${T('reset')}</button>`};
count=()=>{const d=curD(),g=goalOf(d),c=S.get('c'+d.id,0)+1;S.set('c'+d.id,c);S.set('day_'+today(),S.get('day_'+today(),0)+1);$('#tb').innerHTML=beads(c,g);navigator.vibrate?.(c%g?22:[110,60,110])};
const dhikrSheet=()=>sheet('Nayi Tasbeeh',field('Naam','dn','type="text"')+field('Arabi matn (ikhtiyari)','da','type="text" dir="rtl"')+field(T('goal'),'dg','type="number" inputmode="numeric"',100)+`<button class="btn" onclick="saveDhikr()">${T('save')}</button>`);
function saveDhikr(){const g=Math.round(num('dg'));if(!val('dn')||g<1)return toast('Naam aur hadaf likhein');const d={id:uid(),n:val('dn'),ar:val('da'),g};S.set('dhx',[...S.get('dhx',[]),d]);S.set('dh',d.id);closeSheet();render()}
function delDhikr(id){S.set('dhx',S.get('dhx',[]).filter(d=>d.id!==id));S.set('dh',0);render()}

/* ---- custom habits ---- */
const HI=['mosque','mosque','mosque','mosque','mosque','book','beads','leaf','cloud','moon','moon','coins'];
const habits=()=>[...HAB.map((n,i)=>({id:i,n,icon:HI[i]})),...S.get('habx',[]).map(h=>({...h,icon:'star',own:1}))];
V.habits=()=>{const base=nowAt(),days=[...Array(7)].map((_,i)=>{const d=new Date(base);d.setDate(d.getDate()+i-6);return d}),key=sel||today(),all=habits(),h=S.get('h_'+key,[]).filter(x=>all.some(a=>a.id===x)),p=Math.round(h.length/all.length*100);
 return head(T('tracker'),key,true,addBtn('habitSheet()'))+`<div class="week">${days.map(d=>{const k=d.toLocaleDateString('en-CA');return `<button class="day al ${k===key?'on':''}" style="text-align:center" onclick="sel='${k}';render(true)">${d.toLocaleDateString('en',{weekday:'short'})}<b>${d.getDate()}</b></button>`}).join('')}</div><div class="al pad gap"><div class="between"><b>${h.length} / ${all.length} ${T('done')}</b><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div><div class="gap">${group(all.map(a=>{const id=typeof a.id==='number'?a.id:`'${a.id}'`;return `<div class="row" onclick="habit(${id},'${key}')">${gem(a.icon,'sm')}<span class="m">${esc(a.n)}</span>${a.own?`<button aria-label="Delete" onclick="event.stopPropagation();delHabit('${a.id}')">${ic('close')}</button>`:''}${sw(h.includes(a.id),`habit(${id},'${key}')`,'done')}</div>`}))}</div><button class="btn" onclick="habitSheet()">${ic('plus')}Nayi aadat</button>`};
const habitSheet=()=>sheet('Nayi Aadat',field('Aadat ka naam','hn','type="text"')+`<button class="btn" onclick="saveHabit()">${T('save')}</button>`);
function saveHabit(){if(!val('hn'))return toast('Naam likhein');S.set('habx',[...S.get('habx',[]),{id:uid(),n:val('hn')}]);closeSheet();render(true)}
function delHabit(id){S.set('habx',S.get('habx',[]).filter(h=>h.id!==id));render(true)}

/* ---- full Quran, downloaded once, kept in IndexedDB ---- */
let qmem=null,qbusy=false,qfail=false;
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('du',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function kv(key,value){const db=await idb();return new Promise((ok,no)=>{const t=db.transaction('k',value?'readwrite':'readonly'),s=t.objectStore('k'),r=value?s.put(value,key):s.get(key);t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)})}
async function quran(){if(!qmem){try{qmem=await kv('quran')||null}catch(e){}}return qmem}
async function edition(id){const r=await fetch('https://api.alquran.cloud/v1/quran/'+id),j=await r.json(),d=j.data;if(d.edition.identifier!==id||d.surahs.length!==114)throw 0;const s=d.surahs.map(x=>x.ayahs.map(a=>a.text));if(s.reduce((a,x)=>a+x.length,0)!==6236)throw 0;return s}
async function getQuran(){if(qbusy||await quran()){paintQ();return}if(navigator.onLine===false){paintQ();return}qbusy=true;qfail=false;paintQ();
 try{const[a,u]=await Promise.all([edition('quran-uthmani'),edition('ur.kanzuliman')]);qmem={a,u,at:Date.now()};try{await kv('quran',qmem)}catch(e){toast('Quran save nahi ho saka')}}catch(e){qfail=true}qbusy=false;paintQ();if(qmem&&['dua','surah'].includes(stack.at(-1)[0]))render(true)}
const qStatus=()=>`<div class="stat"><i class="${qmem?'':'off'}"></i>${qmem?'Poora Quran offline save hai':qbusy?'Poora Quran download ho raha hai…':qfail?'Download nahi hua. <button class="chip al" onclick="getQuran()">Dobara</button>':'Internet on hote hi Quran download hoga'}</div>`;
function paintQ(){document.querySelectorAll('[data-q]').forEach(e=>e.innerHTML=qStatus())}
const quranBase=V.quran;V.quran=()=>{setTimeout(()=>quran().then(paintQ));return quranBase().replace('<div class="seg al">',`<div data-q>${qStatus()}</div><div class="seg al">`)};
loadSurah=async n=>{const box=$('#ay'),q=await quran();if(!box?.isConnected)return;if(q){box.innerHTML=ayat(q.a[n-1],q.u[n-1]);return}
 box.innerHTML=(OFF[n]?ayat(OFF[n]):'')+'<p class="mu center pad">Poora Quran abhi download nahi hua. Internet on karein.</p>';getQuran()};

/* ---- duas: built-in, Quranic (read from the downloaded Quran), and the user's own ---- */
const QD='1:6,2:127,2:152,2:201,2:250,2:286,3:8,3:16,3:26,3:38,3:53,3:147,3:173,3:191,3:193,3:194,7:23,7:126,7:156,10:85,11:47,12:101,14:35,14:37,14:40,14:41,17:24,17:80,18:10,19:4,20:25,20:26,20:27,20:28,20:114,21:83,21:87,21:89,23:29,23:97,23:109,23:118,25:65,25:74,26:83,26:84,26:85,27:19,28:16,28:21,28:24,29:30,37:100,40:7,40:44,43:13,46:15,54:10,59:10,60:4,60:5,66:8,71:28'.split(',');
let dt=0;
const duaCard=(title,ar,ur,btn)=>`<div class="al pad gap"><div class="between"><b>${title}</b>${btn}</div><div class="ar">${esc(ar)}</div>${ur?`<div class="urd">${esc(ur)}</div>`:''}</div>`;
V.dua=()=>{setTimeout(async()=>{if(!qmem&&await quran()&&dt===1)render(true)});const mine=S.get('duax',[]);let body='';
 if(dt===0)body=DUA.map((d,i)=>duaCard(d[0],d[1],['ur','ar','pa','fa','ps','sd'].includes(lang())?(d[2]||''):tr(d[3]||d[2]||''),ib('share',`share(DUA[${i}][1])`,'Share'))).join('');
 if(dt===1)body=qmem?QD.map(r=>{const[s,a]=r.split(':');return duaCard(`${SUR[s-1][0]} ${r}`,qmem.a[s-1][a-1],qmem.u[s-1][a-1],'')}).join(''):`<p class="mu center pad">Qurani duain poora Quran download hone ke baad yahan aayengi.</p><div data-q>${qStatus()}</div>`;
 if(dt===2)body=mine.map(d=>duaCard(esc(d.n),d.ar,d.ur,ib('close',`delDua('${d.id}')`,'Delete'))).join('')+`<button class="btn" onclick="duaSheet()">${ic('plus')}Apni dua shamil karein</button>`;
 return head(T('duas'),'Ulama se tasdeeq karwayein',true,ib('pen','fontSheet()','Likhai')+addBtn('duaSheet()'))+`<div class="seg al">${['Masnoon','Qurani ('+QD.length+')','Meri ('+mine.length+')'].map((x,i)=>`<button class="${dt===i?'on':''}" onclick="dt=${i};render(true)">${x}</button>`).join('')}</div>${body}`};
const duaSheet=()=>sheet('Nayi Dua',field('Naam','un','type="text"')+area('Arabi matn','ua')+area('Tarjuma (ikhtiyari)','uu')+`<button class="btn" onclick="saveDua()">${T('save')}</button>`);
function saveDua(){if(!val('un')||!val('ua'))return toast('Naam aur matn likhein');S.set('duax',[...S.get('duax',[]),{id:uid(),n:val('un'),ar:val('ua'),ur:val('uu')}]);dt=2;closeSheet();render(true)}
function delDua(id){S.set('duax',S.get('duax',[]).filter(d=>d.id!==id));render(true)}

/* ---- writing styles ---- */
const FONTS={arf:['Arabi likhai',['Amiri','Amiri Quran','Scheherazade New','Noto Naskh Arabic','Lateef','Aref Ruqaa','Reem Kufi'],'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'],urf:['Urdu likhai',['Noto Nastaliq Urdu','Gulzar','Noto Naskh Arabic','Lateef'],'اردو لکھائی کا نمونہ'],faf:['Farsi likhai',['Vazirmatn','Markazi Text','Noto Naskh Arabic','Noto Nastaliq Urdu'],'نمونه خط فارسی']};
const fontOf=k=>S.get(k,FONTS[k][1][0]);
function applyFonts(){for(const k in FONTS)document.documentElement.style.setProperty('--'+k,`"${fontOf(k)}"`)}
let fk='arf';
function fontSheet(){const f=FONTS[fk];sheet('Likhai ka andaz',`<div class="seg al">${Object.keys(FONTS).map(k=>`<button class="${k===fk?'on':''}" onclick="fk='${k}';fontSheet()">${FONTS[k][0].split(' ')[0]}</button>`).join('')}</div>${f[1].map(n=>`<button class="al pad gap fontopt ${fontOf(fk)===n?'on':''}" onclick="S.set('${fk}','${n}');applyFonts();render(true);fontSheet()"><small class="mu">${n}</small><div dir="rtl" style="font-family:'${n}';font-size:26px;line-height:2.1;text-align:center">${f[2]}</div></button>`).join('')}<p class="mu center gap">Naye andaz pehli baar internet se load hote hain.</p>`)}

/* ---- hadith under every page ---- */
const HADITH=[['إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ','اعمال کا دارومدار نیتوں پر ہے۔','Sahih Bukhari 1'],['خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ','تم میں بہترین وہ ہے جو قرآن سیکھے اور سکھائے۔','Sahih Bukhari 5027'],['الدِّينُ النَّصِيحَةُ','دین خیر خواہی کا نام ہے۔','Sahih Muslim 55'],['لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ','تم میں کوئی اس وقت تک مومن نہیں ہو سکتا جب تک میں اسے اس کے والد، اولاد اور تمام لوگوں سے زیادہ محبوب نہ ہو جاؤں۔','Sahih Bukhari 15'],['الطُّهُورُ شَطْرُ الْإِيمَانِ','پاکیزگی نصف ایمان ہے۔','Sahih Muslim 223'],['الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ','مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔','Sahih Bukhari 10'],['لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ','تم میں کوئی مومن نہیں ہو سکتا جب تک اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔','Sahih Bukhari 13'],['مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا','جو مجھ پر ایک بار درود بھیجے، اللہ اس پر دس رحمتیں نازل فرماتا ہے۔','Sahih Muslim 408'],['وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ','جو علم کی تلاش میں کسی راستے پر چلے، اللہ اس کے لیے جنت کا راستہ آسان کر دیتا ہے۔','Sahih Muslim 2699']];
const renderBase=render;
render=keep=>{renderBase(keep);const u=$('#view .usool');if(u){const h=HADITH[(Math.floor(Date.now()/864e5)+stack.length+stack.at(-1)[0].length)%HADITH.length];u.className='hadith al';u.dir='rtl';u.innerHTML=`<div class="ar">${h[0]}</div><div class="urd">${h[1]}</div><small dir="ltr">${h[2]}</small>`}
 const a=$('#app'),l=lang();a.style.fontFamily=l==='ur'||l==='pa'?'Inter,var(--urf)':l==='fa'?'Inter,var(--faf)':l==='ar'?'Inter,var(--arf)':''};
const settingsBase=V.settings;
V.settings=()=>{const d=document.createElement('div');d.innerHTML=settingsBase();d.querySelector('.top').insertAdjacentHTML('afterend',group([row('pen','Arabi / Urdu / Farsi likhai',fontOf('arf'),'fontSheet()'),row('coins',T('calc'),'',"go('calc')"),row('bulb',T('quiz'),'',"go('quiz')")]));return d.innerHTML};
const surahBase=V.surah;V.surah=n=>surahBase(n).replace('<div id="ay">',`<button class="btn al" onclick="fontSheet()">${ic('pen')}Likhai ka andaz</button><div id="ay">`);

/* ---- quiz: random rounds, daily lesson, optional Darul Uloom feed ---- */
/* each line: question|right answer|wrong|wrong */
const BANK=`Islam ke arkan kitne hain?|5|4|6
Sab se pehle Nabi kaun hain?|Hazrat Adam Alaihis Salam|Hazrat Nooh Alaihis Salam|Hazrat Ibrahim Alaihis Salam
Aakhri Nabi kaun hain?|Hazrat Muhammad ﷺ|Hazrat Isa Alaihis Salam|Hazrat Musa Alaihis Salam
Quran Pak mein kitne paaray hain?|30|40|25
Quran Pak mein kitni Surahein hain?|114|110|120
Quran ka nuzool kis mahine mein shuru hua?|Ramazan|Rajab|Muharram
Musalmanon ka Qibla kya hai?|Khana Kaaba|Masjid-e-Nabawi|Koh-e-Toor
Hazoor ﷺ ki wiladat kis shehar mein hui?|Makkah Mukarramah|Madina Munawwarah|Taif
Hazoor ﷺ ki wiladat kis mahine mein hui?|Rabi-ul-Awwal|Ramazan|Shawwal
Rauza-e-Rasool ﷺ kahan hai?|Madina Munawwarah|Makkah Mukarramah|Baitul Muqaddas
Hazoor ﷺ ki walida ka naam?|Hazrat Amina|Hazrat Khadija|Hazrat Fatima
Pehli wahi kis ghaar mein aayi?|Ghaar-e-Hira|Ghaar-e-Saur|Ghaar-e-Kahf
Wahi laane wale farishte?|Hazrat Jibraeel|Hazrat Mikaeel|Hazrat Israfeel
Pehle Khalifa kaun hain?|Hazrat Abu Bakar Siddique|Hazrat Umar Farooq|Hazrat Ali
Doosre Khalifa kaun hain?|Hazrat Umar Farooq|Hazrat Usman Ghani|Hazrat Abu Bakar
Teesre Khalifa kaun hain?|Hazrat Usman Ghani|Hazrat Ali|Hazrat Umar
Chauthe Khalifa kaun hain?|Hazrat Ali-ul-Murtaza|Hazrat Usman|Hazrat Bilal
Fajr ke farz kitni rakat hain?|2|3|4
Maghrib ke farz kitni rakat hain?|3|2|4
Zuhr ke farz kitni rakat hain?|4|2|3
Hanafi fiqh mein Wuzu ke farz kitne?|4|3|7
Hanafi fiqh mein Ghusl ke farz kitne?|3|4|5
Sab se lambi Surah?|Al-Baqarah|Aal-e-Imran|An-Nisa
Sab se chhoti Surah?|Al-Kawthar|Al-Ikhlas|An-Nas
Surah Al-Fatiha mein kitni aayaat?|7|5|10
Hajj kis mahine mein hota hai?|Zul Hijjah|Shawwal|Rajab
Eid-ul-Fitr kab hoti hai?|1 Shawwal|10 Zul Hijjah|12 Rabi-ul-Awwal
Karbala mein Imam Hussain ki shahadat kab hui?|10 Muharram|1 Muharram|27 Rajab
Hazrat Khwaja Garib Nawaz ka mazar kahan hai?|Ajmer Shareef|Delhi|Lahore
Ghaus-e-Azam ka mazar kahan hai?|Baghdad|Ajmer|Bareilly
Imam Ahmad Raza Khan ka shehar?|Bareilly|Ajmer|Multan
Baba Farid Ganj Shakar ka mazar?|Pakpattan|Multan|Kasur
Data Ganj Bakhsh ka mazar?|Lahore|Karachi|Peshawar
Kanzul Iman kya hai?|Quran ka Urdu tarjuma|Hadith ki kitab|Tareekh ki kitab
Roze kis mahine mein farz hain?|Ramazan|Shaban|Muharram`.split('\n').map(l=>{const[q,...o]=l.split('|');return{q,o,a:0}});
const validQ=x=>x&&typeof x.q==='string'&&Array.isArray(x.o)&&x.o.length>1&&x.o.every(s=>typeof s==='string')&&Number.isInteger(x.a)&&x.a>=0&&x.a<x.o.length;
const bank=()=>[...BANK,...S.get('feed',[])];
async function loadFeed(){const u=S.get('feedUrl','');if(!u||navigator.onLine===false)return;try{const j=await getJSON(u),list=j.filter(validQ).slice(0,500);if(list.length)S.set('feed',list);return list.length}catch(e){return 0}}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let round=null;
let newRound=()=>{round={i:0,s:0,list:shuffle(bank()).slice(0,10).map(x=>({q:x.q,o:shuffle(x.o),right:x.o[x.a]}))}};
let lesson=day=>{const b=bank();return [0,1,2,3,4].map(k=>b[(day*5+k)%b.length])};
V.quiz=()=>{if(!round)newRound();const day=Math.floor(nowAt().getTime()/864e5),done=round.i>=round.list.length,q=round.list[round.i];
 const top=done?`<div class="hero center">${SKY}<div class="clock">${round.s}/${round.list.length}</div></div><button class="btn" onclick="newRound();render(true)">${ic('reset')}Naye sawal</button>`:`<div class="bar"><i style="width:${round.i*10}%"></i></div><div class="al pad gap center">${gem('bulb','big')}<h2 style="justify-content:center">${esc(q.q)}</h2></div>${q.o.map((o,i)=>`<button class="btn al" onclick="ans(${i})">${esc(o)}</button>`).join('')}`;
 return head('Bachon ka Quiz',done?'Natija':`${round.i+1}/${round.list.length} • ${bank().length} sawal`,true,ib('globe','feedSheet()','Online sawal'))+top+h2('Aaj ka sabaq')+lesson(day).map((x,i)=>`<div class="al pad gap"><b>${i+1}. ${esc(x.q)}</b><div class="mu">Jawab: ${esc(x.o[x.a])}</div></div>`).join('')};
ans=i=>{const q=round.list[round.i],ok=q.o[i]===q.right;if(ok)round.s++;toast(ok?'Sahih jawab':'Sahih jawab: '+q.right);round.i++;render()};
const feedSheet=()=>sheet('Darul Uloom online sawal',field('quiz.json ka link (https)','fu','type="url" dir="ltr"',S.get('feedUrl',''))+`<button class="btn" onclick="saveFeed()">${T('save')}</button><p class="mu gap">Ulama ke tasdeeq shuda sawal is file mein daalein. ${S.get('feed',[]).length} online sawal save hain.</p>`);
async function saveFeed(){const u=val('fu');if(u&&!/^https:\/\//.test(u))return toast('https link chahiye');S.set('feedUrl',u);if(!u)S.set('feed',[]);const n=await loadFeed();closeSheet();round=null;render(true);toast(u?(n?n+' sawal aa gaye':'Link se sawal nahi mile'):'Link hata diya')}

/* ---- calculators ---- */
KEYS.push('calc');['Calculator','Calculator','کیلکولیٹر','الحاسبة','کیلکولیٹر','ماشین حساب','कैलकुलेटर','Hesap Makinesi'].forEach((w,i)=>Object.values(LANGS)[i][1]+='|'+w);
V.calc=()=>head(T('calc'),'Islami • Rozmarra • Talimi')+h2('Islami')+group([row('coins',T('zakat'),'Sona, chandi, naqad',"go('zakat')"),row('heart','Sadqa-e-Fitr','Fitrana aur sadqa record',"go('sadqa')"),row('moon','Fidya','Qaza rozon ka fidya',"go('tool','fidya')"),row('leaf','Ushr','Fasal ki zakat',"go('tool','ushr')"),row('mosque',T('qaza'),'Namaz aur roza',"go('qaza')")])+h2('Rozmarra aur Talimi')+group([row('grid','Aam Calculator','+ − × ÷',"go('tool','basic')"),row('bulb','Fisad (%)','Number aur percentage',"go('tool','pct')"),row('check','Imtehan ke number','Hasil shuda aur kul',"go('tool','marks')"),row('calendar','Umar','Tareekh-e-paidaish se',"go('tool','age')"),row('globe','Currency','Live rate',"go('market')")]);
const out=h=>$('#to').innerHTML=h;
const TOOLS7={
 fidya:['Fidya',()=>field('Kitne roze','a')+field('Gandum ka rate (Rs fi kilo)','b',undefined,S.get('fk0',''))+'<p class="mu">Fidya sirf us ke liye hai jo roza rakhne se hamesha ke liye aajiz ho. Mufti sahib se poochein.</p>',()=>{const v=num('a')*2.045*num('b');return `${rs(v)}<small>${(num('a')*2.045).toFixed(2)} kg gandum</small>`}],
 ushr:['Ushr',()=>field('Paidawar ki qeemat (Rs)','a')+`<label class="field al"><span>Aabpashi</span><select id="b" onchange="run('ushr')"><option value="10">Barani / qudrati pani (10%)</option><option value="5">Tube well / kharch wala pani (5%)</option></select></label>`,()=>rs(num('a')*num('b')/100)],
 pct:['Fisad',()=>field('Raqam','a')+field('Fisad %','b'),()=>`${+(num('a')*num('b')/100).toFixed(2)}<small>Jama: ${+(num('a')*(1+num('b')/100)).toFixed(2)} • Minus: ${+(num('a')*(1-num('b')/100)).toFixed(2)}</small>`],
 marks:['Imtehan ke number',()=>field('Hasil shuda number','a')+field('Kul number','b'),()=>num('b')>0?(num('a')/num('b')*100).toFixed(2)+'%':'—'],
 age:['Umar',()=>field('Tareekh-e-paidaish','a','type="date" onchange="run(\'age\')"'),()=>{const v=$('#a').value;if(!v)return'—';const[y,m,d]=v.split('-').map(Number),n=nowAt();let Y=n.getFullYear()-y,M=n.getMonth()+1-m,D=n.getDate()-d;if(D<0){M--;D+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(M<0){Y--;M+=12}return Y<0?'—':`${Y} saal<small>${M} mahine ${Math.max(0,D)} din</small>`}]};
let expr='';
function calc(s){const t=s.match(/\d+\.?\d*|\.\d+|[-+*/]/g)||[];let i=0;const numv=()=>{if(t[i]==='-'){i++;return-numv()}return parseFloat(t[i++])};const term=()=>{let v=numv();while(t[i]==='*'||t[i]==='/'){const o=t[i++],n=numv();v=o==='*'?v*n:v/n}return v};let v=term();while(t[i]==='+'||t[i]==='-'){const o=t[i++],n=term();v=o==='+'?v+n:v-n}return v}
function key(k){if(k==='C')expr='';else if(k==='⌫')expr=expr.slice(0,-1);else if(k==='='){const v=calc(expr);expr=Number.isFinite(v)?String(+v.toFixed(8)):''}else expr+=k;$('#disp').textContent=expr.replace(/\*/g,'×').replace(/\//g,'÷')||'0'}
V.tool=id=>{if(id==='basic')return head('Aam Calculator','')+`<div class="hero"><div class="count" id="disp" dir="ltr">${expr||'0'}</div></div><div class="keys" dir="ltr">${['C','⌫','/','*','7','8','9','-','4','5','6','+','1','2','3','=','0','.'].map(k=>`<button class="al ${k==='='?'eq':''}" onclick="key('${k}')">${{'*':'×','/':'÷'}[k]||k}</button>`).join('')}</div>`;
 const t=TOOLS7[id];return head(t[0],T('calc'))+`<div class="hero center">${SKY}<div class="temp res" id="to">—</div></div><div class="gap" oninput="run('${id}')">${t[1]()}</div>`};
const run=id=>out(TOOLS7[id][2]());
