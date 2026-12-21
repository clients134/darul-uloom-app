/* only the 20 app languages are offered as Quran translation languages */
const TR20=new Set(['Urdu','English','Arabic','Hindi','Punjabi','Persian','Turkish','Bengali','Indonesian','Malay','French','Spanish','German','Russian','Swahili','Pashto','Sindhi','Gujarati','Chinese']);
/* ===== Quran translations in many languages ===== */
const QAPI='https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/';
const trSel=()=>S.get('trans',null);
let trMem={},trList=null,trLang=null;
async function transData(){const t=trSel();if(!t)return null;if(!trMem[t.id]){try{trMem[t.id]=await kv('tr_'+t.id)||null}catch(e){}}return trMem[t.id]}
async function transSheet(){const show=body=>sheet('Quran ka tarjuma',body);const cur=trSel();
 const first=group([row('book','Kanzul Iman','Urdu • Imam Ahmad Raza Khan',"pickTrans('')",cur?'':ic('check'))]);
 show(first+'<p class="mu center">…</p>');
 if(!trList){try{trList=S.get('trlist',null)||Object.values(await getJSON(QAPI+'editions.json')).filter(e=>e.name&&e.language&&!/-la[d]?$/.test(e.name)).map(e=>({id:e.name,l:e.language,a:e.author||e.name,d:e.direction||'ltr'}));S.set('trlist',trList)}catch(e){return show(first+'<p class="mu center pad">Dusri zubanon ki list ke liye internet chahiye.</p>')}}
 const langs=[...new Set(trList.filter(x=>TR20.has(x.l)).map(x=>x.l))].sort();if(!trLang)trLang=cur?.l||'English';
 const raza=a=>/raza|rida|riza/i.test(a)?0:1;
 show(first+`<label class="field al gap"><span>${langs.length} zubanein</span><select onchange="trLang=this.value;transSheet()">${langs.map(l=>`<option ${l===trLang?'selected':''}>${esc(l)}</option>`).join('')}</select></label><p class="mu center">Ye tarjume Kanzul Iman nahi (jab tak mutarjim ka naam na ho). Ulama ki tasdeeq baqi.</p>`+group(trList.filter(x=>x.l===trLang).sort((a,b)=>raza(a.a)-raza(b.a)).map(x=>row('globe',esc(x.a),esc(x.l),`pickTrans('${x.id.replace(/[^\w-]/g,'')}')`,cur?.id===x.id?ic('check'):'')))) }
async function pickTrans(id){if(!id){S.set('trans',null);closeSheet();return render(true)}const t=trList.find(x=>x.id===id);if(!t)return;
 try{if(!await kv('tr_'+id).catch(()=>0)){toast('Tarjuma download ho raha hai…');const j=await getJSON(QAPI+'editions/'+id+'.json'),out=[...Array(114)].map(()=>[]);j.quran.forEach(v=>out[v.chapter-1][v.verse-1]=String(v.text));if(j.quran.length!==6236)throw 0;trMem[id]=out;await kv('tr_'+id,out)}S.set('trans',t);closeSheet();render(true)}catch(e){toast('Download nahi hua. Internet check karein')}}
const ayatT=(a,t,d)=>a.map((x,i)=>`<div class="ayah"><span class="no"><i>${i+1}</i></span><div class="ar" style="font-size:${S.get('fs',28)}px">${esc(x)}</div>${t&&S.get('tr',true)?(d.urdu?`<div class="urd">${esc(t[i]||'')}</div>`:`<div class="trx keep" dir="${d.dir}" style="${d.fa?'font-family:var(--faf)':''}">${esc(t[i]||'')}</div>`):''}</div>`).join('');
loadSurah=async n=>{const box=$('#ay'),q=await quran(),t=trSel(),o=await transData();if(!box?.isConnected)return;
 if(!q){box.innerHTML=(OFF[n]?ayat(OFF[n]):'')+'<p class="mu center pad">Poora Quran abhi download nahi hua. Internet on karein.</p>';return getQuran()}
 box.innerHTML=t&&o?ayatT(q.a[n-1],o[n-1],{dir:t.d,urdu:t.l==='Urdu',fa:/Persian|Farsi/.test(t.l)}):ayatT(q.a[n-1],q.u[n-1],{urdu:1})};
const surah7=V.surah;V.surah=n=>surah7(n).replace('<div id="ay">',`<button class="btn al" onclick="transSheet()">${ic('globe')}<span class="keep">${trSel()?esc(trSel().l+' • '+trSel().a):'Kanzul Iman'}</span></button><div id="ay">`);

/* ===== pages filled with basic content (all pending scholar review) ===== */
const li=a=>group(a.map((x,i)=>`<div class="row"><span class="gem sm"><b>${i+1}</b></span><span class="m">${x[0]}${x[1]?`<small>${x[1]}</small>`:''}</span></div>`));
const P2=s=>s.split(';').map(x=>x.split(':'));
const BOYS=P2('Muhammad:Bohat tareef kiya hua;Ahmad:Sab se zyada hamd karne wala;Ali:Buland;Hasan:Khoobsurat;Hussain:Chhota Hasan, khoobsurat;Umar:Aabad, lambi zindagi;Usman:Hazrat Usman ke naam par;Hamza:Sher, mazboot;Bilal:Pani, tari;Anas:Mohabbat, uns;Zaid:Izafa;Saad:Khush bakhti;Talha:Ek darakht;Abdullah:Allah ka banda;Abdur Rahman:Rahman ka banda;Ibrahim:Nabi Alaihis Salam ka naam;Yusuf:Nabi Alaihis Salam ka naam;Yahya:Nabi Alaihis Salam ka naam;Rayyan:Jannat ka ek darwaza, sairab;Arham:Sab se zyada rehm karne wala');
const GIRLS=P2('Fatima:Hazoor ﷺ ki sahibzadi ka naam;Aisha:Zindagi wali;Khadija:Ummul Momineen ka naam;Zainab:Khushbudar phool wala darakht;Ruqayya:Buland;Maryam:Hazrat Isa ki walida ka naam;Amina:Aman wali;Hafsa:Ummul Momineen ka naam;Safiya:Chuni hui, pakeeza;Sumayya:Pehli shaheeda ka naam;Asma:Buland;Hania:Khush;Iman:Imaan;Noor:Roshni;Rabia:Bahar;Sakina:Sukoon;Halima:Burdbar;Kulsoom:Bhare chehre wali');
const ARKAN=[['Kalima (Tauheed o Risalat ki gawahi)'],['Namaz'],['Zakat'],['Ramazan ke roze'],['Hajj (jis par farz ho)']];
const WUZU=[['Chehra dhona'],['Dono haath kohniyon samet dhona'],['Chauthai sar ka masah'],['Dono paon takhnon samet dhona']];
const GHUSL=[['Kulli karna'],['Naak mein pani chadhana'],['Tamam zahiri badan par pani bahana']];
const SHARAIT=[['Taharat'],['Satr-e-Aurat'],['Istiqbal-e-Qibla'],['Waqt'],['Niyyat'],['Takbeer-e-Tehreema']];
const FARAIZ=[['Takbeer-e-Tehreema'],['Qiyam'],['Qirat'],['Ruku'],['Sujood'],['Qaida-e-Akhira'],['Khurooj bi-sun’ihi']];
const MONTHS=HM.map(m=>[m]);
const DAYS=P2('Islami naya saal:1 Muharram;Ashura:10 Muharram;Milad-un-Nabi ﷺ:12 Rabi-ul-Awwal;Gyarveen Sharif:11 Rabi-ul-Aakhir;Urs Khwaja Garib Nawaz:6 Rajab;Shab-e-Meraj:27 Rajab;Shab-e-Barat:15 Shaban;Ramazan ka aaghaz:1 Ramazan;Urs Ala Hazrat:25 Safar;Shab-e-Qadr (talash):Aakhri ashre ki taaq raatein;Eid-ul-Fitr:1 Shawwal;Yaum-e-Arafah:9 Zul Hijjah;Eid-ul-Azha:10 Zul Hijjah');
const SEERAT=P2('Wiladat-e-Mubarak:Makkah, Rabi-ul-Awwal (Aam-ul-Feel);Pehli wahi:Ghaar-e-Hira, umar mubarak 40 saal;Hijrat:Makkah se Madina;Ghazwa-e-Badr:2 Hijri;Ghazwa-e-Uhud:3 Hijri;Ghazwa-e-Khandaq:5 Hijri;Sulh-e-Hudaibiya:6 Hijri;Fath-e-Makkah:8 Hijri;Hajjatul Wada:10 Hijri;Wisal-e-Zahiri:11 Hijri, Madina');
const KHULAFA=P2('Hazrat Abu Bakar Siddique:Pehle Khalifa;Hazrat Umar Farooq:Doosre Khalifa;Hazrat Usman Ghani:Teesre Khalifa;Hazrat Ali-ul-Murtaza:Chauthe Khalifa');
const PAGES={'Larkon Ke Naam':BOYS,'Larkiyon Ke Naam':GIRLS,'Bachon Ke Naam':[...BOYS,...GIRLS],'Naam Ka Matlab':[...BOYS,...GIRLS],
'Wuzu Fiqh':WUZU,'Hanafi Namaz Ka Tareeqa Video':null,'Namaz Fiqh':[...SHARAIT.map(x=>[x[0],'Shart']),...FARAIZ.map(x=>[x[0],'Farz'])],'Wuzu Ka Tareeqa':WUZU.map(x=>[x[0],'Farz (Hanafi)']),'Namaz Guide':FARAIZ,
'Khawateen Ke Masail - Hanafi':null,'Tauheed Ka Bayan':null,'Islami Term Dictionary':[...ARKAN],'Bachon Ki Namaz':FARAIZ.map(x=>[x[0],'Namaz ka farz']),
'Islami Tehwar':DAYS,'Urs Calendar':DAYS.filter(d=>/Urs|Gyarveen/.test(d[0])),'Rabi-ul-Awwal Calendar':DAYS.filter(d=>/Rabi-ul-Awwal/.test(d[1])),'Muharram Calendar':DAYS.filter(d=>/Muharram/.test(d[1])),'Ramzan Calendar':DAYS.filter(d=>/Ramazan|Aakhri/.test(d[0]+d[1])),'Islami Chuttiyan':DAYS,
'Seerat Timeline':SEERAT,'Wiladat':SEERAT.slice(0,1),'Hijrat':SEERAT.slice(2,3),'Ghazwat':SEERAT.filter(x=>/Ghazwa|Fath/.test(x[0])),
'Sahaba Biography':KHULAFA,'Abu Bakar Siddique':KHULAFA.slice(0,1),'Umar Farooq':KHULAFA.slice(1,2),'Usman Ghani':KHULAFA.slice(2,3),'Ali-ul-Murtaza':KHULAFA.slice(3,4),
'Mayyat Ke Ahkam':null,'Aqeedah Quiz':null};
Object.keys(PAGES).forEach(k=>{if(!PAGES[k])delete PAGES[k]});
const GH={'Wuzu Fiqh':'Wuzu ke 4 farz','Wuzu Ka Tareeqa':'Wuzu ke 4 farz'};
const feat8=V.feat;V.feat=(i,j)=>{const f=CATS[i][1][j];if(!PAGES[f])return feat8(i,j);return head(esc(f),esc(nice(CATS[i][0])))+`<p class="mu center">Ulama ki tasdeeq baqi</p>`+li(PAGES[f])+(f==='Wuzu Fiqh'?h2('Ghusl ke 3 farz')+li(GHUSL):'')};

/* ===== quiz: thousands of questions built from facts already in the app ===== */
const QT={rom:['Surah {x} Quran ki kaunse number ki surah hai?','Quran ki surah number {x} kaunsi hai?','Surah {x} mein kitni aayaat hain?','Surah {x} ke foran baad kaunsi surah hai?','Is mein se sab se zyada aayaat wali surah?','{x} Hijri saal ka kaunsa mahina hai?','Hijri saal ka mahina number {x} kaunsa hai?'],
en:['What is the number of Surah {x}?','Which is surah number {x}?','How many ayahs are in Surah {x}?','Which surah comes right after {x}?','Which of these surahs has the most ayahs?','{x} is which month of the Hijri year?','Which is Hijri month number {x}?'],
ur:['سورۃ {x} کا نمبر کیا ہے؟','قرآن کی سورۃ نمبر {x} کون سی ہے؟','سورۃ {x} میں کتنی آیات ہیں؟','سورۃ {x} کے فوراً بعد کون سی سورۃ ہے؟','ان میں سب سے زیادہ آیات والی سورۃ؟','{x} ہجری سال کا کون سا مہینہ ہے؟','ہجری مہینہ نمبر {x} کون سا ہے؟'],
ar:['ما رقم سورة {x}؟','ما السورة رقم {x}؟','كم عدد آيات سورة {x}؟','ما السورة التي تلي {x} مباشرة؟','أي هذه السور أكثر آيات؟','ما ترتيب شهر {x} في السنة الهجرية؟','ما الشهر الهجري رقم {x}؟']};
const rnd=n=>Math.floor(Math.random()*n);
const others=(right,pool)=>{const s=new Set([right]);let guard=0;while(s.size<3&&guard++<60)s.add(pool());return[...s]};
function genQ(type,i){const t=(QT[lang()]||QT[{pa:'ur'}[lang()]]||(col()===0?QT.rom:QT.en))[type],q=x=>t.replace('{x}',x),name=k=>col()>1?SURAR[k]:SUR[k][0],cnt=k=>+SUR[k][1];
 if(type===0)return{q:q(name(i)),o:others(String(i+1),()=>String(Math.max(1,Math.min(114,i+1+rnd(11)-5)))),a:0};
 if(type===1)return{q:q(i+1),o:others(name(i),()=>name(rnd(114))),a:0};
 if(type===2)return{q:q(name(i)),o:others(String(cnt(i)),()=>String(Math.max(3,cnt(i)+rnd(15)-7))),a:0};
 if(type===3){const k=i%113;return{q:q(name(k)),o:others(name(k+1),()=>name(rnd(114))),a:0}}
 if(type===4){const set=new Map();while(set.size<3){const k=rnd(114);set.set(cnt(k),name(k))}const max=Math.max(...set.keys());return{q:t,o:[set.get(max),...[...set].filter(x=>x[0]!==max).map(x=>x[1])],a:0}}
 const m=i%12;if(type===5)return{q:q(tr(HM[m])),o:others(String(m+1),()=>String(1+rnd(12))),a:0};return{q:q(m+1),o:others(tr(HM[m]),()=>tr(HM[rnd(12)])),a:0}}
const PAIRS=SUR.reduce((n,a,i)=>n+SUR.slice(i+1).filter(b=>b[1]!==a[1]).length,0);
const GENTOTAL=114*3+113+12*2+PAIRS;
const QC={rom:'Kis surah mein zyada aayaat hain?',en:'Which surah has more ayahs?',ur:'کس سورۃ میں زیادہ آیات ہیں؟',ar:'أي السورتين أكثر آيات؟'};
function genPair(){let a=rnd(114),b=rnd(114);while(SUR[a][1]===SUR[b][1])b=rnd(114);if(+SUR[a][1]<+SUR[b][1])[a,b]=[b,a];const n=k=>col()>1?SURAR[k]:SUR[k][0],q=QC[lang()]||(lang()==='pa'?QC.ur:col()?QC.en:QC.rom);return{q:`${q} (${n(Math.min(a,b))} / ${n(Math.max(a,b))})`,o:[n(a),n(b)],a:0}}
newRound=()=>{const seen=new Set(S.get('seen',[])),list=[];let g=0;
 const fixed=col()?[]:shuffle(bank().filter(x=>!seen.has(x.q))).slice(0,3);list.push(...fixed);
 while(list.length<10&&g++<400){const x=g%4?genQ(rnd(7),rnd(114)):genPair();if(!seen.has(x.q+x.o[0])&&!list.some(y=>y.q===x.q)){list.push(x);seen.add(x.q+x.o[0])}}
 fixed.forEach(x=>seen.add(x.q));let keep=[...seen];if(bank().every(x=>seen.has(x.q)))keep=keep.filter(k=>!bank().some(x=>x.q===k));S.set('seen',keep.slice(-700));
 round={i:0,s:0,lang:lang(),list:shuffle(list).map(x=>({q:x.q,o:shuffle(x.o),right:x.o[x.a]}))}};
lesson=day=>col()?[0,1,2,3,4].map(k=>genQ((day+k)%4,(day*5+k*23)%114)).map(x=>({...x})):[...[0,1,2].map(k=>bank()[(day*3+k)%bank().length]),genQ(2,(day*7)%114),genQ(3,(day*11)%114)];
const quiz8=V.quiz;V.quiz=()=>{if(round&&round.lang!==lang())round=null;return quiz8().replace(`${bank().length} sawal`,`${bank().length+GENTOTAL}+`)};

/* ===== hadith in the app language ===== */
const HEN=['Actions are judged by intentions.','The best of you are those who learn the Quran and teach it.','Religion is sincere good will.','None of you believes until I am dearer to him than his father, his child and all people.','Purity is half of faith.','A Muslim is one from whose tongue and hand other Muslims are safe.','None of you believes until he loves for his brother what he loves for himself.','Whoever sends one blessing upon me, Allah sends ten upon him.','Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise.'];
const render8=render;render=keep=>{render8(keep);const h=$('#view .hadith');if(!h)return;const i=HADITH.findIndex(x=>x[0]===h.querySelector('.ar').textContent),u=h.querySelector('.urd');if(i<0||!u)return;const l=lang();
 if(l==='ar')u.remove();else if(!['ur','pa','rom'].includes(l))u.outerHTML=`<div class="trx keep" dir="ltr">${HEN[i]}</div>`};

/* ===== no outside links or source labels on screens; credits kept in About ===== */
V.about=()=>head('App ke bare mein','Darul Uloom Chishtia Rizvia')+`<div class="al pad keep" dir="ltr">Gold &amp; silver: gold-api.com<br><a href="https://www.exchangerate-api.com">Rates By Exchange Rate API</a><br>Weather data: Open-Meteo.com (CC BY 4.0)<br>Quran text: alquran.cloud<br>Other translations: fawazahmed0/quran-api</div>`;
const settings8=V.settings;V.settings=()=>settings8()+group([row('book','Quran ka tarjuma','','transSheet()'),row('shield','App ke bare mein','',"go('about')")]);
