'use strict';
// Fixed, approved-source snapshot. No live checks, personal scoring or saved student data.
const JourneyPlanner=(()=>{
 const PIN='2278ef272c975e012f6d8b352a8bdbf9d162e9cefc1a20bc425f2ac3d3e1f389';
 const routes=[['undergraduate','Undergraduate business'],['mba','Professional MBA'],['specialized_masters','Specialized master’s'],['funding','Need funding'],['budget','Plan a budget'],['career','Career preparation']];
 const sections=[['admissions','Admissions'],['milestones','Application milestones'],['documents','Documents to prepare'],['tuition','Tuition and fees'],['living','Housing and living costs'],['hypothetical_cost_examples','Illustrative cost scenarios'],['funding','Funding routes'],['funding_rechecks','Funding evidence rechecks'],['curriculum','Curriculum and skills'],['career','Career evidence'],['workplans','Preparation workplans'],['portfolio','Practice projects'],['evidence_links','Editorial evidence links']];
 const status={unknown:'Not documented here',historical:'Historical evidence',reference_only:'Dated reference only',as_checked_only:'Reviewed evidence · recheck before action',conflict:'Conflicting evidence · recheck',mixed_scopes:'Mixed source scopes',stale_recheck:'May be stale · recheck',editorial_alignment:'Editorial alignment only',unavailable_at_reference_clock:'Not available at snapshot clock'};
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const human=s=>String(s??'').replace(/[_-]/g,' ').replace(/^./,a=>a.toUpperCase());
 const kindLabel={tuition_resolution:'Dated tuition reference',programme_fee_structure:'Published fee structure',anchored_cost:'Referenced cost components',dated_2027_announcement:'Institutional notice only',role_profile:'Role description',employer_requirement_profile:'Scoped employer criteria',employer_skill:'Employer skill evidence',career_exercise:'Original practice exercise',application_workplan:'Editorial workplan',hypothetical_affordability_scenario:'Illustrative housing arithmetic',journey_relationship:'Editorial relationship',qualified_funding_mapping:'Conditional funding route',programme_funding_mapping:'Funding route',mechanism_recheck:'Mechanism recheck',curriculum_skill:'Editorial curriculum alignment',international_career_support:'Career support evidence'};
 const kind=k=>kindLabel[k]||human(k);
 const safe=s=>{try{const u=new URL(s);return u.protocol==='https:'?u.href:''}catch{return ''}};
 const link=(url,label)=>safe(url)?'<a href="'+esc(safe(url))+'" rel="noopener noreferrer" target="_blank">'+esc(label)+'</a>':'<span>'+esc(label)+' (source URL not opened)</span>';
 const money=(a,c)=>typeof a==='number'?esc((c||'')+' '+a.toLocaleString('en-US')):esc(a);
 let cached;
 function load(){if(cached)return cached;cached=(async()=>{
  const res=await fetch('intelligence/journey/reviewed-v1.json');if(!res.ok)throw Error('data unavailable');
  const bytes=await res.arrayBuffer();if(!crypto.subtle)throw Error('secure context required');
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  if(hash!==PIN)throw Error('snapshot integrity');const d=JSON.parse(new TextDecoder().decode(bytes));
  if(d.schema!=='pulse.journey.browser.v1'||Object.keys(d.cards||{}).length!==1080||Object.values(d.plans||{}).reduce((n,v)=>n+Object.keys(v).length,0)!==600)throw Error('snapshot shape');return d
 })().catch(e=>{cached=null;throw e});return cached}
 function paragraph(label,v){return v===null||v===undefined||v===''?'':'<p><strong>'+esc(label)+'</strong> '+esc(v)+'</p>'}
 const excluded=new Set(['title','label','claim','summary','scope','limitations','limitation','scope_limit','recheck','recheck_status','evidence_refs','source_url','reference_scope','programme_id','role_id','id','record_id','record_ids','housing_source_ids','from_id','to_id','public_award_id','key','operator','check_expression','exact_answer','calendar','documents','components','steps','rubric','problem','deliverable','data_class','critical_limit','terms','result_krw','result_currency','required_skills','preferred_skills','duties','qualifications','period','reference_period','reporting_period','retrieved_at','source_status','no_personal_data','suggested_not_required']);
 function value(v,depth=0){
  if(v===null||v===undefined)return '<span class="jp-muted">Not established</span>';
  if(typeof v==='boolean')return v?'Yes':'No';
  if(typeof v==='string'||typeof v==='number')return esc(v);
  if(Array.isArray(v))return v.length?'<ul>'+v.map(x=>'<li>'+value(x,depth+1)+'</li>').join('')+'</ul>':'<span class="jp-muted">Not documented</span>';
  if(typeof v==='object'&&depth<4)return '<dl class="jp-fields">'+Object.entries(v).filter(([k])=>!excluded.has(k)).map(([k,x])=>'<div><dt>'+esc(human(k))+'</dt><dd>'+value(x,depth+1)+'</dd></div>').join('')+'</dl>';
  return '';
 }
 function evidenceName(c,f){if(c.title&&c.title!==c.id&&!/^b[0-9]+-/.test(c.title))return c.title;return f.label||f.prior_record_name||f.title||(c.kind==='hypothetical_affordability_scenario'?f.claim:null)||(c.kind==='tuition_resolution'?'Tuition · '+(f.period||'dated reference'):null)||c.sources?.[0]?.title||kind(c.kind)}
 function sourceList(sources){return '<details class="jp-sources"><summary>Official sources & scope</summary><ul>'+sources.map(s=>'<li>'+link(s.url,s.title||'Official source')+paragraph('Locator:',s.locator)+paragraph('Source scope:',s.scope)+paragraph('Retrieved:',s.retrieved_at)+paragraph('Reuse:',s.rights)+'</li>').join('')+'</ul></details>'}
 function renderEvidence(c,d){
  const f=c.facts_or_editorial_material||c.data||{}, scope=c.scope||c.period||'';
  let body=paragraph('Scope:',scope)+paragraph('Evidence:',f.claim||f.summary)+paragraph('Scope note:',f.scope)+paragraph('Limitations:',f.limitations||f.limitation||f.scope_limit);
  if(f.components?.length)body+='<div class="jp-costs">'+f.components.map(x=>'<div class="jp-cost"><span>'+esc(x.label||human(x.classification))+'</span><strong>'+money(x.amount,x.currency)+'</strong><span>'+esc(x.billing_period||'Billing unit not established')+'</span>'+paragraph('Reference edition:',x.reference_period)+paragraph('Condition:',x.condition)+'</div>').join('')+'</div><p class="jp-muted">Separate published components, not a total or future invoice. No unconfirmed award deductions.</p>';
  if(f.calendar?.length)body+='<div class="jp-costs">'+f.calendar.map(x=>'<div class="jp-cost"><strong>'+esc([x.round,x.stage].filter(Boolean).join(' · ')||'Published event')+'</strong>'+paragraph('Recorded start:',x.opens_at||'Not established')+paragraph('Recorded cutoff:',x.closes_at||'Not established')+paragraph('Timezone:',x.timezone||x.timezone_basis||'Not established')+paragraph('Interpretation:',human(x.interpretation||'Verify recorded dates'))+paragraph('Note:',x.note)+'</div>').join('')+'</div>';
  if(f.documents?.length)body+='<h4>Documents</h4><ul>'+f.documents.map(x=>'<li>'+value(x)+'</li>').join('')+'</ul>';
  body+=paragraph('Employer describes:',f.duties)+paragraph('Scoped criteria:',f.qualifications);
  if(f.required_skills!=null)body+='<p><strong>Required skills:</strong> '+value(f.required_skills)+'</p>';
  if(f.preferred_skills!=null)body+='<p><strong>Preferred skills:</strong> '+value(f.preferred_skills)+'</p>';
  if(f.steps?.length)body+='<h4>Suggested steps</h4><ol>'+f.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';
  if(f.problem)body+='<h4>Try this original exercise</h4>'+paragraph('Fictional task:',f.problem)+paragraph('Data:',f.data_class);
  body+=paragraph('Deliverable:',f.deliverable);
  if(f.exact_answer!=null)body+='<details class="jp-sources"><summary>Reveal worked answer</summary>'+paragraph('Answer:',f.exact_answer+' '+(f.unit||''))+paragraph('Critical limit:',f.critical_limit)+(f.rubric?.length?'<ul>'+f.rubric.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'</details>';
  if(f.result_krw!=null)body+='<p><strong>Illustrative component:</strong> '+money(f.result_krw,f.result_currency||'KRW')+'</p>'+paragraph('Scenario:',f.assumptions)+'<p>Not a complete budget; unknown expenses and funding remain unknown.</p>';
  const rest=Object.fromEntries(Object.entries(f).filter(([k,v])=>!excluded.has(k)&&v!==null&&v!==''&&!(Array.isArray(v)&&!v.length)));
  if(Object.keys(rest).length)body+='<details class="jp-sources"><summary>More evidence details</summary>'+value(rest)+'</details>';
  body+=paragraph('Next action:',f.recheck||f.recheck_status)+sourceList(c.sources||[]);
  return '<details class="jp-evidence"><summary><span><small>'+esc(kind(c.kind))+' · '+esc(status[c.temporal]||human(c.temporal))+'</small><strong>'+esc(evidenceName(c,f))+'</strong></span><span aria-hidden="true" class="jp-chevron">›</span></summary><div class="jp-evidence-body">'+body+'</div></details>';
 }
 function expandList(items,d){return items.map(x=>renderEvidence(x,d)).join('')}
 function routeSections(plan,d,j){
  const priorities={undergraduate:['admissions','milestones','documents','curriculum','tuition'],mba:['admissions','milestones','documents','curriculum','tuition'],specialized_masters:['admissions','curriculum','milestones','documents','tuition'],funding:['funding','funding_rechecks','tuition'],budget:['tuition','living','hypothetical_cost_examples','funding'],career:['career','portfolio','curriculum','workplans']};
  const order=[...priorities[j],...sections.map(x=>x[0]).filter(x=>!priorities[j].includes(x))];
  return order.map(key=>{const s=plan.sections[key],label=sections.find(x=>x[0]===key)[1],rows=s.items.map(id=>d.items[id]),bridges=s.editorial_bridges||[];
  if(!rows.length&&!bridges.length)return '<div class="jp-unknown"><strong>'+esc(label)+'</strong><span>Not documented in this snapshot</span></div>';
  return '<details class="jp-section"><summary><span><strong>'+esc(label)+'</strong><small>'+esc(status[s.state]||human(s.state))+' · '+rows.length+' evidence '+(rows.length===1?'item':'items')+(bridges.length?' · '+bridges.length+' editorial links':'')+'</small></span><span aria-hidden="true" class="jp-chevron">›</span></summary><div class="jp-section-body"><p>'+esc(s.scope)+'</p>'+expandList(rows,d)+(bridges.length?'<details class="jp-sources"><summary>See scoped skill connections ('+bridges.length+')</summary><p>Editorial connections only, not job eligibility, hiring or programme placement.</p>'+bridges.map(b=>'<details class="jp-evidence"><summary><strong>'+esc(human(b.skill))+' · '+esc(b.role_title)+'</strong></summary><div class="jp-evidence-body">'+[b.programme_skill,b.role_skill,b.reviewed_role].map(id=>d.cards[id]?renderEvidence(d.cards[id],d):'').join('')+'</div></details>').join('')+'</details>':'')+'</div></details>'
  }).join('');
 }
 function notices(d,id){const a=d.notices[id]||[];return a.length?'<details class="jp-section"><summary><span><strong>Institutional notices</strong><small>Separate source archive · not programme eligibility</small></span><span class="jp-chevron" aria-hidden="true">›</span></summary><div class="jp-section-body"><p>These notices concern their own named cohorts. They are not programme funding or housing recommendations.</p>'+a.map(n=>renderEvidence({title:n.title,kind:'dated_2027_announcement',scope:n.scope,temporal:n.temporal,data:{...n.notice,calendar:[n.window]},sources:n.sources},d)).join('')+'</div></details>':''}
 function shell(title,subtitle){const card=document.createElement('details');card.className='jp-shell';card.innerHTML='<summary><span><strong>'+esc(title)+'</strong><small>'+esc(subtitle)+'</small></span><span class="jp-toggle" aria-hidden="true">+</span></summary><div class="jp-body"></div>';return card}
 function lazy(card,fn){let loaded=false;card.addEventListener('toggle',async()=>{if(!card.open||loaded)return;loaded=true;const q=card.querySelector('.jp-body');q.innerHTML='<p role="status">Loading reviewed journeys…</p>';try{const d=await load();if(card.isConnected)fn(q,d)}catch{loaded=false;q.textContent='Reviewed journey snapshot unavailable or integrity check failed. Close and reopen to retry.'}})}
 const title=n=>n.name+(n.host?' · '+n.host:'');
 function explorer(q,d,anchorId){
  let j='undergraduate',selected=anchorId||'';
  if(anchorId){const opts=Object.keys(d.plans[anchorId]||{});j=opts.find(x=>['undergraduate','mba','specialized_masters'].includes(x))||opts[0]||'career'}
  const direct=anchorId&&d.nodes[anchorId]&&!['degree','company'].includes(d.nodes[anchorId].k);
  const snapshot='<p class="jp-reference">Evidence reviewed 25 Dec 2026. Fixed simulated reference clock: 27 Dec 2026, 00:00 KST. Not refreshed live. Reopen the official source before acting.</p>';
  if(direct){const n=d.nodes[anchorId];const rows=Object.values(d.cards).filter(c=>c.anchors.includes(anchorId)&&c.kind!=='dated_2027_announcement');q.innerHTML=snapshot+'<p>Evidence directly linked to '+esc(title(n))+'. No individual applicability is established.</p>'+notices(d,anchorId)+(rows.length?expandList(rows,d):'<p>No additional scoped evidence attached here.</p>');return}
  q.innerHTML=snapshot+'<div class="jp-routes" role="group" aria-label="Choose your 2027 journey">'+routes.map(([id,label])=>'<button type="button" data-route="'+id+'" aria-pressed="'+(j===id)+'">'+esc(label)+'</button>').join('')+'</div><div class="jp-picker"><label>Find a programme or company<input type="search" placeholder="Search university, degree or company"></label><label>Choose a record<select aria-label="Choose a programme or company"></select></label></div><div class="jp-result" aria-live="polite"></div>';
  const inp=q.querySelector('input'),sel=q.querySelector('select'),res=q.querySelector('.jp-result');
  function candidates(){
   const text=inp.value.trim().toLowerCase();
   const level={undergraduate:'Bachelor’s',mba:'MBA',specialized_masters:'Other master’s'}[j];return Object.values(d.nodes).filter(n=>((n.k==='company'&&j==='career')||n.k==='degree')&&(!level||n.cat===level||d.plans[n.id]?.[j]||n.id===selected)&&title(n).toLowerCase().includes(text)).sort((a,b)=>title(a).localeCompare(title(b)))
  }
  function drawOptions(){const list=candidates();sel.innerHTML='<option value="">Select a programme or company</option>'+list.map(n=>'<option value="'+esc(n.id)+'">'+esc(title(n)+(d.plans[n.id]?.[j]?'':' · No reviewed journey'))+'</option>').join('');if(list.some(n=>n.id===selected))sel.value=selected;else sel.value='';}
  function draw(){if(!selected||!d.nodes[selected]){res.innerHTML='<p>Choose an existing programme or company to see reviewed evidence and next steps.</p>';return}
    const n=d.nodes[selected],plan=d.plans[selected]?.[j];const head='<div class="jp-selected"><strong>'+esc(title(n))+'</strong><a href="#explore/'+esc(n.id)+'">Open original record</a></div>';
    if(!plan){res.innerHTML=head+'<p class="jp-warning">No verified journey for this exact route and record. Try another route or use the original profile. Missing evidence is not a waiver.</p>';if(!anchorId)EvidenceClosure.mountPlanner(res,n.id);return}
    const actions=plan.official_next_actions;
    const missing=sections.filter(([id])=>plan.sections[id].state==='unknown').slice(0,3).map(x=>x[1]);
    res.innerHTML=head+'<div class="jp-next"><h3>Start here</h3>'+(actions.length?'<ol>'+actions.slice(0,3).map(a=>'<li><strong>'+esc(sections.find(x=>x[0]===a.section)?.[1]||human(a.section))+'</strong> · '+link(a.url,'Reopen official source')+paragraph('Locate:',a.locator)+'</li>').join('')+'</ol>':'<p>No official next-action link established here.</p>')+(missing.length?'<p class="jp-muted">Still to confirm: '+esc(missing.join(', '))+'.</p>':'')+'</div>'+(j==='budget'?'<p class="jp-warning">These dated components and fictional scenarios cannot establish your total cost or affordability. No tuition or scholarship comparison is calculated from personal inputs.</p>':'')+routeSections(plan,d,j)+(plan.institution_notice_navigation_only?'<p class="jp-muted">Separate institution notices may concern other cohorts, including closed calls. <a href="#explore/'+esc(plan.institution_notice_navigation_only.institution_id)+'">Open institution record</a>.</p>':'')+'<p class="jp-muted">No admission, scholarship, employment or visa decisions; no personalized probabilities.</p>';if(!anchorId)EvidenceClosure.mountPlanner(res,n.id);
  }
  q.querySelectorAll('[data-route]').forEach(b=>b.addEventListener('click',()=>{j=b.dataset.route;q.querySelectorAll('[data-route]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));inp.value='';drawOptions();draw()}));
  inp.addEventListener('input',()=>{drawOptions();if(!sel.value){selected='';draw()}});
  sel.addEventListener('change',()=>{selected=sel.value;draw()});drawOptions();draw();
 }
 function mountNavigator(){const hero=document.querySelector('#main .sn-hero');if(!hero||hero.parentElement.querySelector('.jp-shell'))return;const c=shell('Plan my 2027 journey','Explore admissions, costs, funding and career evidence');(hero.parentElement.querySelector('.ac-shell')||hero).after(c);lazy(c,(q,d)=>explorer(q,d))}
 function mount(el,r){if(!r||!['degree','company','univ','funding','profile'].includes(r.k)||!el.isConnected)return;const target=el.querySelector('.pi-body>article');if(!target||target.querySelector('.jp-shell'))return;const c=shell('Plan from this evidence','See reviewed 2027 journey evidence for this record');(target.querySelector('.ac-shell')||target.querySelector('.pi-scope'))?.after(c);if(!c.isConnected)target.prepend(c);lazy(c,(q,d)=>{if(!d.nodes[r.id]){q.innerHTML='<p>No approved journey evidence for this exact record.</p>';return}explorer(q,d,r.id)})}
 return {mountNavigator,mount}
})();
