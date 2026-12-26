'use strict';
// R6 Research Lab. All state and listeners below are route-scoped.
// These prompts are illustrative questions, not claims of verified evidence.
const r6Details = {
 d1:{cover:'R6-Semiconductor-Photo-Folio.webp',summary:'Map the relationship between research institutions, component suppliers and device manufacturers.',question:'Where do institutional research and industrial capabilities intersect?',gaps:['Which links are documented rather than assumed?','Where are evidence gaps across the value chain?','Which topics could connect universities and firms?'],outline:['Map institutions and suppliers','Collect primary evidence','Separate confirmed links from hypotheses'],sources:['Institutional lab directories','Official company reports','Publications & datasets']},
 d2:{cover:'R6-Scientific-ML-Photo-Folio.webp',summary:'Identify relevant models, universities and research groups. Separate general thematic overlap from confirmed collaborations.',question:'Which scientific ML research directions are supported by reproducible evidence?',gaps:['Which models have public benchmark results?','Where are the limits of existing evaluations?','Which groups have documented expertise?'],outline:['Map research themes and groups','Review papers, datasets and benchmarks','Identify testable research questions'],sources:['Research group directories','Peer-reviewed publications','Benchmark datasets & code']},
 d3:{cover:'R6-Energy-Storage-Photo-Folio.webp',summary:'Trace the materials, manufacturing and downstream actor categories in a battery value chain.',question:'Where could materials research inform the energy storage value chain?',gaps:['Which supply-chain links have primary evidence?','Where do evidence gaps limit comparisons?','Which technical questions remain open?'],outline:['Map materials and manufacturing stages','Collect company and technical evidence','Compare documented research priorities'],sources:['Official company reports','Materials publications','Industry and supply-chain datasets']},
 d4:{cover:'R6-Research-Visit-Photo-Folio.webp',summary:'Organize possible research visits by the institution, topic fit and application requirements.',question:'Which institutions and research groups offer a documented fit for a research visit?',gaps:['Which eligibility requirements are verified?','Which labs have relevant documented research?','What evidence is needed before contacting them?'],outline:['Identify institutions and topic fit','Verify official visit requirements','Prepare a targeted inquiry'],sources:['Institutional visiting researcher pages','Official laboratory directories','Program and funding guidelines']}
};
let r6Tab='archive',r6Query='',r6Topic='All topics';
let r6Checked=null,r6SourceByDoc={},r6LinkTab='sources',r6Drafts=null,r6LiftTimer=null;
const r6LinkMap={d1:[0,2,1],d2:[2,1,0],d3:[0,2,1],d4:[0,1,2]};
const r6Capture={d1:['Lab directory and documented research themes.','Official report section and relevant company links.','Publication or dataset documenting the relationship.'],d2:['Directory and documented research expertise.','Paper, evaluation method and reported limitations.','Dataset, benchmark result and code link.'],d3:['Disclosure and documented supplier relationships.','Methods, materials and open technical questions.','Dataset provenance and comparison limitations.'],d4:['Visit requirements and eligibility from official pages.','Lab research themes and public contact information.','Official funding and program requirements.']};
function r6Source(d){return r6SourceByDoc[d.id]??2}
function r6Question(d,i=r6Source(d)){return r6Details[d.id].gaps[r6LinkMap[d.id][i]]}
function r6DraftKey(d,i=r6Source(d)){return d.id+':'+i}
function r6ClearLift(){clearTimeout(r6LiftTimer);r6LiftTimer=null;document.querySelectorAll('.r6-folio.lifting').forEach(b=>b.classList.remove('lifting'))}
function r6Current(){return r6Chosen(r6Documents())}

function r6OnEnter(){r6ClearLift();r6LinkTab='sources';r6Tab='archive';r6Query='';r6Topic='All topics';if(!docs.some(d=>d.id===state.doc))state.doc=docs[0].id;if(r6Checked===null)r6Checked=read('r6-source-checks',{})||{};if(r6Drafts===null)r6Drafts=read('p04-lab-drafts',{})||{}}
function r6Nav(){
 r1Nav();
 $('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Research Lab</strong>';
 $('#r1-command').innerHTML=r1Icon('search')+'<span>Search researchers, topics, institutions...</span><span class="r1-shortcut"><kbd>Ctrl</kbd><kbd>K</kbd></span>';
}
function r6Matches(text){return !r6Query||text.toLowerCase().includes(r6Query.trim().toLowerCase())}
function r6Documents(){return docs.filter(d=>(r6Topic==='All topics'||d.focus===r6Topic)&&r6Matches([d.name,d.focus,d.sub,d.desc,r6Details[d.id].question,...r6Details[d.id].gaps].join(' ')))}
function r6Chosen(list){return list.find(d=>d.id===state.doc)||list[0]||null}
function r6NoteMatches(){return state.notes.map((n,i)=>({...n,index:i})).filter(n=>r6Matches(n.title+' '+n.body))}
function r6Toolbar(){
 const tabs=[['archive','Research Archive'],['notes','My Notes']];
 return '<div class="r6-toolbar"><div class="r6-tabs" role="group" aria-label="Research Lab views">'+tabs.map(([id,label])=>'<button type="button" data-action="r6-tab" data-id="'+id+'" aria-pressed="'+(r6Tab===id)+'" class="'+(r6Tab===id?'active':'')+'">'+label+'</button>').join('')+'</div><label class="r6-search">'+r1Icon('search')+'<input id="r6-search" type="search" placeholder="Search documents and notes..." aria-label="Search documents and notes" value="'+esc(r6Query)+'"></label><span class="r6-select-wrap"><select id="r6-topic" aria-label="Filter by topic" '+(r6Tab==='notes'?'disabled':'')+'>'+['All topics','Industry','Research','Opportunities'].map(t=>'<option '+(t===r6Topic?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select>'+r1Icon('down')+'</span><button type="button" data-action="new-note" class="r6-new-note">New note</button></div>';
}
function r6Deck(list,d){
 const selected=list.indexOf(d),n=list.length;
 return `<div class="r6-deck-stage"><div class="r6-fan" id="r6-fan" role="group" aria-label="Document Fan Deck. Use left and right arrow keys to browse." data-count="${n}">${list.map((x,i)=>{const pos=(i-selected+n)%n;return `<button type="button" class="r6-folio" data-action="r6-doc" data-id="${x.id}" data-pos="${pos}" aria-label="Read ${esc(x.name)}" aria-pressed="${x.id===d.id}" title="${esc(x.name)}"><img src="assets/r6/${r6Details[x.id].cover}" alt="" draggable="false" decoding="async" fetchpriority="${x.id===d.id?'high':'auto'}"></button>`}).join('')}</div><div class="r6-deck-controls" role="group" aria-label="Browse documents"><button type="button" class="r6-deck-prev" data-action="r6-step" data-id="-1" aria-label="Previous document" ${n<2?'disabled':''}>${r1Icon('chevron')}</button><strong id="r6-deck-position" aria-live="polite">${selected+1} / ${n}</strong><button type="button" data-action="r6-step" data-id="1" aria-label="Next document" ${n<2?'disabled':''}>${r1Icon('chevron')}</button></div></div>`;
}
function r6Archive(list,d){
 return `<aside class="r6-archive" aria-labelledby="r6-archive-title"><h2 id="r6-archive-title">Document archive</h2><p class="r6-count" aria-live="polite">${list.length} document${list.length===1?'':'s'}</p>${d?r6Deck(list,d)+`<div class="r6-doclist" role="group" aria-label="Documents">${list.map(x=>`<button type="button" data-action="r6-doc" data-id="${x.id}" aria-pressed="${x.id===d.id}" class="${x.id===d.id?'active':''}"><img src="assets/r6/${r6Details[x.id].cover.replace('.webp','-thumb.webp')}" alt="" loading="lazy" decoding="async"><span>${esc(x.name)}</span>${r1Icon('chevron')}</button>`).join('')}</div>`:'<p class="r6-empty">No matching documents. Adjust your search or topic.</p>'}</aside>`;
}
function r6Reader(d){
 if(!d)return '<article class="r6-reader"><h2>No document selected</h2><p class="r6-empty">Choose a matching document to read it.</p></article>';
 const x=r6Details[d.id],saved=state.saved.includes(d.id),gap=r6LinkMap[d.id][r6Source(d)];
 return `<article class="r6-reader" aria-labelledby="r6-doc-title"><p class="r6-doc-meta">${esc(d.focus.toUpperCase())} / RESEARCH BRIEF</p><h2 id="r6-doc-title">${esc(d.name)}</h2><div class="r6-doc-actions"><button type="button" class="r6-outline-btn" data-action="save" data-id="${d.id}" aria-pressed="${saved}">${r1Icon('saved')}${saved?'Saved':'Save'}</button><button type="button" class="r6-outline-btn" data-action="collection-add" data-id="${d.id}">${r1Icon('collections')}Add to collection</button></div><div class="r6-reading-section r6-summary"><p>${esc(x.summary)}</p></div><section class="r6-reading-section r6-question"><h3>Research question</h3><p>${esc(x.question)}</p></section><section class="r6-reading-section"><h3>Research gaps</h3><ul class="r6-gaps">${x.gaps.map((g,i)=>`<li data-gap="${i}" class="${i===gap?'linked':''}">${esc(g)}</li>`).join('')}</ul></section><section class="r6-reading-section r6-investigation"><h3>Investigation outline</h3><ol>${x.outline.map(o=>`<li>${esc(o)}</li>`).join('')}</ol></section></article>`;
}
function r6Evidence(d){
 if(!d)return '<aside class="r6-evidence"><h2>Evidence desk</h2><p class="r6-empty">Select a document to inspect its sources.</p></aside>';
 const x=r6Details[d.id],i=r6Source(d),key=r6DraftKey(d),draft=r6Drafts[key],checks=Array.isArray(r6Checked?.[d.id])?r6Checked[d.id]:[],reviewed=checks.includes(i);
 const links=state.notes.filter(n=>n.link?.document===d.id&&n.link?.source===i);
 const sourceRows=x.sources.map((label,k)=>`<button type="button" class="r6-source-row ${k===i?'active':''}" data-action="r6-source" data-id="${k}" aria-pressed="${k===i}">${r1Icon('document')}<span><strong>${esc(label)}</strong><small>${checks.includes(k)?'Reviewed · not attached':'Not attached'}</small></span>${r1Icon('chevron')}</button>`).join('');
 const srcTag='<span class="pulse-evidence" data-state="source-needed">Source needed</span>';
 const sourcePanel=`<p class="r6-evidence-label">Sources to verify</p><div class="r6-source-list">${sourceRows}</div><div class="r6-inspector"><p class="r6-inspector-kicker">SOURCE INSPECTOR</p><h3>${esc(x.sources[i])}</h3><div class="r6-source-status">${srcTag}<button type="button" class="r6-review-source" data-action="r6-review" data-id="${i}" aria-pressed="${reviewed}">${reviewed?'Reviewed':'Mark reviewed'}</button></div><h4>Linked question</h4><p>${esc(r6Question(d))}</p><h4>Evidence to capture</h4><p class="r6-capture">${esc(r6Capture[d.id][i])}</p><button class="r6-linked-primary" data-action="r6-note-start" data-id="${i}">Add linked note</button></div>`;
 const draftPanel=`<p class="r6-evidence-label">${draft!==undefined?'Note draft · not saved':'Linked notes for this source'}</p><div class="r6-inspector r6-note-inspector"><p class="r6-inspector-kicker">LINKED SOURCE</p><div class="r6-note-source">${r1Icon('document')}<span><strong>${esc(x.sources[i])}</strong><small>Source needed</small></span></div><h4>LINKED RESEARCH QUESTION</h4><p>${esc(r6Question(d))}</p>${draft!==undefined?`<div class="note-head"><label class="r6-note-label" for="r6-note-draft">NOTE</label>${ink(3)}</div><textarea id="r6-note-draft" rows="5" placeholder="Capture a research note…">${esc(draft)}</textarea><p class="r6-draft-hint">Draft stays linked to this source and question.</p><button class="r6-linked-primary" data-action="r6-note-save" data-id="${i}">Save linked note</button>`:`<button class="r6-linked-primary" data-action="r6-note-start" data-id="${i}">Add linked note</button>`}${links.length?`<div class="r6-saved-links"><h4>Saved notes</h4>${links.map(n=>`<p>${esc(n.body)}</p>`).join('')}</div>`:''}</div>`;
 return `<aside class="r6-evidence" aria-labelledby="r6-evidence-title"><h2 id="r6-evidence-title">Evidence desk</h2><div class="r6-evidence-tabs" role="group" aria-label="Evidence desk views"><button data-action="r6-evidence-tab" data-id="sources" class="${r6LinkTab==='sources'?'active':''}" aria-pressed="${r6LinkTab==='sources'}">Sources</button><button data-action="r6-evidence-tab" data-id="notes" class="${r6LinkTab==='notes'?'active':''}" aria-pressed="${r6LinkTab==='notes'}">Linked notes${links.length?' ('+links.length+')':''}</button></div>${r6LinkTab==='sources'?sourcePanel:draftPanel}</aside>`;
}
function r6Notes(){
 const notes=r6NoteMatches();
 return '<section class="r6-my-notes"><div class="r6-my-notes-head"><h2>My Notes</h2><span>'+notes.length+' note'+(notes.length===1?'':'s')+'</span></div>'+(notes.length?notes.map(n=>'<article class="r6-personal-note"><div><h3>'+esc(n.title)+'</h3>'+(n.link?'<p class="r6-note-link">'+esc((docs.find(d=>d.id===n.link.document)?.name||'Research brief')+' · '+(r6Details[n.link.document]?.sources[n.link.source]||'Source'))+'</p>':'')+'<p>'+esc(n.body)+'</p></div><button class="r6-outline-btn" type="button" data-action="delete-note" data-id="'+n.index+'">Delete</button></article>').join(''):'<p class="r6-empty">'+(r6Query?'No matching notes.':'No personal notes yet. Use New note to capture your research.')+'</p>')+'</section>';
}
function r6Content(){
 if(r6Tab==='notes')return r6Notes();
 const list=r6Documents(),d=r6Chosen(list);if(d)state.doc=d.id;
 return '<nav class="p04-lab-jumps" aria-label="Jump to research section"><button data-action="p04-jump" data-id="r6-archive">Archive</button><button data-action="p04-jump" data-id="r6-reader">Reader</button><button data-action="p04-jump" data-id="r6-evidence">Evidence</button></nav><div class="r6-columns">'+r6Archive(list,d)+r6Reader(d)+r6Evidence(d)+'</div><p class="r6-qualification r6-footer">Illustrative archive and source checklist · no verified sources attached.</p>';
}
function r6Lab(){
 return '<div class="r6-page"><header class="r6-hero"><h1>Research Lab</h1><p>Explore questions, organize evidence, and develop your research.</p><span class="r6-title-rule"></span></header><div class="r6-body">'+r6Toolbar()+'<div id="r6-content">'+r6Content()+'</div><div id="r6-announcement" class="r6-sr" role="status" aria-live="polite"></div></div></div>';
}
function r6Refresh(){r6ClearLift();const el=$('#r6-content');if(el)el.innerHTML=r6Content();const announcement=$('#r6-announcement');if(announcement)announcement.textContent=''}
function r6SetTab(id){
 if(state.page!=='lab'||!['archive','notes'].includes(id)||id===r6Tab)return;
 r6ClearLift();r6Tab=id;render();document.querySelector('.r6-tabs button.active')?.focus({preventScroll:true});
}
function r6SelectDoc(id){
 if(state.page!=='lab'||r6Tab!=='archive')return;
 const list=r6Documents(),index=list.findIndex(d=>d.id===id);if(index<0)return;
 r6ClearLift();if(state.doc===id)return;
 const focusWas=document.activeElement?.closest('.r6-fan,.r6-doclist');
 const commit=()=>{
  if(state.page!=='lab'||r6Tab!=='archive'||!r6Documents().some(d=>d.id===id))return;
  r6ClearLift();const current=list[index];state.doc=id;r6LinkTab='sources';log('Read '+current.name,id);
  $$('.r6-folio').forEach(b=>{const i=list.findIndex(d=>d.id===b.dataset.id);b.dataset.pos=String((i-index+list.length)%list.length);b.setAttribute('aria-pressed',String(b.dataset.id===id))});
  $$('.r6-doclist button').forEach(b=>{const active=b.dataset.id===id;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
  const count=$('#r6-deck-position');if(count)count.textContent=(index+1)+' / '+list.length;
  $('.r6-reader').outerHTML=r6Reader(current);$('.r6-evidence').outerHTML=r6Evidence(current);$('#r6-announcement').textContent='Reading '+current.name;
  if(focusWas?.classList.contains('r6-fan'))$('.r6-folio[aria-pressed="true"]')?.focus({preventScroll:true});else if(focusWas?.classList.contains('r6-doclist'))$('.r6-doclist .active')?.focus({preventScroll:true});
 };
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){commit();return}
 const b=$$('.r6-folio').find(b=>b.dataset.id===id);if(b)b.classList.add('lifting');
 r6LiftTimer=setTimeout(commit,120);
}
function r6Step(direction){
 if(state.page!=='lab'||r6Tab!=='archive')return;
 const list=r6Documents();if(list.length<2)return;
 const i=list.findIndex(d=>d.id===state.doc);
 r6SelectDoc(list[(i+Number(direction)+list.length)%list.length].id);
}
function r6UpdateEvidence(focus){
 const d=r6Current();if(!d||state.page!=='lab'||r6Tab!=='archive')return;
 const old=$('.r6-evidence');if(old)old.outerHTML=r6Evidence(d);
 $$('.r6-gaps li').forEach(b=>b.classList.toggle('linked',Number(b.dataset.gap)===r6LinkMap[d.id][r6Source(d)]));
 if(focus)$(focus)?.focus({preventScroll:true});
}
function r6SelectSource(v){const d=r6Current(),i=Number(v);if(!d||!Number.isInteger(i)||i<0||i>=3)return;r6SourceByDoc[d.id]=i;r6LinkTab='sources';r6UpdateEvidence('.r6-source-row.active')}
function r6EvidenceTab(v){if(!['sources','notes'].includes(v))return;r6LinkTab=v;r6UpdateEvidence('.r6-evidence-tabs .active')}
function r6MarkReviewed(){const d=r6Current();if(!d)return;const i=r6Source(d),old=Array.isArray(r6Checked[d.id])?r6Checked[d.id]:[];r6Checked[d.id]=old.includes(i)?old.filter(k=>k!==i):[...old,i];put('r6-source-checks',r6Checked);r6UpdateEvidence('.r6-review-source')}
function r6StartNote(){const d=r6Current();if(!d)return;const key=r6DraftKey(d);if(r6Drafts[key]===undefined)r6Drafts[key]=d.id==='d2'&&r6Source(d)===2?'Check whether benchmark papers publish the task definition, train/test split and code.':'';put('p04-lab-drafts',r6Drafts);r6LinkTab='notes';r6UpdateEvidence('#r6-note-draft')}
function r6SaveLinked(){const d=r6Current();if(!d)return;const i=r6Source(d),key=r6DraftKey(d),body=($('#r6-note-draft')?.value||r6Drafts[key]||'').trim();if(!body){toast('Enter a note first');$('#r6-note-draft')?.focus();return}state.notes.push({title:r6Details[d.id].sources[i],body,link:{document:d.id,source:i,question:r6Question(d)}});put('notes',state.notes);delete r6Drafts[key];put('p04-lab-drafts',r6Drafts);r6UpdateEvidence();toast('Linked note saved to My Notes')}
const r6Actions={'r6-tab':r6SetTab,'r6-doc':r6SelectDoc,'r6-step':r6Step,'r6-source':r6SelectSource,'r6-evidence-tab':r6EvidenceTab,'r6-review':r6MarkReviewed,'r6-note-start':r6StartNote,'r6-note-save':r6SaveLinked};
document.addEventListener('input',e=>{if(typeof state!=='undefined'&&state.page==='lab'&&e.target.id==='r6-note-draft'){const d=r6Current();if(d){r6Drafts[r6DraftKey(d)]=e.target.value;put('p04-lab-drafts',r6Drafts)}}});
document.addEventListener('pointerdown',e=>{if(typeof state==='undefined'||state.page!=='lab'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=e.target.closest('.r6-folio');if(b&&b.dataset.id!==state.doc&&e.isPrimary&&e.button===0){r6ClearLift();b.classList.add('lifting');try{b.setPointerCapture(e.pointerId)}catch{}}});
document.addEventListener('pointercancel',()=>{if(!r6LiftTimer)r6ClearLift()});
document.addEventListener('pointerup',()=>{if(!r6LiftTimer)setTimeout(()=>{if(!r6LiftTimer)r6ClearLift()},160)});

document.addEventListener('input',e=>{if(typeof state!=='undefined'&&state.page==='lab'&&e.target.id==='r6-search'){r6Query=e.target.value;r6Refresh()}});
document.addEventListener('change',e=>{
 if(typeof state==='undefined'||state.page!=='lab')return;
 const t=e.target;
 if(t.id==='r6-topic'){r6Topic=t.value;r6Refresh()}
 if(t.matches('input[data-r6-check]')){
  const d=r6Chosen(r6Documents());if(!d)return;
  const i=Number(t.dataset.r6Check);if(!Number.isInteger(i)||i<0||i>=r6Details[d.id].sources.length)return;
  const old=Array.isArray(r6Checked?.[d.id])?r6Checked[d.id]:[];
  r6Checked[d.id]=t.checked?[...new Set([...old,i])]:old.filter(x=>x!==i);put('r6-source-checks',r6Checked);
 }
});
document.addEventListener('keydown',e=>{
 if(typeof state==='undefined'||state.page!=='lab'||r6Tab!=='archive'||!e.target.closest('.r6-fan,.r6-deck-controls,.r6-doclist'))return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
  const list=r6Documents();if(!list.length)return;e.preventDefault();
  if(e.key==='Home'||e.key==='End')r6SelectDoc(list[e.key==='Home'?0:list.length-1].id);
  else r6Step(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
  if(e.target.closest('.r6-fan'))document.querySelector('.r6-folio[aria-pressed="true"]')?.focus({preventScroll:true});
  if(e.target.closest('.r6-doclist'))document.querySelector('.r6-doclist .active')?.focus({preventScroll:true});
 }
});
