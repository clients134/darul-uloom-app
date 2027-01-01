/* ===== Sihah Sitta: SQLite hadith library (6 kutub, 34,532 ahadith) =====
   Data: sihah_sitta.db (books, chapters, hadiths, search_idx FTS5). Opened with sql.js (WASM).
   Source order: stored copy -> assets (sihah_sitta.db / .zip) -> user picks the zip. Nothing here touches the Kutub (PDF) section. */
const SSB=[['bukhari','صحیح بخاری','Sahih Bukhari',7589],['muslim','صحیح مسلم','Sahih Muslim',7563],['nasai','سنن نسائی','Sunan Nasai',5765],['abudawud','سنن ابو داؤد','Sunan Abu Dawood',5274],['tirmidhi','جامع ترمذی','Jami Tirmizi',3998],['ibnmajah','سنن ابن ماجہ','Sunan Ibn Majah',4343]];
const SSI=Object.fromEntries(SSB.map((b,i)=>[b[0],i]));
const ssN=n=>Number(n).toLocaleString('en-US');
const SQLV='1.10.3',SQLB=['','https://cdnjs.cloudflare.com/ajax/libs/sql.js/'+SQLV+'/','https://cdn.jsdelivr.net/npm/sql.js@'+SQLV+'/dist/'];
const SD={z0:{},db:null,ar:null,ranges:{},chap:{},titles:{},tot:0,building:0};
let ssP=null,ssSQL=null;
/* ---------- text helpers ---------- */
const SSDEL=/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u200b-\u200f\u202a-\u202e\ufeff]/g;
const SSMAP={'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ى':'ي','ی':'ي','ې':'ي','ئ':'ي','ة':'ه','ۃ':'ه','ہ':'ه','ھ':'ه','ک':'ك','ؤ':'و'};
const ssNorm=s=>(s||'').replace(SSDEL,'').replace(/[أإآٱىیېئةۃہھکؤ]/g,c=>SSMAP[c]);
const ssToks=s=>ssNorm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const ssRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const ssHl=(s,t)=>t&&t.length?s.replace(new RegExp('('+t.map(ssRe).join('|')+')','g'),'<mark>$1</mark>'):s;
const ssStatus=m=>{const e=$('#ssst');if(e)e.textContent=m};
const ssScript=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('load '+u))};document.head.append(s)});
/* ---------- sql.js + database ---------- */
async function ssSql(){if(ssSQL)return ssSQL;let err;for(const b of SQLB){try{if(!window.initSqlJs)await ssScript(b+'sql-wasm.js');ssSQL=await initSqlJs({locateFile:f=>b+f});return ssSQL}catch(e){err=e;delete window.initSqlJs}}throw err||new Error('sql.js')}
async function ssAll(sql,p=[],db=SD.db){const st=await db.prepare(sql);try{await st.bind(p);const r=[];while(await st.step())r.push(await st.getAsObject());return r}finally{await st.free()}}
const ssMagic=u=>u&&u.length>1e6&&new TextDecoder().decode(u.subarray(0,15))==='SQLite format 3';
async function ssUnzip(buf){const u8=new Uint8Array(buf),dv=new DataView(buf);let e=u8.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('Ye zip file nahi hai');
 let p=dv.getUint32(e+16,true);const cnt=dv.getUint16(e+10,true);
 for(let i=0;i<cnt;i++){if(dv.getUint32(p,true)!==0x02014b50)break;const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true),name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;
  if(!/\.db$/i.test(name))continue;const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),d=u8.subarray(ds,ds+cs);
  if(m===0)return d.slice();
  if(m===8){if(typeof DecompressionStream!=='undefined')return new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
   await ssScript('https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js');return fflate.inflateSync(d)}}
 throw new Error('Zip mein sihah_sitta.db nahi mili')}
async function ssToDb(buf){let u=new Uint8Array(buf);if(u[0]===0x50&&u[1]===0x4b)u=await ssUnzip(buf);if(!ssMagic(u))throw new Error('Ye sihah_sitta database nahi lagta');return u}
async function ssBytes(){const b=await kv('ss_db');if(b&&b.byteLength>1e6)return new Uint8Array(b);
 for(const f of location.protocol==='file:'?[]:['sihah_sitta.db','sihah_sitta.zip','assets/sihah_sitta.db','assets/sihah_sitta.zip']){try{const r=await fetch(f);if(!r.ok)continue;const u=await ssToDb(await r.arrayBuffer());await ssSave(u);return u}catch(e){}}
 return null}
async function ssSave(u){const c=u.byteOffset||u.length!==u.buffer.byteLength?u.slice().buffer:u.buffer;await kv('ss_db',c);await kv('ss_ar',new ArrayBuffer(1))}
function ssOpen(){return ssP||(ssP=(async()=>{ssStatus('Database khul raha hai…');const SQL=await ssSql(),b=await ssBytes();if(!b)throw Object.assign(new Error('nodb'),{nodb:1});
 SD.db=new SQL.Database(b);await ssMeta();
 try{const a=await kv('ss_ar');if(a&&a.byteLength>1000){const d=new SQL.Database(new Uint8Array(a));await ssAll('SELECT rowid FROM ar LIMIT 1',[],d);SD.ar=d}}catch(e){SD.ar=null}
 ssStatus(`${ssN(SD.tot)} ahadith • offline`);if(!SD.ar)setTimeout(ssBuildAr,1200);return SD.db})().catch(e=>{ssP=null;throw e}))}
async function ssMeta(){const r=await ssAll('SELECT book_id b,min(id) lo,max(id) hi,count(*) n FROM hadiths GROUP BY book_id');SD.tot=0;r.forEach(x=>{SD.ranges[x.b]=[x.lo,x.hi];SD.ranges[x.b].n=x.n;SD.tot+=x.n});
 (await ssAll("SELECT book_id b,min(id) a FROM hadiths WHERE chapter_id='0' GROUP BY book_id")).forEach(x=>SD.z0[x.b]=x.a);const c=await ssAll('SELECT book_id b,chapter_id c,title_urdu u,title_eng e FROM chapters');c.forEach(x=>{if(x.u||x.e)SD.titles[x.b+':'+x.c]=x})}
/* Normalised (harakat-free) Arabic+Urdu index: unicode61 cannot match plain Arabic against vowelled text, so it is built once in a small second DB. */
async function ssBuildAr(){if(SD.building||SD.ar||!SD.db)return;SD.building=1;try{const SQL=await ssSql(),ar=new SQL.Database(),lim=window.SS_LIM?' LIMIT '+window.SS_LIM:'';
 await ar.run("CREATE VIRTUAL TABLE ar USING fts5(a,u,content='',tokenize='unicode61')");const ins=await ar.prepare('INSERT INTO ar(rowid,a,u) VALUES(?,?,?)'),st=await SD.db.prepare('SELECT id,arabic,urdu FROM hadiths ORDER BY id'+lim);
 await ar.run('BEGIN');let n=0;while(await st.step()){const r=await st.get();await ins.run([r[0],ssNorm(r[1]),ssNorm(r[2])]);if(++n%1000===0){ssStatus(`Search index ban raha hai… ${Math.round(n*100/SD.tot)}%`);await new Promise(k=>setTimeout(k))}}
 await ar.run('COMMIT');await st.free();await ins.free();const out=await ar.export();await kv('ss_ar',out.slice().buffer);SD.ar=ar;ssStatus(`${ssN(SD.tot)} ahadith • tez search tayyar`)}catch(e){ssStatus('Search index nahi ban saka (normal search chalta rahega)')}finally{SD.building=0}}
/* ---------- search ---------- */
const SSC='h.id,h.book_id b,h.chapter_id c,h.number n';
async function ssRows(ids){if(!ids.length)return[];const r=await ssAll(`SELECT ${SSC},substr(h.arabic,1,220) a,substr(h.urdu,1,280) u FROM hadiths h WHERE h.id IN (${ids.map(()=>'?').join(',')})`,ids),m=new Map(r.map(x=>[x.id,x]));return ids.map(i=>m.get(i)).filter(Boolean)}
const SSBK=[['bukhari',/bukh?ari|بخاری|بخاري/i],['muslim',/muslim|مسلم/i],['nasai',/nas+a?i|nisai|نسائی|نسائي/i],['abudawud',/abu\s*-?da[wu]+d|abudawud|ابو\s*داؤد|ابو\s*داود|أبي\s*داود/i],['tirmidhi',/tirmi[dz]i|tirmizi|ترمذی|ترمذي/i],['ibnmajah',/(ibn|ibne)\s*-?maj+ah|ibnmajah|ابن\s*ماجہ|ابن\s*ماجه/i]];
const ssDig=q=>q.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
async function ssIds(q,book,off,lim){q=ssDig(q.trim());
 /* real (international) hadith number, optionally with a book name: "5710", "bukhari 5710", "muslim 223", "5710 بخاری", "1132.2" */
 let nb=book,qq=q;const m1=q.match(/^(.*?)[\s#:.\-]*(\d+(?:\.\d+)?)\s*(.*)$/);
 if(m1&&!/\d/.test(m1[1])&&!/\d/.test(m1[3])){const nm=(m1[1]+' '+m1[3]).trim();if(!nm||SSBK.some(([k,re])=>re.test(nm))){if(nm){const hit=SSBK.find(([k,re])=>re.test(nm));nb=hit[0]}qq=m1[2]}}
 if(/^\d+(\.\d+)?$/.test(qq)){const w=qq.includes('.')?'number=?':"(number=? OR number LIKE ?)",p=qq.includes('.')?[qq]:[qq,qq+'.%'];const r=await ssAll(`SELECT id FROM hadiths WHERE ${w}${nb?' AND book_id=?':''} ORDER BY id LIMIT 60`,nb?[...p,nb]:p);return{ids:r.map(x=>x.id),total:r.length,num:1}}
 const raw=q.split(/[^\p{L}\p{N}]+/u).filter(Boolean),rg=book&&SD.ranges[book],w=rg?' AND rowid BETWEEN ? AND ?':'',x=rg?[rg[0],rg[1]]:[];
 const run=async(db,tbl,toks)=>{if(!toks.length)return{ids:[],total:0};const m=toks.map(t=>`"${t}"*`).join(' ');
  const ids=(await ssAll(`SELECT rowid id FROM ${tbl} WHERE ${tbl} MATCH ?${w} ORDER BY rank LIMIT ? OFFSET ?`,[m,...x,lim,off],db)).map(r=>r.id);
  let total=ids.length;if(!off)total=(await ssAll(`SELECT count(*) c FROM ${tbl} WHERE ${tbl} MATCH ?${w}`,[m,...x],db))[0].c;return{ids,total}};
 try{return SD.ar?await run(SD.ar,'ar',ssToks(q)):await run(SD.db,'search_idx',raw)}catch(e){
  const like='%'+raw.join('%')+'%',r=await ssAll(`SELECT id FROM hadiths WHERE urdu LIKE ?${book?' AND book_id=?':''} ORDER BY id LIMIT ? OFFSET ?`,book?[like,book,lim,off]:[like,lim,off]);return{ids:r.map(x=>x.id),total:r.length}}}
/* ---------- bookmarks / last read / grade ---------- */
const ssBm=()=>S.get('ss_bm',[]),ssIsBm=id=>ssBm().includes(id);
function ssGrades(g){const r=[];String(g||'').replace(/\{'name':\s*'([^']*)',\s*'grade':\s*'([^']*)'\}/g,(m,n,v)=>{if(v&&v!=='-')r.push([n,v])});return r}
const ssGc=v=>/daif|munkar|shadh/i.test(v)?'bad':/hasan/i.test(v)&&!/sahih/i.test(v)?'mid':'ok';
/* ---------- UI pieces ---------- */
const SSR=['I','II','III','IV','V','VI'];
const ssCover=(i,c='')=>`<div class="sscv ${c}"><em>${SSR[i]}</em><svg viewBox="0 0 100 130" aria-hidden="true"><rect class="o" x="4" y="4" width="92" height="122" rx="9"/><rect class="o2" x="9" y="9" width="82" height="112" rx="6"/><g transform="translate(50 50)"><path class="st" d="M0-30L8.5-20.5 21.2-21.2 20.5-8.5 30 0 20.5 8.5 21.2 21.2 8.5 20.5 0 30-8.5 20.5-21.2 21.2-20.5 8.5-30 0-20.5-8.5-21.2-21.2-8.5-20.5Z"/><circle class="c" r="${10+i%3*2}"/><circle class="c" r="${4+i}"/></g></svg><b class="urd keep">${SSB[i][1]}</b></div>`;
const ssBookCard=(b,i)=>{const r=SD.ranges[b[0]],ch=SD.chap[b[0]];return `<button class="ssbk al" onclick="go('ssc','${b[0]}')">${ssCover(i)}<div class="ssbi"><span class="urd ssbu keep">${b[1]}</span><b>${b[2]}</b><small>${ssN(r?r.n:b[3])} ahadith${ch?` • ${ch.length} kitab`:''}</small></div><span class="corner">${ic('next')}</span></button>`};
const ssChTitle=(b,c)=>{const t=SD.titles[b+':'+c];return t?{u:t.u,e:t.e}:{u:'',e:c==='0'?(SD.z0[b]===(SD.ranges[b]||[])[0]?'Muqaddima':'Baqi ahadith'):'Kitab '+c}};
function ssImportCard(msg){return `<div class="ssimp al"><b>Ahadees download karein</b><p class="mu">Sihah Sitta ki 34,532 ahadith aap ke phone par save hongi (sirf ek dafa), phir bina internet chalengi.${msg?`<br><span class="ssbad">${esc(msg)}</span>`:''}</p><button class="btn gold" onclick="ssDownload()">Ahadees download karein</button></div>`}
const ssWaitCard=(t,p)=>`<div class="ssimp al"><b>Ahadees tayyar ho rahi hain…</b><p class="mu" id="ssst2">${t||'Sirf pehli dafa, thora intezar karein'}</p><div class="ssbar"><i style="width:${p||4}%"></i></div></div>`;
function ssFail(sel,e){const el=$(sel);if(!el)return;el.innerHTML=e&&e.nodb?ssImportCard():`<div class="ssimp al"><b>Ahadees nahi khul saki</b><p class="mu">${esc(e&&e.message||'')}<br>Pehli dafa SQL engine internet se aata hai.</p><button class="btn gold" onclick="ssP=null;render()">Dobara koshish</button></div>`}
async function ssFetchBuf(u,show){const r=await fetch(u);if(!r.ok)throw new Error('http '+r.status);const len=+r.headers.get('content-length')||0;if(!r.body||!len)return r.arrayBuffer();const rd=r.body.getReader(),out=new Uint8Array(len);let got=0;for(;;){const{done,value}=await rd.read();if(done)break;out.set(value,got);got+=value.length;show(`Download ho rahi hain… ${Math.round(got*100/len)}%`,Math.round(got*90/len))}return out.buffer}
async function ssDownload(){const el=$('#ssimp,#ssdb,#ssbody'),show=(t,p)=>{if(el&&el.isConnected)el.innerHTML=ssWaitCard(t,p)};
 try{show('Shuru ho raha hai…',3);await ssSql();let buf=null,err;for(const u of['sihah_sitta.zip','sihah_sitta.db',...(window.SS_URLS||[])]){try{buf=await ssFetchBuf(u,show);if(buf&&buf.byteLength>1e6)break;buf=null}catch(e){err=e}}
  if(!buf)throw new Error('Download nahi ho saka. Internet check karke dobara koshish karein.');show('Phone par save ho rahi hain…',93);const u=await ssToDb(buf);await ssSave(u);ssP=null;SD.ar=null;SD.chap={};await ssOpen();S.set('ss_ok',1);toast('Ahadees tayyar ✓');render()}catch(e){ssP=null;const x=$('#ssimp,#ssdb,#ssbody');if(x)x.innerHTML=ssImportCard(e.message)}}
async function ssImport(f){if(!f)return;try{await ssSql();const u=await ssToDb(await f.arrayBuffer());await ssSave(u);ssP=null;SD.ar=null;SD.chap={};await ssOpen();S.set('ss_ok',1);render()}catch(e){ssP=null;toast(e.message)}}
const ssGate=sel=>setTimeout(()=>{if(!S.get('ss_ok')){const x=$(sel);if(x)x.innerHTML=ssWaitCard()}ssOpen().then(()=>{S.set('ss_ok',1);const t=stack.at(-1)[0];if(t==='ss'&&!SD.shown){SD.shown=1;render(true)}}).catch(e=>ssFail(sel,e))},0);
const ssRowH=(h,q)=>{const t=q?ssToks(q).concat(q.split(/\s+/)).filter(x=>x.length>1):[];return `<button class="ssrow al" onclick="ssOpenH(${h.id})"><span class="ssnum"><small class="keep">${SSB[SSI[h.b]][2].replace('Sunan ','').replace('Sahih ','').replace('Jami ','')}</small><b>${esc(h.n)}</b></span><div class="ssrt"><div class="ar ssra keep">${esc(h.a)}</div><div class="urd ssru keep">${ssHl(esc(h.u),t)}</div></div>${ssIsBm(h.id)?`<span class="ssbm">${ic('mark')}</span>`:''}</button>`};
/* ---------- screens ---------- */
V.ss=()=>{ssGate('#ssimp');const l=S.get('ss_last',null),bm=ssBm().length;
 return head('Sihah Sitta','Hadith ki 6 kutub',true,ib('mark',"go('ssm')",'Bookmarks'))+`<button class="find al ssfind" onclick="go('sss')">${ic('search')}<span>Talash: hadith number, Arabic ya Urdu lafz</span></button><div id="ssimp"></div>`
 +(l?`<button class="sscont al" onclick="ssContinue()">${gem('book','sm')}<span><small>Jahan chhora tha wahan se</small><b><span class="keep">${SSB[SSI[l.b]][2]}</span> • Hadith ${esc(l.n)}</b></span>${ic('next')}</button>`:'')
 +`<div class="ssl">${SSB.map(ssBookCard).join('')}</div><div class="ssacts"><button class="chip al" onclick="go('ssm')">${ic('mark')}Bookmarks (${bm})</button><button class="chip al" onclick="go('sss')">${ic('search')}Search</button></div><p class="mu center ssst" id="ssst">${SD.db?`${ssN(SD.tot)} ahadith • offline`:''}</p>`};
function ssContinue(){const l=S.get('ss_last',null);if(!l)return;stack.push(['ssc',l.b],['ssl',l.b,l.c],['ssd',l.id]);render()}
V.ssc=b=>{const i=SSI[b];setTimeout(()=>ssChapters(b),0);return head(SSB[i][1],'Abwab',true,'')+`<label class="find al">${ic('search')}<input id="sscq" type="search" placeholder="Kitab / hadith number se talash" oninput="ssChFilter('${b}',this.value)"></label><button class="ssinb al" onclick="SS.book='${b}';go('sss')">${ic('search')}<span>Is kitab ki saari ahadith mein talash</span></button><div id="ssbody" class="ssch"><div class="ssskel"></div></div>`};
async function ssChapters(b){try{await ssOpen()}catch(e){return ssFail('#ssbody',e)}
 if(!SD.chap[b]){const r=await ssAll('SELECT chapter_id c,count(*) n,min(id) a,max(id) z FROM hadiths WHERE book_id=? GROUP BY chapter_id',[b]);r.sort((x,y)=>x.a-y.a);
  const ids=r.flatMap(x=>[x.a,x.z]),d=await ssAll(`SELECT id,number n,substr(urdu,1,110) u FROM hadiths WHERE id IN (${ids.map(()=>'?').join(',')})`,ids),m=new Map(d.map(x=>[x.id,x]));
  r.forEach(x=>{const f=m.get(x.a)||{},l=m.get(x.z)||{};x.f=f.n;x.l=l.n;x.p=f.u||''});SD.chap[b]=r}
 ssChFilter(b,$('#sscq')?$('#sscq').value:'')}
function ssChFilter(b,q){const box=$('#ssbody');if(!box||!SD.chap[b])return;q=(q||'').trim().toLowerCase();const num=/^\d+$/.test(q)?+q:null;
 const l=SD.chap[b].filter(x=>{if(!q)return true;const t=ssChTitle(b,x.c);if(num!==null)return +x.c===num||(num>=parseFloat(x.f)&&num<=parseFloat(x.l));return(t.u+' '+t.e+' '+x.p).toLowerCase().includes(q)});
 box.innerHTML=l.length?l.map(x=>{const t=ssChTitle(b,x.c);return `<button class="sschr al" onclick="go('ssl','${b}','${x.c}')"><span class="ssnum"><b>${x.c==='0'?'٭':x.c}</b></span><div class="ssrt"><b>${t.u?`<span class="urd">${esc(t.u)}</span>`:''}${esc(t.e)}</b><small>${x.c==='0'?'':`Hadith ${esc(x.f)}–${esc(x.l)} • `}${ssN(x.n)} ahadith</small><small class="ssprev urd keep">${esc(x.p)}</small></div></button>`}).join(''):'<p class="mu center">Koi kitab nahi mili</p>'}
/* hadith list (20 at a time, infinite scroll) */
let SSL={k:'',rows:[],done:0,busy:0,y:0};
V.ssl=(b,c)=>{const k=b+':'+c,t=ssChTitle(b,c),i=SSI[b];if(SSL.k!==k)SSL={k,b,c,rows:[],done:0,busy:0,y:0};const keep=SSL.rows.length;
 setTimeout(()=>{ssMore();if(keep)$('#view').scrollTop=SSL.y||0},0);
 return head(esc(t.u||t.e),SSB[i][2]+(t.u?' • '+esc(t.e):''),true,'')+`<div id="sslist" class="ssl2">${SSL.rows.map(h=>ssRowH(h)).join('')}</div><div id="sssent" class="ssent mu center">${keep?'':'Load ho raha hai…'}</div>`};
async function ssMore(){if(SSL.busy||SSL.done)return;SSL.busy=1;const k=SSL.k;try{await ssOpen();if(SSL.k!==k)return;
 const r=await ssAll(`SELECT ${SSC},substr(h.arabic,1,220) a,substr(h.urdu,1,280) u FROM hadiths h WHERE h.book_id=? AND h.chapter_id=? ORDER BY h.id LIMIT 20 OFFSET ?`,[SSL.b,SSL.c,SSL.rows.length]);SSL.rows.push(...r);if(r.length<20)SSL.done=1;
 const box=$('#sslist');if(box&&SSL.k===k)box.insertAdjacentHTML('beforeend',r.map(h=>ssRowH(h)).join(''));ssSentinel('#sssent',SSL.done,ssMore)}catch(e){SSL.busy=0;return ssFail('#sslist',e)}SSL.busy=0}
let ssIO=null;
function ssSentinel(sel,done,fn){const s=$(sel);if(!s)return;if(ssIO)ssIO.disconnect();if(done){s.textContent=SSL.k&&sel==='#sssent'?`${SSL.rows.length} ahadith`:'';return}s.innerHTML='<button class="chip al" onclick="this.disabled=1;('+fn.name+')()">Aur dikhayein</button>';
 if('IntersectionObserver'in window){ssIO=new IntersectionObserver(e=>{if(e[0].isIntersecting)fn()},{root:$('#view'),rootMargin:'500px'});ssIO.observe(s)}}
function ssOpenH(id){SSL.y=$('#view').scrollTop;go('ssd',id)}
/* hadith detail */
const ssFs=()=>S.get('ss_fs',26),ssMode=()=>S.get('ss_mode','auto');
V.ssd=id=>{setTimeout(()=>ssShow(id),0);return head('Hadith','',true,'')+`<div id="ssdb"><div class="ssskel"></div></div>`};
async function ssShow(id){try{await ssOpen()}catch(e){return ssFail('#ssdb',e)}const h=(await ssAll('SELECT * FROM hadiths WHERE id=?',[id]))[0],box=$('#ssdb');if(!box)return;if(!h){box.innerHTML='<p class="mu center">Hadith nahi mili</p>';return}
 SD.cur=h;S.set('ss_last',{id:h.id,b:h.book_id,c:h.chapter_id,n:h.number});const bi=SSI[h.book_id],t=ssChTitle(h.book_id,h.chapter_id),gr=ssGrades(h.grade),
 [pv,nx]=await Promise.all([ssAll('SELECT id FROM hadiths WHERE book_id=? AND id<? ORDER BY id DESC LIMIT 1',[h.book_id,id]),ssAll('SELECT id FROM hadiths WHERE book_id=? AND id>? ORDER BY id LIMIT 1',[h.book_id,id])]);
 const fs=ssFs(),m=ssMode();SD.pv=pv[0]&&pv[0].id;SD.nx=nx[0]&&nx[0].id;
 box.innerHTML=`<div class="ssdt ${m==='auto'?'':'ssd-'+m}" style="--ssa:${fs}px;--ssu:${Math.round(fs*.64)}px" id="ssdt"><div class="ssdh"><span class="ssbadge"><small class="keep">${SSB[bi][2]}</small><b>#${esc(h.number)}</b></span><span class="mu">${esc(t.u||t.e)}</span></div>
 <div class="sstools"><button class="ib al ssp" ${SD.pv?'':'disabled'} onclick="ssStep(SD.pv)" aria-label="Pichli">${ic('back')}</button><button class="ib al" ${SD.nx?'':'disabled'} onclick="ssStep(SD.nx)" aria-label="Agli">${ic('next')}</button><button class="ib al" onclick="ssFont(-2)" aria-label="Chhota"><b>A−</b></button><button class="ib al" onclick="ssFont(2)" aria-label="Bara"><b>A+</b></button><button class="ib al" onclick="ssDay()" aria-label="Day/Night">${ic(m==='night'?'moon':m==='day'?'sun':'palette')}</button><button class="ib al ${ssIsBm(id)?'on':''}" id="ssbmb" onclick="ssToggleBm(${id})" aria-label="Bookmark">${ic('mark')}</button></div>
 <div class="ar ssa keep" dir="rtl">${esc(h.arabic)||'<span class="mu">Arabic matn mojood nahi</span>'}</div><div class="ssdiv"></div><div class="urd ssu keep" dir="rtl">${esc(h.urdu)||'<span class="mu">Urdu tarjuma mojood nahi</span>'}</div>
 ${gr.length?`<div class="ssgr"><small class="mu">Hadith ka hukm (muhaddiseen ke mutabiq)</small><div>${gr.map(g=>`<span class="ssg ${ssGc(g[1])}"><i class="keep">${esc(g[0])}</i><b class="keep">${esc(g[1])}</b></span>`).join('')}</div></div>`:''}
 <div class="ssact"><button class="btn al" onclick="ssCopy('a')">Arabic copy</button><button class="btn al" onclick="ssCopy('u')">Urdu copy</button><button class="btn al" onclick="ssCopy('b')">Dono copy</button><button class="btn" onclick="ssShare()">Share</button></div></div>
 <div class="dock al ssnav"><button class="chip al" ${SD.pv?'':'disabled'} onclick="ssStep(SD.pv)">${ic('back')}Pichli</button><small class="mu">${esc(SSB[bi][2])} ${esc(h.number)}</small><button class="chip al" ${SD.nx?'':'disabled'} onclick="ssStep(SD.nx)">Agli${ic('next')}</button></div>`;
 const hd=$('.top h1');if(hd)hd.textContent=SSB[bi][2];const sm=$('.top small');if(sm)sm.textContent='Hadith '+h.number;
 const el=$('#ssdt');let x0=0,y0=0;el.ontouchstart=e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY};el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>80&&Math.abs(dy)<50)ssStep(dx<0?SD.nx:SD.pv)}}
function ssStep(id){if(!id)return;stack[stack.length-1]=['ssd',id];render()}
const ssFont=d=>{S.set('ss_fs',Math.max(18,Math.min(48,ssFs()+d)));const e=$('#ssdt');if(e){e.style.setProperty('--ssa',ssFs()+'px');e.style.setProperty('--ssu',Math.round(ssFs()*.64)+'px')}};
const ssDay=()=>{const n={auto:'day',day:'night',night:'auto'}[ssMode()];S.set('ss_mode',n);toast({auto:'Theme ke mutabiq',day:'Day mode',night:'Night mode'}[n]);if(SD.cur)ssShow(SD.cur.id)};
function ssToggleBm(id){let l=ssBm();const on=l.includes(id);l=on?l.filter(x=>x!==id):[id,...l];S.set('ss_bm',l);const b=$('#ssbmb');if(b)b.classList.toggle('on',!on);toast(on?'Bookmark hata diya':'Bookmark ho gaya ✓')}
function ssText(w){const h=SD.cur,n=SSB[SSI[h.book_id]][2]+' • Hadith '+h.number,p=[];if(w!=='u')p.push(h.arabic);if(w!=='a')p.push(h.urdu);return p.filter(Boolean).join('\n\n')+'\n\n— '+n+'\nDarul Uloom Chishtia Rizvia'}
async function ssCopy(w){const t=ssText(w);try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove()}toast('Copy ho gaya ✓')}
async function ssShare(){const t=ssText('b');try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}ssCopy('b')}
/* bookmarks */
let SSM={n:20};
V.ssm=()=>{SSM.n=20;setTimeout(ssBmList,0);return head('Bookmarks','Aap ki mehfooz ahadith',true,'')+`<div id="ssbody" class="ssl2"><div class="ssskel"></div></div>`};
async function ssBmList(){const box=$('#ssbody');try{await ssOpen()}catch(e){return ssFail('#ssbody',e)}const ids=ssBm();if(!box)return;if(!ids.length){box.innerHTML='<p class="mu center">Abhi koi bookmark nahi.<br>Hadith kholkar bookmark (ribbon) dabayein.</p>';return}
 const r=await ssRows(ids.slice(0,SSM.n));box.innerHTML=r.map(h=>ssRowH(h)).join('')+(ids.length>SSM.n?`<button class="chip al" style="margin:12px auto;display:flex" onclick="SSM.n+=20;ssBmList()">Aur dikhayein</button>`:'')}
/* global search */
let SS={q:'',book:'',rows:[],total:0,off:0,done:1,t:0,seq:0};
V.sss=b=>{if(typeof b==='string'&&b)SS.book=b;setTimeout(()=>{ssOpen().catch(e=>ssFail('#ssr',e));if(SS.q)ssPaint();else ssRecent()},0);
 return head('Talash','Poori 6 kutub mein',true,'')+`<label class="find al">${ic('search')}<input id="ssq" type="search" autocomplete="off" placeholder="5710  /  نیت  /  إنما الأعمال" value="${esc(SS.q)}" oninput="ssType(this.value)" onkeydown="if(event.key==='Enter')ssRun(1)"></label>
 <div class="scroll"><button class="chip al ${SS.book?'':'on'}" onclick="SS.book='';ssRun()">Sab</button>${SSB.map(x=>`<button class="chip al ${SS.book===x[0]?'on':''}" onclick="SS.book='${x[0]}';ssRun()">${x[2]}</button>`).join('')}</div><div id="ssr" class="ssl2"></div>`};
function ssType(v){SS.q=v;clearTimeout(SS.t);SS.t=setTimeout(ssRun,260)}
function ssRecent(){const r=S.get('ss_rs',[]),b=$('#ssr');if(!b)return;b.innerHTML=r.length?`<h2>Haal ki talash</h2><div class="scroll">${r.map(x=>`<button class="chip al keep" onclick="SS.q=this.textContent;$('#ssq').value=SS.q;ssRun()">${esc(x)}</button>`).join('')}</div>`:'<p class="mu center">Hadith number (jaise 5710), Arabic ya Urdu lafz likhein.<br>Arabic mein harakat ki zaroorat nahi.</p>'}
async function ssRun(save){const q=SS.q.trim(),my=++SS.seq,b=$('#ssr');if(!b)return;SS.off=0;SS.rows=[];SS.done=1;if(!q){SS.total=0;return ssRecent()}b.innerHTML='<div class="ssskel"></div>';
 try{await ssOpen();const t0=performance.now(),r=await ssIds(q,SS.book,0,20);if(my!==SS.seq)return;SS.rows=await ssRows(r.ids);SS.total=r.total;SS.num=r.num;SS.ms=Math.round(performance.now()-t0);SS.done=r.num||r.ids.length<20;
  if(SS.rows.length){const l=S.get('ss_rs',[]).filter(x=>x!==q);S.set('ss_rs',[q,...l].slice(0,8))}ssPaint()}catch(e){ssFail('#ssr',e)}}
function ssPaint(){const b=$('#ssr');if(!b)return;if(!SS.q.trim())return ssRecent();b.innerHTML=SS.rows.length?`<p class="mu ssct">${ssN(SS.total)} natije${SS.ms!=null?' • '+SS.ms+' ms':''}${SS.book?' • '+SSB[SSI[SS.book]][2]:''}</p>${SS.rows.map(h=>ssRowH(h,SS.q)).join('')}<div id="sssent2" class="mu center"></div>`:'<p class="mu center">Koi hadith nahi mili.<br>Doosra lafz ya sirf number likh kar dekhein.</p>';
 if(!SS.done)ssSentinel2()}
function ssSentinel2(){const s=$('#sssent2');if(!s)return;if(ssIO)ssIO.disconnect();s.innerHTML='<button class="chip al" onclick="ssMoreS()">Aur dikhayein</button>';if('IntersectionObserver'in window){ssIO=new IntersectionObserver(e=>{if(e[0].isIntersecting)ssMoreS()},{root:$('#view'),rootMargin:'500px'});ssIO.observe(s)}}
async function ssMoreS(){if(SS.busy||SS.done)return;SS.busy=1;const my=SS.seq;try{const r=await ssIds(SS.q,SS.book,SS.rows.length,20);if(my!==SS.seq)return;const rows=await ssRows(r.ids);SS.rows.push(...rows);if(r.ids.length<20)SS.done=1;const s=$('#sssent2');if(s){s.insertAdjacentHTML('beforebegin',rows.map(h=>ssRowH(h,SS.q)).join(''));if(SS.done){s.textContent='';if(ssIO)ssIO.disconnect()}}}catch(e){}SS.busy=0}

/* ---------- translations (roman|english|urdu|arabic); Arabic matn / Urdu tarjuma / book names in .keep/.ar/.urd stay as they are ---------- */
[
'Database khul raha hai…|Opening database…|ڈیٹابیس کھل رہا ہے…|جارٍ فتح قاعدة البيانات…','Sihah Sitta|Sihah Sitta|صحاح ستہ|الصحاح الستة','Hadith ki 6 kutub|The 6 Hadith Books|حدیث کی 6 کتب|كتب الحديث الستة','Kholein|Open|کھولیں|افتح',
'Talash: hadith number, Arabic ya Urdu lafz|Search: hadith number, Arabic or Urdu word|تلاش: حدیث نمبر، عربی یا اردو لفظ|بحث: رقم الحديث أو كلمة عربية أو أردية',
'Jahan chhora tha wahan se|Continue where you left|جہاں چھوڑا تھا وہیں سے|تابع من حيث توقفت','Search|Search|تلاش|بحث','Talash|Search|تلاش|بحث','Poori 6 kutub mein|In all 6 books|پوری 6 کتب میں|في الكتب الستة',
'Haal ki talash|Recent searches|حالیہ تلاش|عمليات البحث الأخيرة','Koi hadith nahi mili.|No hadith found.|کوئی حدیث نہیں ملی۔|لم يتم العثور على حديث.','Doosra lafz ya sirf number likh kar dekhein.|Try another word or just a number.|دوسرا لفظ یا صرف نمبر لکھ کر دیکھیں۔|جرّب كلمة أخرى أو رقماً فقط.',
'Hadith number (jaise 5710), Arabic ya Urdu lafz likhein.|Type a hadith number (e.g. 5710), an Arabic or Urdu word.|حدیث نمبر (جیسے 5710)، عربی یا اردو لفظ لکھیں۔|اكتب رقم الحديث (مثل 5710) أو كلمة عربية أو أردية.','Arabic mein harakat ki zaroorat nahi.|No Arabic vowel marks needed.|عربی میں حرکات کی ضرورت نہیں۔|لا حاجة لتشكيل الكلمات العربية.',
'5710  /  نیت  /  إنما الأعمال|5710  /  نیت  /  إنما الأعمال|5710  /  نیت  /  إنما الأعمال|5710  /  نیت  /  إنما الأعمال',
'Bookmarks|Bookmarks|بک مارکس|العلامات','Aap ki mehfooz ahadith|Your saved hadiths|آپ کی محفوظ احادیث|أحاديثك المحفوظة','Abhi koi bookmark nahi.|No bookmarks yet.|ابھی کوئی بک مارک نہیں۔|لا توجد علامات بعد.','Hadith kholkar bookmark (ribbon) dabayein|Open a hadith and tap the bookmark ribbon|حدیث کھول کر بک مارک (ربن) دبائیں|افتح حديثاً واضغط على شريط العلامة',
'Abwab|Chapters|ابواب|الأبواب','Kitab / hadith number se talash|Search by book / hadith number|کتاب / حدیث نمبر سے تلاش|بحث برقم الكتاب / الحديث','Is kitab ki saari ahadith mein talash|Search all hadiths in this book|اس کتاب کی تمام احادیث میں تلاش|بحث في جميع أحاديث هذا الكتاب','Koi kitab nahi mili|No chapter found|کوئی کتاب نہیں ملی|لم يتم العثور على كتاب',
'Muqaddima|Introduction (Muqaddima)|مقدمہ|المقدمة','Baqi ahadith|Other hadiths|باقی احادیث|أحاديث أخرى','Hadith|Hadith|حدیث|حديث','Pichli|Previous|پچھلی|السابق','Agli|Next|اگلی|التالي','Aur dikhayein|Show more|مزید دکھائیں|عرض المزيد','Load ho raha hai…|Loading…|لوڈ ہو رہا ہے…|جارٍ التحميل…',
'Arabic copy|Copy Arabic|عربی کاپی|نسخ العربية','Urdu copy|Copy Urdu|اردو کاپی|نسخ الأردية','Dono copy|Copy both|دونوں کاپی|نسخ الاثنين','Share|Share|شیئر|مشاركة','Copy ho gaya ✓|Copied ✓|کاپی ہو گیا ✓|تم النسخ ✓','Bookmark ho gaya ✓|Bookmarked ✓|بک مارک ہو گیا ✓|تمت الإضافة ✓','Bookmark hata diya|Bookmark removed|بک مارک ہٹا دیا|تمت الإزالة',
'Day mode|Day mode|ڈے موڈ|الوضع النهاري','Night mode|Night mode|نائٹ موڈ|الوضع الليلي','Theme ke mutabiq|Follow app theme|ایپ تھیم کے مطابق|حسب سمة التطبيق','Hadith ka hukm (muhaddiseen ke mutabiq)|Hadith grading (per scholars)|حدیث کا حکم (محدثین کے مطابق)|حكم الحديث (حسب المحدثين)',
'Arabic matn mojood nahi|Arabic text not available|عربی متن موجود نہیں|النص العربي غير متوفر','Urdu tarjuma mojood nahi|Urdu translation not available|اردو ترجمہ موجود نہیں|الترجمة الأردية غير متوفرة','Hadith nahi mili|Hadith not found|حدیث نہیں ملی|لم يتم العثور على الحديث',
'Ahadees download karein|Download Ahadees|احادیث ڈاؤنلوڈ کریں|تنزيل الأحاديث','Ahadees tayyar ho rahi hain…|Preparing the hadiths…|احادیث تیار ہو رہی ہیں…|جارٍ تجهيز الأحاديث…','Sirf pehli dafa, thora intezar karein|Only the first time, please wait|صرف پہلی بار، تھوڑا انتظار کریں|في المرة الأولى فقط، يرجى الانتظار',
'Sihah Sitta ki 34,532 ahadith aap ke phone par save hongi (sirf ek dafa), phir bina internet chalengi.|The 34,532 hadiths of Sihah Sitta will be saved on your phone (once), then work without internet.|صحاح ستہ کی 34,532 احادیث آپ کے فون پر محفوظ ہوں گی (صرف ایک بار)، پھر بغیر انٹرنیٹ چلیں گی۔|ستُحفظ 34,532 حديثاً من الصحاح الستة على هاتفك (مرة واحدة) ثم تعمل بدون إنترنت.',
'Ahadees nahi khul saki|Could not open the hadiths|احادیث نہیں کھل سکیں|تعذّر فتح الأحاديث','Pehli dafa SQL engine internet se aata hai.|The SQL engine downloads from the internet the first time.|پہلی بار SQL انجن انٹرنیٹ سے آتا ہے۔|يُحمَّل محرك SQL من الإنترنت في المرة الأولى.','Dobara koshish|Try again|دوبارہ کوشش|حاول مجدداً',
'Shuru ho raha hai…|Starting…|شروع ہو رہا ہے…|جارٍ البدء…','Phone par save ho rahi hain…|Saving on your phone…|فون پر محفوظ ہو رہی ہیں…|جارٍ الحفظ على الهاتف…','Ahadees tayyar ✓|Hadiths ready ✓|احادیث تیار ✓|الأحاديث جاهزة ✓',
'Download nahi ho saka. Internet check karke dobara koshish karein.|Download failed. Check your internet and try again.|ڈاؤنلوڈ نہیں ہو سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔|فشل التنزيل. تحقق من الإنترنت وحاول مجدداً.',
'Arabic + Urdu • tez offline search|Arabic + Urdu • fast offline search|عربی + اردو • تیز آف لائن تلاش|عربي + أردية • بحث سريع بدون إنترنت','Search index nahi ban saka (normal search chalta rahega)|Search index could not be built (normal search continues)|سرچ انڈیکس نہیں بن سکا (عام تلاش چلتی رہے گی)|تعذّر بناء فهرس البحث (يستمر البحث العادي)'
].forEach(l=>{const p=l.split('|');MAP.set(p[0],p)});
['Sahih Bukhari|Sahih Bukhari|صحیح بخاری|صحيح البخاري','Sahih Muslim|Sahih Muslim|صحیح مسلم|صحيح مسلم','Sunan Nasai|Sunan Nasai|سنن نسائی|سنن النسائي','Sunan Abu Dawood|Sunan Abu Dawood|سنن ابو داؤد|سنن أبي داود','Jami Tirmizi|Jami Tirmizi|جامع ترمذی|جامع الترمذي','Sunan Ibn Majah|Sunan Ibn Majah|سنن ابن ماجہ|سنن ابن ماجه'].forEach(l=>{const p=l.split('|');MAP.set(p[0],p)});
{const N=s=>s.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
PATTERNS.push([/^Kitab (\d+)$/,m=>L3(`Book ${m[1]}`,`کتاب ${m[1]}`,`كتاب ${m[1]}`,`Kitab ${m[1]}`)],
[/^Hadith ([\d.]+)$/,m=>L3(`Hadith ${m[1]}`,`حدیث ${m[1]}`,`حديث ${m[1]}`,`Hadith ${m[1]}`)],
[/^Hadith ([\d.]+)–([\d.]+) • ([\d,]+) ahadith$/,m=>L3(`Hadith ${m[1]}–${m[2]} • ${m[3]} hadiths`,`حدیث ${m[1]}–${m[2]} • ${m[3]} احادیث`,`حديث ${m[1]}–${m[2]} • ${m[3]} حديثاً`,`Hadith ${m[1]}–${m[2]} • ${m[3]} ahadith`)],
[/^([\d,]+) ahadith$/,m=>L3(`${m[1]} hadiths`,`${m[1]} احادیث`,`${m[1]} حديثاً`,`${m[1]} ahadith`)],
[/^([\d,]+) ahadith • (\d+) kitab$/,m=>L3(`${m[1]} hadiths • ${m[2]} books`,`${m[1]} احادیث • ${m[2]} کتب`,`${m[1]} حديثاً • ${m[2]} كتاباً`,`${m[1]} ahadith • ${m[2]} kitab`)],
[/^([\d,]+) ahadith • (6) kutub$/,m=>L3(`${m[1]} hadiths • ${m[2]} books`,`${m[1]} احادیث • ${m[2]} کتب`,`${m[1]} حديثاً • ${m[2]} كتب`,`${m[1]} ahadith • ${m[2]} kutub`)],
[/^([\d,]+) ahadith • offline$/,m=>L3(`${m[1]} hadiths • offline`,`${m[1]} احادیث • آف لائن`,`${m[1]} حديثاً • بدون إنترنت`,`${m[1]} ahadith • offline`)],
[/^([\d,]+) ahadith • tez search tayyar$/,m=>L3(`${m[1]} hadiths • fast search ready`,`${m[1]} احادیث • تیز تلاش تیار`,`${m[1]} حديثاً • البحث السريع جاهز`,`${m[1]} ahadith • tez search tayyar`)],
[/^Search index ban raha hai… (\d+)%$/,m=>L3(`Building search index… ${m[1]}%`,`سرچ انڈیکس بن رہا ہے… ${m[1]}%`,`جارٍ بناء فهرس البحث… ${m[1]}%`,`Search index ban raha hai… ${m[1]}%`)],
[/^Download ho rahi hain… (\d+)%$/,m=>L3(`Downloading… ${m[1]}%`,`ڈاؤنلوڈ ہو رہی ہیں… ${m[1]}%`,`جارٍ التنزيل… ${m[1]}%`,`Download ho rahi hain… ${m[1]}%`)],
[/^([\d,]+) natije( • \d+ ms)?( • .+)?$/,m=>L3(`${m[1]} results${m[2]||''}${m[3]?' • '+tr(m[3].slice(3)):''}`,`${m[1]} نتائج${m[2]||''}${m[3]?' • '+tr(m[3].slice(3)):''}`,`${m[1]} نتيجة${m[2]||''}${m[3]?' • '+tr(m[3].slice(3)):''}`,`${m[1]} natije${m[2]||''}${m[3]||''}`)])}
/* Sihah Sitta now has its own section: remove those books from Kutub */
{const del=a=>{for(let i=a.length-1;i>=0;i--)if(a[i].c==='Sihah Sitta')a.splice(i,1)};del(SOON);del(BOOKS0);del(BOOKS_AH);
 for(let i=BCATS.length-1;i>=0;i--)if(['Sihah Sitta','Sahih Bukhari','Sahih Muslim','Abu Dawud','Tirmizi','Nasai','Ibn Majah'].includes(BCATS[i]))BCATS.splice(i,1);
 const ba0=booksAll;booksAll=()=>ba0().filter(b=>b.c!=='Sihah Sitta')}
/* ---------- Home card ---------- */
const ssHome=V.home;V.home=()=>{const d=document.createElement('div');d.innerHTML=ssHome();const g=d.querySelector('.grid');if(g)g.insertAdjacentHTML('afterend',`${h2('Sihah Sitta','Kholein',"go('ss')")}<button class="ssh al" onclick="go('ss')"><div class="ssht"><b>34,532 ahadith • 6 kutub</b><small class="keep">Bukhari • Muslim • Nasai • Abu Dawood • Tirmizi • Ibn Majah</small><small>Arabic + Urdu • tez offline search</small></div><div class="ssmini">${SSB.map((b,i)=>ssCover(i,'mini')).join('')}</div><span class="corner">${ic('next')}</span></button>`);return d.innerHTML};
