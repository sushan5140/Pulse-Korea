'use strict';
// R3: faculty-only view state and rendering; uses the existing fictional catalogue.
const r3Institution={f1:'KAIST',f2:'POSTECH',f3:'SNU',f4:'UNIST',f5:'Yonsei'};
const r3Initials={f1:'HS',f2:'PM',f3:'LJ',f4:'KD',f5:'CY'};
const r3Tabs=['Overview','Publications','Projects','Collaborators','Lab & Students'];
const r3Themes=['AI','Materials','Economics','Business'];
let r3Mode='list',r3Tab='Overview',r3InstitutionFilter='All institutions',r3Sort='Relevance',r3More=false,r3SavedOnly=false,r3CompareSelection=null,r3Zoom=1,r3DiffOnly=false;
const r3Icon=(name,extra='')=>r2Icon(name,extra);
function r3OnEnter(){
 r3Mode='list';r3Tab='Overview';r3InstitutionFilter='All institutions';r3Sort='Relevance';r3More=false;r3SavedOnly=false;r3Zoom=1;
 if(r3CompareSelection===null){const a=read('r3-faculty-compare',[]);r3CompareSelection=Array.isArray(a)?[...new Set(a.filter(id=>r3Institution[id]))].slice(0,3):[]}
}
function r3Nav(){
 r1Nav();
 $('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Faculty Intelligence</strong>';
 $('#r1-command').innerHTML=r1Icon('search')+'<span>Search researchers, topics, institutions…</span><span class="r1-shortcut"><kbd>Ctrl</kbd><kbd>K</kbd></span>';
}
function r3Filtered(){
 const q=state.query.toLowerCase().trim();
 const rs=fac.filter(r=>(!q||[r.name,r.sub,r.focus,r.region,r.fields.Discipline,...r.tags].join(' ').toLowerCase().includes(q))&&(state.region==='All regions'||r.region===state.region)&&(state.focus==='All topics'||r.focus===state.focus||r.tags.includes(state.focus))&&(r3InstitutionFilter==='All institutions'||r3Institution[r.id]===r3InstitutionFilter)&&(!r3SavedOnly||state.saved.includes(r.id)));
 if(r3Sort==='Name A–Z')rs.sort((a,b)=>a.name.localeCompare(b.name));if(r3Sort==='Institution A–Z')rs.sort((a,b)=>r3Institution[a.id].localeCompare(r3Institution[b.id]));
 return rs;
}
function r3Selected(list){if(!list.some(r=>r.id===state.selected)){state.selected=list[0]?.id||null;r3Tab='Overview'}return list.find(r=>r.id===state.selected)}
function r3Options(values,selected){return values.map(v=>'<option '+(v===selected?'selected':'')+' value="'+esc(v)+'">'+esc(v)+'</option>').join('')}
function r3Filter(label,id,values,selected){return '<label class="r3-select"><span>'+esc(label)+'</span><span class="r3-select-wrap"><select id="'+id+'">'+r3Options(values,selected)+'</select>'+r1Icon('chevron')+'</span></label>'}
function r3FilterBar(){
 return '<div class="r3-filterbar">'+r3Filter('Topic','filter-focus',['All topics',...r3Themes,...new Set(fac.flatMap(r=>r.tags))],state.focus)+r3Filter('Institution','r3-institution',['All institutions',...Object.values(r3Institution)],r3InstitutionFilter)+r3Filter('Region','filter-region',['All regions',...new Set(fac.map(r=>r.region))],state.region)+'<button class="r3-filter-toggle '+(r3More?'active':'')+'" data-action="r3-filters" aria-expanded="'+r3More+'">'+r3Icon('sliders')+' More filters'+((state.query||r3SavedOnly)?'<span class="r3-filter-dot"></span>':'')+'</button><div class="r3-mode" aria-label="Faculty view"><button class="'+(r3Mode==='list'?'active':'')+'" data-action="r3-mode" data-id="list" aria-pressed="'+(r3Mode==='list')+'">'+r3Icon('list')+' List</button><button class="'+(r3Mode==='map'?'active':'')+'" data-action="r3-mode" data-id="map" aria-pressed="'+(r3Mode==='map')+'">'+r3Icon('network')+' Research Map</button></div><span class="r3-demo">DEMO DATA</span></div><div class="r3-more" '+(r3More?'':'hidden')+'><label class="r3-search">'+r1Icon('search')+'<input id="filter-query" value="'+esc(state.query)+'" placeholder="Search researcher names or topics" aria-label="Filter researchers by name or topic"></label><label class="r3-saved-check"><input type="checkbox" id="r3-saved-only" '+(r3SavedOnly?'checked':'')+'> Saved only</label><button class="r3-text" data-action="r3-reset">Reset filters</button></div>';
}
function r3Faculty(){
 if(r3CompareSelection===null)r3OnEnter();
 return '<div class="r3-page"><section class="r3-hero"><h1>Faculty Intelligence</h1><p>Find researchers by expertise, not just institution.</p><span class="r3-rule"></span></section><div class="r3-body">'+r3FilterBar()+'<div id="r3-content">'+r3Content()+'</div><div id="r3-tray">'+(r3Mode==='list'||r3CompareSelection.length?r3Tray():'')+'</div></div></div>';
}
function r3Content(){const list=r3Filtered(),r=r3Selected(list);return r3Mode==='map'?r3Map(list,r):'<div class="r3-layout"><section class="r3-directory" aria-label="Researcher directory">'+r3List(list)+'</section><section class="r3-dossier" id="r3-dossier" aria-label="Researcher dossier">'+(r?r3Dossier(r):r3Empty())+'</section></div>'}
function r3List(list){
 const any=list.some(r=>r3CompareSelection.includes(r.id)),all=list.length&&list.every(r=>r3CompareSelection.includes(r.id));
 return '<div class="r3-list-tools"><b>'+list.length+' researcher '+(list.length===1?'profile':'profiles')+'</b><label class="r3-sort">Sort: <select id="r3-sort" aria-label="Sort researchers">'+r3Options(['Relevance','Name A–Z','Institution A–Z'],r3Sort)+'</select></label></div><div class="r3-table" role="table" aria-label="Example researchers"><div class="r3-thead" role="row"><div role="columnheader"><input type="checkbox" class="r3-check" id="r3-select-visible" aria-label="Select or clear up to three visible profiles" '+(all?'checked':'')+' '+(!list.length?'disabled':'')+' data-partial="'+(any&&!all)+'"></div><div role="columnheader"><button class="r3-header-sort" data-action="r3-sort-name">Researcher <span>↕</span></button></div><div role="columnheader">Institution</div><div role="columnheader">Key topics</div></div>'+list.map(r=>'<div class="r3-row '+(r.id===state.selected?'selected':'')+'" role="row"><div role="cell"><input class="r3-check r3-compare-check" type="checkbox" value="'+r.id+'" aria-label="Compare '+esc(r.name)+'" '+(r3CompareSelection.includes(r.id)?'checked':'')+'></div><div role="cell"><button class="r3-row-record" data-action="r3-select" data-id="'+r.id+'" aria-label="Open '+esc(r.name)+' dossier" aria-pressed="'+(r.id===state.selected)+'"><span class="r3-initial-small">'+r3Initials[r.id]+'</span><strong>'+esc(r.name)+'</strong></button></div><div role="cell"><button class="r3-cell" data-action="r3-select" data-id="'+r.id+'">'+r3Institution[r.id]+'</button></div><div role="cell"><button class="r3-cell r3-topic-cell" data-action="r3-select" data-id="'+r.id+'">'+esc(r.tags.slice(0,2).join(', '))+'</button></div></div>').join('')+(!list.length?'<p class="r3-empty">No matching researchers. Adjust your filters.</p>':'')+'</div>';
}
function r3Empty(){return '<div class="r3-empty-dossier">'+r1Icon('faculty')+'<h2>No matching researchers</h2><p>Adjust your filters to explore related expertise.</p><button class="r3-outline" data-action="r3-reset">Reset filters</button></div>'}
function r3Profile(r,compact=false){
 return '<div class="r3-profile '+(compact?'compact':'')+'"><div class="r3-initial">'+r3Initials[r.id]+'</div><div class="r3-profile-text"><div class="r3-profile-name"><h2>'+esc(r.name)+'</h2><span class="r3-demo r3-profile-demo">Illustrative profile</span></div><p>'+r3Institution[r.id]+' <span>·</span> '+esc(r.fields.Discipline)+'</p></div></div>';
}
function r3SavedButton(r){const saved=state.saved.includes(r.id);return '<button class="r3-outline '+(saved?'saved':'')+'" data-action="save" data-id="'+r.id+'" aria-pressed="'+saved+'">'+r1Icon('saved')+' '+(saved?'Saved researcher':'Save researcher')+'</button>'}
function r3Dossier(r){
 return '<div class="r3-dossier-header">'+r3Profile(r)+'<div class="r3-dossier-actions">'+r3SavedButton(r)+'<button class="r3-primary" data-action="r3-compare" '+(r3CompareSelection.length<2?'disabled':'')+'>'+r3Icon('compare')+' Compare ('+r3CompareSelection.length+')</button></div></div><nav class="r3-tabs" aria-label="Researcher dossier sections">'+r3Tabs.map(t=>'<button class="'+(t===r3Tab?'active':'')+'" data-action="r3-tab" data-id="'+esc(t)+'" aria-pressed="'+(t===r3Tab)+'">'+esc(t)+'</button>').join('')+'</nav><div class="r3-dossier-content">'+(r3Tab==='Overview'?r3Overview(r):r3TabContent(r))+'</div>';
}
function r3TopicRows(r){return '<div class="r3-topic-rows">'+r.tags.map(t=>'<button data-action="r3-topic" data-id="'+esc(t)+'"><i></i><b>'+esc(t)+'</b></button>').join('')+'</div>'}
function r3MiniGraph(r){
 const positions=[18,50,78];return '<div class="r3-mini-graph" role="group" aria-label="Illustrative expertise network for '+esc(r.name)+'"><div class="r3-mini-center">'+r3Initials[r.id]+'</div><svg class="r3-mini-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+positions.map(y=>'<line x1="26" y1="50" x2="53" y2="'+y+'" vector-effect="non-scaling-stroke"/>').join('')+'</svg>'+r.tags.map((t,i)=>'<button class="r3-mini-node node-'+i+'" style="--y:'+positions[i]+'%" data-action="r3-topic" data-id="'+esc(t)+'"><i></i><span>'+esc(t)+'</span></button>').join('')+'</div><p class="r3-network-note">Illustrative topic links</p>';
}
function r3Overview(r){return '<div class="r3-overview"><section class="r3-panel"><h3>Research Topics</h3>'+r3TopicRows(r)+'</section><section class="r3-panel r3-network"><h3>Research Network</h3>'+r3MiniGraph(r)+'</section></div>'+r3Records(r,false)+'<div class="r3-dossier-foot"><button class="r3-text" data-action="collection-add" data-id="'+r.id+'">Add to collection</button></div>'}
function r3Records(r,compact){return '<section class="r3-records '+(compact?'compact':'')+'"><div class="r3-records-head"><h3>Research records</h3><span class="r3-demo">DEMO DATA</span>'+(!compact?'<button class="r3-text" data-action="r3-view-all">View all '+r3Icon('arrow')+'</button>':'')+'</div>'+r.docs.map(([title,desc],i)=>r3Record(r,title,desc,i)).join('')+'</section>'}
function r3Record(r,title,desc,i){return '<button class="r3-record" data-action="r3-record" data-id="'+i+'">'+r1Icon('document')+'<span><b>'+esc(title)+'</b><small>'+esc(desc.replace(/ · 2026$/, ''))+'</small></span></button>'}
function r3TabContent(r){
 const idx={Publications:0,Projects:1,Collaborators:2}[r3Tab];
 if(idx!==undefined){const notices=['Sample publication topic, not a verified publication.','Sample project theme, not an active project or opening.','Sample collaboration theme, not a verified collaborator or relationship.'];return '<section class="r3-tab-panel"><h3>'+esc(r3Tab)+'</h3><p>'+notices[idx]+'</p>'+r3Record(r,...r.docs[idx],idx)+'</section>'}
 return '<section class="r3-tab-panel"><h3>Lab & Students</h3><p>No verified lab or student details are available for this illustrative researcher. Consult official institutional directories for actual laboratory details.</p></section>';
}
function r3Map(list,r){
 const groups=r3Themes.map(theme=>({theme,rs:list.filter(x=>x.focus===theme)})).filter(g=>g.rs.length);
 return '<div class="r3-map-layout"><section class="r3-map-main" aria-label="Research theme map"><div class="r3-map-heading"><h2>Research Map</h2><span>Explore researchers by research theme.</span><span class="r3-map-count">'+list.length+' example '+(list.length===1?'profile':'profiles')+'</span><div class="r3-legend"><span><i></i> Researcher</span><span><i></i> Theme</span></div></div><div class="r3-map-scroll" id="r3-map-scroll" tabindex="0" aria-label="Research topic map; use zoom controls below"><div class="r3-map-stage" style="--zoom:'+r3Zoom+'"><div class="r3-map-grid group-count-'+groups.length+'">'+groups.map(g=>r3Cluster(g)).join('')+(!groups.length?'<div class="r3-empty">No matching researcher themes.</div>':'')+'</div></div></div><div class="r3-map-footer"><button class="r3-map-control" data-action="r3-zoom" data-id="in" aria-label="Zoom in" '+(r3Zoom>=1.6?'disabled':'')+'>+</button><button class="r3-map-control" data-action="r3-zoom" data-id="out" aria-label="Zoom out" '+(r3Zoom<=.8?'disabled':'')+'>−</button><button class="r3-map-control" data-action="r3-zoom" data-id="reset" aria-label="Reset map zoom">↺</button><span>'+Math.round(r3Zoom*100)+'%</span><em>Theme links only · no verified collaborations</em></div></section><aside id="r3-map-context" class="r3-map-context" aria-label="Selected researcher">'+(r?r3MapContext(r):r3Empty())+'</aside></div>';
}
function r3Cluster(g){
 return '<section class="r3-cluster members-'+g.rs.length+'" aria-label="'+esc(g.theme)+' theme"><button class="r3-theme-node" data-action="r3-theme" data-id="'+esc(g.theme)+'" title="Filter by '+esc(g.theme)+'">'+esc(g.theme)+'</button><div class="r3-branches">'+'<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+g.rs.map((r,i)=>'<line x1="50" y1="0" x2="'+(g.rs.length===2?(i===0?25:75):50)+'" y2="100" vector-effect="non-scaling-stroke"/>').join('')+'</svg>'+'</div><div class="r3-cluster-members">'+g.rs.map(r=>'<button class="r3-person '+(r.id===state.selected?'selected':'')+'" data-action="r3-select" data-id="'+r.id+'" aria-pressed="'+(r.id===state.selected)+'"><span>'+r3Initials[r.id]+'</span><b>'+esc(r.name)+'</b></button>').join('')+'</div></section>';
}
function r3MapContext(r){return r3Profile(r,true)+'<section class="r3-map-topics"><h3>Research topics</h3>'+r3TopicRows(r)+'</section>'+r3Records(r,true)+'<div class="r3-map-actions"><button class="r3-primary" data-action="r3-open-dossier">'+r1Icon('external')+' Open dossier</button>'+r3SavedButton(r)+'</div>'}
function r3Tray(){
 const rs=r3CompareSelection.map(get).filter(Boolean);
 return '<div class="r3-compare-tray" aria-label="Researcher comparison selection"><div class="r3-compare-title">'+r3Icon('compare')+'<b>Compare ('+rs.length+')</b></div><div class="r3-compare-chips">'+(rs.length?rs.map(r=>'<button data-action="r3-remove-compare" data-id="'+r.id+'" aria-label="Remove '+esc(r.name)+' from comparison">'+esc(r.name.replace('Dr. ',''))+r3Icon('x')+'</button>').join(''):'<span>Select 2–3 researchers to compare</span>')+'</div>'+(rs.length?'<button class="r3-text" data-action="r3-clear-compare">Clear all</button>':'')+'<button class="r3-primary" data-action="r3-compare" '+(rs.length<2?'disabled':'')+'>Compare now '+r3Icon('arrow')+'</button></div>';
}
function r3CompareBody(){
 const rs=r3CompareSelection.map(get).filter(Boolean),keys=['Institution','Region','Discipline','Research focus','Research topics','Profile status'],val=(r,k)=>({'Institution':r3Institution[r.id],'Region':r.region,'Discipline':r.fields.Discipline,'Research focus':r.focus,'Research topics':r.tags.join(' · '),'Profile status':'Illustrative'})[k];
 return '<label class="r3-saved-check"><input id="r3-diff-only" type="checkbox" '+(r3DiffOnly?'checked':'')+'> Show differences only</label><div class="table-scroll"><table class="compare-table"><thead><tr><th>Attribute</th>'+rs.map(r=>'<th>'+esc(r.name)+'</th>').join('')+'</tr></thead><tbody>'+keys.filter(k=>!r3DiffOnly||new Set(rs.map(r=>val(r,k))).size>1).map(k=>'<tr><th scope="row">'+k+'</th>'+rs.map(r=>'<td>'+esc(val(r,k))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="source-note">Fictional profiles for design review. No verified affiliations, publications or current collaborations are represented.</p>';
}
function r3SetIndeterminate(){const t=$('#r3-select-visible');if(t)t.indeterminate=t.dataset.partial==='true'}
function r3Refresh(){if(state.page!=='faculty')return;const sc=$('#r3-map-scroll'),x=sc?.scrollLeft||0,y=sc?.scrollTop||0;$('#r3-content').innerHTML=r3Content();$('#r3-tray').innerHTML=r3Mode==='list'||r3CompareSelection.length?r3Tray():'';r3SetIndeterminate();const next=$('#r3-map-scroll');if(next){next.scrollLeft=x;next.scrollTop=y}}
function r3UpdateFilter(){r3Refresh();const b=$('.r3-filter-dot');if(b&&!state.query&&!r3SavedOnly)b.remove();else if(!b&&(state.query||r3SavedOnly))$('.r3-filter-toggle').insertAdjacentHTML('beforeend','<span class="r3-filter-dot"></span>')}
function r3Persist(){put('r3-faculty-compare',r3CompareSelection)}
const r3Actions={
 'r3-select':id=>{if(!r3Institution[id])return;state.selected=id;r3Tab='Overview';log('Viewed '+get(id).name,id);r3Refresh();if(innerWidth<=850)$('#r3-dossier')?.scrollIntoView({block:'start'})},
 'r3-mode':id=>{if(!['map','list'].includes(id))return;r3Mode=id;r3Tab='Overview';render()},
 'r3-tab':id=>{if(!r3Tabs.includes(id))return;r3Tab=id;r3Refresh()},
 'r3-open-dossier':()=>{r3Mode='list';r3Tab='Overview';render();if(innerWidth<=850)$('#r3-dossier')?.scrollIntoView({block:'start'})},
 'r3-filters':()=>{r3More=!r3More;$('.r3-more').hidden=!r3More;const b=$('.r3-filter-toggle');b.classList.toggle('active',r3More);b.setAttribute('aria-expanded',r3More);if(r3More)$('#filter-query').focus()},
 'r3-reset':()=>{state.query='';state.region='All regions';state.focus='All topics';r3InstitutionFilter='All institutions';r3SavedOnly=false;render()},
 'r3-sort-name':()=>{r3Sort=r3Sort==='Name A–Z'?'Relevance':'Name A–Z';r3Refresh()},
 'r3-topic':id=>{state.focus=state.focus===id?'All topics':id;r3Mode='list';render()},
 'r3-theme':id=>{state.focus=state.focus===id?'All topics':id;render()},
 'r3-zoom':id=>{r3Zoom=id==='reset'?1:Math.max(.8,Math.min(1.6,Math.round((r3Zoom+(id==='in'?.2:-.2))*10)/10));r3Refresh();if(id==='reset'){$('#r3-map-scroll').scrollLeft=0;$('#r3-map-scroll').scrollTop=0}},
 'r3-remove-compare':id=>{r3CompareSelection=r3CompareSelection.filter(x=>x!==id);r3Persist();r3Refresh()},
 'r3-clear-compare':()=>{r3CompareSelection=[];r3Persist();r3Refresh()},
 'r3-compare':()=>{if(r3CompareSelection.length<2)return;r3DiffOnly=false;openModal('Compare researchers',r3CompareBody())},
 'r3-record':id=>{const r=get(state.selected),doc=r?.docs[Number(id)];if(!doc)return;openModal(esc(doc[0]),'<p class="dossier-copy">'+esc(doc[1])+'</p><p class="source-note">Illustrative topic in '+esc(r.name)+'’s fictional dossier. No verified publication, project or collaboration is asserted.</p>')},
 'r3-view-all':()=>{const r=get(state.selected);if(!r)return;openModal('Research records',r.docs.map(([a,b])=>'<div class="evidence"><div><b>'+esc(a)+'</b><p>'+esc(b)+'</p></div></div>').join('')+'<p class="source-note">Illustrative records only.</p>')}
};
document.addEventListener('change',e=>{
 if(typeof state==='undefined'||state.page!=='faculty')return;const t=e.target;
 if(t.id==='r3-institution'){r3InstitutionFilter=t.value;r3Refresh()}
 if(t.id==='r3-sort'){r3Sort=t.value;r3Refresh()}
 if(t.id==='r3-saved-only'){r3SavedOnly=t.checked;r3UpdateFilter()}
 if(t.id==='r3-diff-only'){r3DiffOnly=t.checked;openModal('Compare researchers',r3CompareBody());$('#r3-diff-only').focus()}
 if(t.classList.contains('r3-compare-check')){if(t.checked&&r3CompareSelection.length>=3){t.checked=false;toast('Select up to three researchers');return}r3CompareSelection=t.checked?[...new Set([...r3CompareSelection,t.value])]:r3CompareSelection.filter(x=>x!==t.value);r3Persist();r3Refresh()}
 if(t.id==='r3-select-visible'){const ids=r3Filtered().map(r=>r.id),has=ids.some(id=>r3CompareSelection.includes(id));if(has)r3CompareSelection=r3CompareSelection.filter(id=>!ids.includes(id));else r3CompareSelection=[...new Set([...r3CompareSelection,...ids])].slice(0,3);r3Persist();r3Refresh()}
});
