'use strict';
// Browser-local discovery layer over the independently reviewed public data.
// No personal input, scoring, automatic eligibility, awards or live-window guesses.
const StudentNavigator=(()=>{
 const GOALS=[
 ['undergraduate','Undergraduate business','Find bachelor’s degrees and plan your first application.','01'],
 ['mba','MBA','Compare business schools, tuition and application requirements.','02'],
 ['specialised_masters','Specialised master’s','Explore finance, trade, analytics and other master’s degrees.','03'],
 ['research','Academic research','Explore research topics, professors and groups.','04'],
 ['profile','Build my profile','Find practice pathways, competitions and internships.','05']
 ];
 const KIND={degree:'Degree',faculty:'Professor',groups:'Research group',research:'Research proposal',profile:'Opportunity',funding:'Funding',company:'Company',cases:'Case study',radar:'Industry development',univ:'Business school',dna:'Timeline',markets:'Market comparison'};
 const norm=x=>String(x??'').trim().toLowerCase().replaceAll('’',"'");
 const fmt=x=>String(x??'Not confirmed').replaceAll('_',' ');
 const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
 const safeUrl=s=>{try{const u=new URL(s);return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}};
 const source=(url,label='Official source')=>safeUrl(url)?'<a class="sn-source" target="_blank" rel="noopener noreferrer" href="'+esc(safeUrl(url))+'">'+esc(label)+'</a>':'';
 const ref=r=>'<a href="#explore/'+esc(r.id)+'">'+esc(r.name)+'</a>';
 const name=k=>GOALS.find(g=>g[0]===k)?.[1]||'';
 function goalOf(r){
   if(r.k==='degree'){let c=norm(r.cat),n=norm(r.n?.degree_label),t=norm(r.name);if(c.startsWith('bachelor')||['bachelor','undergraduate'].includes(n))return 'undergraduate';if(c==='mba'||/\bmba\b|\bmaster of business administration\b/.test(t)||n==='mba')return 'mba';if(["other master's","master's"].includes(c)||['master','masters'].includes(n))return 'specialised_masters';return ''}
   return ({research:'research',groups:'research',faculty:'research',profile:'profile'})[r.k]||''
 }
 function qualified(x){return x&&x.access!=='SOURCE_LINK_ONLY'&&x.access!=='source_link_only'}
 let data,by,journeys,loading,err=false,goal='',query='',limit=9,shortlist=[],checked={},examples=false;
 const key='pulse_student_navigator_v1';
 let held=false;function read(){try{const raw=localStorage.getItem(key);if(raw===null)return;const v=JSON.parse(raw),obj=x=>x&&typeof x==='object'&&!Array.isArray(x);if(!obj(v)||(v.shortlist!==undefined&&!(Array.isArray(v.shortlist)&&v.shortlist.every(x=>typeof x==='string')))||(v.checked!==undefined&&!(obj(v.checked)&&Object.values(v.checked).every(x=>typeof x==='boolean'))))throw Error('shape');shortlist=(v.shortlist||[]).slice(0,2);checked=v.checked||{}}catch{held=true;window.addEventListener('DOMContentLoaded',()=>pulseWarnStore('student_navigator_v1'),{once:true})}}
 function save(){if(held)return;try{localStorage.setItem(key,JSON.stringify({shortlist,checked}))}catch{}}
 read();
 function boot(){if(data||loading)return;loading=Promise.all(['public-input','journeys'].map(x=>fetch('intelligence/navigator/'+x+'.json').then(async r=>{if(!r.ok)throw Error('Unable to load');const b=await r.arrayBuffer(),d=await crypto.subtle.digest('SHA-256',b);if(Array.from(new Uint8Array(d),v=>v.toString(16).padStart(2,'0')).join('')!==({"journeys":"b888ca2cffc5ceac51a58ac996c4e7b68b947f0cd6894b187bc19bd7d53c9ab8","public-input":"551c7c6298cc1b961f27cabd686504dae790666a40ddcd13f4489f0725fcdab9"})[x])throw Error('Unexpected dataset');return JSON.parse(new TextDecoder().decode(b))}))).then(([d,j])=>{
   if(d.schema!=='pulse.navigator.public.v1'||!Array.isArray(d.records)||!Array.isArray(d.edges))throw Error('Invalid data');
   data=d;journeys=j;by=new Map(d.records.filter(qualified).map(r=>[r.id,r]));shortlist=shortlist.filter(id=>by.has(id));redraw();
 }).catch(()=>{err=true;loading=null;redraw()})}
 const money=(amount,currency)=>typeof amount==='number'&&Number.isFinite(amount)&&amount>=0&&currency?esc(currency)+' '+amount.toLocaleString('en-US'):'Not confirmed';
 const tuition=r=>{const t=r.n?.tuition;if(typeof t==='string'&&t.trim())return esc(t);if(t&&typeof t==='object'){const a=money(t.amount,t.currency);return a+' <small>'+esc([t.unit,t.period||t.reference_period].filter(Boolean).join(' · ')||'Billing scope not confirmed')+'</small>'}return 'Not confirmed'};
 function brief(r){const n=r.n||{};if(r.k==='degree')return 'Teaching language: '+esc(typeof n.instruction_language==='string'?n.instruction_language:'Not confirmed')+'<br>Tuition: '+tuition(r);
 if(r.k==='profile')return esc(typeof n.eligibility==='string'?n.eligibility:'See the provider for eligibility and conditions.');
 if(r.k==='research')return 'Original research proposal, not a completed study.';
 if(r.k==='faculty'||r.k==='groups')return 'Research discovery only; recruitment and supervision not established.';
 return ''}
 function filtered(){return [...by.values()].filter(r=>goalOf(r)===goal&&norm([r.name,r.host,r.cat,typeof r.n?.research_interests==='string'?r.n.research_interests:''].join(' ')).includes(norm(query))).sort((a,b)=>a.name.localeCompare(b.name)||a.id.localeCompare(b.id))}
 function card(r){let selected=shortlist.includes(r.id);return '<article class="sn-card"><div class="sn-meta">'+esc(KIND[r.k]||r.k)+' · '+esc(r.host||r.cat||'')+'</div><h3>'+ref(r)+'</h3><p>'+brief(r)+'</p><p class="sn-date">Reviewed '+esc(r.date||'date not confirmed')+(r.status==='historical'||r.status==='expired'?' · Historical / expired':'')+'</p><div class="sn-actions"><button type="button" data-sn-pick="'+esc(r.id)+'" aria-pressed="'+selected+'">'+(selected?'Remove from shortlist':shortlist.length>=2?'Shortlist full':'Shortlist')+'</button><a href="#explore/'+esc(r.id)+'">Details</a></div></article>'}
 function support(r){
  const n=r.n||{}, ar=n.application_readiness,cp=n.cost_planning;
  let h='<h3>'+ref(r)+'</h3><p class="sn-date">'+esc(r.host||'')+' · Reviewed '+esc(r.date||'unknown')+'</p>';
  if(r.k==='degree'){
    h+='<dl class="sn-facts"><dt>Teaching language</dt><dd>'+esc(n.instruction_language||'Not confirmed')+'</dd><dt>Published tuition</dt><dd>'+tuition(r)+'</dd><dt>International applicants</dt><dd>'+esc(n.international_eligibility||'Not confirmed')+'</dd></dl>';
    h+='<details><summary>Application requirements</summary><p>'+esc(ar?.intake_scope||'No reviewed structured checklist for this programme.')+'</p>';
    const req=Array.isArray(ar?.requirements)?ar.requirements:[];
    h+=req.length?req.map(x=>'<div class="sn-clause"><strong>'+esc(fmt(x.category))+' · '+esc(x.status)+'</strong><p>'+esc(x.detail)+'</p>'+source(x.source_url,'Evidence')+'</div>').join(''):'<p>Requirements not confirmed. Consult the official notice.</p>';
    if(ar?.unreviewed_categories?.length)h+='<p>Unknown: '+esc(ar.unreviewed_categories.map(fmt).join(', '))+'. Missing evidence is not an exemption.</p>';
    h+='</details><details><summary>Costs and funding</summary><p>Full cost not established. Conditional awards are not deducted.</p>';
    if(cp?.components?.length)h+=cp.components.map(c=>'<div class="sn-clause"><strong>'+esc(c.label)+'</strong><p>'+money(c.amount,c.currency)+' · '+esc(c.billing_period||'Period unknown')+' · '+esc(c.reference_period||'Date unknown')+'</p>'+(c.condition?'<p>'+esc(c.condition)+'</p>':'')+source(c.source_url,'Tariff evidence')+'</div>').join('');
    else h+='<p>No reviewed itemized cost plan.</p>';
    if(cp?.unpriced_items?.length)h+='<p>Unpriced: '+esc(cp.unpriced_items.join(' '))+'</p>';
    const scenarios=data.enrichment.scenarios.filter(x=>x.programme_id===r.id);
    h+=scenarios.map(x=>'<details class="sn-scenario"><summary>Planning example: '+esc(x.name)+'</summary><p>'+esc(x.scope)+'</p><p>'+esc(x.reporting_period)+'</p>'+(x.supported_subtotal?'<p><strong>Limited subtotal: '+money(x.supported_subtotal.amount,x.supported_subtotal.currency)+'</strong> · '+esc(x.supported_subtotal.scope)+' (not total attendance cost)</p>':'<p>No supported subtotal.</p>')+'<p>Unknown: '+esc(x.unknowns.join(' '))+'</p>'+source(x.source_urls?.[0],'Evidence')+'</details>').join('');
    const funding=data.enrichment.funding_mappings.filter(x=>x.programme_id===r.id&&by.has(x.funding_id));
    h+=funding.map(x=>'<div class="sn-clause"><strong>'+ref(by.get(x.funding_id))+' · '+(x.gate==='GO_HISTORICAL_SCOPE'?'Historical':'Conditional route')+'</strong><p>'+esc(x.coverage)+'</p><p>'+esc(x.conditions)+'</p>'+source(x.source_urls?.[0],'Evidence')+'</div>').join('');
    h+='</details>';
  }else h+='<p>'+brief(r)+'</p>';
  const edges=data.edges.filter(e=>e.source_id===r.id||e.target_id===r.id).filter(e=>by.has(e.source_id)&&by.has(e.target_id)).slice(0,6);
  if(edges.length)h+='<details><summary>Related records</summary>'+edges.map(e=>{const t=by.get(e.source_id===r.id?e.target_id:e.source_id);return '<div class="sn-clause"><strong>'+ref(t)+'</strong><p>'+esc(e.scope||e.meaning)+'</p>'+source(e.source_urls?.[0],'Evidence')+'</div>'}).join('')+'</details>';
  if(r.due)h+='<p>Recorded deadline: '+esc(r.due)+' · Check the official window, exact time and timezone. No live opening inferred.</p>';
  return h+source(r.urls?.[0]);
 }
 function tasks(r){return r.k==='degree'?[['intake','Verify the exact intake and admissions route'],['requirements','Check documents and language requirements'],['budget','Confirm tuition, fees and living costs'],['funding','Review scholarship conditions']]:[['scope','Check the original source and current scope'],['next','Identify one concrete next action']]}
 function shortlistPanel(){
  const selection=shortlist.map(x=>by.get(x)).filter(Boolean);if(!selection.length)return '<section class="sn-panel"><h2>Your shortlist</h2><p>Choose up to two records to review side by side and build a checklist.</p></section>';
  return '<section class="sn-panel" id="sn-shortlist"><div class="sn-sectionhead"><h2>Your shortlist</h2><button type="button" data-sn-clear>Clear shortlist</button></div><p>Compare published evidence, not admission chances. Different currencies, periods or scopes are not directly comparable.</p><div class="sn-compare">'+selection.map(r=>'<article class="sn-card">'+support(r)+'<button type="button" data-sn-pick="'+esc(r.id)+'">Remove</button></article>').join('')+'</div><h2>My next steps</h2><p>Tick tasks as you complete them. Only checklist ticks and shortlist IDs are saved in this browser.</p>'+selection.map(r=>'<div class="sn-tasklist"><h3>'+esc(r.name)+'</h3>'+tasks(r).map(([k,t])=>{const id=r.id+':'+k;return '<label><input type="checkbox" data-sn-task="'+esc(id)+'" '+(checked[id]?'checked':'')+'><span>'+esc(t)+'</span></label>'}).join('')+'</div>').join('')+'</section>';
 }
 function pathways(){if(!['research','profile'].includes(goal))return '';let p=data.enrichment.pathways.filter(x=>norm(x.specialization+' '+x.title).includes(norm(query)));return '<section class="sn-panel"><h2>Build a skill</h2><p>Original practice activities, not internships or job offers.</p><div class="sn-pathways">'+p.map(x=>'<details><summary>'+esc(x.title)+'</summary><p>'+esc(x.specialization)+' · '+esc(x.learning_goal)+'</p><p><strong>Portfolio output:</strong> '+esc(x.portfolio_output)+'</p><ul>'+x.activities.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul><p>'+esc(x.completion_check)+'</p>'+x.related_record_ids.filter(i=>by.has(i)).map(i=>'<p>'+ref(by.get(i))+'</p>').join('')+'</details>').join('')+'</div></section>'}
 function controls(){return '<div class="sn-sectionhead"><h2>'+esc(name(goal)||'Choose your goal')+'</h2><button type="button" data-sn-back>Change goal</button></div><div class="sn-tools"><label>Search programmes or topics<input type="search" id="sn-query" value="'+esc(query)+'" placeholder="Search by school, name or topic"></label><button type="button" data-sn-examples aria-expanded="'+examples+'">Try an example</button></div>'+(examples?'<div class="sn-example"><p>Illustrative, fictional planning journeys. Selecting one opens example records, not a recommendation.</p>'+journeys.filter(j=>j.query.goal===goal).map(j=>'<button type="button" data-sn-example="'+esc(j.journey_id)+'">'+esc(j.title)+'</button>').join('')+'</div>':'')}
 function resultHTML(){const list=filtered();return '<p class="sn-count" role="status">'+list.length+' records · alphabetical, not ranked</p><div class="sn-results">'+list.slice(0,limit).map(card).join('')+'</div>'+(!list.length?'<p>No matching records. Try a wider search.</p>':'')+(list.length>limit?'<button type="button" class="sn-more" data-sn-more>Show more ('+(list.length-limit)+')</button>':'')}
 function content(){if(err)return '<p role="alert">Navigator could not load. <button data-sn-retry>Try again</button></p>';if(!data)return '<p role="status">Loading reviewed records…</p>';if(!goal)return '<div class="sn-goals">'+GOALS.map(([id,title,desc])=>'<button class="sn-goal" data-sn-goal="'+id+'"><strong>'+esc(title)+'</strong><span>'+esc(desc)+'</span><span class="sn-go">Explore</span></button>').join('')+'</div>'+shortlistPanel();
 return controls()+'<div id="sn-list">'+resultHTML()+'</div>'+shortlistPanel()+'<div id="sn-paths">'+pathways()+'</div>';
 }
 function page(){return '<div class="ink sn"><section class="sn-hero"><span class="sn-kicker">Student Navigator</span><h1>What would you like to do?</h1><p>Find a starting point, compare official evidence and plan your next step.</p><p class="sn-scope">No admission scores or guarantees. Dates and eligibility must be confirmed with the provider.</p></section><div id="sn-content">'+content()+'</div></div>'}
 function redraw(){const el=document.querySelector('#sn-content');if(el)el.innerHTML=content()}
 function mount(){boot()}
 document.addEventListener('click',e=>{
  if(!e.target.closest('#sn-content'))return;
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.snGoal){goal=d.snGoal;query='';limit=9;examples=false;redraw();document.querySelector('#sn-query')?.focus()}
  else if('snBack'in d){goal='';query='';examples=false;redraw()}
  else if('snMore'in d){limit+=9;document.querySelector('#sn-list').innerHTML=resultHTML()}
  else if('snExamples'in d){examples=!examples;redraw()}
  else if(d.snExample){const j=journeys.find(x=>x.journey_id===d.snExample);if(j){shortlist=j.query.shortlist.filter(i=>by.has(i)).slice(0,2);save();redraw();document.querySelector('#sn-shortlist')?.scrollIntoView({block:'start'})}}
  else if(d.snPick&&by.has(d.snPick)){if(shortlist.includes(d.snPick))shortlist=shortlist.filter(i=>i!==d.snPick);else if(shortlist.length<2)shortlist.push(d.snPick);else return;save();redraw();document.querySelector('[data-sn-pick="'+CSS.escape(d.snPick)+'"]')?.focus({preventScroll:true})}
  else if('snClear'in d){shortlist=[];save();redraw()}
  else if('snRetry'in d){err=false;boot();redraw()}
 });
 document.addEventListener('input',e=>{if(e.target.id==='sn-query'){query=e.target.value;limit=9;document.querySelector('#sn-list').innerHTML=resultHTML();const paths=document.querySelector('#sn-paths');if(paths)paths.innerHTML=pathways()}});
 document.addEventListener('change',e=>{const id=e.target.dataset?.snTask;if(id&&e.target.closest('#sn-content')){checked[id]=e.target.checked;save()}});
 return {page,mount,goalOf};
})();
