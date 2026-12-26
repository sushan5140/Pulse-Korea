'use strict';
// PULSE 04: shared accessibility, resilient navigation and session context.
// Deliberately additive: the original route renderers and signature interactions remain.
let p04Entered=false,p04Contexts={},p04DialogReturn={},p04FocusPending=null;
try{p04Contexts=JSON.parse(sessionStorage.getItem('pulse_04_context')||'{}')||{}}catch{}
function p04Remember(){
 if(!p04Entered)return;
 const x={query:state.query,region:state.region,focus:state.focus,selected:state.selected};
 switch(state.page){
 case 'home':Object.assign(x,{domain:p02HomeDomain});break;
 case 'university':Object.assign(x,{top:r2Top,detail:r2Detail,sort:r2Sort,more:r2More,saved:r2SavedOnly,diff:r2DiffOnly});break;
 case 'faculty':Object.assign(x,{mode:r3Mode,tab:r3Tab,institution:r3InstitutionFilter,sort:r3Sort,more:r3More,saved:r3SavedOnly,topic:p02AtlasTopic,group:p02AtlasGroup});break;
 case 'company':Object.assign(x,{archive:r4ArchiveTab,dossier:r4DossierTab,sector:r4Sector,companyRegion:r4Region,companyQuery:r4Query,more:r4More});break;
 case 'parallax':Object.assign(x,{lens:state.lens,split:r5Split,marketA:r5MarketA,marketB:r5MarketB,company:state.company});break;
 case 'lab':Object.assign(x,{doc:state.doc,tab:r6Tab,query:r6Query,topic:r6Topic,links:r6LinkTab,source:r6SourceByDoc});break;
 case 'dna':Object.assign(x,{mode:r7Mode,layer:r7Selected,chapter:r7Chapter,company:state.company});break;
 default:return;
 }
 p04Contexts[state.page]=x;
 try{sessionStorage.setItem('pulse_04_context',JSON.stringify(p04Contexts))}catch{}
}
function p04Restore(page,id,entry){
 const x=p04Contexts[page];if(!x||typeof x!=='object')return;
 const str=(v,f)=>typeof v==='string'?v:f, one=(v,a,f)=>a.includes(v)?v:f, num=(v,min,max,f)=>Number.isInteger(v)&&v>=min&&v<=max?v:f;
 // Explicit deep links and Home shortcuts win over remembered filters.
 if(!id&&!entry){state.query=str(x.query,'');state.region=str(x.region,'All regions');state.focus=str(x.focus,'All topics');if(['university','faculty'].includes(page)&&get(x.selected)&&typeOf(get(x.selected))===page)state.selected=x.selected;}
 if(page==='home')p02HomeDomain=num(x.domain,0,p02Domains.length-1,p02HomeDomain);
 if(page==='university'&&!id&&!entry){r2Top=one(x.top,r2TopTabs.map(t=>t[0]),r2Top);r2Detail=str(x.detail,r2Detail);r2Sort=str(x.sort,r2Sort);r2More=!!x.more;r2SavedOnly=!!x.saved;r2DiffOnly=!!x.diff;}
 if(page==='faculty'&&!id&&!entry){r3Mode=one(x.mode,['list','map'],r3Mode);r3Tab=one(x.tab,r3Tabs,r3Tab);r3InstitutionFilter=str(x.institution,r3InstitutionFilter);r3Sort=str(x.sort,r3Sort);r3More=!!x.more;r3SavedOnly=!!x.saved;p02AtlasTopic=str(x.topic,p02AtlasTopic);p02AtlasGroup=str(x.group,p02AtlasGroup);}
 if(page==='company'&&!id){r4ArchiveTab=one(x.archive,r4ArchiveTabs,r4ArchiveTab);r4Sector=one(x.sector,['All sectors',...r4Sectors],r4Sector);r4Region=str(x.companyRegion,r4Region);r4Query=str(x.companyQuery,r4Query);r4More=!!x.more;}
 if(page==='parallax'){state.lens=one(x.lens,r5Modes,state.lens);r5Split=num(x.split,0,100,50);r5MarketA=one(x.marketA,r5Markets,r5MarketA);r5MarketB=one(x.marketB,r5Markets.filter(m=>m!==r5MarketA),r5Markets.find(m=>m!==r5MarketA));}
 if(page==='lab'&&!id){state.doc=one(x.doc,docs.map(d=>d.id),state.doc);r6Tab=one(x.tab,['archive','notes'],r6Tab);r6Query=str(x.query,r6Query);r6Topic=str(x.topic,r6Topic);r6LinkTab=one(x.links,['sources','notes'],r6LinkTab);if(x.source&&typeof x.source==='object')r6SourceByDoc=Object.fromEntries(Object.entries(x.source).filter(([k,v])=>docs.some(d=>d.id===k)&&Number.isInteger(v)&&v>=0&&v<3));}
 if(page==='dna'){r7Mode=one(x.mode,['photos','exploded','assembled'],r7Mode);r7Selected=num(x.layer,0,4,r7Selected);r7Chapter=num(x.chapter,0,chapters.length-1,r7Chapter);}
 // Restore company across a refresh, not over an intentional cross-module selection.
 if(!p04Entered&&['parallax','dna'].includes(page)&&companies.some(c=>c.id===x.company))state.company=x.company;
}
function p04CaptureFocus(el=document.activeElement){
 if(!el||el===document.body||el===document.documentElement)return null;
 const d=el.dataset||{},role=el.getAttribute('aria-label')||'';
 return {el,id:el.id,action:d.action,value:d.id,role,tag:el.tagName,check:el.matches('input[type=checkbox]')?el.value:null,classes:[...el.classList].filter(x=>!['active','selected','saved','lifting','focused'].includes(x)),text:el.textContent?.trim().slice(0,100)};
}
function p04FindFocus(t){
 if(!t)return null;
 if(t.el.isConnected&&t.el.getClientRects().length&&!t.el.disabled)return t.el;
 if(t.id){const el=document.getElementById(t.id);if(el?.getClientRects().length&&!el.disabled)return el}
 let pool=[...document.querySelectorAll('button,a,input,select,textarea,[tabindex]')].filter(e=>e.tagName===t.tag&&e.getClientRects().length&&!e.disabled);
 if(t.check!==null)pool=pool.filter(e=>e.value===t.check);
 if(t.action)pool=pool.filter(e=>e.dataset.action===t.action&&e.dataset.id===t.value);
 if(t.role){const a=pool.filter(e=>e.getAttribute('aria-label')===t.role);if(a.length)pool=a}
 const matched=pool.filter(e=>t.classes.every(c=>e.classList.contains(c)));
 if(matched.length===1)return matched[0];
 if(t.text){const same=pool.find(e=>e.textContent.trim().slice(0,100)===t.text);if(same)return same}
 if(pool.length===1)return pool[0];
 if(t.action==='r2-compare')return document.querySelector('[data-action="r2-top"][data-id="Compare"]');
 if(t.action==='p02-fac-view')return document.querySelector('.p02-view-switch button.active');
 return null;
}
function p04RestoreFocus(t){
 if(!t||document.activeElement!==document.body&&document.activeElement!==document.documentElement)return;
 const el=p04FindFocus(t);if(el)el.focus({preventScroll:true});
}
function p04FocusHeading(){const h=document.querySelector('#main h1')||document.querySelector('#main');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
function p04Announce(text){const node=document.querySelector('#p04-announcement');if(node&&node.textContent!==text)node.textContent=text}
function p04DialogStart(id){const dialog=document.getElementById(id);if(dialog&&!dialog.open)p04DialogReturn[id]=p04CaptureFocus()}
function p04DialogFocus(id){const dlg=document.getElementById(id);if(!dlg)return;const f=dlg.querySelector('input:not([type=hidden]),textarea,select')||dlg.querySelector('button');if(f)f.focus({preventScroll:true})}
function p04CloseNav(restore=true){
 const sidebar=document.querySelector('#sidebar'),menu=document.querySelector('#menu'),backdrop=document.querySelector('#p04-nav-backdrop');
 const open=sidebar?.classList.contains('open');sidebar?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(backdrop)backdrop.hidden=true;
 if(open&&restore&&menu?.getClientRects().length)menu.focus({preventScroll:true})
}
function p04ToggleNav(){const sidebar=document.querySelector('#sidebar'),menu=document.querySelector('#menu');if(sidebar.classList.contains('open')){p04CloseNav();return}sidebar.classList.add('open');menu.setAttribute('aria-expanded','true');document.querySelector('#p04-nav-backdrop').hidden=false;sidebar.querySelector('[aria-current="page"],button, a')?.focus({preventScroll:true})}
function p04PhotoAttrs(src,cls){
 const responsive=src.startsWith('assets/r4/')&&src.endsWith('.webp')&&!src.includes('Hanji');
 const high=cls==='featured'||cls==='masthead';
 return 'src="'+src+'" decoding="async" '+(high?'fetchpriority="high"':'loading="lazy"')+(responsive?' srcset="'+src.replace('.webp','-480.webp')+' 480w, '+src+' 1200w" sizes="'+(cls==='thumb'?'(max-width:600px) 40vw, 220px':cls==='segment'?'(max-width:600px) 90vw, 330px':'(max-width:600px) 90vw, 50vw')+'"':'');
}
function p04Enhance(){
 const main=document.querySelector('#main');if(!main)return;
 const h=main.querySelector('h1');if(h)h.tabIndex=-1;
 main.querySelectorAll('img').forEach(im=>{if(!im.hasAttribute('decoding'))im.decoding='async';});
 main.querySelectorAll('.p02-tabs').forEach(nav=>{if(nav.closest('.p02-view-switch'))nav.setAttribute('aria-label','Faculty intelligence views');else if(nav.classList.contains('under'))nav.setAttribute('aria-label','Dossier sections');else nav.setAttribute('aria-label','Module views')});
 const filter=main.querySelector('.r2-more-filters'),fac=main.querySelector('.r3-more'),co=main.querySelector('#r4-more');
 for(const [region,act,id] of [[filter,'r2-filters','p04-university-filters'],[fac,'r3-filters','p04-faculty-filters'],[co,'r4-filter','r4-more']]){
 if(!region)continue;if(!region.id)region.id=id;const b=main.querySelector('[data-action="'+act+'"]');if(b){b.setAttribute('aria-controls',region.id);b.setAttribute('aria-expanded',String(!region.hidden))}}
 if(state.page==='lab')main.querySelectorAll('.r6-archive,.r6-reader,.r6-evidence').forEach(el=>{el.tabIndex=-1;el.id='p04-'+[...el.classList].find(c=>/^r6-(archive|reader|evidence)$/.test(c))});
}
function p04Init(){
 const live=document.createElement('div');live.id='p04-announcement';live.className='p04-sr';live.setAttribute('role','status');live.setAttribute('aria-live','polite');document.body.append(live);
 const backdrop=document.createElement('div');backdrop.id='p04-nav-backdrop';backdrop.hidden=true;backdrop.setAttribute('aria-hidden','true');document.body.append(backdrop);backdrop.addEventListener('click',()=>p04CloseNav());
 document.querySelector('.p04-skip').addEventListener('click',e=>{e.preventDefault();document.querySelector('#main').focus();document.querySelector('#main').scrollIntoView({block:'start'})});
 for(const id of ['modal','palette'])document.getElementById(id).addEventListener('close',()=>{if(id==='palette'){const i=document.querySelector('#command-input');i.setAttribute('aria-expanded','false');i.removeAttribute('aria-activedescendant')}const t=p04DialogReturn[id];delete p04DialogReturn[id];requestAnimationFrame(()=>{if(!document.querySelector('dialog[open]'))p04RestoreFocus(t)})});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('#sidebar.open')){e.preventDefault();p04CloseNav()}if(e.key==='Tab'&&document.querySelector('#sidebar.open')&&document.querySelector('#menu').getClientRects().length){const els=[...document.querySelectorAll('#sidebar a,#sidebar button')].filter(b=>b.getClientRects().length&&!b.disabled);if(els.length){if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}}});
 window.addEventListener('resize',()=>{if(!document.querySelector('#menu').getClientRects().length)p04CloseNav(false)});
 // Capture before the existing delegated action handlers replace the content.
 for(const ev of ['click','change','input','keyup','pointerup'])document.addEventListener(ev,e=>{
  const token=p04CaptureFocus(),page=state.page;
  if(ev==='input'&&e.target.id==='r6-note-draft')return;
  queueMicrotask(()=>{if(page!==state.page)return;if(ev==='click'||ev==='change'){p04Enhance();p04RestoreFocus(token)}if(ev!=='input')p04Remember()});
 },true);
 window.addEventListener('pagehide',p04Remember);
 actions['p04-jump']=id=>{const el=document.querySelector('.'+id);if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start',behavior:'auto'})}};
 actions['p04-retry-dna']=()=>{const stage=document.querySelector('#r7-model');if(!stage)return;for(const img of stage.querySelectorAll('.r7-plate img'))if(!img.naturalWidth){const src=img.getAttribute('src').split('?')[0];img.src=src+'?retry='+Date.now()}r7OnRender()};
}
