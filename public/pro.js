/* Calcolatore — fondazione professionale (v2.4.0).
   Progetti, backup JSON, report A4 e pannello Info.
   Tutto resta sul dispositivo: nessun account, nessun server,
   nessuna raccolta dati. Lo stato di un progetto è una fotografia
   delle chiavi locali degli strumenti + dei campi con id, così la
   riapertura ripristina esattamente Geometria/Cantiere, Scale,
   Calcoli statici, Unità, Valute e Studio di funzione. */
(function(){
'use strict';
const STORE_KEY='calcolatore-progetti-v1';
const PENDING_KEY='calcolatore-progetti-pending-dom';
const SCHEMA='calcolatore-progetti';
const STORAGE_KEYS=[
  'convertitore-mode','convertitore-units-tool','convertitore-unita',
  'convertitore-geo','convertitore-scale','convertitore-cur',
  'convertitore-cur-pairs','convertitore-calc','convertitore-expl',
  'convertitore-unit-favorites','convertitore-unit-history'
];
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const lang=()=>{try{return (typeof LANG!=='undefined'&&LANG==='en')||localStorage.getItem('convertitore-lang')==='en'?'en':'it';}catch(e){return document.documentElement.lang==='en'?'en':'it';}};
const T={
 it:{project:'Progetto',noProject:'Nessun progetto attivo',projects:'Progetti',info:'Info',report:'Report A4',
  saved:'Salvato su questo dispositivo',autosave:'Salvataggio automatico sul dispositivo',
  title:'Progetti e commesse',intro:'Ogni progetto conserva lo stato degli strumenti e resta solo su questo dispositivo. Nessun account, nessun server.',
  newName:'Nome del nuovo progetto',newPlaceholder:'Es. Rilievo lotto, Commessa casa Bianchi…',create:'Crea da stato attuale',
  saveNow:'Salva ora',export:'Esporta backup JSON',import:'Importa backup',close:'Chiudi',
  empty:'Nessun progetto salvato. Crea il primo dallo stato attuale degli strumenti.',
  open:'Apri',rename:'Rinomina',duplicate:'Duplica',del:'Elimina',active:'Attivo',copySuffix:' (copia)',
  updated:'Aggiornato',created:'Creato',confirmDelete:n=>'Eliminare definitivamente il progetto “'+n+'”?',
  createdMsg:'Progetto creato e attivo.',openedMsg:'Progetto riaperto.',savedMsg:'Progetto salvato.',
  renamedMsg:'Nome aggiornato.',duplicatedMsg:'Progetto duplicato.',deletedMsg:'Progetto eliminato.',
  exportedMsg:'Backup JSON esportato.',importedMsg:n=>n===1?'Backup importato: progetto ripristinato.':'Backup importato: '+n+' progetti aggiunti, il primo è stato ripristinato.',
  invalidFile:'File non valido: non è un backup progetti di Calcolatore. Nessun dato è stato modificato.',
  tooLarge:'File troppo grande (massimo 5 MB). Nessun dato è stato modificato.',
  noActive:'Crea o apri un progetto per salvare lo stato.',
  backupNote:'Il backup JSON contiene nomi e dati dei progetti: conservalo come un documento di lavoro.',
  reportTitle:'Report di calcolo',reportTool:'Strumento',reportInputs:'Dati inseriti',reportResults:'Risultati',
  reportMethod:'Formule e ipotesi',reportNotes:'Note',reportLimits:'Limiti e avvertenze',
  reportNotePlaceholder:'Note per il report (facoltative): luogo, riferimento, sopralluogo…',
  print:'Stampa / Salva PDF',date:'Data',version:'Versione',author:'Autore',
  noResult:'Nessun risultato valido da riportare: controlla i dati inseriti.',
  disclaimer:'Risultati da verificare a cura del professionista prima di qualsiasi uso operativo. Questo report non sostituisce il calcolo firmato né le verifiche previste dalla normativa applicabile.',
  geoLimits:'Coordinate locali in metri (X Est, Y Nord, Z quota): non è un sistema catastale o GPS e non include conversioni di datum. Poligoni: punti in ordine lungo il contorno; auto-intersezioni rilevate e segnalate. Scavo: pianta rettangolare, fondo piano, scarpa uniforme; rigonfiamento e compattazione esclusi. Materiali: quantità geometriche; malta, tagli e fughe sono coperti solo dallo sfrido scelto.',
  infoTitle:'Info, metodo e fiducia',
  infoIntro:'Calcolatore è uno strumento professionale locale per geometra e ingegneria civile: unità e valute, geometria e rilievo, scale di disegno, studio di funzione e calcoli statici.',
  methodTitle:'Metodo e riferimenti',privacyTitle:'Dati e privacy',changelogTitle:'Novità recenti',
  privacy:'Progetti, misure e preferenze restano nella memoria locale di questo dispositivo. Nessun account, nessun server, nessuna raccolta dati. I tassi di cambio sono l’unica funzione che usa la rete, quando aggiorni le valute.',
  methods:[
   ['Cantiere e rilievo','Azimut topografico dal Nord in senso orario, atan2(ΔX, ΔY); area da coordinate con formula di Gauss (shoelace); volume di scavo con formula del prismatoide h/6·(A fondo + A bocca + 4·A metà).'],
   ['Geometria e pendenze','Formule geometriche elementari dichiarate in ogni strumento; pendenza percentuale riferita alla distanza orizzontale.'],
   ['Scale di disegno','Relazione diretta tra misura sul foglio e misura reale, con unità esplicite; “Sta nel foglio?” confronta ingombro, margini e cartiglio con i formati A4–A0.'],
   ['Calcoli statici','Travi elastiche con reazioni e diagrammi N–V–M; verifiche acciaio secondo EN 1993-1-1 per i profili e le ipotesi dichiarati in sezione. Azioni SLU/SLE da inserire già combinate.'],
   ['Studio di funzione','Analisi numerica nell’intervallo visualizzato: zeri, estremi e discontinuità sono stime, non dimostrazioni simboliche.']],
  changelog:[
   ['2.4.3','Classe della sezione EC3 automatica calcolata da c/t e f_yk (ε = √(235/f_yk), Tab. 5.2 EN 1993-1-1) invece delle classi fisse S355: con S235/S275 non è più troppo severa, con acciai più resistenti non è più ottimistica. La classe usata è mostrata nei risultati.'],
   ['2.4.2','Audit bug completo: azioni subito dopo l’avvio non più annullate dal ripristino progetto, caso SLE conservato, dati geometrici incoerenti e valori enormi segnalati, scale standard complete (1:125, 1:150, 1:250…), αLT corretto per i profili, parsing numerico più rigoroso.'],
   ['2.4.1','Correzione: scrivendo subito dopo l’apertura (es. importo in Valute) la cifra non torna più al valore salvato del progetto.'],
   ['2.4.0','Fondazione professionale: progetti/commesse sul dispositivo, backup JSON, report A4 per Geometria e Cantiere, pannello Info e metodo.'],
   ['2.3.3','Prestazioni: avvio e cambio sezione più rapidi, dati illustrativi caricati in idle.'],
   ['2.3.2','Lunghezza, Area, Volume e Angolo nel lato Geometria; layout PC a due colonne.'],
   ['2.3.0','Geometria e pendenze integrate in Unità, Liquid Glass, esempi diversi per persona.']],
  localOnly:'Solo su questo dispositivo',tools:'Strumenti inclusi nel progetto',
  toolsList:'Geometria e Cantiere · Scale · Calcoli statici · Unità · Valute · Studio di funzione'},
 en:{project:'Project',noProject:'No active project',projects:'Projects',info:'Info',report:'A4 report',
  saved:'Saved on this device',autosave:'Automatic saving on this device',
  title:'Projects and jobs',intro:'Each project keeps the state of the tools and stays only on this device. No account, no server.',
  newName:'New project name',newPlaceholder:'E.g. Plot survey, Bianchi house job…',create:'Create from current state',
  saveNow:'Save now',export:'Export JSON backup',import:'Import backup',close:'Close',
  empty:'No saved projects yet. Create the first one from the current tool state.',
  open:'Open',rename:'Rename',duplicate:'Duplicate',del:'Delete',active:'Active',copySuffix:' (copy)',
  updated:'Updated',created:'Created',confirmDelete:n=>'Permanently delete project “'+n+'”?',
  createdMsg:'Project created and active.',openedMsg:'Project reopened.',savedMsg:'Project saved.',
  renamedMsg:'Name updated.',duplicatedMsg:'Project duplicated.',deletedMsg:'Project deleted.',
  exportedMsg:'JSON backup exported.',importedMsg:n=>n===1?'Backup imported: project restored.':'Backup imported: '+n+' projects added, the first one was restored.',
  invalidFile:'Invalid file: this is not a Calcolatore project backup. Nothing was changed.',
  tooLarge:'File too large (5 MB maximum). Nothing was changed.',
  noActive:'Create or open a project to save the state.',
  backupNote:'The JSON backup contains project names and data: keep it like a work document.',
  reportTitle:'Calculation report',reportTool:'Tool',reportInputs:'Input data',reportResults:'Results',
  reportMethod:'Formulas and assumptions',reportNotes:'Notes',reportLimits:'Limits and warnings',
  reportNotePlaceholder:'Report notes (optional): place, reference, site visit…',
  print:'Print / Save PDF',date:'Date',version:'Version',author:'Author',
  noResult:'No valid result to report: check the input data.',
  disclaimer:'Results must be checked by the professional before any operational use. This report does not replace a signed calculation or the checks required by applicable regulations.',
  geoLimits:'Local coordinates in metres (X East, Y North, Z elevation): not a cadastral or GPS system, no datum conversions. Polygons: points in boundary order; self-intersections are detected and flagged. Excavation: rectangular plan, flat bottom, uniform side slope; bulking and compaction excluded. Materials: geometric quantities; mortar, cuts and grout are covered only by the chosen waste allowance.',
  infoTitle:'Info, method and trust',
  infoIntro:'Calcolatore is a local professional tool for surveying and civil engineering: units and currencies, geometry and survey, drawing scales, function study and structural calculations.',
  methodTitle:'Method and references',privacyTitle:'Data and privacy',changelogTitle:'Recent changes',
  privacy:'Projects, measurements and preferences stay in this device’s local storage. No account, no server, no data collection. Exchange rates are the only network feature, when you refresh currencies.',
  methods:[
   ['Site & survey','Topographic azimuth clockwise from North, atan2(ΔX, ΔY); coordinate area by the Gauss (shoelace) formula; excavation volume by the prismoidal formula h/6·(bottom + mouth + 4·mid-depth area).'],
   ['Geometry and slopes','Elementary geometric formulas stated in each tool; percentage slope referred to horizontal distance.'],
   ['Drawing scales','Direct relation between drawing and real measurements, with explicit units; “Fits the sheet?” compares size, margins and title block with A4–A0 formats.'],
   ['Structural calculations','Elastic beams with reactions and N–V–M diagrams; steel checks to EN 1993-1-1 for the profiles and assumptions stated in the section. ULS/SLS actions must be entered already combined.'],
   ['Function study','Numerical analysis over the displayed interval: roots, extrema and discontinuities are estimates, not symbolic proofs.']],
  changelog:[
   ['2.4.3','Automatic EC3 section class computed from c/t and f_yk (ε = √(235/f_yk), EN 1993-1-1 Table 5.2) instead of fixed S355 classes. The class used is shown in the results.'],
   ['2.4.2','Full bug audit: actions right after opening are no longer undone by project restore, SLS case preserved, inconsistent geometry data and huge values flagged, complete standard scales (1:125, 1:150, 1:250…), corrected αLT for profiles, stricter numeric parsing.'],
   ['2.4.1','Fix: typing right after opening the app (e.g. the currency amount) no longer reverts to the saved project value.'],
   ['2.4.0','Professional foundation: on-device projects/jobs, JSON backup, A4 report for Geometry and Site, Info and method panel.'],
   ['2.3.3','Performance: faster start and section switching, illustrative data loaded in idle.'],
   ['2.3.2','Length, Area, Volume and Angle on the Geometry side; two-column desktop layout.'],
   ['2.3.0','Geometry and slopes integrated into Units, Liquid Glass, different starting examples per person.']],
  localOnly:'Only on this device',tools:'Tools included in the project',
  toolsList:'Geometry & Site · Scales · Structural calculations · Units · Currencies · Function study'}
};
const t=()=>T[lang()];
const nowISO=()=>new Date().toISOString();
const uid=()=> 'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
const fmtDateTime=iso=>{try{return new Date(iso).toLocaleString(lang()==='en'?'en-GB':'it-IT',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});}catch(e){return iso||'';}};

let store={schema:SCHEMA,version:1,activeId:null,projects:[]};
let restoring=false, autosaveTimer=null, lastReportHTML='';

function loadStore(){
  try{
    const raw=JSON.parse(localStorage.getItem(STORE_KEY)||'null');
    if(raw&&raw.schema===SCHEMA&&Array.isArray(raw.projects)){
      store={schema:SCHEMA,version:1,activeId:raw.activeId||null,
        projects:raw.projects.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&p.state&&typeof p.state==='object')};
      if(!store.projects.some(p=>p.id===store.activeId)) store.activeId=null;
    }
  }catch(e){}
}
function saveStore(){
  try{localStorage.setItem(STORE_KEY,JSON.stringify(store));return true;}catch(e){return false;}
}
const activeProject=()=>store.projects.find(p=>p.id===store.activeId)||null;

function captureState(){
  /* Allinea le chiavi locali con gli oggetti in memoria, se caricati. */
  try{if(typeof S!=='undefined')localStorage.setItem('convertitore-unita',JSON.stringify(S));}catch(e){}
  try{if(typeof GEO!=='undefined')localStorage.setItem('convertitore-geo',JSON.stringify(GEO));}catch(e){}
  try{if(typeof SCS!=='undefined')localStorage.setItem('convertitore-scale',JSON.stringify(SCS));}catch(e){}
  try{if(typeof C!=='undefined')localStorage.setItem('convertitore-cur',JSON.stringify(C));}catch(e){}
  const storage={};
  STORAGE_KEYS.forEach(k=>{try{const v=localStorage.getItem(k);if(v!==null)storage[k]=v;}catch(e){}});
  const dom={};
  $$('main input[id],main select[id],main textarea[id]').forEach(el=>{
    if(el.id.startsWith('pro-')||['q','cflt','sp-input'].includes(el.id)||el.type==='file')return;
    dom[el.id]=el.type==='checkbox'?!!el.checked:String(el.value==null?'':el.value);
  });
  const extra={};
  try{if(typeof STATIC_CASE_DATA!=='undefined'&&typeof ACTIVE_STATIC_CASE!=='undefined'){
    if(typeof captureStaticActionCase==='function')STATIC_CASE_DATA[ACTIVE_STATIC_CASE]=captureStaticActionCase();
    extra.staticCase=ACTIVE_STATIC_CASE;
    extra.staticCases=JSON.parse(JSON.stringify(STATIC_CASE_DATA));
  }}catch(e){}
  try{if(typeof GSTATE!=='undefined')extra.graph={fn:GSTATE.fn,min:GSTATE.min,max:GSTATE.max,pan:GSTATE.pan||0,scale:GSTATE.scale||1};}catch(e){}
  return {storage,dom,extra,capturedAt:nowISO(),appVersion:typeof APP_VERSION!=='undefined'?APP_VERSION:''};
}
function sanitizeState(state){
  if(!state||typeof state!=='object')return null;
  const storage={};
  if(state.storage&&typeof state.storage==='object'){
    STORAGE_KEYS.forEach(k=>{const v=state.storage[k];if(typeof v==='string'&&v.length<=300000)storage[k]=v;});
  }
  const dom={};
  if(state.dom&&typeof state.dom==='object'){
    Object.keys(state.dom).slice(0,400).forEach(k=>{
      const v=state.dom[k];
      if(/^[A-Za-z][A-Za-z0-9_-]{0,80}$/.test(k)&&(typeof v==='boolean'||(typeof v==='string'&&v.length<=30000)))dom[k]=v;
    });
  }
  let extra={};
  if(state.extra&&typeof state.extra==='object'){
    try{const s=JSON.stringify(state.extra);if(s.length<=300000)extra=JSON.parse(s);}catch(e){}
  }
  return {storage,dom,extra,capturedAt:typeof state.capturedAt==='string'?state.capturedAt:nowISO(),
          appVersion:typeof state.appVersion==='string'?state.appVersion.slice(0,30):''};
}
function applyState(state){
  const clean=sanitizeState(state); if(!clean)return false;
  restoring=true;
  STORAGE_KEYS.forEach(k=>{try{
    if(Object.prototype.hasOwnProperty.call(clean.storage,k))localStorage.setItem(k,clean.storage[k]);
    else localStorage.removeItem(k);
  }catch(e){}});
  try{sessionStorage.setItem(PENDING_KEY,JSON.stringify({dom:clean.dom,extra:clean.extra}));}catch(e){
    try{localStorage.setItem(PENDING_KEY,JSON.stringify({dom:clean.dom,extra:clean.extra}));}catch(_){}
  }
  saveStore();
  location.reload();
  return true;
}
function applyPendingDom(){
  let pending=null;
  const active=activeProject();
  if(active&&active.state)pending={dom:active.state.dom||{},extra:active.state.extra||{}};
  let explicit=null;
  try{explicit=JSON.parse(sessionStorage.getItem(PENDING_KEY)||'null');sessionStorage.removeItem(PENDING_KEY);}catch(e){}
  if(!explicit){try{explicit=JSON.parse(localStorage.getItem(PENDING_KEY)||'null');localStorage.removeItem(PENDING_KEY);}catch(e){}}
  if(explicit&&explicit.dom)pending=explicit;
  else if(new URLSearchParams(location.search).has('m'))pending=null; /* link condiviso: vince sul progetto attivo */
  if(!pending||!pending.dom)return;
  /* v2.4.1: la seconda applicazione (quando la Statica è pronta, anche
     secondi dopo l'avvio) non deve mai riscrivere un campo che l'utente
     ha già toccato o in cui sta scrivendo: la cifra digitata in Valute
     tornava al valore salvato del progetto. Gli eventi sintetici del
     ripristino stesso non contano come modifiche dell'utente. */
  const dirty=new Set(); let applying=false;
  const markDirty=e=>{if(!applying&&e.target&&e.target.id)dirty.add(e.target.id);};
  document.addEventListener('input',markDirty,true);
  document.addEventListener('change',markDirty,true);
  /* Anche le azioni solo-click (swap, chip, esempi, segmenti) cambiano
     stato senza eventi input: un click in una sezione protegge tutti i
     suoi campi dalla seconda applicazione. I tab di navigazione no:
     cambiare sezione non deve bloccare il ripristino dell'altra. */
  document.addEventListener('click',e=>{
    if(applying||!e.target.closest)return;
    if(e.target.closest('#tabs,#pro-backdrop,.lang,#theme'))return;
    const sec=e.target.closest('section[id^="mode-"]');
    const root=sec||document.querySelector('main');
    if(root)root.querySelectorAll('input[id],select[id],textarea[id]').forEach(el=>dirty.add(el.id));
  },true);
  const apply=()=>{
    applying=true;
    Object.keys(pending.dom).forEach(id=>{
      const el=document.getElementById(id); if(!el||id.startsWith('pro-'))return;
      if(dirty.has(id)||document.activeElement===el)return;
      const v=pending.dom[id];
      if(el.type==='checkbox')el.checked=!!v; else if('value' in el)el.value=String(v);
    });
    /* Ricalcola le sezioni che leggono i campi DOM (statica, grafico, scale). */
    ['st-length','g-fn','g-xmin','g-xmax','sv','ca'].forEach(id=>{
      const el=document.getElementById(id);
      if(el&&!dirty.has(id)){el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
    });
    applying=false;
    const extra=pending.extra||{};
    const touched=prefix=>[...dirty].some(id=>id.startsWith(prefix));
    try{if(extra.graph&&!touched('g-')&&typeof GSTATE!=='undefined'){Object.assign(GSTATE,extra.graph);
      if(typeof drawGraph==='function')drawGraph(true);}}catch(e){}
    try{if(extra.staticCases&&!touched('st-')&&typeof STATIC_CASE_DATA!=='undefined'){
      STATIC_CASE_DATA.ULS=extra.staticCases.ULS||null;
      STATIC_CASE_DATA.SLE=extra.staticCases.SLE||null;
      if(extra.staticCase&&typeof ACTIVE_STATIC_CASE!=='undefined'&&extra.staticCase!==ACTIVE_STATIC_CASE&&typeof switchStaticCase==='function')
        switchStaticCase(extra.staticCase,true);
      else if(typeof calculateStatic==='function')calculateStatic();
    }}catch(e){}
  };
  requestAnimationFrame(apply);
  /* Statica/grafico si caricano in idle: riapplica una volta quando
     i loro script sono pronti, senza mai bloccare l'avvio. */
  let tries=0;
  const iv=setInterval(()=>{
    tries++;
    const ready=(typeof calculateStatic==='function')||tries>20;
    if(ready){clearInterval(iv);apply();}
  },250);
}
function autosaveActive(){
  if(restoring)return;
  const p=activeProject(); if(!p)return;
  p.state=captureState(); p.updatedAt=nowISO();
  if(saveStore())renderBar();
}
function scheduleAutosave(){
  if(restoring||!activeProject())return;
  clearTimeout(autosaveTimer);
  autosaveTimer=setTimeout(autosaveActive,600);
}

function status(msg,isError){
  const el=$('#pro-status'); if(el){el.textContent=msg||'';el.classList.toggle('pro-error',!!isError);}
  if(msg&&typeof showToast==='function')showToast(msg);
}
function renderBar(){
  const p=activeProject(), name=$('#pro-active-name'), meta=$('#pro-active-meta');
  if(name)name.textContent=p?p.name:t().noProject;
  if(meta)meta.textContent=p?(t().autosave+' · '+fmtDateTime(p.updatedAt)):t().localOnly;
  const pb=$('#pro-projects-label'), ib=$('#pro-info-label');
  if(pb)pb.textContent=t().projects; if(ib)ib.textContent=t().info;
  const pl=$('#pro-project-label'); if(pl)pl.textContent=t().project;
}
function renderProjects(){
  const list=$('#pro-list'); if(!list)return;
  $('#pro-title').textContent=t().title;
  $('#pro-intro').textContent=t().intro;
  $('#pro-new-label').textContent=t().newName;
  $('#pro-new-name').placeholder=t().newPlaceholder;
  $('#pro-create').textContent=t().create;
  $('#pro-save-now').textContent=t().saveNow;
  $('#pro-export').textContent=t().export;
  $('#pro-import-label').textContent=t().import;
  $('#pro-backup-note').textContent=t().backupNote;
  $('#pro-tools-label').textContent=t().tools;
  $('#pro-tools-list').textContent=t().toolsList;
  $$('.pro-close').forEach(b=>b.setAttribute('aria-label',t().close));
  if(!store.projects.length){list.innerHTML='<p class="pro-empty">'+esc(t().empty)+'</p>';return;}
  const sorted=[...store.projects].sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
  list.innerHTML=sorted.map(p=>`
    <article class="pro-card${p.id===store.activeId?' pro-card-active':''}" data-id="${esc(p.id)}">
      <div class="pro-card-head">
        <input class="pro-name" type="text" value="${esc(p.name)}" maxlength="120" aria-label="${esc(t().project)}">
        ${p.id===store.activeId?'<span class="pro-badge">'+esc(t().active)+'</span>':''}
      </div>
      <p class="pro-meta">${esc(t().updated)} ${esc(fmtDateTime(p.updatedAt))} · ${esc(t().created)} ${esc(fmtDateTime(p.createdAt))}</p>
      <div class="pro-actions">
        <button type="button" class="pill pro-open">${esc(t().open)}</button>
        <button type="button" class="pro-btn pro-rename">${esc(t().rename)}</button>
        <button type="button" class="pro-btn pro-duplicate">${esc(t().duplicate)}</button>
        <button type="button" class="pro-btn pro-danger pro-delete">${esc(t().del)}</button>
      </div>
    </article>`).join('');
}
function renderInfo(){
  const host=$('#pro-info-body'); if(!host)return;
  $('#pro-info-title').textContent=t().infoTitle;
  host.innerHTML=`
    <p class="pro-lead">${esc(t().infoIntro)}</p>
    <div class="pro-info-grid">
      <section><h3>${esc(t().version)}</h3><p><strong>${esc(typeof APP_VERSION!=='undefined'?APP_VERSION:'')}</strong></p></section>
      <section><h3>${esc(t().author)}</h3><p>Tommaso Mastrobattista</p></section>
      <section><h3>${esc(t().project)}</h3><p>${esc(activeProject()?activeProject().name:t().noProject)}</p></section>
    </div>
    <h3>${esc(t().methodTitle)}</h3>
    <dl class="pro-methods">${t().methods.map(m=>'<div><dt>'+esc(m[0])+'</dt><dd>'+esc(m[1])+'</dd></div>').join('')}</dl>
    <h3>${esc(t().privacyTitle)}</h3><p>${esc(t().privacy)}</p>
    <p class="pro-disclaimer">${esc(t().disclaimer)}</p>
    <h3>${esc(t().changelogTitle)}</h3>
    <ul class="pro-changelog">${t().changelog.map(c=>'<li><strong>'+esc(c[0])+'</strong> — '+esc(c[1])+'</li>').join('')}</ul>`;
}
function openPanel(id){
  ['pro-projects-panel','pro-info-panel','pro-report-panel'].forEach(x=>{
    const el=document.getElementById(x); if(el)el.hidden=x!==id;
  });
  const bd=$('#pro-backdrop'); if(bd)bd.hidden=!id;
  document.body.classList.toggle('pro-modal-open',!!id);
  if(id==='pro-projects-panel'){renderProjects();const n=$('#pro-new-name');if(n&&window.innerWidth>700)n.focus();}
  if(id==='pro-info-panel')renderInfo();
}
const closePanels=()=>openPanel(null);

function createProject(){
  autosaveActive();
  const input=$('#pro-new-name');
  const base=(input.value||'').trim()||(t().project+' '+(store.projects.length+1));
  const p={id:uid(),name:base.slice(0,120),createdAt:nowISO(),updatedAt:nowISO(),state:captureState()};
  const prevActive=store.activeId;
  store.projects.push(p); store.activeId=p.id;
  if(!saveStore()){store.projects.pop();store.activeId=prevActive;renderBar();renderProjects();status(t().storageFull,true);return;}
  input.value=''; renderBar(); renderProjects(); status(t().createdMsg);
}
function openProject(id){
  const p=store.projects.find(x=>x.id===id); if(!p)return;
  if(id!==store.activeId)autosaveActive();
  store.activeId=id; saveStore(); renderBar();
  status(t().openedMsg);
  applyState(p.state);
}
function exportBackup(){
  autosaveActive();
  const payload={schema:SCHEMA,version:1,exportedAt:nowISO(),
    appVersion:typeof APP_VERSION!=='undefined'?APP_VERSION:'',
    activeId:store.activeId,projects:store.projects};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='calcolatore-progetti-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  status(t().exportedMsg);
}
function validateBackup(data){
  if(!data||data.schema!==SCHEMA||data.version!==1||!Array.isArray(data.projects)||!data.projects.length||data.projects.length>200)return null;
  const projects=[];
  for(const raw of data.projects){
    if(!raw||typeof raw.name!=='string'||!raw.name.trim())return null;
    const state=sanitizeState(raw.state); if(!state)return null;
    projects.push({id:uid(),name:raw.name.trim().slice(0,120),
      createdAt:typeof raw.createdAt==='string'?raw.createdAt:nowISO(),
      updatedAt:typeof raw.updatedAt==='string'?raw.updatedAt:nowISO(),state,
      _oldId:typeof raw.id==='string'?raw.id:null});
  }
  return {projects,activeOldId:typeof data.activeId==='string'?data.activeId:null};
}
async function importBackup(file){
  if(!file)return;
  if(file.size>5*1024*1024){status(t().tooLarge,true);return;}
  let data=null;
  try{data=JSON.parse(await file.text());}catch(e){status(t().invalidFile,true);return;}
  const valid=validateBackup(data);
  if(!valid){status(t().invalidFile,true);return;}
  autosaveActive();
  const imported=valid.projects.map(p=>{const {_oldId,...rest}=p;return rest;});
  const prevActive=store.activeId, prevLen=store.projects.length;
  store.projects.push(...imported);
  const target=valid.projects.find(p=>p._oldId===valid.activeOldId)||valid.projects[0];
  const targetNew=imported[valid.projects.indexOf(target)];
  store.activeId=targetNew.id;
  if(!saveStore()){store.projects.length=prevLen;store.activeId=prevActive;renderBar();renderProjects();status(t().storageFull,true);return;}
  renderBar(); renderProjects();
  status(t().importedMsg(imported.length));
  applyState(targetNew.state);
}

/* --- Report A4: Geometria e Cantiere e rilievo --- */
function geoReportData(){
  const toolBtn=$('#geo-seg button[aria-pressed="true"] strong');
  const chip=$('#geo-chips button[aria-pressed="true"]');
  const tool=[toolBtn?toolBtn.textContent:'',chip?chip.textContent:''].filter(Boolean).join(' · ');
  const inputs=[];
  $$('#geo-fields .field').forEach(f=>{
    const label=f.querySelector('label');
    const field=f.querySelector('input,select,textarea');
    if(!label||!field)return;
    const value=field.tagName==='SELECT'?(field.options[field.selectedIndex]?.textContent||field.value):field.value;
    inputs.push([label.textContent.trim(),String(value)]);
  });
  const unitSel=$('#geo-unit');
  if(unitSel&&!unitSel.closest('.field')?.hidden)
    inputs.unshift([$('#geo-unit-label')?.textContent||'Unità',unitSel.value]);
  const results=$$('#geo-results .geo-result').map(card=>[
    card.querySelector('span')?.textContent.trim()||'',
    (card.querySelector('output')?.textContent.trim()||'')+
      (card.querySelector('small')?.textContent.trim()?' ('+card.querySelector('small').textContent.trim()+')':'')
  ]);
  const error=$('#geo-error')&&!$('#geo-error').hidden?$('#geo-error').textContent.trim():'';
  return {tool,inputs,results,error,
    formula:$('#geo-formula')?.textContent.trim()||'',
    note:$('#geo-note')?.textContent.trim()||''};
}
function buildReport(){
  const d=geoReportData(), p=activeProject();
  const note=($('#pro-report-note')?.value||'').trim();
  const date=new Date().toLocaleDateString(lang()==='en'?'en-GB':'it-IT',{day:'2-digit',month:'long',year:'numeric'});
  const rows=a=>a.length?a.map(r=>'<tr><th>'+esc(r[0])+'</th><td>'+esc(r[1])+'</td></tr>').join('')
                         :'<tr><td colspan="2">—</td></tr>';
  lastReportHTML=`
  <article class="pro-sheet" id="pro-sheet">
    <header class="pro-sheet-head">
      <div><p class="pro-sheet-brand">Calcolatore</p><h1>${esc(t().reportTitle)}</h1></div>
      <div class="pro-sheet-meta">
        <p><strong>${esc(t().project)}:</strong> ${esc(p?p.name:t().noProject)}</p>
        <p><strong>${esc(t().date)}:</strong> ${esc(date)}</p>
        <p><strong>${esc(t().author)}:</strong> Tommaso Mastrobattista</p>
        <p><strong>${esc(t().version)}:</strong> ${esc(typeof APP_VERSION!=='undefined'?APP_VERSION:'')}</p>
      </div>
    </header>
    <section><h2>${esc(t().reportTool)}</h2><p class="pro-sheet-tool">${esc(d.tool||'Geometria')}</p></section>
    <section><h2>${esc(t().reportInputs)}</h2><table>${rows(d.inputs)}</table></section>
    <section><h2>${esc(t().reportResults)}</h2>
      ${d.error||!d.results.length?'<p class="pro-sheet-error">'+esc(d.error||t().noResult)+'</p>':'<table>'+rows(d.results)+'</table>'}
    </section>
    <section><h2>${esc(t().reportMethod)}</h2>
      ${d.formula?'<p><strong>'+esc(d.formula)+'</strong></p>':''}
      ${d.note?'<p>'+esc(d.note)+'</p>':''}
    </section>
    ${note?'<section><h2>'+esc(t().reportNotes)+'</h2><p>'+esc(note).replace(/\n/g,'<br>')+'</p></section>':''}
    <section class="pro-sheet-limits"><h2>${esc(t().reportLimits)}</h2>
      <p>${esc(t().geoLimits)}</p><p><strong>${esc(t().disclaimer)}</strong></p>
    </section>
    <footer>Calcolatore · Tommaso Mastrobattista · ${esc(date)}</footer>
  </article>`;
  const host=$('#pro-report-preview'); if(host)host.innerHTML=lastReportHTML;
  return d;
}
function openReport(){
  $('#pro-report-heading').textContent=t().reportTitle;
  $('#pro-report-note').placeholder=t().reportNotePlaceholder;
  $('#pro-print').textContent=t().print;
  buildReport();
  openPanel('pro-report-panel');
}
function printReport(){
  buildReport();
  document.body.classList.add('pro-printing');
  const done=()=>document.body.classList.remove('pro-printing');
  window.addEventListener('afterprint',done,{once:true});
  setTimeout(done,3000);
  window.print();
}

function init(){
  loadStore();
  renderBar();
  applyPendingDom();
  $('#pro-open-projects')?.addEventListener('click',()=>openPanel('pro-projects-panel'));
  $('#pro-open-info')?.addEventListener('click',()=>openPanel('pro-info-panel'));
  $('#pro-backdrop')?.addEventListener('click',e=>{if(e.target.id==='pro-backdrop')closePanels();});
  $$('.pro-close').forEach(b=>b.addEventListener('click',closePanels));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels();});
  $('#pro-create')?.addEventListener('click',createProject);
  $('#pro-new-name')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();createProject();}});
  $('#pro-save-now')?.addEventListener('click',()=>{
    if(!activeProject()){status(t().noActive,true);return;}
    autosaveActive(); renderProjects(); status(t().savedMsg);
  });
  $('#pro-export')?.addEventListener('click',exportBackup);
  $('#pro-import-file')?.addEventListener('change',e=>{
    const f=e.target.files&&e.target.files[0];
    importBackup(f).finally(()=>{e.target.value='';});
  });
  $('#pro-list')?.addEventListener('click',e=>{
    const card=e.target.closest('.pro-card'); if(!card)return;
    const id=card.dataset.id, p=store.projects.find(x=>x.id===id); if(!p)return;
    if(e.target.closest('.pro-open'))openProject(id);
    else if(e.target.closest('.pro-rename')){
      const name=card.querySelector('.pro-name').value.trim();
      if(!name)return;
      const oldName=p.name;p.name=name.slice(0,120); p.updatedAt=nowISO(); if(!saveStore()){p.name=oldName;renderBar();renderProjects();status(t().storageFull,true);return;}
      renderBar(); renderProjects(); status(t().renamedMsg);
    }else if(e.target.closest('.pro-duplicate')){
      if(id===store.activeId)autosaveActive();
      const copy=JSON.parse(JSON.stringify(p));
      copy.id=uid(); copy.name=(p.name+t().copySuffix).slice(0,120);
      copy.createdAt=nowISO(); copy.updatedAt=nowISO();
      store.projects.push(copy); if(!saveStore()){store.projects.pop();renderProjects();status(t().storageFull,true);return;} renderProjects(); status(t().duplicatedMsg);
    }else if(e.target.closest('.pro-delete')){
      if(!confirm(t().confirmDelete(p.name)))return;
      const prevProjects=store.projects, prevActive=store.activeId;
      store.projects=store.projects.filter(x=>x.id!==id);
      if(store.activeId===id)store.activeId=null;
      if(!saveStore()){store.projects=prevProjects;store.activeId=prevActive;renderBar();renderProjects();status(t().storageFull,true);return;}
      renderBar(); renderProjects(); status(t().deletedMsg);
    }
  });
  $('#geo-report')?.addEventListener('click',openReport);
  $('#pro-report-note')?.addEventListener('input',buildReport);
  $('#pro-print')?.addEventListener('click',printReport);
  /* Autosalvataggio del progetto attivo a ogni modifica degli strumenti. */
  document.addEventListener('input',e=>{if(!e.target.closest('#pro-backdrop'))scheduleAutosave();},true);
  document.addEventListener('change',e=>{if(!e.target.closest('#pro-backdrop'))scheduleAutosave();},true);
  document.addEventListener('click',e=>{
    if(e.target.closest('#tabs,#units-seg,#geo-seg,.geo-chips,#sseg'))scheduleAutosave();
    if(e.target.closest('.lang'))setTimeout(()=>{renderBar();
      if(!$('#pro-projects-panel').hidden)renderProjects();
      if(!$('#pro-info-panel').hidden)renderInfo();
      const rb=$('#geo-report'); if(rb)rb.textContent=t().report;
    },50);
  },true);
  const rb=$('#geo-report'); if(rb)rb.textContent=t().report;
  window.addEventListener('beforeunload',()=>{if(activeProject()&&!restoring)autosaveActive();});
}
window.CalcolatorePro={captureState,buildReport,
  getStore:()=>JSON.parse(JSON.stringify(store)),
  openProjects:()=>openPanel('pro-projects-panel'),
  openInfo:()=>openPanel('pro-info-panel'),openReport};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
else init();
})();
