'use strict';
const Intel=(()=>{
const meta={
 univ:['Business schools','Find a school by subject and see which degrees it offers.','Start with the curriculum. Which school teaches a skill you want to use?','field/campus'],
 degree:['Degree programmes','Compare bachelor’s, MBA, master’s and doctoral programmes. Check each intake before applying.','Fees may cover a semester or a whole degree. Check the billing period first.','r10/R10B-Business-School-Header'],
 faculty:['Professors','Find professors by institution, research interest or subject. A profile alone gives no indication of vacancies.','Find a paper you can discuss. What question would you ask the author?','r12/R12-Opportunity-Advising-Header'],
 funding:['Scholarships & funding','Check coverage, eligibility and the application route for each award.','Look for continuing-student rules. Some awards require grades earned in Korea.','r12/R12-Scholarship-Study'],
 profile:['Internships & competitions','Find opportunities to build your MBA profile. Check eligibility before applying.','Before applying, decide what work sample you could take away.','r10/R10B-Case-Presentation'],
 groups:['Research groups','Find research groups by subject and university. Confirm availability directly with each group.','Pick one project and explain how your skills could help the team.','r11/R11-Collaboration-Header'],
 company:['Companies','Explore how Korean businesses earn revenue, compete and grow.','Who pays this company, and what keeps them coming back?','field/company','company','Company research'],
 dna:['Business DNA','Follow a company’s timeline from its first product to its latest moves.','Find a turning point. Which capability did the company need next?','field/dna','dna'],
 markets:['PARALLAX','Compare South Korea, India and the United States using the same indicator and year. Some indicators link directly to the source.','Try a per-person measure. Does the comparison change?','field/parallax','parallax','Market comparison'],
 cases:['Case Vault','Make a decision, then see what the company did and what the evidence shows.','Write down your choice before revealing the decision. What would change your mind?','field/cases','cases'],
 radar:['Company Radar','Follow companies and see what they’ve announced or completed.','Is this an announcement or a result? Check what the source actually confirms.','field/radar','radar'],
 research:['Research Lab','Start with a research question, then find data and a way to test it.','Start with a result that would prove your idea wrong. Can your data reveal it?','field/lab','lab'],
 saved:['My research','Your watchlist, bookmarks, decisions and notes stay in this browser.','Revisit a saved source. Would you still make the same decision?','field/files']
};
const academic=['univ','degree','funding','profile','faculty','groups'],biz=Object.keys(meta).slice(6,12),by=new Map(pulseIndex.map(r=>[r.id,r])),url=id=>'#explore/'+id,cache=new Map(),contexts=new Map();
const related=new Map(pulseIndex.map(r=>[r.id,new Set(r.links)]));
pulseIndex.forEach(r=>r.links.forEach(id=>related.get(id).add(r.id)));
const current=()=>by.get(state.selected), key=()=>current()?.k||state.selected,valid=k=>Object.hasOwn(meta,k),caption=k=>meta[k]?.[0]||'Explore',tip=()=>[meta[key()]?.[2]||meta.saved[2],'Try saving a source and writing one sentence about why it matters.'];
const section=()=>key()==='company'?'company':academic.includes(key())?'study':key()==='saved'?'notebook':'tools';
let bookHeld=false;const local='intelligence_v1',book=readSafe();
function readSafe(){try{const raw=localStorage.getItem('pulse_intelligence_v1');if(raw===null)return {};const v=JSON.parse(raw),obj=x=>x&&typeof x==='object'&&!Array.isArray(x);if(!obj(v)||!Object.values(v).every(x=>obj(x)&&(x.note==null||typeof x.note==='string')))throw Error('shape');return v}catch{bookHeld=true;window.addEventListener('DOMContentLoaded',()=>pulseWarnStore(local),{once:true});return {}}}
function write(id,entry){book[id]={...book[id],...entry};if(bookHeld)return false;try{localStorage.setItem('pulse_'+local,JSON.stringify(book));return true}catch{return false}}
const marked=r=>book[r.id]?.watch||book[r.id]?.pin||book[r.id]?.note?.trim()||book[r.id]?.choice!=null;
const retrieval=r=>r.retrieved||'2026-12-24';
const exactDate=s=>typeof s==='string'&&/T.*(?:Z|[+-]\d\d:\d\d)$/.test(s);
const past=(r,now=Date.now())=>r.status!=='verified'||!!(r.due&&(exactDate(r.due)?now>=Date.parse(r.due):/^\d{4}-\d{2}-\d{2}$/.test(r.due)&&r.due<new Date(now-43200000).toISOString().slice(0,10)));
const openAtReview=r=>['open_on_retrieval','open_at_retrieval_recheck_required'].includes(r.window);
const statusGroup=r=>past(r)?'Archived':openAtReview(r)?'Open at review':r.window?.startsWith('upcoming')?'Upcoming at review':r.window?.startsWith('standing')?'Standing programmes':'Check dates';
const status=r=>past(r)?(r.status==='historical'?'Historical':'Archived'):openAtReview(r)?'Open at review · '+friendlyDate(retrieval(r)):r.window==='open_window_capacity_unverified'?'Capacity unconfirmed':statusGroup(r)==='Standing programmes'?'Standing programme':statusGroup(r);
const catalogue=r=>r.k==='degree'&&/catalogue/i.test(r.year||'');
const title=r=>r.k==='dna'?r.host:r.name;
const opportunities=k=>['funding','profile'].includes(k);
const friendlyDate=iso=>new Date(iso.slice(0,10)+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const tags=r=>[r.k==='degree'?r.cat:'',catalogue(r)?'Dated catalogue':'',r.k==='profile'?r.cat:'',r.k==='markets'?r.cat:'',r.k==='radar'?friendlyDate(r.when):'',r.k==='company'?(r.cat||r.year):'',!['dna','company'].includes(r.k)?r.host:'',opportunities(r.k)?status(r):past(r)?'Archived':'',r.k==='research'?'Research proposal':''].filter(Boolean).join(' · ');
const clean=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9가-힣ᄀ-ᇿ]+/g,' ').trim();
const terms=r=>clean([title(r),r.host,r.cat,r.terms,r.brief,caption(r.k),r.when,r.year].join(' '));
const searchIndex=new Map(pulseIndex.map(r=>[r.id,terms(r)]));
const matches=(r,q)=>clean(q).split(' ').every(w=>searchIndex.get(r.id).includes(w));
const rank=(r,q)=>clean(title(r)).startsWith(clean(q))?0:clean(r.host).startsWith(clean(q))?1:clean(title(r)).includes(clean(q))?2:3;
function commands(q){
 const choices=Object.keys(meta).filter(k=>clean(caption(k)+' '+(meta[k][5]||'')+' '+({univ:'university universities',degree:'programs MBA',faculty:'professors faculty',groups:'collaborators collab hub',funding:'scholarships',profile:'internships opportunities profile building',markets:'countries',radar:'news watchlist',dna:'timeline history',research:'projects ideas',company:'company intel'}[k]||'')).includes(clean(q))).map(k=>({name:caption(k),group:academic.includes(k)?'Study in Korea':'Pulse',icon:atlasIcon('grid'),action:()=>route('explore',k)}));
 if(!q)return choices;
 return choices.concat(pulseIndex.filter(r=>!past(r)&&matches(r,q)).sort((a,b)=>rank(a,q)-rank(b,q)).slice(0,32).map(r=>({name:title(r)+(r.k==='degree'?' · '+r.host:''),group:caption(r.k),icon:atlasIcon('document'),action:()=>route('explore',r.id)})));
}
const img=k=>`<span class="field-image"><img src="assets/${meta[k][3]}.webp" alt="" width="756" height="504" decoding="async"></span>`;
function gallery(keys,small=false){return `<div class="links4 field-links ${small?'field-compact':'field-gallery'}">${keys.map(k=>`<a href="${url(k)}">${img(k)}<div><h3>${meta[k][5]||caption(k)}${up4()}</h3><p>${meta[k][1].split('. ')[0].replace(/\.$/,'')}.</p></div></a>`).join('')}</div>`}
function hub(study=false){return `<div class="ink">${intro4(study?'Study in Korea':'Business lab',study?'Find a programme, explore research interests and plan how to fund your studies.':'Follow a company, compare markets or work through a real business decision.',study?0:1)}${gallery(study?academic:biz)}<a class="campus-link" href="#${study?'tools':'study'}">${img(study?'company':'univ')}<div><h2>${study?'Business lab':'Study in Korea'}</h2><span class="plainlink">${study?'Explore companies and cases':'Degrees, faculty and funding'} ${arr4()}</span></div></a></div>`}
function notebook(){
 const rows=pulseIndex.filter(marked);
 if(!rows.length)return '<div class="pi-book">Your saved schools, companies and research will appear here.</div>';
 return `<section class="saved-work"><div class="bar4"><h2>My research</h2><a class="plainlink" href="#explore/saved">See all (${rows.length}) ${arr4()}</a></div>${rows.slice(0,4).map(r=>`<a href="${url(r.id)}"><span>${caption(r.k)}</span><b>${esc(title(r))}</b>${up4()}</a>`).join('')}</section>`
}
const anchor=(id,t)=>`<a href="${url(id)}">${esc(t)}</a>`;
function crumb(k,detail=false){return `<nav class="pi-crumb" aria-label="Section"><a href="#${academic.includes(k)?'study':k==='saved'?'notebook':'tools'}">${academic.includes(k)?'Study in Korea':k==='saved'?'My notebook':'Business lab'}</a>${detail?' / '+anchor(k,caption(k)):''}</nav>`}
const defaultSort=k=>k==='radar'?'Latest first':opportunities(k)?'Deadline first':'A–Z';
function context(k){if(!contexts.has(k))contexts.set(k,{q:'',filter:'',status:'',sort:defaultSort(k),limit:12,compare:[]});return contexts.get(k)}
const opt=(k,options,value,label)=>`<label class="pi-select"><select aria-label="${label}" data-pi-filter="${k}">${options.map((s,i)=>`<option value="${esc(i||k==='sort'?s:'')}" ${value===s?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`;
function picker(k,rows,c){
 const facet={faculty:'All universities',degree:'All degrees',groups:'All universities',cases:'All companies',radar:'All companies',profile:'All activities',funding:'All providers',markets:'All years',saved:'All sections',company:'All sectors',research:'All markets'}[k];
 const cats=[...new Set(rows.map(r=>k==='saved'?caption(r.k):r.cat).filter(Boolean))].sort();
 const placeholder={faculty:'Name or interest',degree:'Degree or school',groups:'Group or topic',profile:'Role or provider',funding:'Award or school',radar:'Company or topic',univ:'School or subject',company:'Name or industry',saved:'Search saved items'}[k]||'Search by topic';
 const options=[...(k==='radar'?['Latest first','Oldest first']:opportunities(k)?['Deadline first']:[]),'A–Z','Z–A'];
 return `<div class="pi-actions"><div class="pi-search">${atlasIcon('search')}<input type="search" aria-label="Search this section" placeholder="${placeholder}…" value="${esc(c.q)}" id="pi-query"><button type="button" data-pi-search-clear aria-label="Clear search" ${c.q?"":"hidden"}>×</button></div><details class="options" ${c.status||c.filter||c.sort!==options[0]?'open':''}><summary>${atlasIcon('list')} Filters<span class="px-filter-count">${(Number(!!c.filter)+Number(!!c.status)+Number(c.sort!==defaultSort(k)))?" ("+(Number(!!c.filter)+Number(!!c.status)+Number(c.sort!==defaultSort(k)))+")":""}</span></summary><div>${facet?opt('filter',[facet,...cats],c.filter,facet):''}${opportunities(k)?opt('status',['Current catalogue','Open at review','Standing programmes','Upcoming at review','Check dates','Archived'],c.status,'Application status'):k==='groups'?opt('status',['Current groups','Archived'],c.status,'Group status'):''}${opt('sort',options,c.sort,'Sort results')}<button data-pi-reset>Reset</button></div></details></div>
 ${k==='radar'?`<div class="pi-tabs"><button data-news="" aria-pressed="${!c.watch}">All updates</button><button data-news="Following" aria-pressed="${!!c.watch}">Following</button></div>`:''}`
}
function follow(r){return '<button data-pi-watch="'+r.id+'" aria-pressed="'+!!book[r.id]?.watch+'">'+(book[r.id]?.watch?'Following':'Follow')+'</button>'}
function pin(r,withText=false){return `<button class="pi-pin" data-pi-pin="${r.id}" aria-label="${book[r.id]?.pin?'Remove bookmark for':'Bookmark'} ${esc(title(r))}" aria-pressed="${!!book[r.id]?.pin}"> ${atlasIcon('saved')}${withText?'<span>'+ (book[r.id]?.pin?'Saved':'Save')+'</span>':''}</button>`}
function newsImage(r){
 const name=r.host;
 const scene=/Korean Air/.test(name)?0:/SK Telecom|KT Corporation/.test(name)?1:/CJ Logistics/.test(name)?2:/LG Electronics|Kia/.test(name)?3:null;
 if(scene!==null)return `<span aria-hidden="true" class="dispatch shot-${scene}"></span>`;
 const src=[[/LG H&H|Amore/,'ink/case-beauty'],[/HMM|Glovis/,'ink/case-freight'],[/Energy|SDI|Hanwha/,'r4/Battery-Sector-ORNL-480'],[/Hyundai/,'r4/Hyundai-Assembly-480'],[/POSCO/,'field/dna'],[/Biologics|Celltrion/,'field/lab'],[/Samsung|hynix/,'ink/case-chips'],[/Kakao|NAVER/,'r4/Cloud-Sector-NERSC-480'],[/Financial/,'field/payment'],[/Coupang/,'ink/case-delivery'],[/SHINSEGAE/,'field/company']].find(([re])=>re.test(name))?.[1]||'field/market';
 return `<img class="dispatch" src="assets/${src}.webp" alt="" loading="lazy">`
}
function item(r,k,c){
 const compare=['degree','company','univ','faculty','funding'].includes(k);
 const co=k==='company'?r:k==='radar'?r.links.map(x=>by.get(x)).find(x=>x.k==='company'):null;
 const summary=k==='saved'&&book[r.id]?.note||r.brief;
 return `<article class="pi-item ${k==='radar'?'news-line':''}"><a href="${url(r.id)}">${k==='radar'?newsImage(r):''}<div><span class="pi-meta">${esc([k==='saved'?caption(r.k):'',tags(r)].filter(Boolean).join(' · '))}</span><h2>${esc(title(r))}</h2>${summary?`<p>${esc(summary)}</p>`:''}${r.due?`<span class="pi-due">${r.id==='a09-opportunity-schuman-challenge'?'Registration deadline':'Deadline at review'} · ${friendlyDate(r.due)}</span>`:''}</div></a><div class="pi-mini">${co?follow(co):''}${compare?`<label><input type="checkbox" data-pi-compare="${r.id}" aria-label="Compare ${esc(title(r))}" ${c.compare.includes(r.id)?'checked':''}> Compare</label>`:''}${pin(r)}</div></article>`
}
function compareBar(c){
 if(!c.compare.length)return '';
 const size=c.compare.length;
 return `<div class="compare-strip"><div class="selections">${c.compare.map(id=>`<button data-drop="${id}" aria-label="Remove ${esc(title(by.get(id)))}"><span>${esc(title(by.get(id)))}</span> ×</button>`).join('')}</div><button data-pi-clear>Clear</button><button class="pi-main" data-pi-show ${size<2?'disabled':''}>${size<2?'Select one more':'Compare ('+size+')'}</button></div>`
}

function results(k){
 const c=context(k);let rows=pulseIndex.filter(r=>(k==='saved'?marked(r):r.k===k&&(c.status==='Archived'?past(r):!past(r))&&(!c.status||c.status==='Archived'||statusGroup(r)===c.status))&&(!c.filter||(k==='saved'?caption(r.k):r.cat)===c.filter)&&(!c.watch||r.links.some(id=>book[id]?.watch))&&matches(r,c.q));
 const order=(a,b)=>c.sort==='Deadline first'?(a.due||'z').localeCompare(b.due||'z'):c.sort.includes('first')?(a.when.localeCompare(b.when)*(c.sort==='Latest first'?-1:1)):title(a).localeCompare(title(b))*(c.sort==='Z–A'?-1:1);
 rows.sort((a,b)=>(c.q?rank(a,c.q)-rank(b,c.q):0)||order(a,b));
 const size=c.compare.length; if(k==='radar'&&c.watch&&!rows.length&&!c.q&&!c.filter)return '<div class="pi-blank">Choose Follow on a company update to see its news here. <button data-pi-reset>Show all updates</button></div>';
 const active=[c.filter,c.status].filter(Boolean);
 return `<div class="pi-count"><span role="status">${rows.length} ${rows.length===1?'result':'results'}</span>${active.length||c.q?`<button class="undo-filter" data-pi-reset>Clear ${esc([...active,...(c.q?['search']:[])].join(' · '))} ×</button>`:'<span>Reviewed '+(['univ','degree','faculty','profile','funding','company','dna','cases','markets','radar','research','groups','saved'].includes(k)?'24–25':'24')+' Dec 2026</span>'}</div><div class="pi-list">${rows.slice(0,c.limit).map(r=>item(r,k,c)).join('')}</div>${!rows.length?`<div class="pi-blank">${k==='saved'&&!c.q&&!c.filter?'Bookmark a record or write a note to find it here. <a href="#study">Browse study options</a>':'No records match your search and filters. Try a broader term or <button data-pi-reset>clear search and filters</button>.'}</div>`:''}${rows.length>c.limit?`<button class="pi-more" data-pi-more>Show more (${rows.length-c.limit})</button>`:''}${compareBar(c)}`
}
function directory(k){
 const c=context(k),rows=pulseIndex.filter(r=>k==='saved'?marked(r):r.k===k);
 if(k==='saved'&&!rows.some(r=>caption(r.k)===c.filter))c.filter='';
 const extra=k==='univ'||k==='degree'?`<div class="pi-tabs">${['univ','degree'].map(s=>`<a href="${url(s)}" ${s===k?'aria-current="page"':''}>${caption(s)} · ${pulseIndex.filter(r=>r.k===s).length}</a>`).join('')}</div>`:'';
 return `<div class="ink pi">${intro4(caption(k),meta[k][1],academic.includes(k)?0:1)}${extra}${picker(k,rows,c)}<section id="pi-results">${results(k)}</section>${meta[k][4]?`<div class="pi-old"><a href="#${meta[k][4]}">${({dna:'Interactive five-layer model',markets:'Practice market comparison',cases:'Practice scenarios',radar:'Sample watchlist',research:'Research workspace & notes',company:'Sample company dossiers'})[k]}</a></div>`:''}</div>`
}

const fields={
 univ:'academic_strengths academic_unit location country official_site international_office_site gks_information_site housing housing_information_site career_support institutional_accreditation evidence_notes',
 degree:'curriculum structure_and_duration school instruction_language language_requirement international_eligibility tuition fee_scope intake_scope intake application_status admissions missing_reasons evidence_notes',
 faculty:'academic_role academic_role_local institution school research_interests listed_field listed_service_role assigned_subject_local selected_publication name_local official_profile_url contact_source_url institutional_research_groups orcid_as_listed evidence_notes',
 company:'business_model revenue_streams strategy principal_products_services customer_segments operating_markets competitors competitive_positioning competition_evidence financial_records financial_missing_reason issuer_name_as_reported legal_name registered_name_as_filed_ko legal_entity_established headquarters registered_office_ko ownership_structure group_affiliation founding_history founding_scope_note partnerships_acquisitions supply_chain_dependencies strategic_risks international_expansion limits field_limitations',
 radar:'summary event_status event_category announcement_date reported_date event_date event_date_range planned_event_date business_relevance quantities date_basis scope_note successor_note',
 research:'motivating_evidence unresolved_for_this_project methodology data proposed_reporting_window market_scope baseline_or_falsification limitations related_work data_evidence_status novelty_status evidence_notes',
 profile:'activity provider location eligibility scope international_scope benefit application_deadline application_route required_documents availability work_authorization language_requirements evidence_notes',
 funding:'benefit eligibility provider scope student_stage international_scope duration renewal availability application_deadline deadline_timezone required_documents application_route evidence_notes',
 groups:'institution affiliation_unit research_areas documented_projects alignment_example alignment_status documented_access_policy contact_route missing_information evidence_notes'
};
const labels={issuer_name_as_reported:'Reported issuer',registered_name_as_filed_ko:'Registered name (Korean)',legal_entity_established:'Legal establishment',field_limitations:'Information not established',financial_missing_reason:'Financial data availability',limits:'Evidence limitations',public_display_terms_urls:'Source and licence terms',transition_reading:'Business interpretation',learning_level:'Case level',hypothetical_label:'Teaching scope',discussion_question:'Think about it',business_implication:'Business implication',international_eligibility:'International applicants',tuition:'Published tuition',structure_and_duration:'Format and duration',degree_label:'Degree',fee_scope:'Fee details',instruction_language:'Teaching language',admissions:'Selection process',application_status:'Intake status',evidence_notes:'Evidence and scope',name_local:'Name in Korean',listed_field:'Listed academic field',official_profile_url:'Official faculty profile',contact_source_url:'Faculty contact source',student_stage:'Student stage',gks_information_site:'GKS information',international_office_site:'International office',housing_information_site:'Housing information',selected_publication:'Selected work (check evidence scope)',competitors:'Competitors and sector peers',financial_records:'Reported financials',documented_context:'The situation',teaching_question:'Your decision',documented_decision:'What the company did',observed_outcome:'What happened next',baseline_or_falsification:'How to test the idea',data:'Data sources',unresolved_for_this_project:'Open question',motivating_evidence:'Why study this?',alignment_example:'Possible research fit',benefit:'What it offers',scope:'Scope',application_route:'How to apply',availability:'Application window',event_status:'Status at review',missing_information:'What to confirm',methodology:'How to investigate',affiliation_unit:'Academic unit',missing_reasons:'What remains unconfirmed',alignment_status:'Alignment scope',listed_service_role:'Listed service role',academic_role_local:'Academic role (Korean)',assigned_subject_local:'Listed teaching subjects',orcid_as_listed:'ORCID (as listed)',difficulty_prerequisites:'Difficulty & prerequisites',thematic_alignment:'Thematic alignment'};
const label=s=>labels[s]||s.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase()).replace(/\bkrw\b/ig,'KRW');
const full=x=>x!=null&&x!==''&&(!Array.isArray(x)||x.length);
const num=x=>x.toLocaleString('en-US',{maximumSignificantDigits:15});
function source(u,s){try{const a=new URL(u);if(!/^https?:$/.test(a.protocol))return '';return `<a href="${esc(a.href)}" target="_blank" rel="noopener noreferrer">${esc(s||a.hostname.replace(/^www\./,''))} ${atlasIcon('out')}</a>`}catch{return ''}}
function val(x){
 if(!full(x))return '<span class="pi-muted">Unconfirmed</span>';
 if(Array.isArray(x))return x.map(y=>'<div class="pi-part">'+val(y)+'</div>').join('');
 if(typeof x==='object'&&x.currency&&('amount' in x||'minimum' in x)&&('reference_period' in x||'one_time_entrance_fee_krw' in x||'minimum' in x||'unit' in x&&String(x.unit).match(/semester|tuition|MBA/))){
  const {amount,minimum,maximum,period,reference_period,currency,basis,unit,...rest}=x;
  const billing=unit||({semester:'per semester',programme:'programme total'})[basis]||basis;
  return '<strong>'+esc([basis==='approximate'?'Approx.':'',currency,amount!=null?num(amount):num(minimum)+'–'+num(maximum)].filter(Boolean).join(' '))+'</strong> · '+esc(billing)+'<div class="pi-muted">'+esc(period||reference_period||"Period unconfirmed")+'</div>'+val({...rest,...(minimum?{basis}:{})});
 }
 if(typeof x==='object')return '<dl>'+Object.entries(x).filter(([k,v])=>full(v)).map(([k,v])=>`<div><dt>${esc(label(k))}</dt><dd>${val(v)}</dd></div>`).join('')+'</dl>';
 if(typeof x==='number')return num(x);
 if(typeof x==='boolean')return x?'Yes':'No';
 return /^https?:\/\/\S+$/.test(x)?source(x):/^www\.[a-z0-9.-]+\.[a-z]{2,}(?:\/\S*)?$/i.test(x)?source('https://'+x,x):esc(/^[a-z]+(_[a-z]+)+$/.test(x)?label(x):x)
}
function financial(rows){
 if(!Array.isArray(rows))return val(rows);
 if(!rows.length)return '<span class="pi-muted">No financial figures established in the cited sources.</span>';
 return rows.map(r=>`<div class="pi-part pi-financial"><h3>${esc(r.metric||'Reported figure')}</h3><strong>${esc(full(r.value)?num(r.value):'Unconfirmed')} ${esc(r.unit||'')}</strong><p class="pi-muted">${esc(r.period||'Period unconfirmed')} · ${esc(r.scope||'Accounting scope unconfirmed')}</p>${r.source_url?source(r.source_url,'Original financial source'):''}<details><summary>Evidence details</summary>${val(Object.fromEntries(Object.entries(r).filter(([k])=>!['metric','value','unit','period','scope','source_url'].includes(k))))}</details></div>`).join('');
}
const field=(n,k)=>`<section class="pi-field"><h2>${esc(label(k))}</h2><div>${k==='financial_records'?financial(n[k]):val(n[k])}</div></section>`;
const group=(n,keys)=>keys.split(' ').filter(k=>full(n[k])||['tuition','international_eligibility','instruction_language','application_deadline'].includes(k)).map(k=>field(n,k)).join('');
function graph(n){
 if(!String(n.public_display_gate||'').startsWith('GO_')||!n.values) return `<section class="pi-field pi-attribution"><h2>View the official data</h2><p>We link to this indicator rather than reproduce the figures because its provider's redistribution terms need further clearance.</p><p>${source(n.source_page||'https://data.worldbank.org/indicator/'+n.indicator_code,'Open the official indicator')}</p><p class="pi-muted">${esc(n.license_review||'Source rights not confirmed.')}</p>${(n.public_display_terms_urls||[]).map(u=>source(u)).join('')}</section>${group(n,'caveat')}`;

 const names={KOR:'South Korea',IND:'India',USA:'United States'},vals=Object.values(n.values),min=Math.min(...vals,0),max=Math.max(...vals,0),pct=x=>100*(x-min)/(max-min||1);
 
 const uis=n.public_display_gate==='GO_with_provider_sharealike';
 const attribution=n.public_display_gate?`<section class="pi-field pi-attribution"><h2>Data source & licence</h2><p>${esc(n.original_provider||n.attribution||'')}</p>${uis?'<p>Adapted UIS data · extracted '+friendlyDate(n.indicator_code==='GB.XPD.RSDV.GD.ZS'?'2026-12-24':'2026-12-25')+' · CC BY-SA 4.0. <a href="intelligence/rights/LICENSE-UIS.txt" target="_blank" rel="noopener">Licence notice</a> · <a href="intelligence/rights/uis-sharealike-subset.json" target="_blank" rel="noopener">Adapted data subset</a>.</p>':''}${(n.public_display_terms_urls||[]).map(u=>source(u)).join('')}</section>`:'';
 return `<div class="pi-graph"><h2>${esc(n.common_year)} · ${esc(n.units)}</h2>${Object.entries(names).map(([id,name])=>{const v=n.values[id];return `<div class="pi-bar"><strong>${name}</strong><b>${v.toLocaleString('en-US',{maximumFractionDigits:3})}</b><div><i style="left:${Math.min(pct(v),pct(0))}%;width:${Math.abs(pct(v)-pct(0))}%"></i></div></div>`}).join('')}<details><summary>Exact values and provider</summary>${val(n.values)}${val(n.original_provider)}</details></div>${group(n,'definition business_implication discussion_question')}${group({...n,caveat:n.business_implication?String(n.caveat||'').split('PULSE business interpretation:')[0].trim():n.caveat},'caveat')}${attribution}<details class="more-fields"><summary>Methodology & reporting scope</summary>${group(n,'indicator_code methodology conversion_method measurement_scope denominator_scope derived_inputs latest_non_null_by_country edition_note license_review')}</details>`
}
function lesson(r,n){
 return group(n,'documented_context teaching_question')+`<fieldset class="pi-choices"><legend>Choose a hypothetical strategy</legend>${n.hypothetical_label?`<p class="pi-muted">${esc(n.hypothetical_label)}</p>`:''}${n.hypothetical_alternatives.map((s,i)=>`<label><input type="radio" name="pi-strategy" value="${i}" ${book[r.id]?.choice===i?'checked':''}>${esc(s)}</label>`).join('')}</fieldset><details class="pi-outcome"><summary>Reveal the documented decision</summary>${group(n,'documented_decision observed_outcome outcome_status limitations discussion_context topic')}</details>`
}
function content(r,n){
 if(r.k==='markets')return graph(n);
 if(r.k==='groups'&&r.terms==='Source link only')return `<section class="pi-field pi-attribution"><h2>Official source only</h2><p>${esc(n.evidence_notes||r.brief)}</p><p>Use the official source links on this page for details.</p></section>`;
 if(r.k==='cases')return lesson(r,n);
 if(r.k==='dna')return `<ol class="pi-timeline">${n.milestones.map(m=>`<li><strong>${esc(m.date)}</strong><p>${esc(m.event||m.description||m.summary)}</p>${source(m.source_url,'Source')}</li>`).join('')}</ol>${group(n,'transition_reading interpretation_status founding_scope_note limitations evidence_notes')}`;
 const summary={univ:'academic_strengths academic_unit location official_site',degree:'structure_and_duration international_eligibility instruction_language tuition curriculum',funding:'benefit eligibility student_stage application_deadline application_route',profile:'activity location eligibility scope application_deadline application_route',faculty:'academic_role research_interests listed_field selected_publication official_profile_url',company:'business_model revenue_streams strategy principal_products_services customer_segments operating_markets',research:'motivating_evidence methodology data',groups:'research_areas documented_projects contact_route',radar:'summary business_relevance event_status'}[r.k];
 if(!summary)return group(n,fields[r.k]);
 const rest=group(n,fields[r.k].split(' ').filter(x=>!summary.split(' ').includes(x)).join(' '));
 const heading={univ:'Campus, links & evidence',degree:'Admissions & intake dates',funding:'Documents & conditions',profile:'Benefits & requirements',faculty:'School, contact & evidence',company:'Financials, company details & evidence',research:'Scope & limitations',groups:'Affiliation & access',radar:'Dates & figures'}[r.k];
 return group(n,summary)+(rest?'<details class="more-fields"><summary>'+heading+'</summary>'+rest+'</details>':'');
}
function nearby(r){
 let list=Array.from(related.get(r.id),id=>by.get(id)).filter(x=>!past(x));
 const buckets={};for(const x of list)(buckets[x.k]??=[]).push(x);
 let html=Object.entries(buckets).map(([k,a])=>`<section><h3>${caption(k)} · ${a.length}</h3>${a.slice(0,5).map(x=>anchor(x.id,title(x))).join('')}${a.length>5?`<details><summary>Show all ${a.length} related records</summary>${a.slice(5).map(x=>anchor(x.id,title(x))).join('')}</details>`:''}</section>`).join('');
 const topics=['semiconductor','supply chain','digital marketing','retail','logistics','finance','sustainability','artificial intelligence','advertising','banking','consumer','innovation','entrepreneurship','e-commerce','pricing','accounting','investment','technology','marketing','strategy'];
 const seen=new Set([r.k,...Object.keys(buckets)]),suggest=[];
 for(const topic of topics){
  if(!searchIndex.get(r.id).includes(topic))continue;
  for(const k of ['faculty','research','groups','company','degree','profile','cases']){
   if(seen.has(k)||suggest.length>=3)continue;
   const x=pulseIndex.find(a=>a.k===k&&!past(a)&&searchIndex.get(a.id).includes(topic));
   if(x){suggest.push(`<a href="${url(x.id)}"><small>${caption(k)} · ${topic}</small>${esc(title(x))}</a>`);seen.add(k)}
  }
 }
 return html+(suggest.length?`<section><h3>Similar topics</h3>${suggest.join('')}</section>`:'')
}
const pulseDetailHashes={"cases":"e673a858b4962f86414f613ced43f98909a0a4b7325e2a28d823bfb8cbffd6bf","company":"5eb7fb4a6fb53540185d751b0b298ea668d657a140238d2a1166508e76bece26","degree":"74b6ecb3c0f9f5cf6460183d611a4d1fbb1cd2b1dc2c10f6ef48f9f896560875","dna":"885d027c664ae2d10aa21ac6f3dd6c2cc8e0df2f7e592a7b9287bf5b4f7d7785","faculty":"a0968df4d94211065cb96a9437b690806e240a7b15da401cdee1fc57de5ed89f","funding":"a6d997ef232aba23c7c27a8708bf3c813f326cbd12c26eb5884164ee10774c08","groups":"a6ec2ea6a4752aecbea18fcfc840ecbac2f84852fa65a37ed8e030cf666c7b77","markets":"ccafaa851e0f929258bfdddd2428821934f4f731455312ad86b199a829a72cec","profile":"85de5635a3a05c0994d8e79e51232283895a89574d93c063cc41930c40c28178","radar":"e13147a68d0a6a7611ed18d2fd8a0984c8cf014a4cfe7782e144507c43402da2","research":"aafabb645bfd786cba3cf0904f9403e47b4cd901d2c0fa02db44b97bc8a3c68f","univ":"bc6c88e8dc98e14ff5f46d7d5497714faade6bc727d027c39ad22b91d78f8b5a"};
const details=k=>{if(!cache.has(k))cache.set(k,fetch('intelligence/'+k+'.json').then(async res=>{if(!res.ok)throw Error();const bytes=await res.arrayBuffer(),digest=await crypto.subtle.digest('SHA-256',bytes);if(Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')!==pulseDetailHashes[k])throw Error('Unexpected evidence version');return JSON.parse(new TextDecoder().decode(bytes))}).catch(e=>{cache.delete(k);throw e}));return cache.get(k)};
function inner(r,d){
 const n=d.n,arch=past(r),essayOnly=r.id==='a09-opportunity-schuman-challenge'&&arch&&Date.now()<Date.parse('2027-01-29T15:00:00Z'),scope=opportunities(r.k)?(arch?(essayOnly?'Team registration closed. Essay submissions are for registered teams only, until 29 Jan 2027, 24:00 KST.':'This listing is archived.'):status(r)+' · Confirm dates and eligibility with the provider.'):({faculty:'Confirm supervision and openings directly with the school.',groups:arch?'Archived group listing.':r.terms==='Source link only'?'Source-link-only listing · Recruitment and participation have not been established.':'Contact the group to confirm current projects and openings.',cases:(n.learning_level?n.learning_level+' · ':'')+'Teaching case · Your options are hypothetical.',research:'Research proposal · The study has yet to be carried out. Related faculty and groups are examples of thematic fit, not evidence of supervision, recruitment or affiliation.',degree:catalogue(r)?'Dated '+r.year+' listing, not a current admissions offer. Verify language, fees and eligibility with the school.':'Intake dates and fees vary by cohort. Check the programme’s official guide.',company:'Reported company data are period- and entity-specific. Do not add group and subsidiary figures or compare different accounting scopes.',dna:'Selected documented milestones, not a complete company history.',radar:'A dated update from the company. Check the source for later changes.'})[r.k];
 return `<div class="pi-body"><article>${scope?`<p class="pi-scope">${esc(scope)}</p>`:''}${content(r,n)}<div class="paper4"><label for="pi-note"><strong>${r.k==='cases'?'Your reasoning':'My notes'}</strong></label><textarea id="pi-note" placeholder="${r.k==='cases'?'What evidence supports your decision?':'What would you like to follow up on?'}">${esc(book[r.id]?.note||'')}</textarea><small class="ink-status" role="status">Private to this browser</small></div></article><aside><section><h3>Sources</h3><small>Reviewed ${esc(friendlyDate(d.date||retrieval(r)))}</small>${r.year&&r.k!=='dna'?`<p>${esc(r.year)}</p>`:''}${d.urls.map((u,i)=>source(u,(i+1)+'. '+new URL(u).hostname.replace(/^www\./,''))).join('')}</section>${nearby(r)}</aside></div>`
}
function page(){
 const r=current(),k=key();
 if(!valid(k))return '<div class="ink pi pi-blank">This record is unavailable. <a href="#tools">Browse Business lab</a></div>';
 if(!r)return directory(k);
 return `<div class="ink pi pi-detail">${intro4(esc(title(r)),esc(tags(r)||caption(k)),['research','cases'].includes(k)?3:1)}<div class="pi-rail">${pin(r,true)}${k==="company"?follow(r):""}<button data-px-share class="px-text-button">Copy link</button><a href="#explore/saved">Saved items</a><button data-pi-tip aria-expanded="false" aria-controls="pi-hint">Hodu’s tip</button></div><div id="pi-hint" role="status" hidden></div><div id="pi-content" aria-busy="true">Loading record…</div></div>`
}
async function mount(){
 const r=current();if(!r)return;
 const el=$('#pi-content');if(!el)return;
 try{const d=(await details(r.k))[r.id];if(el.isConnected){el.innerHTML=inner(r,d);ApplicationCompanion.mount(el,r);CareerNavigator.mount(el,r);JourneyPlanner.mount(el,r);EvidenceClosure.mountRecord(el,r);el.setAttribute("aria-busy","false");PulseUX.contentReady(el)}}
 catch{if(el.isConnected){el.innerHTML='<div class="pi-blank" role="status">Unable to load this record. <button data-pi-retry>Try again</button></div>';el.setAttribute('aria-busy','false');PulseUX.contentReady(el)}}
}
const rerun=()=>{const k=key(),c=context(k);$('#pi-results').innerHTML=results(k);const b=$('[data-pi-search-clear]');if(b)b.hidden=!c.q;const f=$('.px-filter-count');if(f){const n=Number(!!c.filter)+Number(!!c.status)+Number(c.sort!==defaultSort(k));f.textContent=n?' ('+n+')':''}window.dispatchEvent(new Event('pulse-grid-resize'))};
async function compare(k){
 const ids=context(k).compare.slice(),data=await details(k);
 if(state.page!=='explore'||key()!==k||current())return;
 const keys=({company:'business_model revenue_streams strategy competitors',degree:'structure_and_duration international_eligibility instruction_language tuition language_requirement intake_scope application_status',univ:'academic_strengths academic_unit location',faculty:'institution academic_role research_interests',funding:'provider benefit eligibility application_deadline availability'})[k];
 openModal('Compare '+caption(k).toLowerCase(),`<div class="pi-table" tabindex="0"><table><thead><tr><th>Criteria</th>${ids.map(id=>`<th>${anchor(id,title(by.get(id)))}<br><small>${esc(by.get(id).host)}</small></th>`).join('')}</tr></thead><tbody>${keys.split(' ').map(f=>`<tr><th>${esc(label(f))}</th>${ids.map(id=>`<td>${val(data[id].n[f])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
}
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='pi-query'){const c=context(key());c.q=t.value;c.limit=12;rerun()}
 if(t.id==='pi-note')HoduWalk.onNote(t,write(current().id,{note:t.value}))
});
document.addEventListener('change',e=>{
 if(state.page!=='explore')return;
 const t=e.target,c=context(key()),d=t.dataset;
 if(d.piFilter){c[d.piFilter]=t.value;c.limit=12;rerun()}
 if(d.piCompare){
  if(t.checked&&c.compare.length>=3){t.checked=false;toast('Compare up to three records at a time.');return}
  c.compare=t.checked?[...c.compare,d.piCompare]:c.compare.filter(x=>x!==d.piCompare);rerun();document.querySelector('[data-pi-compare="'+d.piCompare+'"]')?.focus({preventScroll:true})
 }
 if(t.name==='pi-strategy'){const ok=write(current().id,{choice:+t.value});toast(ok?'Hodu · Choice saved. What could go wrong with this strategy?':'Choice kept for this visit only.')}
});
document.addEventListener('click',e=>{
 if(e.target.closest('.pi-table a'))$('#modal').close();
 if(state.page!=='explore')return;
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset,k=key(),c=context(k);
 if('news'in d){
  c.watch=d.news;c.limit=12;document.querySelectorAll('[data-news]').forEach(b=>b.setAttribute('aria-pressed',String(t===b)));rerun()
 }
 if(d.drop){c.compare=c.compare.filter(id=>id!==d.drop);rerun();document.querySelector('[data-drop], [data-pi-compare]')?.focus({preventScroll:true})}
 if(d.piWatch){
  const id=d.piWatch,watch=!book[id]?.watch,ok=write(id,{watch});
  document.querySelectorAll('[data-pi-watch="'+id+'"]').forEach(b=>{b.textContent=watch?'Following':'Follow';b.setAttribute('aria-pressed',watch)});
  if(k==='radar'&&c.watch&&!watch)rerun();
  toast(!ok?'This visit only':watch?'Followed · See updates in Company Radar':'Removed from your watchlist')
 }
 if(d.piPin){
  const id=d.piPin,p=!book[id]?.pin,ok=write(id,{pin:p});
  t.setAttribute('aria-pressed',p);if(t.querySelector("span"))t.querySelector("span").textContent=p?"Saved":"Save";t.setAttribute('aria-label',(p?'Remove bookmark for ':'Bookmark ')+title(by.get(id)));
  if(k==='saved'&&!marked(by.get(id)))rerun();
  toast(ok?(p?'Saved to My notebook':marked(by.get(id))?'Bookmark removed. Your work is still saved.':'Bookmark removed'):'Saved for this visit only',!p&&ok?()=>{
   const saved=write(id,{pin:true});
   if(state.page==='explore'){
     document.querySelectorAll('[data-pi-pin="'+id+'"]').forEach(b=>{b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Remove bookmark for '+title(by.get(id)));if(b.querySelector('span'))b.querySelector('span').textContent='Saved'});
     if(key()==='saved')rerun()
   }else if(state.page==='notebook')render();
   toast(saved?'Bookmark restored':'Restored for this visit only')
  }:undefined)
 }
 if('piTip'in d){
  const area=$('#pi-hint');area.hidden=!area.hidden;t.setAttribute('aria-expanded',String(!area.hidden));
  area.textContent=area.hidden?'':'Hodu · '+tip()[0]
 }
 if('piRetry'in d){$('#pi-content').setAttribute('aria-busy','true');$('#pi-content').textContent='Loading record…';mount()}
 if('piSearchClear'in d){c.q='';c.limit=12;$('#pi-query').value='';rerun();$('#pi-query').focus()}
 if('piMore'in d){let prev=c.limit;c.limit+=12;rerun();$$('.pi-item>a')[prev]?.focus()}
 if('piClear'in d){c.compare=[];rerun()}
 if('piReset'in d){const ids=c.compare;contexts.delete(k);context(k).compare=ids;if(c.watch&&!t.closest('.pi-blank'))context(k).watch=c.watch;render();$('#pi-query')?.focus()}
 if('piShow'in d)compare(k).catch(()=>toast('Couldn’t load the comparison. Try again.'))
});
function capture(){const k=key();if(!valid(k))return null;return {key:k,value:{...context(k),compare:context(k).compare.slice()}}}
function restoreContext(s){const k=key();if(valid(k)&&s?.key===k&&s.value){contexts.set(k,{...s.value,compare:(s.value.compare||[]).filter(id=>by.has(id))})}}
return {pageTitle:()=>current()?title(current()):caption(key()),capture,restore:restoreContext,past,commands,tip,page,hub,section,mount,notebook,home:study=>gallery(study?academic:biz,true),caption,key};
})();
