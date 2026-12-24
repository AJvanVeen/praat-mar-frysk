{
const $=s=>document.querySelector(s), app=$('#app'), sheet=$('#sheet');
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return day(d)};

/* ---------- voortgang ---------- */
const KEY='praat-mar-frysk-1';
const blank=()=>({xp:0,streak:0,last:'',done:{},items:{}});
let P=blank();
try{P={...blank(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
let cloud=null;
const merge=(a,b)=>{ // meeste voortgang wint, per onderdeel
  const r={...blank(),xp:Math.max(a.xp||0,b.xp||0),done:{...a.done},items:{...a.items}};
  const n=(a.last||'')===(b.last||'')?((a.streak||0)>=(b.streak||0)?a:b):((a.last||'')>(b.last||'')?a:b);
  r.last=n.last||'';r.streak=n.streak||0;
  for(const k in b.done||{})r.done[k]=Math.max(r.done[k]||0,b.done[k]);
  for(const k in b.items||{}){const x=r.items[k],y=b.items[k];if(!x||y.ok+y.no>x.ok+x.no)r.items[k]=y}
  return r};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
  if(cloud)cloud.set(JSON.parse(JSON.stringify(P))).catch(()=>{})};
(async()=>{try{
  const [db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);
  const id=db&&user&&await user.id();if(!id)return;
  const ref=db.doc(`data/users/${id}/progress`), snap=await ref.get();
  if(snap.metadata?.fromCache)return;
  if(snap.exists)P=merge(P,snap.data());
  cloud=ref;try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
  if(!L&&view==='route')render();
}catch{}})();
const streak=()=>P.last===day()||P.last===yesterday()?P.streak:0;
const need=n=>25*n*(n+1);             // punten nodig om level n af te ronden
const level=()=>{let n=1;while(P.xp>=need(n))n++;return n};
const lkey=(u,l)=>`${COURSE[u].city}-${l}`;
const did=(u,l)=>!!P.done[lkey(u,l)];
const unitDone=u=>COURSE[u].lessons.every((_,l)=>did(u,l));
const current=()=>{const i=COURSE.findIndex((_,u)=>!unitDone(u));return i<0?COURSE.length-1:i};
const known=()=>COURSE.flatMap((u,ui)=>u.lessons.flatMap((l,li)=>did(ui,li)?l:[]));

/* ---------- geluid ---------- */
const player=new Audio();player.preload='auto';
const speak=(id,slow)=>{if(!SOUND)return;const src=`audio/${id}.mp3`;
  if(player.dataset.src!==src){player.src=src;player.dataset.src=src}
  player.currentTime=0;player.preservesPitch=true;player.webkitPreservesPitch=true;
  player.playbackRate=player.defaultPlaybackRate=slow?.7:1;
  player.play().catch(e=>{if(e.name!=='AbortError'&&e.name!=='NotAllowedError')audioFail()})};
let failed=false;
const audioFail=()=>{if(failed)return;failed=true;const h=$('#aud');if(h){h.hidden=false}};
const preload=ids=>SOUND&&ids.forEach(id=>fetch(`audio/${id}.mp3`).catch(()=>{}));

/* ---------- tekeningen ---------- */
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.3 6.3a8.4 8.4 0 0 1 0 11.4"/></svg>';
const BIRD=`<svg viewBox="0 0 150 170" aria-hidden="true"><ellipse cx="70" cy="162" rx="48" ry="5" fill="#06305f" opacity=".35"/>
<g fill="none" stroke="#3b2417" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M60 112l-6 22 4 20"/><path d="M80 110l12 18-2 26"/></g>
<g fill="none" stroke="#dfe9f5" stroke-width="5" stroke-linecap="round"><path d="M42 158h28q6 0 7-6"/><path d="M76 158h28q6 0 7-6"/></g>
<path d="M14 92Q20 62 52 56q16-3 24-20 9-19 27-14 16 5 13 24-3 15-9 27-6 45-47 45Q30 118 14 92z" fill="#c9622b"/>
<path d="M56 116q42 4 50-38-6 8-16 9-6 24-34 29z" fill="#f6e3cc"/>
<path d="M14 92L2 84l18-6q22-18 46-6 8 18-14 26-20 7-38-6z" fill="#6d3a22"/><path d="M24 88q20 6 36-6M34 96q14 2 24-8" stroke="#c9622b" stroke-width="3" fill="none"/>
<path d="M114 34q22 0 35 7-18 1-35 5z" fill="#f2a06a"/><path d="M134 37q9 1 15 4-8 0-15 1z" fill="#2c1a12"/>
<circle cx="102" cy="35" r="5.5" fill="#1d120c"/><circle cx="104" cy="33" r="1.8" fill="#fff"/>
<path d="M75 48q16 14 38 8l-3 13q-22 5-40-9z" fill="#fff"/><path d="M78 57l-22 16 12 6 17-15z" fill="#d8232f"/><path d="M84 53l-4 11 10 4 4-11z" fill="#d8232f"/><path d="M103 57l-1 13 8-1 3-13z" fill="#d8232f"/></svg>`;
const leaf=(fill,edge)=>`<svg viewBox="0 0 92 88" aria-hidden="true"><path d="M46 86C20 66 4 50 4 28 4 12 16 4 27 4c9 0 16 5 19 12C49 9 56 4 65 4c11 0 23 8 23 24 0 22-16 38-42 58z" fill="${edge}"/><path d="M46 78C21 59 4 46 4 26 4 11 16 4 27 4c9 0 16 5 19 12C49 9 56 4 65 4c11 0 23 7 23 22 0 20-17 33-42 52z" fill="${fill}"/></svg>`;
const ART={
 tower:`<svg viewBox="0 0 96 110"><path d="M4 104h88" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g transform="rotate(4 48 100)"><path d="M28 22h40v80H28z" fill="#c4704a"/><path d="M54 22h14v80H54z" fill="#9c4f33"/><path d="M26 22h44v6H26zM28 56h40v4H28z" fill="#f1dcc0"/><path d="M36 102V84q6-8 12 0v18zM36 48V38q5-6 10 0v10zM54 48V38q4-6 8 0v10zM36 76V66q5-6 10 0v10z" fill="#4a2618"/></g></svg>`,
 gate:`<svg viewBox="0 0 110 110"><path d="M4 104h102" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M18 44h74v58H18z" fill="#c4704a"/><path d="M36 102V78q19-26 38 0v24z" fill="#07305f"/><path d="M12 48L25 8l13 40zM72 48L85 8l13 40z" fill="#33485f"/><path d="M85 8l13 40H85zM25 8l13 40H25z" fill="#22344a"/><path d="M14 46h22v56H14zM74 46h22v56H74z" fill="#d98a5f"/><path d="M28 46h8v56h-8zM88 46h8v56h-8z" fill="#a85838"/><path d="M42 44V28h26v16z" fill="#f1dcc0"/><path d="M50 44v-9h10v9z" fill="#4a2618"/></svg>`,
 mill:`<svg viewBox="0 0 110 120"><path d="M4 114h102" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M36 112l9-62h20l9 62z" fill="#5a4030"/><path d="M56 50h9l9 62H60z" fill="#3f2b1f"/><path d="M41 50q14-24 28 0z" fill="#d8232f"/><path d="M49 112V96h12v16z" fill="#f1dcc0"/><g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M55 44L18 10M55 44L92 78M55 44L89 7M55 44L21 81"/></g><path d="M18 10l7-7 27 27-7 7zM92 78l-7 7-22-22 7-7zM89 7l7 7-27 24-6-7zM21 81l-7-7 24-24 7 7z" fill="#fff" opacity=".6"/></svg>`,
 farm:`<svg viewBox="0 0 130 100"><path d="M4 94h122" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M50 62h72v30H50z" fill="#a85838"/><path d="M42 64L70 14h34l24 50z" fill="#33485f"/><path d="M87 14h17l24 50H96z" fill="#22344a"/><path d="M10 60h34v32H10z" fill="#c4704a"/><path d="M4 62l10-22h28l8 22z" fill="#d8232f"/><path d="M16 68h8v11h-8zM30 68h8v11h-8zM74 92V72h22v20z" fill="#f1dcc0"/></svg>`,
 ship:`<svg viewBox="0 0 120 120"><path d="M62 8v84" stroke="#5a3a22" stroke-width="5" stroke-linecap="round"/><path d="M66 14q34 26 34 66H66z" fill="#fff"/><path d="M84 32q16 22 16 48H84q4-24 0-48z" fill="#d5e4f4"/><path d="M57 20v60H24q24-24 33-60z" fill="#d8232f"/><path d="M10 86h100q-6 24-28 24H34Q14 110 10 86z" fill="#5a3a22"/><path d="M10 86h100l-2 7H12z" fill="#e0a35a"/><path d="M2 114q14-7 28 0t28 0 28 0 28 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`};

/* ---------- schermen ---------- */
let view='route', L=null, H=null;
const tabs=()=>`<nav aria-label="Hoofdmenu"><div>${[['route','Route'],['practice','Oefenen'],['words','Woorden']].map(([k,t])=>`<button data-go="${k}" ${view===k?'aria-current="page"':''}>${t}</button>`).join('')}</div></nav>`;
const render=()=>{if(L)return drawEx();({route,practice,words})[view]()};

const route=()=>{const cur=current(),lv=level(),lo=need(lv-1),hi=need(lv),n=COURSE.filter((_,u)=>unitDone(u)).length,st=streak();
  app.innerHTML=`<main class="route"><div class="wrap" style="margin-block:0"><div class="top"><span class="chip">${st} ${st===1?'dag':'dagen'} op rij</span><span class="chip">${P.xp} punten</span>${!window.claude&&navigator.share?'<button class="chip shr" data-share>Delen</button>':'<claude-share></claude-share>'}</div>
  <div class="hero"><div><h1>Frysklingo</h1><p>${n===11?'Je hebt alle elf steden gehad. Herhaal wat je wilt.':n?`${n} van de 11 steden gehad. Op naar ${COURSE[cur].city}.`:'Leer Fries langs elf steden, te beginnen in Ljouwert.'}</p></div>${BIRD}</div>
  <div class="lvl" role="img" aria-label="Level ${lv}"><i style="width:${Math.max(3,100*(P.xp-lo)/(hi-lo))}%"></i></div><p class="lvlt">Level ${lv}, nog ${hi-P.xp} punten tot level ${lv+1}</p></div>
  <div class="wrap map" id="map" style="margin-block:22px 0"></div><p class="wrap by">Gebouwd door Arthur van Veen</p></main>${tabs()}`;drawMap()};
const drawMap=()=>{const m=$('#map');if(!m)return;const W=m.clientWidth,G=164,cur=current();m.style.height=COURSE.length*G+30+'px';
  const X=i=>W*(i%2?.73:.27),Y=i=>i*G+90;
  let d=`M${X(0)} ${Y(0)}`;
  for(let i=1;i<COURSE.length;i++)d+=` C${X(i-1)} ${Y(i-1)+G*.62} ${X(i)} ${Y(i)-G*.62} ${X(i)} ${Y(i)}`;
  m.innerHTML=`<svg aria-hidden="true" fill="none" stroke-linecap="round"><path d="${d}" stroke="var(--stripe)" stroke-width="58"/><path d="${d}" stroke="var(--ice)" stroke-width="44"/><path d="${d}" stroke="#8fbbe6" stroke-width="2" stroke-dasharray="26 34" transform="translate(7 0)"/><path d="${d}" stroke="#8fbbe6" stroke-width="2" stroke-dasharray="18 44" transform="translate(-8 6)"/></svg>`+
  COURSE.map((u,i)=>{const k=u.lessons.filter((_,l)=>did(i,l)).length,open=i<=cur,full=k===u.lessons.length,r=i%2;
    return `<button class="stop" data-unit="${i}" style="left:${X(i)}px;top:${Y(i)}px;color:${open?'#fff':'#38577c'}" aria-label="${u.city}: ${u.title}, ${k} van ${u.lessons.length} lessen gedaan">${open?leaf('#d8232f','#96121c'):leaf('#c3d6ea','#8fabc9')}<b>${full?'<svg viewBox="0 0 24 24" style="width:34px;height:34px" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>':i+1}</b></button>
    <div class="lab" style="top:${Y(i)-18}px;${r?`right:${W-X(i)+58}px;text-align:right`:`left:${X(i)+58}px`}"><strong>${u.city}</strong>${u.title}</div>${i%2===0||W>420?`<div class="art" style="left:${r?W*.13:W*.87}px;top:${Y(i)+34}px">${ART[u.art]}</div>`:''}`}).join('')+
  `<div class="bird" style="left:${X(cur)-6}px;top:${Y(cur)-34}px">${BIRD}</div>`};
const ro=new ResizeObserver(()=>{const m=$('#map');if(m&&m.dataset.w!=innerWidth){m.dataset.w=innerWidth;drawMap()}});ro.observe(document.body);

const openUnit=i=>{const u=COURSE[i],open=i<=current();
  sheet.innerHTML=`<h2>${u.title}</h2><p style="margin:6px 0 0;color:var(--mute)">${u.city}${u.city!==u.nlCity?` (${u.nlCity})`:''}</p><p>${u.tip}</p>${open?'':'<p>Deze stad ligt verderop. Je mag er alvast heen, maar sommige woorden zijn dan nog nieuw.</p>'}
  ${u.lessons.map((_,l)=>`<button class="btn ${did(i,l)?'alt':''}" data-lesson="${i},${l}">${did(i,l)?`Les ${l+1} herhalen`:`Les ${l+1} starten`}</button>`).join('')}<button class="btn alt" data-close>Sluiten</button>`;sheet.showModal()};

const words=()=>{app.innerHTML=`<main><div class="wrap page"><h1>Woorden</h1><p>${SOUND?'Tik op een woord of zin om het te horen.':'Alle woorden en zinnen uit de lessen.'}</p><input type="search" id="q" placeholder="Zoek in Fries of Nederlands" aria-label="Zoek in Fries of Nederlands"><div id="list"></div><p class="note">${SOUND?'De stem komt van een computer en kan soms iets anders klinken dan een echte Fries. Stem: <a href="https://huggingface.co/spaces/phatdo/Frysk-TTS" style="color:inherit">Frysk-TTS van Phat Do</a>, met de klankomzetter G2P Frysk van de Fryske Akademy en opnames van Mozilla Common Voice.':'Het geluid volgt nog.'}</p></div></main>${tabs()}`;
  const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const list=()=>{const q=plain($('#q').value.trim());const h=COURSE.map(u=>{const r=u.lessons.flat().map(id=>ITEMS[id]).filter(i=>plain(i.fy+' '+i.nl).includes(q));
    return r.length?`<h2>${u.title}</h2>`+r.map(i=>`<button class="row" data-say="${i.id}"><span><b lang="fy">${esc(i.fy)}</b>${esc(i.nl)}</span>${SOUND?SPK:''}</button>`).join(''):''}).join('');
    $('#list').innerHTML=h||'<p style="margin-top:24px">Niets gevonden. Probeer een ander woord.</p>'};
  $('#q').oninput=list;list()};

const weak=()=>known().map(id=>{const s=P.items[id]||{ok:0,no:0};return[id,s.no*2-s.ok+Math.random()]}).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0]);
const practice=()=>{const k=known().length;app.innerHTML=`<main><div class="wrap page"><h1>Oefenen</h1><p>${k?`Je hebt ${k} woorden en zinnen geleerd. Een oefenronde kiest er acht, vooral die je vaker fout had.`:'Hier herhaal je wat je al geleerd hebt. Doe eerst je eerste les in Ljouwert.'}</p>
  <div style="max-width:210px;margin:30px auto 20px">${BIRD}</div>${k?'<button class="btn" data-practice="mix">Oefenronde starten</button>'+(SOUND?'<button class="btn alt" data-practice="ear">Alleen luisteren</button>':'')+'':'<button class="btn" data-lesson="0,0">Eerste les starten</button>'}</div></main>${tabs()}`};

/* ---------- les opbouwen ---------- */
const toks=s=>s.replace(/[.!?,]/g,'').split(/\s+/);
const NAMES=/^(Femke|Jelle|Piter|Ljouwert|Snits|Sleat|Dokkum|Frysk|Leeuwarden|Sneek|Sloten|Fries)$/;
const low=s=>toks(s).map(w=>NAMES.test(w)?w:w.toLowerCase());
const others=(id,f,n)=>{const me=ITEMS[id],sent=/\s/.test(me.fy.replace(/^(de|it) /,''));
  const pool=shuffle(Object.values(ITEMS)).filter(i=>i.id!==id&&i[f].toLowerCase()!==me[f].toLowerCase()&&i.nl.toLowerCase()!==me.nl.toLowerCase())
   .sort((a,b)=>rank(b)-rank(a));
  function rank(i){return (i.unit===me.unit?2:0)+(/\s/.test(i.fy.replace(/^(de|it) /,''))===sent?3:0)-Math.abs(i.unit-me.unit)*.05}
  const seen=new Set([me[f].toLowerCase()]),r=[];for(const i of pool){const k=i[f].toLowerCase();if(!seen.has(k)){seen.add(k);r.push(i.id)}if(r.length===n)break}return r};
const choice=(id,kind)=>(kind=!SOUND&&kind==='hear'?'read':kind,{k:kind,id,opts:shuffle([id,...others(id,kind==='pick'?'fy':'nl',kind==='pick'?2:3)])});
const build=(id,f)=>{const a=low(ITEMS[id][f]),ex=[];
  for(const o of shuffle(others(id,f,6)))for(const w of low(ITEMS[o][f]))if(!a.includes(w)&&!ex.includes(w)&&ex.length<3)ex.push(w);
  return{k:'build',id,f,tiles:shuffle([...a,...ex])}};
const strong=id=>low(ITEMS[id].fy).length>=3?build(id,'fy'):choice(id,'pick');
const pairs=ids=>{const seen=new Set(),r=[];for(const id of shuffle(ids)){const n=ITEMS[id].nl.toLowerCase();if(!seen.has(n)){seen.add(n);r.push(id)}}const p=r.slice(0,5);return{k:'match',l:shuffle(p),r:shuffle(p)}};
const makeLesson=ids=>{const q=[];let c=0;
  for(const [a,b] of [[0,3],[3,5],[5,7]]){const g=ids.slice(a,b);g.forEach(id=>q.push({k:'new',id}));shuffle(g).forEach(id=>q.push(choice(id,c++%2?'hear':'read')))}
  q.push(pairs(ids));
  shuffle(ids).forEach((id,i)=>q.push(i%3===2&&low(ITEMS[id].nl).length>=3?build(id,'nl'):strong(id)));return q};
const start=(o)=>{sheet.open&&sheet.close();failed=false;L={...o,i:0,total:o.q.length,miss:0,sel:null,state:'',fixed:0};preload([...new Set(o.q.flatMap(x=>x.id?[x.id]:x.l))]);window.scrollTo(0,0);drawEx(true)};
const startLesson=(u,l)=>start({u,l,q:makeLesson(COURSE[u].lessons[l])});
const startPractice=m=>{const ids=weak();start({practice:m,q:m==='ear'?ids.map(id=>choice(id,'hear')):[...ids.slice(0,4).map(id=>choice(id,'hear')),...(ids.length>4?[pairs(ids)]:[]),...ids.map(strong)]})};

/* ---------- oefening tonen ---------- */
const playBtns=(id,big)=>!SOUND?'':`<button class="play ${big?'big':''}" data-say="${id}" aria-label="Luister">${SPK}</button><button class="play slow" data-slow="${id}" aria-label="Luister langzaam">Traag</button>`;
const TITLES={new:SOUND?'Luister en zeg het hardop na':'Lees en zeg het hardop',read:'Wat betekent dit?',hear:'Wat hoor je?',pick:'Kies het Fries',match:'Tik wat bij elkaar hoort'};
const drawEx=auto=>{const e=L.q[L.i],it=ITEMS[e.id];let b='';
  if(e.k==='new')b=`<div class="card"><p class="t" lang="fy">${esc(it.fy)}</p><p class="n">${esc(it.nl)}</p><div class="say">${playBtns(it.id)}</div></div>${SOUND?'<p class="hint">Luister zo vaak je wilt en praat de stem na.</p>':''}`;
  else if(e.k==='match')b=`<div class="pairs">${e.l.map((id,i)=>`<button class="opt" lang="fy" data-pair="l${id}">${esc(ITEMS[id].fy)}</button><button class="opt" data-pair="r${e.r[i]}">${esc(ITEMS[e.r[i]].nl)}</button>`).join('')}</div>`;
  else if(e.k==='build')b=`<div class="say">${e.f==='nl'?playBtns(it.id)+`<span class="t" lang="fy">${esc(it.fy)}</span>`:`<span class="t">${esc(it.nl)}</span>`}</div><div class="slot" id="slot" aria-label="Jouw zin"></div><div class="bank" id="bank"></div>`;
  else b=(e.k==='pick'?`<div class="say"><span class="t">${esc(it.nl)}</span></div>`:`<div class="say" ${e.k==='hear'?'style="justify-content:center"':''}>${playBtns(it.id,e.k==='hear')}${e.k==='read'?`<span class="t" lang="fy">${esc(it.fy)}</span>`:''}</div>`)+
    `<div class="opts">${e.opts.map(o=>`<button class="opt" ${e.k==='pick'?'lang="fy"':''} data-opt="${o}" aria-pressed="false">${esc(ITEMS[o][e.k==='pick'?'fy':'nl'])}</button>`).join('')}</div>`;
  const t=e.k==='build'?(e.f==='fy'?'Zeg dit in het Fries':'Vertaal naar het Nederlands'):TITLES[e.k];
  app.innerHTML=`<main class="les"><div class="wrap bar" style="margin-block:0"><button data-quit aria-label="Les stoppen">×</button><div role="progressbar" aria-label="Voortgang" aria-valuemin="0" aria-valuemax="${L.q.length}" aria-valuenow="${L.i}"><i style="width:${100*L.i/L.q.length}%"></i></div></div>
  <section class="wrap ex"><h2>${t}</h2>${b}<p class="hint" id="aud" ${failed?'':'hidden'}>Het geluid laadt niet. Controleer je internetverbinding.</p></section><div class="foot" id="foot" aria-live="polite"><div class="wrap"><div class="msg" id="msg"></div><button class="btn" id="go" ${e.k==='new'?'':'disabled'}>${e.k==='new'?'Verder':'Controleer'}</button></div></div></main>`;
  if(e.k==='build'){L.sel=Array.isArray(L.sel)?L.sel:[];drawTiles()} else if(e.k==='match'){L.sel=null;L.got=[]} else L.sel=null;
  L.state='';
  if(auto&&(e.k==='new'||e.k==='hear'||e.k==='read'))speak(e.id)};
const drawTiles=()=>{const e=L.q[L.i];$('#slot').innerHTML=L.sel.map(i=>`<button class="tile" data-untile="${i}">${esc(e.tiles[i])}</button>`).join('');
  $('#bank').innerHTML=e.tiles.map((t,i)=>`<button class="tile ${L.sel.includes(i)?'used':''}" data-tile="${i}">${esc(t)}</button>`).join('');$('#go').disabled=!L.sel.length};
const mark=(id,ok)=>{const s=P.items[id]||{ok:0,no:0};P.items[id]={ok:s.ok+(ok?1:0),no:s.no+(ok?0:1)}};
const judge=()=>{const e=L.q[L.i],it=ITEMS[e.id];let ok;
  if(e.k==='build'){const a=L.sel.map(i=>e.tiles[i]).join(' ');ok=[it[e.f],...(e.f==='fy'?it.alt:it.altNl)].some(x=>low(x).join(' ')===a)}
  else{ok=L.sel===e.id;document.querySelectorAll('.opt').forEach(b=>{b.disabled=true;if(b.dataset.opt===e.id)b.classList.add('good');else if(b.dataset.opt===L.sel)b.classList.add('bad')})}
  document.querySelectorAll('.tile').forEach(b=>b.disabled=true);
  if(!e.again)mark(e.id,ok);
  if(!ok){if(!e.again)L.miss++;L.q.push({...e,again:1,...(e.opts?{opts:shuffle(e.opts)}:{tiles:shuffle(e.tiles)})})}
  L.state='done';const f=$('#foot');f.classList.add(ok?'ok':'no');
  $('#msg').innerHTML=`<strong>${ok?['Goed!','Hiel goed!','Moai!'][L.i%3]:'Nog niet goed'}</strong>${ok&&e.k!=='hear'?'':`<span lang="fy"><b>${esc(it.fy)}</b></span> betekent “${esc(it.nl)}”`}`;
  $('#go').textContent='Verder';$('#go').disabled=false;
  if(e.k==='pick'||e.k==='build'&&e.f==='fy'||!ok)speak(e.id)};
const next=()=>{L.i++;L.sel=null;if(L.i>=L.q.length)return finish();window.scrollTo(0,0);drawEx(true)};
const finish=()=>{const gain=(L.practice?10:15)+(L.miss?0:5),was=level(),st0=streak();
  P.xp+=gain;if(P.last!==day()){P.streak=st0+1;P.last=day()}
  const fresh=!L.practice&&!did(L.u,L.l);if(!L.practice)P.done[lkey(L.u,L.l)]=(P.done[lkey(L.u,L.l)]||0)+1;
  const graded=L.q.filter(e=>e.id&&e.k!=='new'&&!e.again).length;
  const city=fresh&&unitDone(L.u)?COURSE[L.u]:null,up=level()>was,miss=L.miss;L=null;view='route';save();
  app.innerHTML=`<main class="res"><div class="wrap">${BIRD}<h1>${city?`${city.city} gehad!`:'Tige goed!'}</h1><p>${city?(unitDone(10)&&COURSE.every((_,u)=>unitDone(u))?'Je hebt de hele tocht uitgereden.':`Je kent nu ${city.lessons.flat().length} woorden en zinnen over ${city.title.toLowerCase()}.`):up?`Je bent nu level ${level()}.`:miss?'De zinnen die fout gingen, komen terug bij Oefenen.':'Alles in één keer goed, dat levert 5 extra punten op.'}</p>
  <div class="nums"><div><b>+${gain}</b>punten</div><div><b>${Math.round(100*(graded-miss)/graded)}%</b>in één keer goed</div><div><b>${P.streak}</b>${P.streak===1?'dag':'dagen'} op rij</div></div><button class="btn" data-go="route">Verder</button></div></main>`;window.scrollTo(0,0)};
const pair=b=>{const e=L.q[L.i],v=b.dataset.pair,side=v[0],id=v.slice(1);if(side==='l')speak(id);
  if(!L.sel||L.sel[0]===side){document.querySelectorAll('[data-pair]').forEach(x=>x.setAttribute('aria-pressed',x===b));L.sel=v;return}
  const a=$(`[data-pair="${L.sel}"]`);
  if(L.sel.slice(1)===id){L.got.push(id);[a,b].forEach(x=>{x.classList.add('done');x.disabled=true})}
  else [a,b].forEach(x=>{x.classList.remove('shake');void x.offsetWidth;x.classList.add('shake')});
  [a,b].forEach(x=>x.setAttribute('aria-pressed','false'));L.sel=null;
  if(L.got.length===e.l.length){L.state='done';$('#foot').classList.add('ok');$('#msg').innerHTML='<strong>Goed!</strong>';$('#go').textContent='Verder';$('#go').disabled=false}};

document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go){view=d.go;L=null;render();window.scrollTo(0,0)}
  else if(d.unit)openUnit(+d.unit);
  else if(d.lesson)startLesson(...d.lesson.split(',').map(Number));
  else if(d.practice)startPractice(d.practice);
  else if('share' in d)navigator.share({title:'Frysklingo',text:'Leer Fries met korte lessen',url:location.origin+location.pathname}).catch(()=>{});
  else if('close' in d)sheet.close();
  else if(d.say)speak(d.say);else if(d.slow)speak(d.slow,true);
  else if('quit' in d){sheet.innerHTML='<h2>Les stoppen?</h2><p>De punten van deze les krijg je pas als je hem afmaakt.</p><button class="btn" data-close>Doorgaan</button><button class="btn alt" data-leave>Stoppen</button>';sheet.showModal()}
  else if('leave' in d){sheet.close();player.pause();L=null;render()}
  else if(d.opt&&!L.state){L.sel=d.opt;document.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#go').disabled=false}
  else if(d.tile){L.sel.push(+d.tile);drawTiles()}
  else if(d.untile){L.sel=L.sel.filter(i=>i!==+d.untile);drawTiles()}
  else if(d.pair)pair(b);
  else if(b.id==='go')L.state==='done'||L.q[L.i].k==='new'?next():judge()});
sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});

if(!window.claude&&'serviceWorker' in navigator&&document.querySelector('link[rel=manifest]')){
  // nieuwe versie: meteen tonen, maar nooit midden in een les
  const sw=navigator.serviceWorker;let fresh=false;const had=!!sw.controller;
  const swap=()=>{if(fresh&&!L&&!sheet.open)location.reload()};
  sw.addEventListener('controllerchange',()=>{if(had){fresh=true;swap()}});
  document.addEventListener('click',()=>setTimeout(swap,0));
  sw.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
}
const boot=d=>{if(d?.L){L=d.L;view=d.view||'route'}render()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({L,view}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
}
