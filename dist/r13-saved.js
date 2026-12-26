'use strict';
// R13 Saved workspace. Read existing bookmark stores only; no fixtures or migrations.
// The local arrays are source-scoped. Only explicit confirmed mutations update them.
const r13Types=[['','All record types'],['Company','Companies'],['Research note','Research notes'],['Case study','Case studies'],['Radar signal','Radar signals'],['Radar region','Radar regions']];
const r13Sorts=[['saved','Saved order'],['name','Name A–Z'],['reverse','Name Z–A'],['type','Record type']];
let r13Tab='records',r13View='list',r13Query='',r13ComparisonQuery='',r13Type='',r13Sort='saved',r13CompType='',r13Current='',r13CompCurrent='',r13PreviousView='list',r13Selected=new Set(),r13MobileDetail=false,r13Pending=null;
function r13Read(key,fallback=[]){
 try{const raw=localStorage.getItem('pulse_'+key);if(raw===null)return fallback;const value=JSON.parse(raw);return Array.isArray(value)?value:fallback}catch{return fallback}
}
function r13Unique(xs){return [...new Set(xs.filter(x=>typeof x==='string'))]}
const r13TypeMap={university:'University',faculty:'Faculty',company:'Company',lab:'Research note',programs:'Program'};
function r13Record(r){
 const page=typeOf(r),kind=r13TypeMap[page],base={key:'record:'+r.id,id:r.id,store:'saved',kind,module:pageName(page),page,title:r.name,subtitle:r.sub||'',detail:r.desc||'',focus:r.focus||'Not specified',source:'Verify official sources',status:'Illustrative record',collection:true,icon:page};
 if(page==='university'){
  const a=r2Assets[r.id];return {...base,subtitle:r.region+' · '+r.focus,status:'Institution overview',source:'Verify official institutional sources',image:a?'assets/r2/'+a.file+'.webp':'',thumb:a?'assets/r2/'+a.file+'-thumb.webp':'',alt:a?.title||'Campus photograph',caption:a?'Archival campus photograph · Wikimedia Commons':'',credit:a?{author:a.author,license:a.license,source:a.source,licenseUrl:a.licenseUrl}:null};
 }
 if(page==='faculty')return {...base,initial:r3Initials[r.id]||initials(r),status:'Fictional profile',source:'Fictional example; no real identity or affiliation asserted.',focus:r.tags?.slice(0,2).join(' · ')||r.focus};
 if(page==='company'){
  const m=r4Meta[r.id],file=r.id==='c1'?'Samsung-Chip.webp':m?.photo,cr=r4Credits.find(x=>x.file===file);
  return {...base,detail:r.id==='c1'?'Explore the structure of a diversified electronics company through its business model, industrial operations and research themes.':r.desc,focus:r.focus+' · Business model',status:'Illustrative dossier',source:'Verify company disclosures',image:file?'assets/r4/'+file:'',thumb:file?'assets/r4/'+file.replace('.webp','-480.webp'):'',alt:r.id==='c1'?'Archival Samsung microchip photograph':m?.alt,caption:r.id==='c1'?'Archival microchip photograph · Wikimedia Commons':m?.caption,credit:cr?{author:cr.credit,license:cr.license,source:cr.source,licenseUrl:cr.licenseUrl}:null};
 }
 if(page==='lab'){const d=r6Details[r.id];return {...base,detail:d?.summary||r.desc,status:'Illustrative research brief',focus:'Research methods · '+r.focus,source:'Verify publications and evidence',image:d?'assets/r6/'+d.cover:'',thumb:d?'assets/r6/'+d.cover.replace('.webp','-thumb.webp'):'',alt:'Conceptual research folio',caption:'Original conceptual folio cover'};}
 if(page==='programs'){
  const p=r12By(r.id),file=['R12-Scholarship-Study.png','R12-Business-Exchange.png'].includes(p?.photo)?p.photo.replace('.png','.webp'):'';
  return {...base,subtitle:p?.provider?(p.provider+' · '+(p.funding||'Example listing')):r.sub,focus:p?.field||r.focus,status:'Example listing',source:'No official source attached',detail:p?.description||r.desc,image:file?'assets/r12/'+file:'',thumb:file?'assets/r12/'+file.replace('.webp','-small.webp'):'',alt:'Generated editorial illustration of students',caption:file?'Generated editorial illustration':''};
 }
 return base;
}
function r13Case(id){const c=r8Get(id);if(!c)return null;return {key:'case:'+id,id,store:'r8_saved',kind:'Case study',module:'Case Vault',page:'cases',title:c.title,subtitle:c.sector+' · '+c.topic,detail:c.summary,focus:c.topic,source:'Illustrative scenario; no verified outcome',status:'Illustrative case',image:'assets/r8/'+c.file+'.webp',thumb:'assets/r8/'+c.file+'-small.webp',alt:c.alt,caption:'Original conceptual case cover',collection:false,icon:'cases',raw:c};}
function r13Signal(id){const s=r9Signal(id);if(!s)return null;const c=r9Co(s.companyId),photo=c?.photo;return {key:'signal:'+id,id,store:'r9_saved',kind:'Radar signal',module:'Company Radar',page:'radar',title:s.title,subtitle:s.company+' · Example signal',detail:(r9Prompt[id]||'Consider the evidence needed to evaluate this research question.').replace(/^Research prompt: /,'')+' This is not a live news item or verified disclosure.',focus:s.type+' · '+s.sector,source:'Source needed',status:'Illustrative signal',image:photo?'assets/r9/R9-'+photo+'.webp':'',thumb:photo?'assets/r9/R9-'+photo+'-thumb.webp':'',alt:'Illustrative '+s.sector.toLowerCase()+' research scene',caption:photo?'Generated sector illustration':'',collection:false,icon:'radar'};}
function r13Region(id){const r=r9Region(id),d=r9RegionDetails[id];if(!r||!d)return null;return {key:'region:'+id,id,store:'r9_regions',kind:'Radar region',module:'Company Radar',page:'radar',title:r.label,subtitle:r.question,detail:d.body,focus:d.types.join(' · '),source:'Research questions; not verified facility locations',status:'Illustrative region',image:d.photo?'assets/r9/R9-'+d.photo+'.webp':'',thumb:d.photo?'assets/r9/R9-'+d.photo+'-thumb.webp':'',alt:'Illustrative regional industry research',caption:'Generated sector illustration',collection:false,icon:'radar'};}
function r13Records(){
 // R9's unsaved onboarding default is intentionally excluded until the module writes a saved store.
 return [...r13Unique(r13Read('saved',Array.isArray(state.saved)?state.saved:[])).map(id=>{const r=get(id);return r&&["company","lab"].includes(typeOf(r))?r13Record(r):null}),...r13Unique(r13Read('r8_saved')).map(r13Case),...r13Unique(r13Read('r9_saved')).map(r13Signal),...r13Unique(r13Read('r9_regions')).map(r13Region)].filter(Boolean);
}
function r13ComparisonKey(ids){return 'case-comparison:'+r8CompKey(ids);}
function r13Comparisons(){
 const seen=new Set();return r13Read('r8_comparisons').flatMap(ids=>{
 if(!Array.isArray(ids)||ids.length!==2||ids[0]===ids[1]||!ids.every(id=>typeof id==='string'&&r8Get(id)))return [];
 const key=r13ComparisonKey(ids);if(seen.has(key))return [];seen.add(key);
 const records=ids.map(r13Case),title=r8CompKey(ids)==='battery|semiconductor'?'Capital allocation & supply resilience':records.map(x=>x.raw.topic).join(' & ');
 return [{key,ids:[...ids],title,records,module:'Case Vault',kind:'Case comparison'}];
 });
}
function r13Matches(query,parts){const q=query.trim().toLowerCase();return !q||q.split(/\s+/).every(w=>parts.join(' ').toLowerCase().includes(w))}
function r13Filtered(records=r13Records()){
 let result=records.filter(r=>(!r13Type||r.kind===r13Type)&&r13Matches(r13Query,[r.title,r.subtitle,r.module,r.kind,r.detail,r.focus]));
 if(r13Sort!=='saved')result.sort((a,b)=>r13Sort==='type'?a.kind.localeCompare(b.kind)||a.title.localeCompare(b.title):(r13Sort==='reverse'?-1:1)*a.title.localeCompare(b.title));return result;
}
function r13FilteredComparisons(comps=r13Comparisons()){return comps.filter(c=>(!r13CompType||c.kind===r13CompType)&&r13Matches(r13ComparisonQuery,[c.title,c.module,...c.records.flatMap(r=>[r.title,r.subtitle,r.raw.question])]))}
function r13Nav(){r1Nav();$('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Saved</strong><span class="r13-mobile-brand" aria-hidden="true"><span class="mark"><i></i><i></i><i></i></span>PULSE</span>'}
function r13OnEnter(id){r13Tab=id==='comparisons'?'comparisons':'records';r13MobileDetail=false;r13PreviousView=r13View;r13Selected.clear();r13Pending=null;}
function r13Btn(label,action,id='',opts={}){
 return '<button type="button" class="r13-btn'+(opts.primary?' primary':'')+(opts.ghost?' ghost':'')+(opts.extra?' '+opts.extra:'')+'" data-action="'+action+'" data-id="'+esc(id)+'"'+(opts.pressed!==undefined?' aria-pressed="'+opts.pressed+'"':'')+(opts.disabled?' disabled':'')+(opts.aria?' aria-label="'+esc(opts.aria)+'"':'')+'>'+(opts.icon?r1Icon(opts.icon):'')+'<span>'+esc(label)+'</span></button>';
}
const r13Meta=t=>'<p class="r13-meta">'+esc(t)+'</p>';
const r13Badge=(s,extra='')=>'<span class="r13-badge '+extra+'">'+esc(s.toUpperCase())+'</span>';
function r13Select(id,items,value,label){return '<label class="r13-select"><span class="p04-sr">'+esc(label)+'</span><select id="'+id+'" aria-label="'+esc(label)+'">'+items.map(([v,t])=>'<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+r1Icon('down')+'</label>'}
function r13Photo(r,cls='',thumb=false){return r.image?'<img class="r13-photo '+cls+'" src="'+esc(thumb&&r.thumb?r.thumb:r.image)+'" alt="'+esc(r.alt||r.title)+'" loading="'+(thumb?'lazy':'eager')+'" decoding="async">':'<span class="r13-photo placeholder '+cls+'" aria-hidden="true">'+(r.initial?'<strong>'+esc(r.initial)+'</strong>':r1Icon(r.icon||'document'))+'</span>'}
function r13Credit(r){if(!r.caption&&!r.credit)return '';let credit=r.credit;return '<div class="r13-caption">'+esc(r.caption||'Archival photograph')+(credit?' <details><summary>Photo credit</summary><span>'+esc(credit.author)+' · '+(credit.licenseUrl?'<a href="'+esc(credit.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(credit.license)+'</a>':esc(credit.license))+' · <a href="'+esc(credit.source)+'" target="_blank" rel="noopener noreferrer">Source</a></span></details>':'')+'</div>'}
function r13Tabs(records,comps){return '<nav class="r13-tabs" aria-label="Saved workspace views">'+[['records','Saved records','Records',records.length],['comparisons','Comparisons','Comparisons',comps.length]].map(([v,t,m,n])=>'<button type="button" class="'+(r13Tab===v?'active':'')+'" data-action="r13-tab" data-id="'+v+'" '+(r13Tab===v?'aria-current="page"':'')+'><span class="r13-desktop-tab">'+t+'</span><span class="r13-mobile-tab">'+m+'</span> ('+n+')</button>').join('')+r13Badge('Demo workspace')+'</nav>'}
function r13Toolbar(){
 const comp=r13Tab==='comparisons',q=comp?r13ComparisonQuery:r13Query;
 return '<section class="r13-toolbar '+(comp?'comparisons':'records')+'" aria-label="Search and filter saved items"><label class="r13-search">'+r1Icon('search')+'<input id="r13-query" type="search" value="'+esc(q)+'" placeholder="'+(comp?'Search saved comparisons…':'Search saved intelligence…')+'" aria-label="'+(comp?'Search saved comparisons':'Search saved intelligence')+'"></label>'+(comp?r13Select('r13-comp-type',[['','All comparison types'],['Case comparison','Case Vault']],r13CompType,'Filter comparison type'):r13Select('r13-type',r13Types,r13Type,'Filter record type')+r13Select('r13-sort',r13Sorts,r13Sort,'Sort saved records')+'<div class="r13-view-switch" role="group" aria-label="Record layout">'+r13Btn('List','r13-view','list',{pressed:r13View==='list'})+r13Btn('Gallery','r13-view','gallery',{pressed:r13View==='gallery'})+'</div>')+'</section>';
}
function r13Check(r){return '<input type="checkbox" class="r13-check" data-r13-check="'+esc(r.key)+'" value="'+esc(r.key)+'" aria-label="Select '+esc(r.title)+'"'+(r13Selected.has(r.key)?' checked':'')+'>'}
function r13HeadCheck(list){const all=list.length>0&&list.every(r=>r13Selected.has(r.key)),some=list.some(r=>r13Selected.has(r.key));return '<input type="checkbox" class="r13-check" id="r13-select-all" aria-label="Select all visible saved records"'+(all?' checked':'')+(list.length?'':' disabled')+' data-partial="'+(some&&!all)+'">'}
function r13Heading(list,all){const n=list.length,types=new Set(list.map(r=>r.kind)).size;
 return '<header class="r13-section-head"><h2>Saved intelligence</h2>'+r13Meta(r13Selected.size?r13Selected.size+' of '+n+' visible record'+(n===1?'':'s')+' selected':(r13Query||r13Type?n+' matching record'+(n===1?'':'s')+(r13Type?' · '+r13Types.find(t=>t[0]===r13Type)?.[1]:''):n+' saved record'+(n===1?'':'s')+' · From '+types+' record type'+(types===1?'':'s')) )+'</header>';
}
function r13Rows(list){return '<div class="r13-table" role="table" aria-label="Saved intelligence records">'+(!r13Selected.size?'<div class="r13-thead" role="row"><div role="columnheader">'+r13HeadCheck(list)+'</div><div role="columnheader">Record</div><div role="columnheader">Type</div><div role="columnheader">Source module</div><div role="columnheader"><span class="p04-sr">Inspect</span></div></div>':'')+list.map(r=>{
 const active=r13Selected.size?r13Selected.has(r.key):r13Current===r.key;
 return '<article class="r13-row '+(active?'selected':'')+'" role="row"><div class="r13-check-cell" role="cell">'+r13Check(r)+'</div><div class="r13-record-cell" role="cell"><button type="button" class="r13-record-link" data-action="r13-inspect" data-id="'+esc(r.key)+'" aria-label="Inspect '+esc(r.title)+'" aria-pressed="'+(r13Current===r.key)+'">'+r13Photo(r,'thumb',true)+'<span class="r13-record-text"><strong>'+esc(r.title)+'</strong><small class="r13-desktop-sub">'+esc(r.subtitle)+'</small><small class="r13-mobile-sub">'+esc(r.kind+' · '+r.module)+'</small></span></button></div><div class="r13-kind" role="cell">'+esc(r.kind)+'</div><div class="r13-module" role="cell">'+esc(r.module)+'</div><div class="r13-row-action" role="cell">'+r13Btn('View','r13-inspect',r.key,{pressed:active,aria:'View '+r.title})+'<button type="button" class="r13-mobile-view" data-action="r13-inspect" data-id="'+esc(r.key)+'" aria-label="View '+esc(r.title)+'">'+r1Icon('chevron')+'</button></div></article>';
 }).join('')+'</div>'}
function r13Gallery(list){return '<div class="r13-gallery">'+list.map(r=>'<article class="r13-card"><div class="r13-gallery-visual"><button type="button" data-action="r13-inspect" data-id="'+esc(r.key)+'" aria-label="View '+esc(r.title)+'">'+r13Photo(r,'gallery-photo')+'</button>'+r13Check(r)+'</div><p class="r13-card-kind">'+esc(r.kind.toUpperCase())+'</p><h3><button class="r13-title-button" data-action="r13-inspect" data-id="'+esc(r.key)+'">'+esc(r.title)+'</button></h3>'+r13Meta(r.module)+r13Btn('View record','r13-inspect',r.key,{aria:'View '+r.title})+'</article>').join('')+'</div>'}
function r13Inspector(r){
 if(!r)return '<aside class="r13-inspector"><h2>Record inspector</h2>'+r13Meta('Select a saved record to inspect it.')+'</aside>';
 return '<aside class="r13-inspector" aria-labelledby="r13-inspector-title"><header class="r13-inspector-header"><h2 id="r13-inspector-title" tabindex="-1">Record inspector</h2>'+r13Btn('Back','r13-back','',{extra:'r13-back'})+'</header>'+r13Photo(r,'detail')+r13Credit(r)+'<div class="r13-badges">'+r13Badge(r.status)+(!['University','Faculty'].includes(r.kind)?r13Badge('Source needed','source'):'')+'</div><h3>'+esc(r.title)+'</h3>'+r13Meta(r.subtitle)+'<p class="r13-description">'+esc(r.detail)+'</p><div class="r13-facts"><div><span>Source module</span><strong>'+esc(r.module)+'</strong></div><div><span>Research focus</span><strong>'+esc(r.focus)+'</strong></div></div><div class="r13-source"><h4>Source status</h4>'+r13Meta(r.source)+'</div><div class="r13-inspector-actions">'+r13Btn('Open original record','r13-open',r.key,{primary:true,icon:'document',extra:'full'})+'<div class="r13-action-pair '+(r.collection?'':'single')+'">'+(r.collection?r13Btn('Add to collection','r13-collect',r.key,{icon:'collections'}):'')+r13Btn('Remove saved','r13-remove',r.key,{icon:'saved'})+'</div></div></aside>';
}
function r13BulkBar(list,selected){const compatible=selected.filter(r=>r.collection);return '<div class="r13-bulk-bar">'+r13HeadCheck(list)+'<strong>'+selected.length+' selected</strong>'+r13Btn('Clear selection','r13-clear','',{ghost:true})+'<div class="r13-bulk-actions">'+r13Btn(compatible.length===selected.length?'Add selected to collection':'Add compatible to collection','r13-collect-bulk','',{primary:true,icon:'collections',disabled:!compatible.length})+r13Btn('Remove selected','r13-remove-bulk','',{icon:'saved'})+'</div></div>'}
function r13BulkInspector(selected){const compatible=selected.filter(r=>r.collection);return '<aside class="r13-inspector r13-bulk-inspector"><h2>Selected records</h2>'+r13Meta(compatible.length+' compatible record'+(compatible.length===1?'':'s')+(compatible.length!==selected.length?' · '+(selected.length-compatible.length)+' source-only bookmark(s)':''))+'<div class="r13-selected-list">'+selected.map(r=>'<div>'+r13Photo(r,'selected-photo',true)+'<span><strong>'+esc(r.title)+'</strong>'+r13Meta(r.module)+'</span></div>').join('')+'</div><section><h3>Add to a collection</h3><p>'+ (compatible.length===selected.length?'Keep these intelligence records together in an existing collection, without removing them from Saved.':'Only records supported by the existing Collections workspace can be added. Other bookmarks stay in Saved.')+'</p>'+r13Btn('Choose collection','r13-collect-bulk','',{primary:true,icon:'collections',disabled:!compatible.length})+'</section><section><h3>Remove bookmarks</h3><p>Removing saved records only removes the bookmarks. The original intelligence remains in its source modules.</p>'+r13Btn('Remove selected','r13-remove-bulk','',{icon:'saved'})+'</section></aside>'}
function r13Empty(comparison=false){return '<section class="r13-empty-state"><img src="assets/field/files.webp" alt="" width="756" height="504" decoding="async"><h2>'+(comparison?'No saved comparisons yet':'Your saved library is empty')+'</h2><p>'+(comparison?'Save a two-case comparison in Case Vault to revisit it here.':'Save a company, case study or research note to revisit it here.')+'</p><div>'+(!comparison?r13Btn('Explore Pulse','page','home',{primary:true,icon:'home'}):'')+r13Btn('Browse Case Vault','page','cases',{primary:comparison,icon:'cases'})+'</div>'+(!comparison?r13Meta('Your bookmarks will appear here when you save them.'):'')+'</section>'}
function r13NoMatch(comp=false){return '<div class="r13-no-match"><h3>No matching '+(comp?'comparisons':'records')+'</h3>'+r13Meta('Try a different search or clear the filters to return to your saved library.')+r13Btn('Clear filters','r13-reset')+'</div>'}
function r13RecordContent(records){
 if(!records.length)return r13Empty();
 const list=r13Filtered(records);r13Selected=new Set([...r13Selected].filter(key=>list.some(r=>r.key===key)));
 if(!list.some(r=>r.key===r13Current))r13Current=list[0]?.key||'';
 const p=list.find(r=>r.key===r13Current),selected=list.filter(r=>r13Selected.has(r.key));
 if(!list.length)return '<section>'+r13Heading(list,records)+r13NoMatch()+'</section>';
 const gallery=r13View==='gallery'&&!selected.length;
 if(gallery)return '<section class="r13-gallery-layout">'+r13Heading(list,records)+r13Gallery(list)+'</section>';
 return '<div class="r13-layout '+(r13MobileDetail&&!selected.length?'detail-open':'')+(selected.length?' bulk-open':'')+'"><section class="r13-directory">'+r13Heading(list,records)+(selected.length?r13BulkBar(list,selected):'')+r13Rows(list)+(r13Type&&list.length<records.length?'<div class="r13-filter-hint"><h3>Looking for other records?</h3>'+r13Meta('Clear the record-type filter to return to your full saved library.')+r13Btn('Clear filter','r13-reset')+'</div>':'')+'</section>'+(selected.length?r13BulkInspector(selected):r13Inspector(p))+'</div>';
}
function r13ComparisonContent(comps){
 if(!comps.length)return r13Empty(true);
 const list=r13FilteredComparisons(comps);
 if(!list.length)return '<section class="r13-comparison-section"><h2>Saved comparisons</h2>'+r13NoMatch(true)+'</section>';
 if(!list.some(c=>c.key===r13CompCurrent))r13CompCurrent=list[0].key;const c=list.find(c=>c.key===r13CompCurrent);
 return '<div class="r13-layout r13-comparison-layout"><section class="r13-comparison-section"><header class="r13-section-head"><h2>Saved comparisons</h2>'+r13Meta(list.length+' saved comparison'+(list.length===1?'':'s')+' · Reopen the original comparison view.')+'</header>'+(list.length>1?'<div class="r13-comparison-options" role="group" aria-label="Choose saved comparison">'+list.map(v=>r13Btn(v.title,'r13-select-comp',v.key,{pressed:v.key===c.key})).join('')+'</div>':'')+'<h3 class="r13-comparison-title">'+esc(c.title)+'</h3>'+r13Meta('Case Vault · Two illustrative business scenarios')+'<div class="r13-compare-cards">'+c.records.map(r=>'<article>'+r13Photo(r,'comparison-photo')+'<h3>'+esc(r.title)+'</h3>'+r13Meta(r.subtitle)+r13Badge('Illustrative case')+'</article>').join('')+'</div><div class="r13-compare-actions">'+r13Btn('Open saved comparison','r13-open-comp',c.key,{primary:true,icon:'document'})+r13Btn('Remove saved comparison','r13-remove-comp',c.key,{icon:'saved'})+'</div></section><aside class="r13-inspector r13-comparison-inspector"><h2>Comparison details</h2><div class="r13-badges">'+r13Badge('Case Vault')+'</div><h3>Decision questions</h3>'+c.records.map(r=>'<section class="r13-question"><h4>'+esc(r.raw.topic)+'</h4><p>'+esc(r.raw.question)+'</p></section>').join('')+'<section class="r13-source"><h3>Source status</h3><p>Illustrative decision scenarios; no verified company outcomes. Reopen Case Vault to compare the evidence and trade-offs.</p></section><div class="r13-inspector-actions">'+r13Btn('Open in Case Vault','r13-open-comp',c.key,{primary:true,icon:'cases',extra:'full'})+'</div></aside></div>';
}
function r13Content(records,comps){return r13Tab==='records'?r13RecordContent(records):r13ComparisonContent(comps);}
function r13Unknown(){const k=[['saved',get],['r8_saved',r8Get],['r9_saved',r9Signal],['r9_regions',r9Region]];return k.reduce((n,[store,f])=>n+r13Unique(r13Read(store)).filter(x=>!f(x)).length,0)+r13Read('r8_comparisons').filter(v=>!Array.isArray(v)||v.length!==2||v[0]===v[1]||!v.every(x=>r8Get(x))).length}
function r13Saved(){
 const records=r13Records(),comps=r13Comparisons(),content=r13Content(records,comps),unknown=r13Unknown();
 queueMicrotask(()=>{if(state.page==='saved')r13SetCheck()});
 return '<div class="r13-page"><header class="r13-hero"><h1>Saved</h1><p>Your intelligence library. Revisit records, research and comparisons you want to keep.</p><span class="r13-title-rule" aria-hidden="true"></span></header><div class="r13-body">'+r13Tabs(records,comps)+'<div class="r13-workspace-content '+(r13MobileDetail&&r13Tab==='records'&&r13View==='list'&&!r13Selected.size&&r13Filtered(records).length?'detail-open':'')+(r13Tab==='records'&&!records.length||r13Tab==='comparisons'&&!comps.length?' mobile-empty':'')+(r13Tab==='comparisons'&&comps.length===1&&!r13ComparisonQuery&&!r13CompType?' single-comparison':'')+'">'+r13Toolbar()+'<div id="r13-content">'+content+'</div></div><footer class="r13-footer">Illustrative intelligence · Bookmarks remain browser-local. Original records are not changed by removing bookmarks.'+(unknown?' '+unknown+' unsupported saved item(s) are preserved in their original stores.':'')+'</footer></div></div>';
}
function r13SetCheck(){const b=$('#r13-select-all');if(b)b.indeterminate=b.dataset.partial==='true';}
function r13RefreshContent(){
 if(state.page!=='saved')return;const focus=p04CaptureFocus(),records=r13Records(),comps=r13Comparisons(),content=r13Content(records,comps);
 $('#r13-content').innerHTML=content;$('.r13-workspace-content')?.classList.toggle('detail-open',Boolean(r13MobileDetail&&r13Tab==='records'&&r13View==='list'&&!r13Selected.size&&r13Filtered(records).length));r13SetCheck();p04Enhance();p04RestoreFocus(focus);p04Announce(r13Tab==='records'?r13Filtered(records).length+' matching saved records':r13FilteredComparisons(comps).length+' matching saved comparisons');
}
function r13Inspect(key){if(!r13Filtered().some(r=>r.key===key))return;r13Current=key;r13PreviousView=r13View;r13Selected.clear();r13MobileDetail=true;r13View='list';render();if(innerWidth<=900)requestAnimationFrame(()=>$('#r13-inspector-title')?.focus({preventScroll:true}));}
function r13Open(key){
 const r=r13Records().find(x=>x.key===key);if(!r)return;
 if(r.store==='saved')openRecord(r.id);
 else if(r.store==='r8_saved')route('cases',r.id);
 else if(r.store==='r9_saved')route('radar',r.id);
 else if(r.store==='r9_regions'){r9Init();r9Actions['r9-open-region'](r.id)}
}
function r13OpenComp(key){const c=r13Comparisons().find(x=>x.key===key);if(!c)return;r8Init();r8SetSelection([...c.ids]);route('cases','compare')}
// Validating the raw stored arrays before writing avoids overwriting malformed or unsupported state.
// A failed multi-store write is rolled back best-effort. Only the selected bookmarks are removed.
function r13UpdateStores(changes){
 const prior=new Map(),written=[];try{
  for(const [k,fn] of Object.entries(changes)){
   const storageKey='pulse_'+k,raw=localStorage.getItem(storageKey),old=raw===null?[]:JSON.parse(raw);
   if(!Array.isArray(old))throw Error('Invalid source store');
   prior.set(k,{raw,next:fn(old)});
  }
  for(const [k,{next}] of prior){localStorage.setItem('pulse_'+k,JSON.stringify(next));written.push(k)}
 }catch(e){for(const k of written){try{const raw=prior.get(k).raw;if(raw===null)localStorage.removeItem('pulse_'+k);else localStorage.setItem('pulse_'+k,raw)}catch{}}toast('Could not save changes. Check browser storage and try again.');return false}
 for(const [k,{next}] of prior){
  if(k==='saved')state.saved=[...next];
  else if(k==='collections')state.collections=next;
  else if(k==='r8_saved'&&r8Loaded)r8Saved=next.filter(x=>r8Get(x));
  else if(k==='r8_comparisons'&&r8Loaded)r8SavedComparisons=next.filter(v=>Array.isArray(v)&&v.length===2&&v[0]!==v[1]&&v.every(x=>r8Get(x)));
  else if(k==='r9_saved'&&r9Initialized)r9Saved=next.filter(x=>r9Signal(x));
  else if(k==='r9_regions'&&r9Initialized)r9SavedRegions=next.filter(x=>r9Region(x));
 }
 return true;
}
function r13Chosen(keys){const lookup=new Set(keys);return r13Records().filter(r=>lookup.has(r.key))}
function r13RemovePrompt(keys,comp=false){
 const selected=comp?r13Comparisons().filter(c=>keys.includes(c.key)):r13Chosen(keys);if(!selected.length)return;
 r13Pending={type:comp?'comparison':'records',keys:selected.map(r=>r.key)};
 const what=comp?'saved comparison':selected.length===1?'saved bookmark':selected.length+' saved bookmarks';
 openModal('Remove '+what+'?','<div class="r13-dialog"><p>Only the '+(comp?'saved comparison':'bookmark'+(selected.length===1?'':'s'))+' will be removed. Original intelligence and collection entries remain unchanged.</p><ul>'+selected.map(r=>'<li>'+esc(r.title)+'</li>').join('')+'</ul><div class="r13-dialog-actions">'+r13Btn('Cancel','close-modal')+r13Btn('Remove','r13-confirm-remove','',{primary:true})+'</div></div>');
}
function r13ConfirmRemove(){
 const p=r13Pending;if(!p||!['comparison','records'].includes(p.type))return;let change={};
 if(p.type==='comparison'){const keys=new Set(p.keys);change.r8_comparisons=old=>old.filter(v=>!Array.isArray(v)||v.length!==2||!v.every(x=>typeof x==='string'&&r8Get(x))||!keys.has(r13ComparisonKey(v)))}
 else{const selected=r13Chosen(p.keys);for(const r of selected){const store=r.store;if(!change[store]){const ids=new Set(selected.filter(x=>x.store===store).map(x=>x.id));change[store]=old=>old.filter(x=>!ids.has(x));}}}
 if(!Object.keys(change).length||!r13UpdateStores(change))return;
 r13Pending=null;r13Selected.clear();r13MobileDetail=false;$('#modal').close();render();toast(p.type==='comparison'?'Saved comparison removed':'Bookmark'+(p.keys.length===1?'':'s')+' removed');p04Announce('Saved workspace updated');
}
function r13Compatible(keys){return r13Chosen(keys).filter(r=>r.collection&&get(r.id))}
function r13CollectPrompt(keys){
 const chosen=r13Compatible(keys);if(!chosen.length){toast('No compatible records selected');return}
 r13Pending={type:'collection',keys:chosen.map(r=>r.key)};r13CollectionDialog();
}
function r13CollectionDialog(){
 const p=r13Pending;if(p?.type!=='collection')return;
 const records=r13Compatible(p.keys),ids=records.map(r=>r.id),collections=r13Read('collections',state.collections);
 if(!ids.length){$('#modal').close();return}
 openModal('Add to collection','<div class="r13-dialog"><p>Add '+ids.length+' compatible record'+(ids.length===1?'':'s')+' without removing your bookmarks.</p><div class="r13-collection-picker">'+collections.map((c,i)=>c&&Array.isArray(c.items)?'<div><span><strong>'+esc(c.name)+'</strong>'+r13Meta(c.items.length+' records')+'</span>'+r13Btn(ids.every(id=>c.items.includes(id))?'Added':'Add','r13-collection-choose',String(i),{disabled:ids.every(id=>c.items.includes(id)),aria:'Add to '+c.name})+'</div>':'').join('')+'</div><form id="r13-new-collection" class="form-stack"><label>New collection name<input name="name" maxlength="100" placeholder="Collection name" required></label><button type="submit" class="btn primary">Create and add</button></form></div>');
}
function r13AddToCollection(index,name){
 const p=r13Pending;if(p?.type!=='collection')return;
 const ids=r13Compatible(p.keys).map(r=>r.id);if(!ids.length)return;
 if(!r13UpdateStores({collections:old=>{
  if(name)return [...old,{name,items:ids}];
  if(!Number.isInteger(index)||!old[index]||!Array.isArray(old[index].items))throw Error('Collection no longer available');
  return old.map((c,i)=>i===index?{...c,items:[...new Set([...c.items,...ids])]}:c);
 }}))return;
 r13Pending=null;$('#modal').close();render();toast('Added to collection');p04Announce('Collection updated');
}
const r13Actions={
 'r13-tab':id=>{if(id==='records'||id==='comparisons')route('saved',id==='comparisons'?'comparisons':null)},
 'r13-view':id=>{if(!['list','gallery'].includes(id))return;r13View=id;r13Selected.clear();r13MobileDetail=false;render()},
 'r13-inspect':r13Inspect,
 'r13-back':()=>{r13MobileDetail=false;r13View=r13PreviousView;render();requestAnimationFrame(()=>document.querySelector('.r13-row.selected .r13-record-link')?.focus({preventScroll:true}))},
 'r13-clear':()=>{r13Selected.clear();r13MobileDetail=false;render()},
 'r13-reset':()=>{if(r13Tab==='records'){r13Query='';r13Type='';r13Selected.clear();r13MobileDetail=false}else{r13ComparisonQuery='';r13CompType=''}render()},
 'r13-open':r13Open,
 'r13-open-comp':r13OpenComp,
 'r13-select-comp':id=>{r13CompCurrent=id;render()},
 'r13-remove':id=>r13RemovePrompt([id]),
 'r13-remove-bulk':()=>r13RemovePrompt([...r13Selected]),
 'r13-remove-comp':id=>r13RemovePrompt([id],true),
 'r13-confirm-remove':r13ConfirmRemove,
 'r13-collect':id=>r13CollectPrompt([id]),
 'r13-collect-bulk':()=>r13CollectPrompt([...r13Selected]),
 'r13-collection-choose':id=>r13AddToCollection(Number(id),'')
};
document.addEventListener('input',e=>{if(state.page!=='saved'||e.target.id!=='r13-query')return;if(r13Tab==='records'){r13Query=e.target.value;r13Selected.clear();r13MobileDetail=false}else r13ComparisonQuery=e.target.value;r13RefreshContent()});
document.addEventListener('change',e=>{
 if(state.page!=='saved')return;const t=e.target;
 if(t.id==='r13-type'){r13Type=t.value;r13Selected.clear();r13MobileDetail=false;r13RefreshContent();return}
 if(t.id==='r13-sort'){r13Sort=t.value;r13RefreshContent();return}
 if(t.id==='r13-comp-type'){r13CompType=t.value;r13RefreshContent();return}
 if(t.id==='r13-select-all'){r13Filtered().forEach(r=>t.checked?r13Selected.add(r.key):r13Selected.delete(r.key));r13View='list';r13MobileDetail=false;render();return}
 if(t.dataset.r13Check){const key=t.dataset.r13Check;if(!r13Filtered().some(r=>r.key===key))return;t.checked?r13Selected.add(key):r13Selected.delete(key);r13View='list';r13MobileDetail=false;render();p04Announce(r13Selected.size+' records selected')}
});
document.addEventListener('submit',e=>{if(e.target.id!=='r13-new-collection')return;e.preventDefault();const name=String(new FormData(e.target).get('name')||'').trim();if(!name){toast('Enter a collection name');return}r13AddToCollection(null,name)});
window.addEventListener('storage',e=>{if(state.page!=='saved'||!['pulse_saved','pulse_r8_saved','pulse_r8_comparisons','pulse_r9_saved','pulse_r9_regions','pulse_collections',null].includes(e.key))return;
 state.saved=r13Read('saved');state.collections=r13Read('collections');if(r8Loaded){r8Saved=r13Unique(r13Read('r8_saved')).filter(x=>r8Get(x));r8SavedComparisons=r13Read('r8_comparisons').filter(v=>Array.isArray(v)&&v.length===2&&v[0]!==v[1]&&v.every(x=>r8Get(x)))}if(r9Initialized){r9Saved=r13Unique(r13Read('r9_saved')).filter(x=>r9Signal(x));r9SavedRegions=r13Unique(r13Read('r9_regions')).filter(x=>r9Region(x))}render();
});
