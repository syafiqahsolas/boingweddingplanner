const KEY='boing-wedding-planner-v7';
const ST={
  t:{l:'Not Started',bg:'#E0DCF5',fg:'#453AC4'},
  a:{l:'In Progress',bg:'#D6E7FB',fg:'#2F7BE0'},
  d:{l:'Done',bg:'#DCF0E3',fg:'#2E8B57'}
};
const VST={
  Researching:{bg:'#E0DCF5',fg:'#453AC4'},
  Booked:{bg:'#D6E7FB',fg:'#2F7BE0'},
  Confirmed:{bg:'#FBEFC7',fg:'#B8860B'},
  Paid:{bg:'#DCF0E3',fg:'#2E8B57'}
};
const AST={
  Ordered:{bg:'#E0DCF5',fg:'#453AC4'},
  Fitting:{bg:'#D6E7FB',fg:'#2F7BE0'},
  Ready:{bg:'#FBEFC7',fg:'#B8860B'},
  Returned:{bg:'#DCF0E3',fg:'#2E8B57'}
};
const IST={
  Unpaid:{bg:'#FBE5E3',fg:'#C2453B'},
  'Deposit Paid':{bg:'#D6E7FB',fg:'#2F7BE0'},
  'Paid in Full':{bg:'#DCF0E3',fg:'#2E8B57'},
  Overdue:{bg:'#FBEFC7',fg:'#B8860B'}
};
const STAGES=['Prep','Nikah','Tea Ceremony','Reception','Post-Wedding','General'];

function tk(cat,n,owner,pic,notes,s,planned,actual,due){
  return {cat,n,owner,pic,notes,s,planned:planned||0,actual:actual||0,due:due||''};
}
function mkSimple(cat,d,a,t){
  const r=[];let i=0;
  for(let k=0;k<d;k++)r.push(tk(cat,'Task '+(++i),'','','','d',0,0));
  for(let k=0;k<a;k++)r.push(tk(cat,'Task '+(++i),'','','','a',0,0));
  for(let k=0;k<t;k++)r.push(tk(cat,'Task '+(++i),'','','','t',0,0));
  return r;
}
function pe(name,role){return {name,role};}
function ph(pax){return {n:'Add your guest names — edit or remove this placeholder',pax:pax,c:true,table:''};}

const DEFAULT={
  wedding:{date:'2025-10-18',theme:'Deep Rose, Peony Blush & Songket Gold',venues:'Masjid Sultan & Grand Pavilion',halal:'100% Halal Banquet'},
  modules:[
    {id:'prep',name:'Preparation, Medical & Documents',scope:'HIV & blood tests, PAID/JPN registrations, setup',venue:'Clinics, govt offices & PAID counters',date:'',time:'',planned:1750,items:[],notes:'',
      picList:[pe('Couple',''),pe('Best Man','')],
      tasks:[
        tk('Medical Screening','Pre-Marital HIV Screening Test (Bride & Groom)','Both','','Klinik Kesihatan / Govt Hospital (Valid 6 months)','t',100,100),
        tk('Medical Screening','Thalassemia & Blood Grouping Panel','Both','','Approved Pathology Lab / Clinic','t',300,300),
        tk('Medical Screening','General Pre-Marital Physical Health Screening','Both','','Registered Panel Clinic / GP','t',400,400),
        tk('Pre-Marriage Course','Kursus Pra-Perkahwinan (MBKP 2-Day Islamic Course)','Both','','JAWI / JAIS Approved Center Certificate','t',240,240),
        tk('Legal & Religious','Online SPPIM / State Marriage Application','Groom','','Pejabat Agama Islam Daerah (PAID) Online Submission','t',50,50),
        tk('Legal & Religious','Permission to Marry Outside District (Kebenaran)','Groom','','PAID Official Consent Endorsement','t',50,50),
        tk('Legal & Religious',"Bride's District PAID Application & Wali Consent",'Bride','',"Pejabat Agama Islam Daerah (Bride's District)",'t',50,50),
        tk('Legal & Civil','JPN Identity & Single Status Verification (NRIC Check)','Both','','Jabatan Pendaftaran Negara (JPN) Civil Status','t',40,40),
        tk('Legal & Religious','Wali Nasab Documentation & Verification Interview','Bride','',"Bride's Father (Wali) & Pejabat Agama",'t',50,50),
        tk('Legal & Religious','Appoint & Verify 2 Adult Muslim Male Witnesses','Both','','Witness NRICs registered with Jurunikah','t',0,0),
        tk('Legal & Religious','Tok Kadi / Solemnizer Booking Confirmation','Both','','Masjid Sultan / Official Registry clearance','t',150,150),
        tk('Legal Documentation','Certified True Copies (CTC) Dossier (3 Complete Sets)','Both','','Commissioner for Oaths stamped folder','t',120,120),
        tk('Initial Planning Setup','Establish Master Wedding Budget & Halal Venue Capacity Check','Both','','Halal banquet venue & 200 pax capacity check','t',0,0),
        tk('Initial Planning Setup','Additional preparation item (edit details as needed)','Both','','Initial budget allocation item','t',200,200),
      ],guest:null},
    {id:'nikah',name:'Nikah Solemnization',scope:'Akad nikah, mas kahwin, 16 hantaran trays, halal jamuan',venue:'Masjid Sultan Solemnization Hall',date:'2025-10-18',time:'',planned:18350,notes:'',
      picList:[pe('Tok Kadi',''),pe("Bride's Wali",'')],
      items:[{n:'Mas kahwin, hantaran trays & halal jamuan',amt:11750}],
      tasks:mkSimple('General',2,7,1),
      guest:{max:200,list:[ph(80)]}},
    {id:'tea',name:'Chinese Tea Ceremony',scope:'Elder tea ceremony, Qun Gua, tea set, safe bag',venue:'Grand Pavilion Heritage Suite',date:'2025-10-18',time:'',planned:6838,notes:'',
      picList:[pe('Dai Kam Jie',''),pe('Tea Master','')],
      items:[{n:'Qun gua, tea set & ceremony setup',amt:3919}],
      tasks:mkSimple('General',5,5,0),
      guest:{max:200,list:[ph(50)]}},
    {id:'reception',name:'Grand Reception Banquet',scope:'Ballroom, 100% Halal banquet (200 pax), pelamin, emcees',venue:'Grand Pavilion Grand Ballroom',date:'2025-10-18',time:'',planned:76000,notes:'',
      picList:[pe('Floor Manager',''),pe('Catering PIC','')],
      items:[{n:'Ballroom, halal banquet & pelamin',amt:37250}],
      tasks:mkSimple('General',0,19,1),
      guest:{max:200,list:[ph(200)]}},
    {id:'post',name:'Post-Wedding & Handovers',scope:'Attire dry clean/returns, photo albums, elder hampers',venue:'',date:'',time:'',planned:7950,notes:'',
      picList:[pe('Family Treasurers',''),pe('Couple','')],
      items:[{n:'Dry cleaning, albums & hampers',amt:1250}],
      tasks:mkSimple('General',1,1,6),guest:null},
  ],
  vendors:[
    {name:'Grand Pavilion Catering',category:'Catering',contact:'',status:'Booked'},
    {name:'',category:'Photography & Videography',contact:'',status:'Researching'},
  ],
  attire:[
    {item:'Bride baju pengantin & hantaran set',person:'Bride',status:'Ordered',due:''},
    {item:'Groom baju Melayu / sampin',person:'Groom',status:'Ordered',due:''},
    {item:'Qun Gua (tea ceremony outfit)',person:'Bride',status:'Ordered',due:''},
  ],
  invoices:[
    {ref:'INV-001',vendor:'Grand Pavilion Catering',stage:'Reception',desc:'100% Halal Banquet Deposit (200 pax cap)',total:15000,paid:5000,deposit:2000,due:'',status:'Deposit Paid',link:'Drive: /Wedding/Invoices'},
    {ref:'INV-002',vendor:'Lumos Wedding Cinema',stage:'Post-Wedding',desc:'Photo & Video Package / Keepsake Albums',total:1800,paid:900,deposit:0,due:'',status:'Deposit Paid',link:''},
  ],
  timeline:[
    {time:'07:30 AM',stage:'Prep',title:'Morning Prep, Medical/Docs Check & Groom Readiness',pic:'Couple & Best Man',notes:'Verify NRIC, documents & calm transit buffer'},
    {time:'09:30 AM',stage:'Nikah',title:'Akad Nikah Solemnization & Mas Kahwin / Hantaran',pic:"Tok Kadi & Bride's Wali",notes:'Followed by close family jamuan'},
    {time:'12:00 PM',stage:'Tea Ceremony',title:'Chinese Tea Ceremony (Jing Cha) & Elder Blessings',pic:'Dai Kam Jie & Tea Master',notes:'Safe lockbox ready for lai see & gifts'},
    {time:'06:30 PM',stage:'Reception',title:'Grand Reception Banquet (100% Halal, 200 Pax Max)',pic:'Floor Manager & Catering PIC',notes:'Pelamin, emcees, dietary tables & berkat'},
    {time:'10:30 PM',stage:'Post-Wedding',title:'Wrap-Up, Safe Handover & Next-Day Returns',pic:'Family Treasurers',notes:'Reconcile gifts & track rental returns'},
  ]
};

const NAVLABEL={
  overview:'Dashboard',
  prep:'Preparation',
  nikah:'Nikah',
  tea:'Chinese Tea',
  reception:'Reception',
  post:'Post-Wedding',
  timeline:'Run-of-Show',
  invoices:'Invoices',
  team:'Team',
  vendors:'Vendors',
  attire:'Attire'
};

let state, canSave=true;
let rushMode=false;
let currentTab='overview';
let vendorFilter='All';
let attireFilter='All';
let invoiceFilter='All';

function clone(o){return JSON.parse(JSON.stringify(o));}

function normalizeState(raw){
  const base=clone(DEFAULT);
  if(!raw||typeof raw!=='object') return base;
  const merged={
    wedding:Object.assign({},base.wedding,raw.wedding||{}),
    modules:Array.isArray(raw.modules)&&raw.modules.length?raw.modules:base.modules,
    vendors:Array.isArray(raw.vendors)?raw.vendors:base.vendors,
    attire:Array.isArray(raw.attire)?raw.attire:base.attire,
    invoices:Array.isArray(raw.invoices)?raw.invoices:[],
    timeline:Array.isArray(raw.timeline)?raw.timeline:base.timeline,
  };
  merged.modules.forEach(m=>{
    if(!Array.isArray(m.items))m.items=[];
    if(!Array.isArray(m.tasks))m.tasks=[];
    if(!Array.isArray(m.picList))m.picList=[];
    if(typeof m.notes!=='string')m.notes='';
    if(m.guest&&!Array.isArray(m.guest.list))m.guest.list=[];
  });
  return merged;
}

try{
  const r=localStorage.getItem(KEY);
  state=normalizeState(r?JSON.parse(r):DEFAULT);
}catch(e){
  state=normalizeState(DEFAULT);
  canSave=false;
}

function save(){
  if(!canSave)return;
  try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}
}

function fmt(n){return 'RM '+Number(n||0).toLocaleString();}
function mod(id){return state.modules.find(m=>m.id===id);}
function itemsTotal(m){return m.items.reduce((s,it)=>s+(+it.amt||0),0);}
function tasksActual(m){return m.tasks.reduce((s,t)=>s+(+t.actual||0),0);}
function moduleActual(m){return itemsTotal(m)+tasksActual(m);}
function modPct(m){return m.planned?Math.round(moduleActual(m)/m.planned*1000)/10:0;}
function confirmedCount(g){return g.list.reduce((s,e)=>s+(e.c?(+e.pax||0):0),0);}
function picSummary(m){return m.picList.map(p=>p.name).filter(Boolean).join(' & ');}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');}
function today(){const d=new Date();d.setHours(0,0,0,0);return d;}
function weddingDate(){return new Date((state.wedding.date||'2025-10-18')+'T00:00:00');}
function fmtDate(iso){if(!iso)return '';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:d.toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});}

function refreshHeader(){
  document.getElementById('hdr-sub').textContent=`${fmtDate(state.wedding.date)} · ${state.wedding.venues} · ${state.wedding.halal}`;
  renderStageStrip();
}

function renderStageStrip(){
  const strip=document.getElementById('stage-strip');
  if(!strip)return;
  const items=[{id:'overview',label:'Dashboard'},...state.modules.map(m=>({id:m.id,label:m.name.split(',')[0]}))];
  strip.innerHTML=items.map(it=>`<button class="stage-chip ${currentTab===it.id?'active':''}" onclick="show('${it.id}')">${esc(it.label)}</button>`).join('');
}

const navEl=document.getElementById('nav');
function toggleNav(){navEl.classList.toggle('open');document.getElementById('navoverlay').classList.toggle('show');}
function closeNav(){navEl.classList.remove('open');document.getElementById('navoverlay').classList.remove('show');}

function buildNav(){
  navEl.innerHTML='';
  const addSection=(lbl)=>{const d=document.createElement('div');d.className='nav-section-lbl';d.textContent=lbl;navEl.appendChild(d);};
  const addBtn=(id,badgeText)=>{
    const b=document.createElement('button');
    b.dataset.id=id;
    b.innerHTML=`<span>${NAVLABEL[id]}</span>${badgeText!=null?`<span class="nav-badge">${badgeText}</span>`:''}`;
    b.onclick=()=>show(id);
    navEl.appendChild(b);
  };
  addSection('Overview');
  addBtn('overview');
  addSection('Event Stages');
  state.modules.forEach(m=>{
    const t=m.tasks.length,d=m.tasks.filter(x=>x.s==='d').length,p=t?Math.round(d/t*100):0;
    addBtn(m.id,p+'%');
  });
  addSection('Planning & Records');
  addBtn('timeline',state.timeline.length);
  addBtn('invoices',state.invoices.length);
  addBtn('team');
  addBtn('vendors',state.vendors.length);
  addBtn('attire',state.attire.length);
}

function updateBottomNav(){
  document.querySelectorAll('#bottom-nav button').forEach(b=>{
    const k=b.dataset.bnav;
    const isActive=(k===currentTab)||(k==='more'&&['timeline','team','vendors','attire'].includes(currentTab));
    b.classList.toggle('active',isActive);
  });
}

function setActive(id){
  currentTab=id;
  [...navEl.querySelectorAll('button')].forEach(b=>b.classList.toggle('active',b.dataset.id===id));
  renderStageStrip();
  updateBottomNav();
}

function show(id){
  setActive(id);
  closeNav();
  closeSheet();
  const main=document.getElementById('main');
  if(id==='overview') main.innerHTML=renderOverview();
  else if(id==='timeline') main.innerHTML=renderTimeline();
  else if(id==='invoices') main.innerHTML=renderInvoices();
  else if(id==='team') main.innerHTML=renderTeam();
  else if(id==='vendors') main.innerHTML=renderVendors();
  else if(id==='attire') main.innerHTML=renderAttire();
  else main.innerHTML=renderModule(mod(id));
}

function toggleRush(){
  rushMode=!rushMode;
  const btn=document.getElementById('rush-btn');
  if(btn){
    btn.classList.toggle('active',rushMode);
    btn.setAttribute('aria-pressed',String(rushMode));
  }
  show(currentTab);
}

function cycleTheme(){
  const cur=document.documentElement.getAttribute('data-theme')||'auto';
  const next=cur==='auto'?'light':cur==='light'?'dark':'auto';
  if(next==='auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme',next);
  const btn=document.getElementById('theme-btn');
  if(btn) btn.title='Theme: '+next.toUpperCase()+' (click to cycle)';
}

function openSheet(mode){
  const sheet=document.getElementById('sheet');
  const backdrop=document.getElementById('sheet-backdrop');
  const title=document.getElementById('sheet-title');
  const body=document.getElementById('sheet-body');
  if(mode==='events'){
    title.textContent='Jump to Event Stage';
    body.innerHTML='<div class="sheet-list">'+state.modules.map(m=>{
      const t=m.tasks.length,d=m.tasks.filter(x=>x.s==='d').length,p=t?Math.round(d/t*100):0;
      return `<button class="sheet-item" onclick="show('${m.id}')"><span>${esc(m.name)}</span><span>${p}%</span></button>`;
    }).join('')+'</div>';
  }else{
    title.textContent='More Planner Sections';
    body.innerHTML='<div class="sheet-list">'+['timeline','team','vendors','attire','invoices'].map(id=>
      `<button class="sheet-item" onclick="show('${id}')"><span>${NAVLABEL[id]}</span><span>→</span></button>`
    ).join('')+'</div>';
  }
  sheet.classList.add('open');
  backdrop.classList.add('show');
}

function closeSheet(){
  document.getElementById('sheet')?.classList.remove('open');
  document.getElementById('sheet-backdrop')?.classList.remove('show');
}

function exportJson(){
  const payload=JSON.stringify(state,null,2);
  const blob=new Blob([payload],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=`boing-wedding-planner-${state.wedding.date||'backup'}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function triggerImportJson(){
  document.getElementById('json-file-input')?.click();
}

function handleImportFile(ev){
  const file=ev.target.files&&ev.target.files[0];
  ev.target.value='';
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(String(reader.result||''));
      state=normalizeState(parsed);
      save();
      refreshHeader();
      buildNav();
      show(currentTab);
      alert('Backup restored successfully.');
    }catch(err){
      alert('Could not read JSON backup file.');
    }
  };
  reader.readAsText(file);
}

function resetBlankSlate(){
  if(!confirm('Reset all task statuses to Not Started (0%) and zero out budgets, items, invoices, and guest counts for a clean slate?'))return;
  state.modules.forEach(m=>{
    m.planned=0;
    m.items=[];
    m.tasks.forEach(t=>{t.s='t';t.planned=0;t.actual=0;t.due='';});
    if(m.guest){m.guest.list=[];}
  });
  state.invoices=[];
  save();
  refreshHeader();
  buildNav();
  show(currentTab);
}

function rushBannerHtml(){
  if(!rushMode)return '';
  return `<div class="rush-banner"><span>⚡ Rush Mode active — showing open/incomplete items only</span><button class="sec-btn" onclick="toggleRush()">Show All</button></div>`;
}

function renderOverview(){
  let tot=0,done=0,planned=0,actual=0,gconf=0;
  state.modules.forEach(m=>{
    m.tasks.forEach(t=>{tot++;if(t.s==='d')done++;});
    planned+=(+m.planned||0);
    actual+=moduleActual(m);
    if(m.guest){gconf+=confirmedCount(m.guest);}
  });
  const pct=tot?Math.round(done/tot*1000)/10:0;
  const diffDays=Math.ceil((weddingDate()-new Date())/86400000);
  const heroText=diffDays>=0?`${diffDays} days to go`:`${-diffDays} days since the big day 🎉`;
  const budgetPct=planned?Math.round(actual/planned*100):0;
  const watch=state.modules.filter(m=>modPct(m)>=90);
  const banner=watch.length?`<div class="banner">⚠ Nearing or over budget: ${watch.map(m=>esc(m.name.split(',')[0])).join(', ')}</div>`:'';
  const budgetLines=state.modules.map(m=>`<div class="lineitem" onclick="show('${m.id}')"><span>${esc(m.name.split(',')[0])}</span><b>${fmt(moduleActual(m))}</b></div>`).join('');
  const cards=state.modules.map(m=>{
    const t=m.tasks.length,d=m.tasks.filter(x=>x.s==='d').length,p=t?Math.round(d/t*100):0;
    const dotcls=p===100?'done':p>0?'active':'';
    return `<div class="mcard" onclick="show('${m.id}')"><div class="dotb ${dotcls}">${p===100?'✓':''}</div><div class="body"><div class="top"><span class="ttl">${esc(m.name)}</span><span>${p}%</span></div><div class="pic">${esc(picSummary(m))}${m.venue?' · '+esc(m.venue):''}</div><div class="bar"><i style="width:${p}%"></i></div></div></div>`;
  }).join('');

  return `${rushBannerHtml()}
  <div class="hero">
    <div><b>${heroText}</b><span>Until the wedding at ${esc(state.wedding.venues)}</span></div>
    <div class="hero-actions">
      <button class="sec-btn" onclick="exportJson()">⬇ Export JSON</button>
      <button class="sec-btn" onclick="triggerImportJson()">⬆ Import JSON</button>
      <button class="sec-btn danger" onclick="resetBlankSlate()">↺ Blank Slate</button>
    </div>
  </div>
  ${banner}
  <h2>Wedding details</h2>
  <div class="fields" style="max-width:540px;">
    <div class="field"><label>Wedding date</label><input type="date" value="${esc(state.wedding.date)}" oninput="updWedding('date',this.value)"></div>
    <div class="field"><label>Theme &amp; color</label><input type="text" value="${esc(state.wedding.theme)}" oninput="updWedding('theme',this.value)"></div>
    <div class="field"><label>Venues (summary)</label><input type="text" value="${esc(state.wedding.venues)}" oninput="updWedding('venues',this.value)"></div>
    <div class="field"><label>Catering note</label><input type="text" value="${esc(state.wedding.halal)}" oninput="updWedding('halal',this.value)"></div>
  </div>
  <div class="stats" style="margin-top:20px;">
    <div class="stat"><b>${pct}%</b><span>Overall progress (${done}/${tot})</span></div>
    <div class="stat"><b>${gconf}</b><span>Guests confirmed</span></div>
    <div class="stat"><b>${fmt(actual)}</b><span>Actual spend</span></div>
    <div class="stat"><b>${fmt(planned-actual)}</b><span>Remaining budget</span></div>
  </div>
  <h2>Budget overview</h2>
  <div class="derived" style="margin-top:0">${fmt(actual)} of ${fmt(planned)} planned (${budgetPct}%)</div>
  <div class="bar"><i style="width:${Math.min(budgetPct,100)}%"></i></div>
  ${budgetLines}
  <h2>Wedding timeline</h2>${cards}
  <p class="derived">Manual tracking only (no payment triggers). Use Export JSON for backups or print/export to PDF anytime.</p>`;
}

function updWedding(f,v){
  state.wedding[f]=v;
  save();
  refreshHeader();
  if(f==='date'&&currentTab==='overview')show('overview');
}

function renderTeam(){
  return `<p class="scope">Everyone involved, grouped by event stage.</p>`+state.modules.map(m=>
    `<h2>${esc(m.name)}</h2><div id="piclist-${m.id}">${picRows(m.id,m)}</div><button class="addbtn" onclick="addPic('${m.id}')">+ Add person to ${esc(m.name.split(',')[0])}</button>`
  ).join('');
}

function categories(m){const seen=[];m.tasks.forEach(t=>{if(!seen.includes(t.cat))seen.push(t.cat);});return seen;}

function statusSelect(mid,i,s){
  const o=Object.keys(ST).map(k=>`<option value="${k}" ${k===s?'selected':''}>${ST[k].l}</option>`).join('');
  return `<select class="pill-select" style="background:${ST[s].bg};color:${ST[s].fg}" onchange="updTask('${mid}',${i},'s',this.value);this.style.background=ST[this.value].bg;this.style.color=ST[this.value].fg;">${o}</select>`;
}

function taskCard(mid,t,i){
  const rem=(+t.planned||0)-(+t.actual||0);
  const overdue=t.due && t.s!=='d' && new Date(t.due)<today();
  return `<div class="tcard">
    <div class="r1">${statusSelect(mid,i,t.s)}<input type="text" value="${esc(t.n)}" oninput="updTask('${mid}',${i},'n',this.value)"><button class="x" onclick="delTask('${mid}',${i})" aria-label="Delete task">×</button></div>
    <div class="r2">
      <div class="mf"><label>Owner</label><input type="text" value="${esc(t.owner)}" oninput="updTask('${mid}',${i},'owner',this.value)"></div>
      <div class="mf"><label>PIC</label><input type="text" value="${esc(t.pic)}" placeholder="Person in charge" oninput="updTask('${mid}',${i},'pic',this.value)"></div>
      <div class="mf2"><label>Notes</label><input type="text" value="${esc(t.notes)}" oninput="updTask('${mid}',${i},'notes',this.value)"></div>
    </div>
    <div class="r3">
      <div class="moneyf"><span>Planned RM</span><input type="number" value="${t.planned}" oninput="updTask('${mid}',${i},'planned',this.value)"></div>
      <div class="moneyf"><span>Actual RM</span><input type="number" value="${t.actual}" oninput="updTask('${mid}',${i},'actual',this.value)"></div>
      <div class="duef ${overdue?'overdue':''}">${overdue?'Overdue':'Due'} <input type="date" value="${esc(t.due||'')}" oninput="updTask('${mid}',${i},'due',this.value)"></div>
      <span class="rem" id="rem-${mid}-${i}">Rem ${fmt(rem)}</span>
    </div>
  </div>`;
}

function renderTasks(m){
  return categories(m).map(cat=>{
    const indexed=m.tasks.map((t,i)=>({t,i})).filter(x=>x.t.cat===cat);
    const visible=rushMode?indexed.filter(x=>x.t.s!=='d'):indexed;
    const rows=visible.map(x=>taskCard(m.id,x.t,x.i)).join('') || (rushMode?'<p class="derived">No open tasks left in this category.</p>':'');
    return `<div class="catgroup"><div class="cathead"><input type="text" value="${esc(cat)}" oninput="renameCat('${m.id}','${esc(cat)}',this.value)"></div>${rows}
    <button class="addbtn" onclick="addTask('${m.id}','${esc(cat)}')">+ Add task to ${esc(cat)}</button></div>`;
  }).join('')+`<button class="addbtn" onclick="addCategory('${m.id}')">+ Add category</button>`;
}

function itemRows(mid,m){
  return m.items.map((it,i)=>`<div class="entryrow"><input type="text" value="${esc(it.n)}" oninput="updItem('${mid}',${i},'n',this.value)" style="flex:1"><div class="moneyf"><span>RM</span><input type="number" value="${it.amt}" oninput="updItem('${mid}',${i},'amt',this.value)" style="width:76px"></div><button class="x" onclick="delItem('${mid}',${i})" aria-label="Delete item">×</button></div>`).join('');
}

function picRows(mid,m){
  return m.picList.map((p,i)=>`<div class="entryrow"><input type="text" class="narrow" value="${esc(p.name)}" placeholder="Name" oninput="updPic('${mid}',${i},'name',this.value)"><input type="text" value="${esc(p.role)}" placeholder="Role / contact" oninput="updPic('${mid}',${i},'role',this.value)"><button class="x" onclick="delPic('${mid}',${i})" aria-label="Remove person">×</button></div>`).join('');
}

function guestRows(mid,g){
  return g.list.map((e,i)=>`<div class="entryrow"><input type="checkbox" class="check" ${e.c?'checked':''} onchange="updGuestEntry('${mid}',${i},'c',this.checked)"><input type="text" value="${esc(e.n)}" oninput="updGuestEntry('${mid}',${i},'n',this.value)"><input type="number" value="${e.pax}" oninput="updGuestEntry('${mid}',${i},'pax',this.value)" title="Pax"><input type="number" class="tbl" value="${esc(e.table||'')}" placeholder="Table" oninput="updGuestEntry('${mid}',${i},'table',this.value)"><button class="x" onclick="delGuestEntry('${mid}',${i})" aria-label="Remove guest">×</button></div>`).join('');
}

function guestSection(m){
  const mid=m.id,g=m.guest;
  return `<h2>Guest list</h2>
  <div class="field" style="max-width:140px;margin-bottom:6px;"><label>Max cap</label><input type="number" value="${g.max}" oninput="updGuestMax('${mid}',this.value)"></div>
  <div id="glist-${mid}">${guestRows(mid,g)}</div>
  <button class="addbtn" onclick="addGuestEntry('${mid}')">+ Add guest</button>
  <div class="derived" id="gsum-${mid}">${m.venue?esc(m.venue)+' · ':''}${confirmedCount(g)}/${g.max} confirmed · table # is optional seating</div>`;
}

function renderModule(m){
  const idx=state.modules.findIndex(x=>x.id===m.id);
  const prevId=idx>0?state.modules[idx-1].id:'overview';
  const nextId=idx<state.modules.length-1?state.modules[idx+1].id:'timeline';
  const t=m.tasks.length,d=m.tasks.filter(x=>x.s==='d').length,p=t?Math.round(d/t*100):0;
  const actual=moduleActual(m),rem=m.planned-actual,pct=modPct(m);
  const status=pct>=90?'low':pct>=60?'mid':'good';
  return `<div class="top-nav-bar">
    <button class="backbtn" onclick="show('overview')">← Dashboard</button>
    <div class="stage-step-btns">
      <button class="sec-btn" onclick="show('${prevId}')">← Prev</button>
      <button class="sec-btn" onclick="show('${nextId}')">Next →</button>
    </div>
  </div>
  ${rushBannerHtml()}
  <h2>${esc(m.name)}</h2>
  <p class="scope">${esc(m.scope)}</p>
  <div class="bar"><i style="width:${p}%"></i></div>
  <div class="derived">${d} done · ${m.tasks.filter(x=>x.s==='a').length} in progress · ${m.tasks.filter(x=>x.s==='t').length} not started (${p}%)</div>
  <h2>Event details</h2>
  <div class="fields" style="max-width:460px;">
    <div class="field"><label>Venue</label><input type="text" value="${esc(m.venue)}" oninput="updDetail('${m.id}','venue',this.value)"></div>
    <div class="field"><label>Date</label><input type="date" value="${esc(m.date)}" oninput="updDetail('${m.id}','date',this.value)"></div>
  </div>
  <div class="field" style="max-width:220px;margin-top:8px;"><label>Time</label><input type="text" placeholder="e.g. 10:00 AM" value="${esc(m.time)}" oninput="updDetail('${m.id}','time',this.value)"></div>
  <h2>PIC list</h2>
  <div id="piclist-${m.id}">${picRows(m.id,m)}</div>
  <button class="addbtn" onclick="addPic('${m.id}')">+ Add person</button>
  <h2>Notes</h2>
  <textarea class="notesarea" placeholder="Freeform notes, theme/colour details, catering notes..." oninput="updDetail('${m.id}','notes',this.value)">${esc(m.notes)}</textarea>
  <h2>Tasks by category</h2>
  <div id="tasks-${m.id}">${renderTasks(m)}</div>
  <h2>Other budget items</h2>
  <div id="itemlist-${m.id}">${itemRows(m.id,m)}</div>
  <button class="addbtn" onclick="addItem('${m.id}')">+ Add item</button>
  <div class="fields" style="max-width:240px;margin-top:10px;"><div class="field"><label>Planned total (RM)</label><input type="number" value="${m.planned}" oninput="updPlanned('${m.id}',this.value)"></div></div>
  <div class="derived" id="bd-${m.id}">Actual ${fmt(actual)} · Remaining ${fmt(rem)} · ${pct}% spent</div>
  <span class="tag ${status}" id="tag-${m.id}">${status==='low'?'Watch':status==='mid'?'On track':'Healthy'}</span>
  ${m.guest?guestSection(m):''}`;
}

function renderTimeline(){
  const rows=state.timeline.map((row,i)=>`<div class="tcard">
    <div class="r1">
      <input type="text" class="narrow" value="${esc(row.time)}" placeholder="Time" oninput="updTimeline(${i},'time',this.value)" style="font-weight:700;">
      <select class="pill-select" style="background:var(--soft);color:var(--primary-dk)" onchange="updTimeline(${i},'stage',this.value)">
        ${STAGES.map(s=>`<option value="${s}" ${s===row.stage?'selected':''}>${s}</option>`).join('')}
      </select>
      <input type="text" value="${esc(row.title)}" placeholder="Run-of-show block" oninput="updTimeline(${i},'title',this.value)" style="flex:1;font-weight:600;">
      <button class="x" onclick="delTimeline(${i})" aria-label="Delete timeline row">×</button>
    </div>
    <div class="r2">
      <div class="mf"><label>PIC / Team</label><input type="text" value="${esc(row.pic)}" placeholder="PIC" oninput="updTimeline(${i},'pic',this.value)"></div>
      <div class="mf2"><label>Notes / Buffer</label><input type="text" value="${esc(row.notes)}" placeholder="Timing or handover note" oninput="updTimeline(${i},'notes',this.value)"></div>
    </div>
  </div>`).join('');
  return `<button class="backbtn" onclick="show('overview')">← Dashboard</button>
  <h2>Day-of run-of-show timeline</h2>
  <p class="scope">Schedule blocks across Prep, Nikah, Tea Ceremony, Reception, and Post-Wedding.</p>
  <div id="timelinelist">${rows}</div>
  <button class="addbtn" onclick="addTimeline()">+ Add time block</button>`;
}

function renderInvoices(){
  const totalInv=state.invoices.reduce((s,x)=>s+(+x.total||0),0);
  const totalPaid=state.invoices.reduce((s,x)=>s+(+x.paid||0),0);
  const totalDep=state.invoices.reduce((s,x)=>s+(+x.deposit||0),0);
  const balDue=totalInv-totalPaid;
  const statuses=['All','Unpaid','Deposit Paid','Paid in Full','Overdue'];
  const chips=statuses.map(st=>`<button class="fchip ${invoiceFilter===st?'active':''}" onclick="setInvoiceFilter('${st}')">${st}</button>`).join('');
  const filtered=state.invoices.map((inv,i)=>({inv,i})).filter(x=>invoiceFilter==='All'||x.inv.status===invoiceFilter);

  const rows=filtered.map(({inv,i})=>{
    const st=IST[inv.status]||IST.Unpaid;
    const rem=(+inv.total||0)-(+inv.paid||0);
    const opts=Object.keys(IST).map(k=>`<option value="${k}" ${k===inv.status?'selected':''}>${k}</option>`).join('');
    const stageOpts=STAGES.map(s=>`<option value="${s}" ${s===inv.stage?'selected':''}>${s}</option>`).join('');
    return `<div class="tcard">
      <div class="r1">
        <input type="text" class="narrow" value="${esc(inv.ref)}" placeholder="INV #" oninput="updInvoice(${i},'ref',this.value)" style="font-weight:700;">
        <input type="text" value="${esc(inv.vendor)}" placeholder="Vendor name" oninput="updInvoice(${i},'vendor',this.value)" style="flex:1;font-weight:600;">
        <select class="pill-select" style="background:var(--soft);color:var(--ink)" onchange="updInvoice(${i},'stage',this.value)">${stageOpts}</select>
        <select class="pill-select" style="background:${st.bg};color:${st.fg}" onchange="updInvoice(${i},'status',this.value);show('invoices');">${opts}</select>
        <button class="x" onclick="delInvoice(${i})" aria-label="Delete invoice">×</button>
      </div>
      <div class="r2">
        <div class="mf2"><label>Description</label><input type="text" value="${esc(inv.desc)}" placeholder="Deposit, balance, catering, decor..." oninput="updInvoice(${i},'desc',this.value)"></div>
        <div class="mf"><label>Due date</label><input type="date" value="${esc(inv.due||'')}" oninput="updInvoice(${i},'due',this.value)"></div>
      </div>
      <div class="r3">
        <div class="moneyf"><span>Total RM</span><input type="number" value="${inv.total}" oninput="updInvoice(${i},'total',this.value)"></div>
        <div class="moneyf"><span>Paid RM</span><input type="number" value="${inv.paid}" oninput="updInvoice(${i},'paid',this.value)"></div>
        <div class="moneyf"><span>Security Dep RM</span><input type="number" value="${inv.deposit||0}" oninput="updInvoice(${i},'deposit',this.value)"></div>
        <span class="rem" id="inv-rem-${i}">Due ${fmt(rem)}</span>
      </div>
      <div class="inv-meta">
        <input type="text" value="${esc(inv.link||'')}" placeholder="Drive folder / receipt note (manual log only)" oninput="updInvoice(${i},'link',this.value)">
      </div>
    </div>`;
  }).join('') || '<p class="derived">No invoices match this filter.</p>';

  return `<button class="backbtn" onclick="show('overview')">← Dashboard</button>
  <h2>Invoices, receipts &amp; security deposits</h2>
  <p class="scope">Manual record of received invoices, paid amounts, balance due, and refundable security deposits (no payment triggers).</p>
  <div class="stats">
    <div class="stat"><b>${fmt(totalInv)}</b><span>Total invoiced</span></div>
    <div class="stat"><b>${fmt(totalPaid)}</b><span>Total logged paid</span></div>
    <div class="stat"><b>${fmt(balDue)}</b><span>Balance due</span></div>
    <div class="stat"><b>${fmt(totalDep)}</b><span>Security deposits</span></div>
  </div>
  <div class="filter-row">${chips}</div>
  <div id="invoicelist">${rows}</div>
  <button class="addbtn" onclick="addInvoice()">+ Add invoice / receipt</button>`;
}

function vendorRow(v,i){
  const st=VST[v.status]||VST.Researching;
  const opts=Object.keys(VST).map(k=>`<option value="${k}" ${k===v.status?'selected':''}>${k}</option>`).join('');
  return `<div class="entryrow"><input type="text" class="narrow" value="${esc(v.name)}" placeholder="Vendor name" oninput="updVendor(${i},'name',this.value)"><input type="text" value="${esc(v.category)}" placeholder="Category" oninput="updVendor(${i},'category',this.value)"><input type="text" value="${esc(v.contact)}" placeholder="Contact" oninput="updVendor(${i},'contact',this.value)"><select class="pill-select" style="background:${st.bg};color:${st.fg}" onchange="updVendor(${i},'status',this.value);this.style.background=VST[this.value].bg;this.style.color=VST[this.value].fg;">${opts}</select><button class="x" onclick="delVendor(${i})" aria-label="Delete vendor">×</button></div>`;
}

function renderVendors(){
  const statuses=['All',...Object.keys(VST)];
  const chips=statuses.map(s=>`<button class="fchip ${vendorFilter===s?'active':''}" onclick="vendorFilter='${s}';show('vendors');">${s}</button>`).join('');
  const list=state.vendors.map((v,i)=>({v,i})).filter(x=>vendorFilter==='All'||x.v.status===vendorFilter).map(x=>vendorRow(x.v,x.i)).join('');
  return `<p class="scope">Vendors across the whole wedding — not tied to one event.</p><div class="filter-row">${chips}</div><div id="vendorlist">${list}</div><button class="addbtn" onclick="addVendor()">+ Add vendor</button>`;
}

function attireRow(a,i){
  const st=AST[a.status]||AST.Ordered;
  const opts=Object.keys(AST).map(k=>`<option value="${k}" ${k===a.status?'selected':''}>${k}</option>`).join('');
  return `<div class="entryrow"><input type="text" value="${esc(a.item)}" placeholder="Item" oninput="updAttire(${i},'item',this.value)"><input type="text" class="narrow" value="${esc(a.person)}" placeholder="For" oninput="updAttire(${i},'person',this.value)"><select class="pill-select" style="background:${st.bg};color:${st.fg}" onchange="updAttire(${i},'status',this.value);this.style.background=AST[this.value].bg;this.style.color=AST[this.value].fg;">${opts}</select><input type="date" value="${esc(a.due||'')}" oninput="updAttire(${i},'due',this.value)"><button class="x" onclick="delAttire(${i})" aria-label="Delete attire item">×</button></div>`;
}

function renderAttire(){
  const statuses=['All',...Object.keys(AST)];
  const chips=statuses.map(s=>`<button class="fchip ${attireFilter===s?'active':''}" onclick="attireFilter='${s}';show('attire');">${s}</button>`).join('');
  const list=state.attire.map((a,i)=>({a,i})).filter(x=>attireFilter==='All'||x.a.status===attireFilter).map(x=>attireRow(x.a,x.i)).join('');
  return `<p class="scope">Outfits, fittings, dry-cleaning &amp; returns.</p><div class="filter-row">${chips}</div><div id="attirelist">${list}</div><button class="addbtn" onclick="addAttire()">+ Add item</button>`;
}

function updTask(mid,i,f,v){
  const m=mod(mid);
  m.tasks[i][f]=(f==='planned'||f==='actual')?(+v||0):v;
  save();
  buildNav();
  if(f==='planned'||f==='actual'){
    const t=m.tasks[i],rem=(+t.planned||0)-(+t.actual||0);
    const el=document.getElementById(`rem-${mid}-${i}`);
    if(el) el.textContent='Rem '+fmt(rem);
    refreshBudget(mid);
  }
  if(f==='s'||f==='due'){show(mid);}
}
function delTask(mid,i){mod(mid).tasks.splice(i,1);save();buildNav();show(mid);}
function addTask(mid,cat){mod(mid).tasks.push(tk(cat,'New task','','','','t',0,0));save();buildNav();show(mid);}
function addCategory(mid){mod(mid).tasks.push(tk('New Category','New task','','','','t',0,0));save();show(mid);}
function renameCat(mid,oldCat,newVal){const m=mod(mid);m.tasks.forEach(t=>{if(t.cat===oldCat)t.cat=newVal;});save();}

function addPic(mid){mod(mid).picList.push({name:'',role:''});save();show(mid);}
function delPic(mid,i){mod(mid).picList.splice(i,1);save();show(mid);}
function updPic(mid,i,f,v){mod(mid).picList[i][f]=v;save();}
function updDetail(mid,f,v){mod(mid)[f]=v;save();}

function updPlanned(mid,v){mod(mid).planned=+v||0;save();refreshBudget(mid);}
function addItem(mid){mod(mid).items.push({n:'New item',amt:0});save();show(mid);}
function delItem(mid,i){mod(mid).items.splice(i,1);save();show(mid);}
function updItem(mid,i,f,v){mod(mid).items[i][f]=f==='amt'?(+v||0):v;save();refreshBudget(mid);}
function refreshBudget(mid){
  const m=mod(mid);
  const actual=moduleActual(m),rem=m.planned-actual,pct=modPct(m);
  const status=pct>=90?'low':pct>=60?'mid':'good';
  const bd=document.getElementById('bd-'+mid); if(bd) bd.textContent=`Actual ${fmt(actual)} · Remaining ${fmt(rem)} · ${pct}% spent`;
  const tag=document.getElementById('tag-'+mid); if(tag){tag.className='tag '+status;tag.textContent=status==='low'?'Watch':status==='mid'?'On track':'Healthy';}
}

function addGuestEntry(mid){mod(mid).guest.list.push({n:'New guest',pax:1,c:false,table:''});save();show(mid);}
function delGuestEntry(mid,i){mod(mid).guest.list.splice(i,1);save();show(mid);}
function updGuestEntry(mid,i,f,v){const g=mod(mid).guest;g.list[i][f]=f==='pax'?(+v||0):v;save();refreshGuest(mid);}
function updGuestMax(mid,v){mod(mid).guest.max=+v||0;save();refreshGuest(mid);}
function refreshGuest(mid){
  const m=mod(mid),g=m.guest;
  const sum=document.getElementById('gsum-'+mid);
  if(sum) sum.textContent=`${m.venue?esc(m.venue)+' · ':''}${confirmedCount(g)}/${g.max} confirmed · table # is optional seating`;
}

function addTimeline(){state.timeline.push({time:'',stage:'Reception',title:'',pic:'',notes:''});save();buildNav();show('timeline');}
function delTimeline(i){state.timeline.splice(i,1);save();buildNav();show('timeline');}
function updTimeline(i,f,v){state.timeline[i][f]=v;save();}

function setInvoiceFilter(st){invoiceFilter=st;show('invoices');}
function addInvoice(){state.invoices.push({ref:'',vendor:'',stage:'Reception',desc:'',total:0,paid:0,deposit:0,due:'',status:'Unpaid',link:''});save();buildNav();show('invoices');}
function delInvoice(i){state.invoices.splice(i,1);save();buildNav();show('invoices');}
function updInvoice(i,f,v){
  const inv=state.invoices[i];
  inv[f]=(f==='total'||f==='paid'||f==='deposit')?(+v||0):v;
  save();
  if(f==='total'||f==='paid'){
    const el=document.getElementById('inv-rem-'+i);
    if(el) el.textContent='Due '+fmt((+inv.total||0)-(+inv.paid||0));
  }
}

function addVendor(){state.vendors.push({name:'',category:'',contact:'',status:'Researching'});save();buildNav();show('vendors');}
function delVendor(i){state.vendors.splice(i,1);save();buildNav();show('vendors');}
function updVendor(i,f,v){state.vendors[i][f]=v;save();}

function addAttire(){state.attire.push({item:'',person:'',status:'Ordered',due:''});save();buildNav();show('attire');}
function delAttire(i){state.attire.splice(i,1);save();buildNav();show('attire');}
function updAttire(i,f,v){state.attire[i][f]=v;save();}

refreshHeader();
buildNav();
show('overview');
