'use strict';
// Additive, rights-screened evidence. Existing catalogue, planner snapshots and local student state are unchanged.
const EvidenceClosure=(()=>{
 const PIN='0c50651675f52833e47922e72be778f3ff04b5fcfe2a82d001e1f73f8442d072';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const human=s=>String(s??'').replace(/[_-]/g,' ').replace(/^./,c=>c.toUpperCase());
 const statuses={documented_and_scoped:'Documented in scope',historical_reference:'Dated or historical',conditional:'Conditional',conflicting:'Conflicting · verify',unavailable:'Not established',not_applicable_explicit:'Explicitly not applicable'};
 const kinds={curriculum:'Curriculum',admissions:'Admissions',international_requirement:'International applicant rules',tuition_resolution:'Tuition and fees',prior_tuition_reference:'Tuition and fees',living_cost_reference:'Housing references',hypothetical_affordability_scenario:'Illustrative partial costs',funding_programme_mapping:'Historical funding routes',mechanism_recheck:'Funding & opportunity rechecks',opportunity_recheck:'Career opportunity rechecks',role_profile:'Employer roles',employer_requirement_profile:'Required vs preferred criteria',curriculum_role_skill:'Curriculum and career connections',international_career_support:'Career support'};
 const labels={published_curriculum:'Published curriculum',tuition_reference:'Dated tuition',admissions_evidence:'Admissions procedure',direct_intake:'Direct intake',international_rules:'International rules',language_requirement:'Entry language requirement',instruction_language:'Teaching language',funding_mapping:'Funding route',individual_payable:'Personal payable cost',personal_admission:'Individual admissions outcome',scope:'Scope',period:'Reference period',required:'Explicitly required',preferred:'Explicitly preferred',unit:'Billing unit',amounts_krw:'Published amounts (KRW)',published_deadline:'Deadline as published',deadline_as_printed:'Deadline as published',application_start_as_printed:'Start as published',skill_evidence:'Programme evidence',employer_duty:'Employer evidence',result_numerator:'Exact result numerator',result_denominator:'Exact result denominator',source_numbers_krw:'Reference inputs (KRW)',fee_components:'Fee components and exclusions',reference_period:'Reference period'};
 const important=['published_curriculum','tuition_reference','admissions_evidence','international_rules','language_requirement','instruction_language','direct_intake','funding_mapping'];
 const lookup=new Map(pulseIndex.map(r=>[r.id,r]));
 const denied=new Set(["a04-wdi-bx-klt-dinv-wd-gd-zs","a04-wdi-fp-cpi-totl-zg","a04-wdi-it-net-user-zs","a04-wdi-tx-val-tech-mf-zs","a10-group-nrc-korea-institute-for-industrial-economics-trade","a10-group-unist-accounting-lab","a10-group-unist-applied-macro-lab","a10-group-unist-asset-pricing-studies-group","a10-group-unist-behavioral-finance-and-asset-pricing-lab","a10-group-unist-business-analysis-center","a10-group-unist-data-driven-management-engineering-lab","a10-group-unist-digital-big-data-marketing","a10-group-unist-economic-analysis-lab","a10-group-unist-entrepreneurship-innovation-strategy-lab","a10-group-unist-financial-engineering-lab","a10-group-unist-ob-hrm-lab","a10-group-unist-organization-innovation-lab","a10-group-unist-quantitative-marketing-research-lab","a10-group-unist-risk-analysis-lab","a10-group-unist-strategic-management-lab","a10-group-unist-strategic-marketing-and-form-value-lab","a10-group-unist-supply-chain-logistics-management-lab"]);
 const supplementalTuition=new Set(["a01-program-ajou-university-bba","a01-program-changwon-national-university-master-business-administration","a01-program-chonnam-national-university-master-department-of-business-administration","a01-program-chosun-university-master-dept-of-convergence-entrepreneurship","a01-program-chung-ang-university-cau-leader-mba","a01-program-chung-ang-university-sustainable-management-mba","a01-program-chungbuk-national-university-master-global-business","a01-program-chungnam-national-university-bachelor-department-of-business-administration","a01-program-chungnam-national-university-bachelor-department-of-international-trade","a01-program-daegu-university-master-entrepreneurship","a01-program-dong-a-university-bachelor-business-administration","a01-program-dong-a-university-bachelor-management-information-systems","a01-program-dongguk-university-doctorate-business-administration","a01-program-dongguk-university-masters-business-administration","a01-program-gyeongsang-national-university-bachelor-business-administration","a01-program-gyeongsang-national-university-bachelor-fisheries-business-administration","a01-program-gyeongsang-national-university-bachelor-smart-distribution-and-logistics","a01-program-hankuk-university-of-foreign-studies-doctorate-international-business","a01-program-hankuk-university-of-foreign-studies-masters-international-business","a01-program-hannam-university-bachelor-department-of-business-administration","a01-program-hannam-university-bachelor-global-business","a01-program-hongik-university-master-business-administration","a01-program-incheon-national-university-bachelor-school-of-business-administration","a01-program-incheon-national-university-bachelor-school-of-global-trade-service","a01-program-jeju-national-university-bachelor-business-administration","a01-program-jeju-national-university-bachelor-tourism-management","a01-program-jeonbuk-national-university-graduate-school-mba","a01-program-jeonbuk-national-university-master-department-of-business-administration","a01-program-keimyung-university-master-business-administration","a01-program-kongju-national-university-bachelor-business-administration","a01-program-kookmin-university-bachelor-department-of-ai-big-data-management","a01-program-kookmin-university-bachelor-school-of-business-administration-business-administration-major","a01-program-kunsan-national-university-bachelor-dept-of-international-logistics","a01-program-kunsan-national-university-master-global-entrepreneurship","a01-program-kyungsung-university-master-business-administration","a01-program-pukyong-national-university-master-dept-of-business-administration","a01-program-pukyong-national-university-master-dept-of-international-commerce-and-logistics","a01-program-pusan-national-university-ma-business-administration","a01-program-pusan-national-university-mba-business-administration","a01-program-seoul-national-university-of-science-and-technology-master-ai-business","a01-program-seoul-national-university-of-science-and-technology-master-business-administration","a01-program-sungkyunkwan-university-kelley-skk-gsb-executive-mba","a01-program-tongmyong-university-bachelor-dept-of-business-administration","a01-program-tongmyong-university-bachelor-dept-of-port-logistics-systems","a01-program-tongmyong-university-master-dept-of-port-logistics-system","a01-program-yeungnam-university-bachelor-department-of-business-administration","a01-program-yeungnam-university-bachelor-school-of-international-economics-and-business"]);
 let pending;
 function load(){
  if(pending)return pending;
  pending=(async()=>{
   const r=await fetch('intelligence/coverage/reviewed-v1.json');if(!r.ok)throw Error('unavailable');
   const bytes=await r.arrayBuffer();const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
   if(hash!==PIN)throw Error('integrity');
   const d=JSON.parse(new TextDecoder().decode(bytes));
   if(d.schema!=='pulse.evidence-closure.v1'||Object.keys(d.records).length!==1535||Object.keys(d.cards).length!==518||d.stats.curriculum!==127||d.stats.tuition!==112||d.stats.newEvidence!==490)throw Error('schema');
   return d;
  })().catch(e=>{pending=null;throw e});return pending;
 }
 const validURL=url=>{try{const u=new URL(url);return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}};
 const external=(url,label)=>validURL(url)?'<a href="'+esc(validURL(url))+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':esc(label);
 const p=(label,value)=>value==null||value===''?'':'<p><strong>'+esc(label)+'</strong> '+esc(value)+'</p>';
 const value=x=>x==null?'Not established':Array.isArray(x)?(x.length?'<ul>'+x.map(a=>'<li>'+value(a)+'</li>').join('')+'</ul>':'Not specified in the reviewed source'):typeof x==='object'?'<dl class="ec-fields">'+Object.entries(x).filter(([k,v])=>v!=null&&k!=='source_url').map(([k,v])=>'<div><dt>'+esc(labels[k]||human(k))+'</dt><dd>'+value(v)+'</dd></div>').join('')+'</dl>':typeof x==='number'?esc(x.toLocaleString('en-US')):esc(typeof x==='boolean'?(x?'Yes':'No'):x);
 function chip(k,v){return '<div class="ec-chip"><span>'+esc(labels[k]||human(k))+'</span><strong class="'+(v==='unavailable'||v==='conflicting'?'ec-unknown':'')+'">'+esc(statuses[v]||'Check source scope')+'</strong></div>'}
 function details(c){
  const d=c.details||{},parts=Object.entries(d).map(([k,v])=>'<div><dt>'+esc(labels[k]||human(k))+'</dt><dd>'+value(v)+'</dd></div>').join('');
  return parts?'<dl class="ec-fields">'+parts+'</dl>':'';
 }
 function card(c,id){
  const label=c.kind==='opportunity_recheck'&&c.classification==='not_reconfirmed'?'Not independently reconfirmed':c.historical?'Historical / dated evidence':c.kind==='curriculum_role_skill'?'Editorial alignment only':'Source-scoped evidence';
  const links=c.anchors.filter(i=>i!==id&&lookup.has(i)&&!denied.has(i)).map(i=>'<a href="#explore/'+esc(i)+'">'+esc(lookup.get(i).name)+'</a>').join(' · ');
  const sources=c.sources.map(s=>'<li>'+external(s.url,s.title||'Official source')+p('Locate:',s.locator)+p('Scope:',s.scope)+p('Source checked:',s.retrieved_at?.slice(0,10))+p('Publication date:',s.publication_date||s.published_at)+p('Reuse:',s.rights)+'</li>').join('');
  return '<details class="ec-card"><summary><span><small>'+esc(label)+'</small><strong>'+esc(c.title)+'</strong></span><span class="ec-plus" aria-hidden="true">+</span></summary><div class="ec-card-body">'+(c.summary?'<p>'+esc(c.summary)+'</p>':'')+p('Scope / period:',c.scope)+details(c)+p('Limit:',c.limitation)+p('Next step:',c.action)+(links?'<p>Related record: '+links+'</p>':'')+'<details class="ec-sources"><summary>Official sources and dates</summary><ul>'+sources+'</ul></details></div></details>';
 }
 function render(body,d,id){
  const r=d.records[id];if(!r){body.textContent='No rights-cleared coverage record for this exact identity.';return}
  const programme=r.programme,all=Object.entries(r.fields);
  let html='<p class="ec-note">Evidence reviewed through 25 Dec 2026. Check the current official source for your intake. This is not a live opening, an eligibility decision or a guaranteed price.</p>';
  if(programme){
   html+='<div class="ec-overview"><div><strong>'+esc(programme.curriculum?'Documented':'Not fully documented')+'</strong><span>Published curriculum</span></div><div><strong>'+esc(programme.tuition?'Dated reference':'Not established')+'</strong><span>Tuition evidence</span></div></div>';
   if(programme.priorOnly)html+='<p>A previously reviewed fee reference is included below; the original catalogue may still show no fee.</p>';
   if(programme.newTuition)html+='<p>A newly reviewed dated reference is included below. It is not a 2027 invoice.</p>';
  }
  const cards=r.cards.map(i=>d.cards[i]),groups=new Map();
  cards.forEach(c=>{const title=kinds[c.kind]||human(c.kind);if(!groups.has(title))groups.set(title,[]);groups.get(title).push(c)});
  if(groups.size){
   html+='<h3>Reviewed evidence for this record</h3>'+[...groups].map(([title,cards])=>'<details class="ec-group"><summary><span>'+esc(title)+' <small>'+cards.length+'</small></span><span aria-hidden="true" class="ec-plus">+</span></summary><div class="ec-group-body">'+cards.map(c=>card(c,id)).join('')+'</div></details>').join('');
  }else html+='<p>No additional Batch 9 evidence was approved for this record. The original sources remain available.</p>';
  const selected=programme?important.filter(k=>Object.hasOwn(r.fields,k)).map(k=>[k,r.fields[k]]):all.filter(([k,v])=>v==='conflicting'||v==='conditional'||v==='unavailable').slice(0,5);
  const rem=all.filter(([k])=>!selected.some(([j])=>j===k));
  html+='<h3>What to verify</h3><p class="ec-note">Missing evidence is not an exemption. A documented field may apply only to a specific source period or cohort.</p><div class="ec-grid">'+selected.map(([k,v])=>chip(k,v)).join('')+'</div>';
  if(rem.length)html+='<details class="ec-sources"><summary>All other evidence fields</summary><div class="ec-grid">'+rem.map(([k,v])=>chip(k,v)).join('')+'</div></details>';
  html+='<p class="ec-note">Use the existing record sources and the reviewed evidence above to confirm unknown, conditional or conflicting information. No automatic refresh is active.</p>';
  if(programme)html+='<p class="ec-coverage">Across PULSE: '+d.stats.curriculum+' / '+d.stats.programmes+' programmes have qualifying published curriculum evidence; '+d.stats.tuition+' / '+d.stats.programmes+' have dated tuition references. These are documentary coverage counts, not admissions availability.</p>';
  body.innerHTML=html;
 }
 function shell(id){
  if(!lookup.has(id)||denied.has(id))return null;
  const el=document.createElement('details');el.className='ec-shell';el.innerHTML='<summary><span><strong>Evidence &amp; what to verify</strong><small>Reviewed sources, dates and missing information</small></span><span class="ec-plus" aria-hidden="true">+</span></summary><div class="ec-body"></div>';
  let loaded=false;
  el.addEventListener('toggle',async()=>{if(!el.open||loaded)return;loaded=true;const body=el.querySelector('.ec-body');body.innerHTML='<p role="status">Loading evidence…</p>';try{const d=await load();if(el.isConnected)render(body,d,id)}catch{loaded=false;body.textContent='Evidence unavailable or integrity check failed. Close and reopen to retry.'}});
  return el;
 }
 function mountRecord(el,r){
  const target=el.querySelector('.pi-body>article');if(!target||target.querySelector('.ec-shell'))return;
  const card=shell(r.id);if(!card)return;
  const scope=target.querySelector('.pi-scope');if(scope)scope.after(card);else target.prepend(card);
  if(supplementalTuition.has(r.id)){
   const field=[...target.querySelectorAll('.pi-field')].find(x=>x.querySelector('h2')?.textContent==='Published tuition');
   const value=field?.querySelector(':scope > div');
   if(value?.textContent.trim()==='Unconfirmed'){
    value.innerHTML='<p class="pi-muted">Current fee unconfirmed. A dated reference is available.</p><button class="ec-fee-link" type="button">View dated fee reference</button>';
    value.querySelector('button').addEventListener('click',()=>{card.open=true;card.querySelector('summary').focus({preventScroll:true});card.scrollIntoView({block:'start',behavior:'auto'});const group=[...card.querySelectorAll('.ec-group')].find(x=>x.querySelector('summary')?.textContent.includes('Tuition and fees'));if(group)group.open=true;else load().then(()=>requestAnimationFrame(()=>{const g=[...card.querySelectorAll('.ec-group')].find(x=>x.querySelector('summary')?.textContent.includes('Tuition and fees'));if(g)g.open=true})).catch(()=>{})})
   }
  }
 }
 function mountPlanner(el,id){if(!el||el.querySelector('.ec-shell'))return;const c=shell(id);if(c)(el.querySelector('.jp-selected')||el.firstElementChild)?.after(c)}
 return {mountRecord,mountPlanner};
})();
