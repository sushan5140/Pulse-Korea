'use strict';
// Approved R9 illustrative research fixture. No live feed, announcements, or verified facilities.
const r9Data={"isMock":true,"disclaimer":"Illustrative research questions only. No actual dated events or verified company disclosures.","signals":[{"id":"demo-1","companyId":"samsung-electronics","company":"Samsung Electronics","sector":"Semiconductors","week":1,"type":"Research","title":"Research publication review","evidenceStatus":"source-needed","evidenceChecklist":["Research papers","Official research disclosures"]},{"id":"demo-2","companyId":"samsung-electronics","company":"Samsung Electronics","sector":"Semiconductors","week":3,"type":"Operations","title":"Capacity disclosure review","evidenceStatus":"source-needed","evidenceChecklist":["Capital expenditure and production capacity","Order mix and utilization disclosures"]},{"id":"demo-3","companyId":"samsung-electronics","company":"Samsung Electronics","sector":"Semiconductors","week":4,"type":"Strategy","title":"Investment strategy questions","evidenceStatus":"source-needed","evidenceChecklist":["Company filings","Investor presentations"]},{"id":"demo-4","companyId":"hyundai-motor","company":"Hyundai Motor","sector":"Mobility","week":2,"type":"Operations","title":"Production disclosure review","evidenceStatus":"source-needed","evidenceChecklist":["Official production disclosures","Manufacturing reports"]},{"id":"demo-5","companyId":"hyundai-motor","company":"Hyundai Motor","sector":"Mobility","week":4,"type":"Strategy","title":"Platform strategy research","evidenceStatus":"source-needed","evidenceChecklist":["Official product disclosures","Investor materials"]},{"id":"demo-6","companyId":"lg-energy-solution","company":"LG Energy Solution","sector":"Batteries","week":1,"type":"Operations","title":"Battery production questions","evidenceStatus":"source-needed","evidenceChecklist":["Capacity filings","Manufacturing disclosures"]},{"id":"demo-7","companyId":"lg-energy-solution","company":"LG Energy Solution","sector":"Batteries","week":3,"type":"Research","title":"Battery testing evidence","evidenceStatus":"source-needed","evidenceChecklist":["Testing methodology","Technical publications"]},{"id":"demo-8","companyId":"naver","company":"NAVER","sector":"Digital technology","week":2,"type":"Research","title":"Research direction review","evidenceStatus":"source-needed","evidenceChecklist":["Research publications","Technical documentation"]},{"id":"demo-9","companyId":"naver","company":"NAVER","sector":"Digital technology","week":4,"type":"Strategy","title":"Platform investment questions","evidenceStatus":"source-needed","evidenceChecklist":["Financial disclosures","Official strategy materials"]}],"defaultSelectedSignal":"demo-2","defaultFollowedCompanies":["samsung-electronics","lg-energy-solution","hyundai-motor"],"defaultSavedSignals":["demo-2"],"regionLenses":[{"id":"capital","label":"Capital region","question":"Headquarters & R&D questions"},{"id":"central","label":"Central region","question":"Research & materials questions"},{"id":"southwest","label":"Southwest region","question":"Energy infrastructure questions"},{"id":"southeast","label":"Southeast coast","question":"Logistics & manufacturing"}],"illustrativeRegionalLinks":[["capital","central"],["central","southwest"],["central","southeast"],["southwest","southeast"]],"defaultSelectedRegion":"southeast","defaultPreferences":{"types":["Research","Operations"],"evidenceStatus":"all","delivery":"local-only"}};
const r9Types=['Research','Operations','Strategy'];
const r9Companies=[
 {id:'samsung-electronics',record:'c1',name:'Samsung Electronics',short:'Samsung',sector:'Semiconductors',photo:'Semiconductor-Research',featured:'demo-2',lenses:['capital','central','southeast']},
 {id:'hyundai-motor',record:'c2',name:'Hyundai Motor',short:'Hyundai',sector:'Mobility',photo:'Mobility-Research',featured:'demo-5',lenses:['central','southeast']},
 {id:'lg-energy-solution',record:'c3',name:'LG Energy Solution',short:'LG Energy',sector:'Batteries',photo:'Battery-Research',featured:'demo-7',lenses:['central','southwest','southeast']},
 {id:'naver',record:'c4',name:'NAVER',short:'NAVER',sector:'Digital technology',photo:'Cloud-Research',featured:'demo-8',lenses:['capital','central']}
];
const r9RegionDetails={
 capital:{photo:'Semiconductor-Research',body:'Examine headquarters research strategy and R&D disclosures. These are thematic questions, not verified company locations.',evidence:['Official company research disclosures','Institutional research publications'],types:['Research','Strategy']},
 central:{photo:'Battery-Research',body:'Explore questions about research capability and materials development. Connections are analytical hypotheses, not confirmed partnerships.',evidence:['Technical research publications','Materials and testing disclosures'],types:['Research','Operations']},
 southwest:{photo:'Battery-Research',body:'Investigate how energy infrastructure and industrial demand might interact. No actual facilities or commercial agreements are represented.',evidence:['Official energy infrastructure statistics','Company energy and materials disclosures'],types:['Research','Operations']},
 southeast:{photo:'Port-Research',body:'Explore how logistics infrastructure and production sites could relate. The lines on this canvas are research questions, not verified commercial relationships.',evidence:['Port and trade statistics','Official facility disclosures'],types:['Operations','Strategy']}
};
const r9Prompt={
 'demo-2':'Research prompt: examine disclosed capacity commitments and the evidence used to evaluate demand.',
 'demo-7':'Research prompt: examine testing methodology, reported performance and the evidence needed to compare battery technologies.',
 'demo-5':'Research prompt: examine how product and platform choices relate to mobility strategy, and what evidence would substantiate that relationship.'
};
const r9EvidenceLabels={'demo-2':['Company filings','Demand evidence'],'demo-7':['Testing methodology','Technical publications'],'demo-5':['Product disclosures','Strategy materials']};
const r9Signal=id=>r9Data.signals.find(s=>s.id===id),r9Co=id=>r9Companies.find(c=>c.id===id),r9Region=id=>r9Data.regionLenses.find(r=>r.id===id);
const r9Order=['demo-2','demo-7','demo-5','demo-1','demo-3','demo-4','demo-6','demo-8','demo-9'];
let r9View='signals',r9Selected=r9Data.defaultSelectedSignal,r9RegionSelected=r9Data.defaultSelectedRegion,r9Search='',r9Sector='All sectors',r9Type='All signal types',r9Weeks=4,r9RegionFilter='All regions',r9LensFilter=null,r9OnlyWatch=false,r9CompanyFilter=null,r9WatchSearch='',r9WatchSector='All sectors',r9MobileFilters=false,r9Initialized=false,r9Followed=[],r9Saved=[],r9SavedRegions=[],r9Prefs,r9Draft;
const r9Array=(v,ids)=>Array.isArray(v)?[...new Set(v.filter(x=>ids.includes(x)))]:[];
function r9Init(){
 if(r9Initialized)return;
 const loaded=read('r9_followed',null),existing=read('alerts',null);
 r9Followed=Array.isArray(loaded)?r9Array(loaded,r9Companies.map(c=>c.id)):Array.isArray(existing)&&existing.length?r9Companies.filter(c=>existing.includes(c.record)).map(c=>c.id):[...r9Data.defaultFollowedCompanies];
 r9Saved=r9Array(read('r9_saved',r9Data.defaultSavedSignals),r9Order);
 r9SavedRegions=r9Array(read('r9_regions',[]),r9Data.regionLenses.map(r=>r.id));
 const p=read('r9_preferences',r9Data.defaultPreferences)||r9Data.defaultPreferences;
 r9Prefs={types:r9Array(p.types,r9Types),evidenceStatus:p.evidenceStatus==='verified'?'verified':'all'};
 r9Draft={types:[...r9Prefs.types],evidenceStatus:r9Prefs.evidenceStatus};r9Initialized=true;
}
function r9OnEnter(id){
 r9Init();r9View=id==='regions'?'regions':id==='watchlist'?'watchlist':'signals';
 if(r9Signal(id)){r9Selected=id;r9Search='';r9Sector='All sectors';r9Type='All signal types';r9Weeks=4;r9LensFilter=null;r9OnlyWatch=false;r9CompanyFilter=null;}
}
function r9Nav(){r1Nav();$('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Company Radar</strong><span class="r9-mobile-brand" aria-hidden="true"><span class="mark"><i></i><i></i><i></i></span>PULSE</span>';}
function r9Btn(label,action,id='',opts={}){
 return '<button type="button" class="r9-btn'+(opts.primary?' primary':'')+(opts.selected?' is-selected':'')+(opts.extra?' '+opts.extra:'')+'" data-action="'+action+'" data-id="'+esc(id)+'"'+(opts.pressed!==undefined?' aria-pressed="'+opts.pressed+'"':'')+(action==='r9-mobile-filters'?' aria-expanded="'+r9MobileFilters+'"':'')+(opts.disabled?' disabled':'')+(opts.aria?' aria-label="'+esc(opts.aria)+'"':'')+'>'+(opts.icon?r1Icon(opts.icon):'')+'<span>'+esc(label)+'</span></button>';
}
function r9Mark(type,selected=false){return '<span class="r9-mark '+type.toLowerCase()+(selected?' selected':'')+'" aria-hidden="true"><i></i></span>';}
function r9Pic(photo,cls='',thumb=false){
 if(!photo)return '<span class="r9-photo-placeholder '+cls+'" aria-hidden="true">'+r1Icon('company')+'</span>';
 const label=photo==='Semiconductor-Research'?'Illustrative semiconductor research cleanroom':photo==='Battery-Research'?'Illustrative battery testing laboratory':photo==='Mobility-Research'?'Illustrative vehicle assembly line':photo==='Cloud-Research'?'Illustrative data centre cabling':'Illustrative container port';
 return '<img class="r9-photo '+cls+'" src="assets/r9/R9-'+photo+(thumb?'-thumb':'')+'.webp" alt="'+label+'" loading="eager" decoding="async" width="'+(thumb?240:1000)+'" height="'+(thumb?160:667)+'">';
}
function r9Select(id,label,value,options,extra=''){
 return '<label class="r9-select '+extra+'"><select id="'+id+'" aria-label="'+esc(label)+'">'+options.map(o=>'<option value="'+esc(o)+'"'+(o===value?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select>'+r1Icon('chevron')+'</label>';
}
function r9SearchBox(id,label,value,placeholder){
 return '<label class="r9-search">'+r1Icon('search')+'<input id="'+id+'" type="search" aria-label="'+esc(label)+'" placeholder="'+esc(placeholder)+'" value="'+esc(value)+'"></label>';
}
function r9Tabs(){
 return '<nav class="r9-tabs" aria-label="Company Radar views">'+[['signals','Signal field','Signals'],['regions','Regional view','Regions'],['watchlist','Watchlist','Watchlist']].map(([id,a,b])=>'<button type="button" data-action="r9-view" data-id="'+id+'" class="'+(id===r9View?'active':'')+'"'+(id===r9View?' aria-current="page"':'')+'><span class="r9-tab-desktop">'+a+'</span><span class="r9-tab-mobile">'+b+'</span></button>').join('')+'<span class="r9-demo">DEMO WORKSPACE</span></nav>';
}
function r9ByPrefs(s){return r9Prefs.types.includes(s.type)&&r9Prefs.evidenceStatus!=='verified';}
function r9Filtered(){
 return r9Order.map(r9Signal).filter(s=>{
 const c=r9Co(s.companyId),q=r9Search.trim().toLowerCase();
 return (!q||[s.company,s.title,s.type,s.sector].some(v=>v.toLowerCase().includes(q)))&&(r9Sector==='All sectors'||s.sector===r9Sector)&&(r9Type==='All signal types'||s.type===r9Type)&&s.week>=5-r9Weeks&&(!r9LensFilter||c.lenses.includes(r9LensFilter)&&r9RegionDetails[r9LensFilter].types.includes(s.type))&&(!r9CompanyFilter||s.companyId===r9CompanyFilter)&&(!r9OnlyWatch||r9ByPrefs(s));
 });
}
function r9ChooseVisible(list){if(!list.some(s=>s.id===r9Selected))r9Selected=list[0]?.id||null;return r9Signal(r9Selected)}
function r9Legend(){return '<div class="r9-legend" aria-label="Signal types">'+r9Types.map(t=>'<span>'+r9Mark(t)+esc(t)+'</span>').join('')+'</div>';}
function r9Timeline(list,selected){
 const weeks=Array.from({length:r9Weeks},(_,i)=>5-r9Weeks+i);
 const cos=r9Companies.filter(c=>list.some(s=>s.companyId===c.id));
 if(!list.length)return '<p class="r9-empty">No matching sample signals. Try changing the filters.</p>';
 return '<div class="r9-timeline" style="--r9-weeks:'+weeks.length+'" role="table" aria-label="Sample signal timeline, by company and illustrative week"><div class="r9-time-row r9-time-head" role="row"><span role="columnheader"><span class="r9-sr">Company</span></span>'+weeks.map(w=>'<span role="columnheader"><span class="r9-week-desktop">Week '+w+'</span><span class="r9-week-mobile">W'+w+'</span></span>').join('')+'</div>'+cos.map((c,i)=>'<div class="r9-time-row" role="row"><span class="r9-time-company" role="rowheader"><span class="r9-company-desktop">'+esc(c.name)+'</span><span class="r9-company-mobile">'+esc(c.short)+'</span></span>'+weeks.map(w=>{
 const s=list.find(v=>v.companyId===c.id&&v.week===w),active=s&&s.id===selected?.id;
 return '<div role="cell" class="r9-time-cell'+(w===selected?.week?' week-selected':'')+'">'+(s?'<button type="button" class="r9-time-mark" data-action="r9-signal" data-id="'+s.id+'" aria-pressed="'+!!active+'" aria-label="'+esc(s.company+', week '+w+', '+s.type+', '+s.title)+'" title="'+esc(s.title)+'">'+r9Mark(s.type,active)+'</button>':'')+'</div>';
 }).join('')+'</div>').join('')+'</div>';
}
function r9Feed(list,selected){return '<section class="r9-feed"><div class="r9-feed-head"><h3>Signal feed</h3><span class="r9-meta">'+(list.length>3?'First 3 of '+list.length:list.length)+' sample research prompt'+(list.length===1?'':'s')+(list.length>3?' · scroll for more':'')+'</span></div><div class="r9-feed-scroll" tabindex="0" aria-label="Signal feed, scroll for more prompts">'+(list.length?list.map(s=>'<button type="button" class="r9-feed-row'+(selected?.id===s.id?' active':'')+'" data-action="r9-signal" data-id="'+s.id+'" aria-pressed="'+(selected?.id===s.id)+'">'+r9Mark(s.type)+'<span class="r9-feed-copy"><strong>'+esc(s.title)+'</strong><small>'+esc(s.company)+' · '+s.type+'</small></span><span class="r9-meta">Week '+s.week+'</span></button>').join(''):'<p class="r9-empty">No research prompts match these filters.</p>')+'</div></section>';}
function r9Inspector(s){
 if(!s)return '<aside class="r9-inspector"><h2>Signal inspector</h2><p class="r9-empty">Choose a matching signal to examine its evidence.</p></aside>';
 const c=r9Co(s.companyId),saved=r9Saved.includes(s.id),labels=r9EvidenceLabels[s.id]||['Primary evidence','Supporting evidence'];
 return '<aside class="r9-inspector r9-signal-inspector" aria-labelledby="r9-inspector-title"><h2 id="r9-inspector-title">Signal inspector</h2><div class="r9-inspector-body">'+r9Pic(c.photo,'r9-inspector-photo')+'<div class="r9-inspector-copy"><p class="r9-eyeline">'+s.type.toUpperCase()+' / SAMPLE SIGNAL</p><h3>'+esc(s.title)+'</h3><p class="r9-meta">'+esc(s.company)+' · Week '+s.week+'</p><span class="r9-source">SOURCE NEEDED</span><p class="r9-body-copy">'+esc(r9Prompt[s.id]||'Research prompt: examine '+s.title.toLowerCase()+' using primary evidence. No actual event or company outcome is represented.')+'</p></div></div><div class="r9-mobile-context"><p class="r9-body-copy">'+esc(r9Prompt[s.id]||'Research prompt: examine '+s.title.toLowerCase()+' using primary evidence. No actual event or company outcome is represented.')+'</p></div><div class="r9-evidence"><h4>Evidence to check</h4>'+s.evidenceChecklist.map((v,i)=>'<div class="r9-evidence-row">'+r1Icon('document')+'<div><strong>'+esc(labels[i]||'Evidence')+'</strong><small>'+esc(v)+'</small></div></div>').join('')+'</div><div class="r9-actions">'+r9Btn(saved?'Saved signal':'Save signal','r9-save',s.id,{primary:true,icon:'saved',pressed:saved})+r9Btn('Open dossier','r9-dossier',c.record,{icon:'document'})+'</div></aside>';
}
function r9FilterBar(){
 const sectors=['All sectors',...r9Companies.map(c=>c.sector)];
 if(r9View==='signals')return '<div class="r9-filter r9-signal-filter">'+r9SearchBox('r9-query','Search companies or signals',r9Search,'Search companies or signals…')+r9Btn('Filters','r9-mobile-filters','',{extra:'r9-mobile-filter-toggle'})+'<div class="r9-filter-options'+(r9MobileFilters?' expanded':'')+'">'+r9Select('r9-sector','Sector',r9Sector,sectors)+r9Select('r9-type','Signal type',r9Type,['All signal types',...r9Types])+r9Select('r9-weeks','Time window',r9Weeks+' week'+(r9Weeks===1?'':'s'),['4 weeks','2 weeks','1 week'])+'</div>'+r9Btn('Manage watchlist','r9-view','watchlist',{icon:'alerts',extra:'r9-filter-end'})+'</div>';
 if(r9View==='regions')return '<div class="r9-filter r9-region-filter">'+r9Select('r9-region','Region',r9RegionFilter,['All regions',...r9Data.regionLenses.map(r=>r.label)],'r9-mobile-first')+r9Btn('Filters','r9-mobile-filters','',{extra:'r9-mobile-filter-toggle'})+'<div class="r9-filter-options'+(r9MobileFilters?' expanded':'')+'">'+r9Select('r9-sector','Sector',r9Sector,sectors)+r9Select('r9-type','Signal type',r9Type,['All signal types',...r9Types])+'</div>'+r9Btn('Reset filters','r9-reset-regions','',{extra:'r9-filter-end'})+'</div>';
 return '<div class="r9-filter r9-watch-filter'+(r9MobileFilters?' expanded':'')+'">'+r9Btn('Filter watchlist','r9-mobile-filters','',{extra:'r9-mobile-filter-toggle'})+r9SearchBox('r9-watch-query','Search followed companies',r9WatchSearch,'Search followed companies…')+r9Select('r9-watch-sector','Sector',r9WatchSector,sectors)+r9Btn('Add company','r9-add-company','',{icon:'company',primary:true,extra:'r9-filter-end'})+'</div>';
}
function r9SignalsContent(){
 const list=r9Filtered(),sel=r9ChooseVisible(list);
 const context=[r9LensFilter?r9Region(r9LensFilter).label:null,r9CompanyFilter?r9Co(r9CompanyFilter).name:null,r9OnlyWatch?'Watchlist preferences':null].filter(Boolean);
 return (context.length?'<div class="r9-context"><span>Filtered by '+esc(context.join(' · '))+'</span>'+r9Btn('Clear view filter','r9-clear-context')+'</div>':'')+'<div class="r9-layout r9-signal-layout"><div class="r9-canvas"><div class="r9-canvas-heading"><div><h2>Signal field</h2><p class="r9-meta"><span class="r9-tab-desktop">Example signal timeline · select a mark to inspect the research question.</span><span class="r9-tab-mobile">Sample timeline · tap a signal</span></p></div>'+r9Legend()+'</div>'+r9Timeline(list,sel)+ (sel?'<p class="r9-selection">Selected · Week '+sel.week+' / '+esc(sel.title)+'</p>':'')+r9Feed(list,sel)+'</div>'+r9Inspector(sel)+'</div>';
}
function r9RegionFits(r){
 const regionName=r9RegionFilter==='All regions'||r.label===r9RegionFilter;
 return regionName&&r9Companies.some(c=>(r9Sector==='All sectors'||c.sector===r9Sector)&&c.lenses.includes(r.id)&&r9Data.signals.some(s=>s.companyId===c.id&&(r9Type==='All signal types'||s.type===r9Type)&&r9RegionDetails[r.id].types.includes(s.type)));
}
function r9RegionCanvas(){
 const coords={capital:[318,96],central:[410,207],southwest:[272,323],southeast:[605,322]};
 const visible=r9Data.regionLenses.filter(r9RegionFits);
 if(!visible.some(r=>r.id===r9RegionSelected))r9RegionSelected=visible[0]?.id||null;
 const active=r9RegionSelected,selected=r9Region(active);
 return '<div class="r9-layout r9-region-layout"><div class="r9-canvas"><div class="r9-canvas-heading"><div><h2>Regional research canvas</h2><p class="r9-meta"><span class="r9-tab-desktop">Schematic geographic lenses · example links between research questions.</span><span class="r9-tab-mobile">Schematic · not to scale</span></p></div></div><div class="r9-map" role="group" aria-label="Illustrative regional research relationships, schematic and not to scale"><div class="r9-map-label">KOREA / REGIONAL LENSES</div><span class="r9-north" aria-hidden="true">N<svg width="16" height="36" viewBox="0 0 16 36" fill="none" stroke="currentColor"><path d="M8 35V3M2 10L8 3L14 10"/></svg></span><svg class="r9-map-lines" viewBox="0 0 880 438" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:4},(_,i)=>'<path d="M30 '+(129+i*64)+'H850" class="r9-grid-line"/>').join('')+Array.from({length:5},(_,i)=>'<path d="M'+(173+i*125)+' 36V408" class="r9-grid-line"/>').join('')+r9Data.illustrativeRegionalLinks.map(([a,b])=>'<line x1="'+coords[a][0]+'" y1="'+coords[a][1]+'" x2="'+coords[b][0]+'" y2="'+coords[b][1]+'" class="r9-link-line '+((a===active||b===active)&&visible.some(r=>r.id===a)&&visible.some(r=>r.id===b)?'active':'')+'"/>').join('')+'</svg>'+r9Data.regionLenses.map(r=>'<button type="button" class="r9-node '+r.id+(r.id===active?' active':'')+(!visible.includes(r)?' filtered':'')+'" style="--node-x:'+coords[r.id][0]/8.8+'%;--node-y:'+coords[r.id][1]/4.38+'%" data-action="r9-region-node" data-id="'+r.id+'" aria-pressed="'+(r.id===active)+'" aria-label="'+esc(r.label+': '+r.question)+'"'+(!visible.includes(r)?' disabled':'')+'><span class="r9-node-dot"><i></i></span><span class="r9-node-copy"><strong>'+esc(r.label)+'</strong><small>'+esc(r.question)+'</small></span></button>').join('')+'<div class="r9-map-foot"><span><i></i>Illustrative research link</span><span>Schematic · not to scale</span></div></div><div class="r9-region-selection">'+(selected?'<p><strong>Selected region</strong><b>'+esc(selected.label)+'</b></p><p class="r9-body-copy">'+(active==='southeast'?'Explore questions about maritime logistics, manufacturing and supply-chain connectivity.':esc(selected.question)+'.')+' Regions are analytical lenses, not verified company locations.</p>':'<p class="r9-empty">No regional lenses match these filters.</p>')+'</div></div>'+r9RegionInspector(selected)+'</div>';
}
function r9RegionInspector(r){
 if(!r)return '<aside class="r9-inspector"><h2>Regional inspector</h2><p class="r9-empty">Change the filters to select a region.</p></aside>';
 const d=r9RegionDetails[r.id],saved=r9SavedRegions.includes(r.id);
 return '<aside class="r9-inspector r9-regional-inspector"><h2>Regional inspector</h2><div class="r9-inspector-body">'+r9Pic(d.photo,'r9-inspector-photo')+'<div class="r9-inspector-copy"><p class="r9-eyeline">'+esc(r.label.toUpperCase())+' / RESEARCH LENS</p><h3>'+esc(r.question)+'</h3><span class="r9-source">SOURCE NEEDED</span><p class="r9-body-copy">'+esc(d.body)+'</p></div></div><div class="r9-mobile-context"><p class="r9-body-copy">'+esc(d.body)+'</p></div><div class="r9-evidence"><h4>Evidence to examine</h4>'+d.evidence.map(v=>'<div class="r9-evidence-row">'+r1Icon('document')+'<strong>'+esc(v)+'</strong></div>').join('')+'</div><div class="r9-actions">'+r9Btn(saved?'Saved region':'Save region','r9-save-region',r.id,{primary:true,icon:'saved',pressed:saved})+r9Btn('View signals','r9-region-signals',r.id)+'</div></aside>';
}
function r9WatchRows(){
 const q=r9WatchSearch.toLowerCase().trim(),list=r9Followed.map(r9Co).filter(c=>c&&(r9WatchSector==='All sectors'||r9WatchSector===c.sector)&&(!q||[c.name,c.sector].some(s=>s.toLowerCase().includes(q))));
 return '<div class="r9-watch-head"><h2>My company watchlist</h2><p class="r9-meta">'+list.length+' followed compan'+(list.length===1?'y':'ies')+' · browser-local research watchlist.</p></div><div class="r9-watch-list">'+(list.length?list.map(c=>{
 const allowed=r9Order.map(r9Signal).filter(s=>s.companyId===c.id&&r9ByPrefs(s)),featured=r9Signal(c.featured);
 // The title is an example research prompt; preferences control the filtered view, never imply live alerts.
 const prompt=allowed.length?featured||allowed[0]:null;
 return '<div class="r9-watch-row">'+r9Pic(c.photo,'r9-watch-photo',true)+'<div class="r9-watch-copy"><h3>'+esc(c.name)+'</h3><p class="r9-meta">'+esc(c.sector)+'</p><p class="r9-watch-prompt" title="Illustrative featured research question; View signals applies alert preferences.">'+esc(prompt?.title||'No sample signals match preferences')+'</p></div><div class="r9-watch-actions">'+r9Btn('Following','r9-follow',c.id,{icon:'alerts',selected:true,pressed:true,aria:'Unfollow '+c.name})+r9Btn('View signals','r9-watch-signals',c.id)+'</div></div>';
 }).join(''):'<p class="r9-empty">No followed companies match. Add a company or change the filters.</p>')+'</div>';
}
function r9SavedList(){
 const list=r9Saved.map(r9Signal).filter(Boolean),regions=r9SavedRegions.map(r9Region).filter(Boolean);
 return '<section class="r9-saved"><div class="r9-feed-head"><h3>Saved signals</h3><span class="r9-meta">'+list.length+' saved signal'+(list.length===1?'':'s')+'</span></div>'+ (list.length?list.map(s=>'<div class="r9-saved-row">'+r9Pic(r9Co(s.companyId).photo,'r9-watch-photo',true)+'<div class="r9-watch-copy"><h4>'+esc(s.title)+'</h4><p class="r9-meta">'+esc(s.company)+' · '+s.type+' · Example signal</p></div><div class="r9-watch-actions">'+r9Btn('Open signal','r9-open-saved',s.id,{primary:true})+r9Btn('Remove','r9-save',s.id,{aria:'Remove '+s.title})+'</div></div>').join(''):'<p class="r9-empty">No saved signals yet. Save one from the Signal Field.</p>')+(regions.length?'<div class="r9-feed-head"><h3>Saved regions</h3><span class="r9-meta">'+regions.length+' saved</span></div>'+regions.map(r=>'<div class="r9-saved-region"><div><strong>'+esc(r.label)+'</strong><p class="r9-meta">'+esc(r.question)+'</p></div>'+r9Btn('Open region','r9-open-region',r.id)+r9Btn('Remove','r9-save-region',r.id,{aria:'Remove '+r.label})+'</div>').join(''):'')+'</section>';
}
function r9Preferences(){
 return '<aside class="r9-inspector r9-preferences"><h2>Alert preferences</h2><p class="r9-body-copy">Choose which research signals should appear in your watchlist.</p><form id="r9-prefs" class="r9-prefs-form"><fieldset><legend>Signal types</legend>'+r9Types.map(t=>'<label class="r9-choice"><input type="checkbox" name="r9-pref-type" value="'+t+'"'+(r9Draft.types.includes(t)?' checked':'')+'><span>'+t+'</span></label>').join('')+'</fieldset><fieldset><legend>Evidence filter</legend><label class="r9-choice"><input type="radio" name="r9-pref-status" value="all"'+(r9Draft.evidenceStatus==='all'?' checked':'')+'><span>All statuses (including source needed)</span></label><label class="r9-choice"><input type="radio" name="r9-pref-status" value="verified"'+(r9Draft.evidenceStatus==='verified'?' checked':'')+'><span>Verified only</span></label></fieldset><div class="r9-delivery"><h4>Delivery</h4><p class="r9-body-copy">Preferences saved locally. Live news alerts and external notifications are not connected.</p></div><button class="r9-btn primary r9-save-prefs" type="submit">Save preferences</button></form></aside>';
}
function r9Content(){
 return r9View==='regions'?r9RegionCanvas():r9View==='watchlist'?'<div class="r9-layout r9-watch-layout"><div class="r9-canvas"><div id="r9-watch-rows">'+r9WatchRows()+'</div>'+r9SavedList()+'</div>'+r9Preferences()+'</div>':r9SignalsContent();
}
function r9Radar(){
 r9Init();const foot=r9View==='regions'?'Illustrative regional research relationships · Not a map of verified company facilities.':r9View==='watchlist'?'Watchlist and alert preferences are local preview states · No live notifications are connected.':'Illustrative research signals only · No live company or news feed.';
 return '<div class="r9-page"><header class="r9-hero"><h1>Company Radar</h1><p>Follow company research signals and examine the evidence behind them.</p><span class="r9-title-rule" aria-hidden="true"></span></header><div class="r9-body">'+r9Tabs()+r9FilterBar()+'<div id="r9-content">'+r9Content()+'</div><footer class="r9-footer">'+foot+'</footer></div></div>';
}
function r9Refresh(){
 if(state.page!=='radar')return;
 const focus=p04CaptureFocus();$('#r9-content').innerHTML=r9Content();p04RestoreFocus(focus);
 if(r9View==='signals')p04Announce(r9Filtered().length+' sample research signals');
}
function r9ToggleFollow(id){
 if(!r9Co(id))return;
 const had=r9Followed.includes(id);r9Followed=had?r9Followed.filter(x=>x!==id):[...r9Followed,id];put('r9_followed',r9Followed);
 // Preserve existing Alerts behavior and reflect explicit Radar follow changes in that shared collection.
 const record=r9Co(id).record;state.alerts=had?state.alerts.filter(x=>x!==record):[...new Set([...state.alerts,record])];put('alerts',state.alerts);
 toast(had?'Company unfollowed':'Company followed locally');
}
function r9Picker(){
 openModal('Add company','<div class="r9-picker"><p class="r9-body-copy">Follow companies from the existing Company Intel archive.</p>'+r9Companies.map(c=>'<div class="r9-picker-row"><div><strong>'+esc(c.name)+'</strong><p class="r9-meta">'+esc(c.sector)+'</p></div>'+r9Btn(r9Followed.includes(c.id)?'Following':'Follow','r9-picker-follow',c.id,{pressed:r9Followed.includes(c.id),selected:r9Followed.includes(c.id)})+'</div>').join('')+r9Btn('Done','r9-picker-done','',{primary:true})+'</div>');
}
const r9Go=v=>route('radar',v==='signals'?null:v);
function r9ClearContext(){r9LensFilter=null;r9CompanyFilter=null;r9OnlyWatch=false;}
function r9ResetSignalFilters(){r9Search='';r9Sector='All sectors';r9Type='All signal types';r9Weeks=4;r9ClearContext();}
const r9Actions={
 'r9-view':id=>{if(!['signals','regions','watchlist'].includes(id))return;r9MobileFilters=false;if(id==='signals'&&r9View!=='signals')r9ClearContext();r9Go(id)},
 'r9-signal':id=>{if(r9Filtered().some(s=>s.id===id)){r9Selected=id;const scroll=$('.r9-feed-scroll')?.scrollTop||0;r9Refresh();if($('.r9-feed-scroll'))$('.r9-feed-scroll').scrollTop=scroll;p04Announce('Selected '+r9Signal(id).title);}},
 'r9-save':id=>{if(!r9Signal(id))return;const had=r9Saved.includes(id);r9Saved=had?r9Saved.filter(x=>x!==id):[id,...r9Saved];put('r9_saved',r9Saved);r9Refresh();toast(had?'Signal removed from saved':'Signal saved locally')},
 'r9-dossier':id=>{if(r9Companies.some(c=>c.record===id))route('company',id)},
 'r9-region-node':id=>{if(r9Region(id)&&r9RegionFits(r9Region(id))){r9RegionSelected=id;r9Refresh();p04Announce('Selected '+r9Region(id).label)}},
 'r9-save-region':id=>{if(!r9Region(id))return;const had=r9SavedRegions.includes(id);r9SavedRegions=had?r9SavedRegions.filter(r=>r!==id):[...r9SavedRegions,id];put('r9_regions',r9SavedRegions);r9Refresh();toast(had?'Region removed':'Region saved locally')},
 'r9-region-signals':id=>{if(!r9Region(id))return;r9Search='';r9CompanyFilter=null;r9OnlyWatch=false;r9LensFilter=id;r9Weeks=4;r9Go('signals')},
 'r9-reset-regions':()=>{r9RegionFilter='All regions';r9Sector='All sectors';r9Type='All signal types';r9RegionSelected='southeast';render()},
 'r9-clear-context':()=>{r9ClearContext();r9Refresh()},
 'r9-follow':id=>{r9ToggleFollow(id);r9Refresh()},
 'r9-add-company':()=>r9Picker(),
 'r9-picker-follow':id=>{r9ToggleFollow(id);r9Picker();r9Refresh()},
 'r9-picker-done':()=>{$('#modal').close();r9Refresh()},
 'r9-watch-signals':id=>{if(!r9Co(id))return;r9ResetSignalFilters();r9CompanyFilter=id;r9OnlyWatch=true;r9Go('signals')},
 'r9-open-saved':id=>{if(!r9Signal(id))return;route('radar',id)},
 'r9-open-region':id=>{if(!r9Region(id))return;r9RegionFilter='All regions';r9Sector='All sectors';r9Type='All signal types';r9RegionSelected=id;r9Go('regions')},
 'r9-mobile-filters':()=>{r9MobileFilters=!r9MobileFilters;const el=$('.r9-filter-options');if(el){el.classList.toggle('expanded',r9MobileFilters);$('.r9-mobile-filter-toggle')?.setAttribute('aria-expanded',String(r9MobileFilters))}else if(r9View==='watchlist'){ $('.r9-watch-filter')?.classList.toggle('expanded',r9MobileFilters);$('.r9-mobile-filter-toggle')?.setAttribute('aria-expanded',String(r9MobileFilters))}}
};
document.addEventListener('input',e=>{
 if(state.page!=='radar')return;
 if(e.target.id==='r9-query'){r9Search=e.target.value;r9Refresh()}
 if(e.target.id==='r9-watch-query'){r9WatchSearch=e.target.value;$('#r9-watch-rows').innerHTML=r9WatchRows()}
});
document.addEventListener('change',e=>{
 if(state.page!=='radar')return;const t=e.target;
 if(t.id==='r9-sector'){r9Sector=t.value;r9Refresh()}
 if(t.id==='r9-type'){r9Type=t.value;r9Refresh()}
 if(t.id==='r9-weeks'){r9Weeks=parseInt(t.value,10);r9Refresh()}
 if(t.id==='r9-region'){r9RegionFilter=t.value;r9Refresh()}
 if(t.id==='r9-watch-sector'){r9WatchSector=t.value;$('#r9-watch-rows').innerHTML=r9WatchRows()}
 if(t.name==='r9-pref-type')r9Draft.types=t.checked?[...new Set([...r9Draft.types,t.value])]:r9Draft.types.filter(x=>x!==t.value);
 if(t.name==='r9-pref-status')r9Draft.evidenceStatus=t.value;
});
document.addEventListener('submit',e=>{if(e.target.id!=='r9-prefs')return;e.preventDefault();r9Prefs={types:[...r9Draft.types],evidenceStatus:r9Draft.evidenceStatus};put('r9_preferences',r9Prefs);r9Refresh();toast('Preferences saved locally')});
