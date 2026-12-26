'use strict';
(()=>{
 const routes=[
 ['undergraduate','Find an undergraduate degree'],['mba','Explore professional MBAs'],['specialized_masters','Find a specialized master’s'],
 ['funding','Find funding pathways'],['budget','Understand study and living costs'],['career','Prepare for a business career']];
 const checks={undergraduate:['admissions_reference','curriculum_reference','tuition_reference'],mba:['admissions_reference','curriculum_reference','tuition_reference','funding_reference'],specialized_masters:['admissions_reference','curriculum_reference','tuition_reference'],funding:['funding_reference','tuition_reference'],budget:['tuition_reference','housing_reference','complete_budget'],career:['role_reference','curriculum_reference','live_opening']};
 const checkLabel={admissions_reference:'Admissions guide for this route',curriculum_reference:'Published curriculum, not an editorial connection',tuition_reference:'Tuition itself, not just an application or entrance fee',funding_reference:'Published funding conditions, not a personal award',housing_reference:'Housing reference for this record',role_reference:'Documented employer role, not a careers service',complete_budget:'Can the records establish my complete budget?',live_opening:'Can the records confirm that a job is open now?'};
 const sections={curriculum:'What you could study',tuition:'Tuition references',admissions:'Application requirements',fees:'Other published fees',funding:'Funding routes',housing:'Housing references',support:'Student support',limitedCurriculum:'Partial curriculum evidence (not an adopted schedule)',learningOptions:'Learning options',outcomeExamples:'Historical alumni examples (not placement rates)'};
 const pins={engine:'sha256-1Myf5vvo0/8XLNnzjr/eyN8iEr8bFG4u1HVaFH+cBMo=',catalog:'5550186ec94192c8355eec9e4cae6f5480110e4e4191adc3547edf22ff37356d',academic:'99663b7f83b639c98717f22f2318079769a06a34211bf63659ef3abbc2affb1a'};
 const e=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=String(txt);return x};
 const clean=(s)=>typeof s==='string'?s.trim():'';
 function source(u){try{const v=new URL(u);return v.protocol==='https:'&&!v.username&&!v.password?v:null}catch{return null}}
 function link(label,url){const a=e('a','',label);a.href=url;if(!url.startsWith('#')){a.target='_blank';a.rel='noopener noreferrer'}return a}
 function button(txt,cls,fn){const b=e('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b}
 function safeId(id){return typeof id==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,240}$/.test(id)}
 function listed(o,k){return !!o&&safeId(k)&&Object.hasOwn(o,k)}
 const caches=new Map();let engine;
 async function json(base,path,hex){
  if(!caches.has(path))caches.set(path,(async()=>{
   const r=await fetch(new URL(path,base),{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok||!globalThis.crypto?.subtle)throw Error('unavailable');const b=await r.arrayBuffer();
   const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(n=>n.toString(16).padStart(2,'0')).join('');if(h!==hex)throw Error('unverified');
   return JSON.parse(new TextDecoder().decode(b))})().catch(ex=>{caches.delete(path);throw ex}));return caches.get(path)
 }
 function loadEngine(base){if(!engine)engine=new Promise((ok,no)=>{
   const s=document.createElement('script');s.src=new URL('unified-journey-v1.js',base);s.integrity=pins.engine;s.crossOrigin='anonymous';
   s.onload=()=>globalThis.PulseUnifiedJourneyV1?.load?ok(globalThis.PulseUnifiedJourneyV1):no(Error('missing'));s.onerror=()=>{s.remove();no(Error('unavailable'))};document.head.append(s)
  }).then(api=>api.load({baseURL:new URL('../',base).href})).catch(ex=>{engine=null;throw ex});return engine}
 function listText(parent,title,rows,ordered=false){
  const t=(rows||[]).filter(s=>clean(s));if(!t.length)return;parent.append(e('h3','',title));const list=e(ordered?'ol':'ul');t.forEach(s=>list.append(e('li','',s)));parent.append(list)
 }
 function srcs(parent,sources){const seen=new Set();for(const a of sources||[]){const u=source(typeof a==='string'?a:a?.url);if(!u)continue;const key=JSON.stringify([u.href,a?.title||'',a?.locator||'',a?.scope||'',a?.rights||'',a?.publishedAt||'',a?.retrievedAt||a?.checkedAt||'']);if(seen.has(key))continue;seen.add(key);const x=e('div','pu-source');x.append(link(clean(a.title)||'Source: '+u.hostname.replace(/^www\./,''),u.href));if(typeof a==='object'){const at=clean(a.retrievedAt)||clean(a.checkedAt),pub=clean(a.publishedAt)||clean(a.published_at);const more=[clean(a.locator),clean(a.scope),pub?'Published: '+pub:'',at?'Source checked: '+at:'',clean(a.rights)].filter(Boolean);if(more.length)x.append(e('small','pu-quiet',more.join(' · ')))}parent.append(x)}}
 function detail(parent,label,draw){const d=e('details');d.append(e('summary','',label));const body=e('div');d.append(body);parent.append(d);let done=false;d.addEventListener('toggle',async()=>{if(!d.open||done)return;done=true;try{await draw(body)}catch{const err=e('p','pu-warning','This evidence could not be verified or loaded. Close and reopen to retry.');err.setAttribute('role','alert');body.replaceChildren(err);done=false}});return d}
 function card(p,row){const b=e('article','pu-card');if(row.label||row.title)b.append(e('h3','',row.label||row.title));if(row.historical||row.status==='Historical')b.append(e('strong','','Historical reference only'));for(const s of [row.summary,row.scope,row.period,row.limitation,row.action])if(clean(s))b.append(e('p','pu-quiet',s));const scopeLabel={named_programme_under_shared_rule:'Named programme covered by a shared rule',dedicated_programme:'Programme-specific procedure','institution-context-only':'University-level context, not programme eligibility'}[row.scopeType];if(scopeLabel)b.append(e('p','pu-quiet',scopeLabel));
  const terms=[['Published criteria',row.eligibilityCriteria||row.eligible_cohort],['Application route',row.applicationRoute],['Date limitation',row.sourceDateNote],['Printed deadline',row.deadline_as_printed],['Additional limitation',row.limitations],['Applicant stage',row.stage],['Required evidence',row.required_evidence],['Cohort',row.cohort],['Residence conditions',row.contract_scope],['Tuition/fee scope',row.fee_components],['Progression requirement (not an admissions threshold)',row.progression_requirement],['Status at source check',row.status],['Eligibility',row.eligibility],['Opened or scheduled in source',row.opens_at],['Closing date as printed',row.closes_at],['Reference amount only',Number.isFinite(row.amount)&&clean(row.currency)?row.currency+' '+row.amount+(row.unit?' per '+row.unit:''):''],['Optional summer fee (separate)',Number.isFinite(row.optional_summer_fee_krw)?'KRW '+row.optional_summer_fee_krw:''],['Deposit (separate)',Number.isFinite(row.deposit_krw)?'KRW '+row.deposit_krw:'']].filter(x=>clean(x[1]));
  for(const [name,value] of terms)b.append(e('p','pu-quiet',name+': '+value));
  if(Array.isArray(row.documents)&&row.documents.length)detail(b,'Documents named in the source',g=>listText(g,'Documents',row.documents));
  if(Array.isArray(row.calendar)&&row.calendar.length)detail(b,'Calendar as published',g=>{g.append(e('p','pu-quiet','Archived schedule; confirm the current notice and time zone.'));for(const d of row.calendar){if(!d)continue;const parts=[d.stage,d.round?'Round '+d.round:'',d.opens_at?'Opens '+d.opens_at:'',d.closes_at?'Closes '+d.closes_at:'',d.timezone_basis,d.note].filter(clean);if(parts.length)g.append(e('p','pu-card',parts.join(' · ')))}})
  if(Array.isArray(row.components)&&row.components.length)detail(b,'Published components, not a total',g=>{for(const d of row.components){const z=e('p','pu-card');const op={as_published:'As published',estimated:'Estimate',minimum:'At least',maximum:'Up to'}[d.operator]||String(d.operator||'').replaceAll('_',' ');const parts=[d.label,op,(typeof d.amount==='number'||clean(d.amount))&&clean(d.currency)?d.currency+' '+d.amount:'Amount not stated in a verified currency',d.billing_period,d.reference_period,d.condition].filter(clean);z.append(e('span','',parts.join(' · ')));const u=source(d.source_url);if(u)z.append(link('Component source',u.href));g.append(z)}});
  srcs(b,row.sources);p.append(b)}
 const status=(t)=>{const p=e('p','pu-status',t);p.setAttribute('role','status');return p};
 function series(body,rows,draw,n=5){
  let i=0;function chunk(){const end=Math.min(i+n,rows.length);for(;i<end;i++)draw(rows[i]);if(i<rows.length){const b=button('Show more ('+(rows.length-i)+' remaining)','',()=>{const at=body.children.length-1;b.remove();chunk();const target=body.children[at];if(target){target.tabIndex=-1;target.focus()}});body.append(b)}}chunk()
 }
 function schoolContext(body,uni){
  for(const k of ['admissions','funding','housing','support']){const cards=uni[k]?.cards;if(!Array.isArray(cards)||!cards.length)continue;detail(body,'University-level '+sections[k].toLowerCase(),g=>{g.append(e('p','pu-warning','University context only. Programme coverage and personal eligibility are not established.'));series(g,cards,row=>card(g,row),3)})}
 }
 function supplements(out,base,aid,kind,current){
     detail(out,'Linked records and source trail',async body=>{body.replaceChildren(status('Loading linked records…'));const cat=await json(base,'unified-catalog-v1.json',pins.catalog);if(!current()||!body.isConnected)return;if(cat.schema!=='pulse.unified-catalog/1'||!cat.nodes)throw Error('bad catalog');body.replaceChildren();const n=listed(cat.nodes,aid)?cat.nodes[aid]:null;if(!n){body.append(e('p','','No approved linked record here.'));return}srcs(body,n.sourceUrls);
      series(body,(n.related||[]).filter(r=>listed(cat.nodes,r.id)),rel=>{const target=cat.nodes[rel.id];const p=e('div','pu-card');p.append(link(target.title,'#explore/'+encodeURIComponent(rel.id)),e('span','pu-quiet',' '+(rel.label||'Related record')+(rel.scope?' · '+rel.scope:'')));if(clean(rel.summary))p.append(e('p','pu-quiet',rel.summary));srcs(p,rel.sourceUrls);if(rel.roleKey&&listed(cat.roles,rel.roleKey)){const role=cat.roles[rel.roleKey];p.append(e('span','pu-quiet',' · '+role.title+' · '+(role.summary?role.summary+' · ':'')+role.scope));srcs(p,role.sourceUrls)}body.append(p)});series(body,(n.roleKeys||[]).filter(rk=>listed(cat.roles,rk)),rk=>{const role=cat.roles[rk],p=e('div','pu-card');p.append(e('h3','',role.title),e('p','',role.summary||''),e('p','pu-quiet',role.scope||'Documented duties, not a current opening or placement.' ));srcs(p,role.sourceUrls);body.append(p)});if(n.rights)for(const v of [n.rights.attribution,n.rights.terms])if(clean(v))body.append(e('p','pu-quiet',v));if(!body.childElementCount)body.append(e('p','','No additional approved links.'))});
     if(kind==='univ'||kind==='funding'||kind==='profile')detail(out,kind==='univ'?'University services and funding context':kind==='profile'?'Profile-building evidence':'Funding evidence',async body=>{
      body.replaceChildren(status('Loading source references…'));const a=await json(base,'academic-v1.json',pins.academic);if(!current()||!body.isConnected)return;if(a.schema!=='pulse.academic.v1')throw Error('bad academic');body.replaceChildren();
      if(kind==='univ'&&listed(a.institutions,aid))schoolContext(body,a.institutions[aid]);
      else if(listed(a.pathways,aid)){const p=a.pathways[aid];body.append(e('p','pu-warning',kind==='profile'?'A profile-building opportunity, not evidence of an award or personal eligibility.':'Issuer-level information only. No current vacancy, award or personal eligibility is established.'));series(body,(kind==='profile'?(p.opportunity?.cards||[]):p.funding?.cards)||[],c=>card(body,c));srcs(body,p.sourceUrls)}
      if(!body.childElementCount)body.append(e('p','','No additional documentation is linked here.'))
     });
     if(kind==='degree'){
      detail(out,'Programme checklist, costs and funding',async body=>{body.replaceChildren(status('Loading programme details…'));const a=await json(base,'academic-v1.json',pins.academic);if(!current()||!body.isConnected)return;if(a.schema!=='pulse.academic.v1'||!a.programmes)throw Error('bad academic');body.replaceChildren();const x=listed(a.programmes,aid)?a.programmes[aid]:null;if(!x){body.append(e('p','','No programme-specific checklist is documented here.'));return}
      listText(body,'Preparation checklist',[...(a.checklists?.[x.checklist]||[]),...(a.commonChecklist||[])],true);
      if(x.historicalGks)detail(body,'Historical GKS catalogue entry',g=>card(g,x.historicalGks));
      for(const [k,label] of Object.entries(sections)){const v=x[k];if((k==='limitedCurriculum'||k==='learningOptions'||k==='outcomeExamples')&&!v?.cards?.length)continue;const conflict=k==='tuition'&&v?.state==='conflicting';const lab=conflict?' · sources disagree':v?.documented?' · source available':' · not documented';
       detail(body,label+lab,g=>{if(clean(v?.qualification))g.append(e('p','pu-warning',v.qualification));if(k==='tuition'&&clean(a.coverageNote))g.append(e('p','pu-quiet',a.coverageNote));if(conflict){g.append(e('p','pu-warning','Official references disagree; no fee is selected. Request a current programme-specific invoice before budgeting.'));if(v?.conflictEvidence)card(g,v.conflictEvidence);for(const c of v?.cards||[])srcs(g,c.sources);if(v?.evidenceGap)srcs(g,v.evidenceGap.sources);return}
        if(!v?.documented||!v.cards?.length)g.append(e('p','pu-quiet','Not documented for this programme here. Missing information is not zero, a waiver or an exclusion.'));
        if(v?.evidenceGap){card(g,v.evidenceGap)}if(v?.catalogueGuide){const z=v.catalogueGuide;const guide=e('article','pu-card');guide.append(e('h3','','Catalogue guidance, not a live offer'));for(const [field,tag] of Object.entries({scope:'Scope',periodAsPrinted:'Period as printed',route:'Application route',languageRequirements:'Language requirements',instructionLanguage:'Teaching language',internationalRules:'International applicant rules',warning:'Check before acting'}))if(clean(z[field]))guide.append(e('p','pu-quiet',tag+': '+z[field]));srcs(guide,z.sources);g.append(guide)}if(v?.cards?.length)series(g,v.cards,c=>card(g,c),3)})}
      const uni=listed(a.institutions,x.universityId)?a.institutions[x.universityId]:null;
      if(uni)schoolContext(body,uni);

      })
     }
 }
 function mountRecord(rail,base){
  if(!rail.isConnected||rail.parentElement.querySelector('.pu-record'))return;
  const bits=location.hash.split('/');if(bits.length!==2||bits[0]!=='#explore')return;
  const aid=decodeURIComponent(bits[1]);if(!safeId(aid))return;const n=typeof pulseIndex==='undefined'?null:pulseIndex.find(x=>x.id===aid);if(!n||n.terms==='Source link only')return;
  const box=e('section','pu-guide pu-record');box.setAttribute('aria-label','Evidence and connections');rail.after(box);
  supplements(box,base,aid,n.k,()=>box.isConnected);
 }
 const memory={intent:'',anchor:'',search:''};
 function mount(hero,base){
  if(!hero.isConnected||hero.parentElement.querySelector('.pu-guide'))return;
  const wrap=hero.parentElement,box=e('section','pu-guide');box.setAttribute('aria-labelledby','pu-title');const more=e('details','pu-more'),ms=e('summary','','Compare records and open specialist tools');more.append(ms);
  // Move original live nodes, not copies; retain event listeners, IDs, saved keys and direct evidence.
  const originals=[...wrap.children].filter(c=>c!==hero&&!c.matches('.px-return'));hero.after(box);box.after(more);originals.forEach(c=>more.append(c));
  let epoch=0,selectEpoch=0;
  const title=(t)=>{const a=e('h2','',t);a.id='pu-title';a.tabIndex=-1;return a};
  function choose(focus=''){++epoch;++selectEpoch;memory.intent='';memory.anchor='';memory.search='';box.replaceChildren(e('small','pu-kicker','Student guide'),title('Choose a starting point'),e('p','pu-caption','Start with your goal. You’ll see what is documented, what needs checking, and where to look next.'));
   const grid=e('div','pu-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label','Study and career goals');box.append(grid);
   for(const [id,label] of routes){const b=button(label,'pu-intent',()=>openIntent(id,true));b.dataset.puIntent=id;grid.append(b);if(id===focus)b.focus()}
  }
  async function openIntent(id,focus){
   if(!routes.some(v=>v[0]===id))return choose();const token=++epoch; const was=memory.intent===id; memory.intent=id;if(!was){memory.anchor='';memory.search=''}
   const heading=title(routes.find(v=>v[0]===id)[1]);const back=button('← All goals','pu-back',()=>choose(id));box.replaceChildren(back,heading,status('Loading reviewed evidence…'));if(focus)heading.focus();
   try{const api=await loadEngine(base);if(token!==epoch||!box.isConnected)return;const options=api.options(id);if(!Array.isArray(options))throw Error('invalid options');
    const searchLabel=e('label','','Search by school, programme or company'),q=e('input');q.type='search';q.placeholder='Type a name';q.dataset.puSearch='';searchLabel.append(q);
    const pickLabel=e('label','','Choose a record'),sel=e('select');sel.dataset.puRecord='';pickLabel.append(sel);
    const questions=e('details','pu-questions'),req=e('select'),qr=e('label','','Choose what to verify');req.dataset.puRequest='';qr.append(req);questions.append(e('summary','','Check a specific question'),qr);req.add(new Option('Show all relevant evidence','evidence'));for(const k of checks[id])req.add(new Option(checkLabel[k],k));
    const pair=e('input');pair.type='checkbox';pair.dataset.puBudget='';const pairLabel=e('label','pu-check','Require both a tuition reference and a housing reference');pairLabel.prepend(pair);const count=status(''),out=e('div','pu-output');out.setAttribute('role','region');out.setAttribute('aria-label','Planning evidence');
    box.replaceChildren(back,heading,e('p','pu-caption','Fixed 27 December 2026 reference. The guide lists only records with a reviewed route, not every programme. These are not live offers or personal eligibility decisions.'),searchLabel,pickLabel,questions,count,out);if(id==='budget')questions.append(pairLabel);
    q.value=memory.search;
    function filter(){const txt=q.value.trim().toLowerCase();memory.search=q.value;sel.replaceChildren(new Option('Select a record',''));const seen=new Set();
     for(const o of options){if(!safeId(o.id)||seen.has(o.id)||!clean(o.title)||!(o.title+' '+(o.host||'')).toLowerCase().includes(txt))continue;seen.add(o.id);sel.add(new Option(o.title+(o.host?' · '+o.host:''),o.id))}
     sel.disabled=!seen.size;count.textContent=seen.size?seen.size+' matching records in this guided route, not the full catalogue or a ranking.':'No matching records. Try a different name or another goal.';
     if(seen.has(memory.anchor))sel.value=memory.anchor;else{memory.anchor='';out.replaceChildren();++selectEpoch}
    }
    function show(){const rev=++selectEpoch;memory.anchor=sel.value;out.replaceChildren();if(!memory.anchor)return;
     const aid=memory.anchor,choice=options.find(o=>o.id===aid);let res;try{res=api.plan({intent:id,anchor:aid,asOf:api.asOf,request:req.value,...(req.value==='evidence'&&id==='budget'&&pair.checked?{requirements:['tuition_reference','housing_reference']}:{})});if(!['scoped','abstain'].includes(res.status))throw Error('invalid')}catch{out.append(e('p','pu-warning','No verified result is available. Try another record.'));return}
     count.textContent=(res.status==='abstain'?'Some requested evidence is missing or conflicting for ':'Planning evidence is ready for ')+(choice?.title||'this record')+'.';out.append(e('h3','','Your next step'),link('Open the original record','#explore/'+encodeURIComponent(aid)));
     if(res.status==='abstain'){out.append(e('p','pu-warning',clean(res.message)||'There is not enough verified evidence for this combination.'));listText(out,'What is missing',res.gaps);listText(out,'Read this in context',res.cautions);if(res.evidence?.length)detail(out,'Partial references only',body=>res.evidence.forEach(row=>card(body,row)));supplements(out,base,aid,choice?.kind,()=>rev===selectEpoch);return}
     if(!(res.evidence||[]).length&&clean(res.message))out.append(e('p','pu-warning',res.message));const dg=res.basePlan?.degree_classification;if(dg?.catalogue_filter&&dg?.selection_scope&&dg.catalogue_filter!==dg.selection_scope){out.append(e('p','pu-quiet','Programme scope: '+dg.selection_scope+'. The original catalogue filter says “'+dg.catalogue_filter+'”. '+(clean(dg.basis)||'Check the official degree title.')))}
     const cautions=[],labels={},actions={};if(req.value==='evidence'){for(const [k,sec,msg,label] of [['tuition_reference','tuition','The related fee records do not establish programme tuition. Do not use an application or entrance fee as tuition.','Related charges, not verified programme tuition'],['role_reference','career','Career services or preparation records do not establish a documented employer role.','Career context, not a documented employer role'],['curriculum_reference','curriculum','Related department or learning records do not establish a programme-specific published curriculum here.','Learning context, not a verified curriculum']]){if(!checks[id].includes(k))continue;const narrow=api.plan({intent:id,anchor:aid,asOf:api.asOf,request:k});if(narrow.status==='scoped')continue;const info=res.available?.find(v=>v.section===sec);if(!info?.referenceCount||info?.conflict)continue;cautions.push(msg);labels[sec]=label;actions[sec]=msg}}
     if(cautions.length){const warn=e('p','pu-warning',cautions.join(' '));out.append(warn)}
     listText(out,'Where to start',(res.actions||[]).map(a=>actions[a.section]?'Check the original source before treating this context as '+({tuition:'tuition',career:'an employer role',curriculum:'programme coursework'}[a.section])+'.':a.text),true);

     // Preserve official locators and source destinations when the frozen reference plan supplies them.
     const official=res.basePlan?.official_next_actions||[];if(official.length)detail(out,'Official checks and source locations',body=>{for(const a of official){const u=source(a.url);if(!u)continue;const p=e('p','pu-card');p.append(link('Open official source · '+u.hostname,u.href));if(clean(a.locator))p.append(e('small','',a.locator));body.append(p)}});
     listText(out,'Still to check',res.gaps);listText(out,'Read this in context',res.cautions);
     if(res.evidence?.length)detail(out,'Evidence behind these steps',body=>res.evidence.forEach(row=>card(body,labels[row.section]?{...row,title:labels[row.section]}:row)));
     supplements(out,base,aid,choice?.kind,()=>rev===selectEpoch);
    }
    q.addEventListener('input',()=>{const prev=memory.anchor;filter();if(prev!==memory.anchor)out.replaceChildren()});sel.addEventListener('change',show);pair.addEventListener('change',()=>{req.value='evidence';show()});req.addEventListener('change',()=>{pair.checked=false;show()});filter();if(memory.anchor)show();if(focus)q.focus({preventScroll:true})
   }catch{if(token!==epoch||!box.isConnected)return;box.replaceChildren(back,heading,e('p','pu-warning','The guide could not verify or load its evidence. Your saved work is unchanged. Try again or open the original tools below.'),button('Try again','',()=>openIntent(id,true)));box.querySelector('.pu-warning').setAttribute('role','alert')}
  }
  if(memory.intent)openIntent(memory.intent,false);else choose()
 }
 globalThis.PulseGuideV1=Object.freeze({mount,mountRecord})
})();
