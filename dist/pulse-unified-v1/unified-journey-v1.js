/* Offline-compatible, source-pinned educational navigation. No storage, cookies, writes or analytics. */
(function(root){
'use strict';
const P={"blocked":{"admission_probability":"personal_outcome","award_probability":"personal_outcome","complete_budget":"unknown_total","confirmed_sponsorship":"personal_outcome","current_invoice":"unknown_total","guaranteed_job":"personal_outcome","individual_payable":"unknown_total","live_admission":"live_status","live_opening":"live_status","personal_eligibility":"personal_outcome"},"capPerSection":2,"cautions":{"admissions":"Admission and international eligibility are not individually determined.","budget":"Missing expenses are unknown, not zero. No complete budget or individual invoice is established.","career":"Employer descriptions and editorial alignments do not establish hiring, placement or sponsorship.","clock":"This is a dated evidence snapshot, not a live availability check.","conflict":"At least one relevant source field or section conflicts. Verify the controlling source; do not choose a single figure.","funding":"Published funding routes are not awards or guarantees. Verify current rules and deadlines.","historical":"Some records are historical or reference-only. The reporting period is not a new application window."},"clock":"2026-12-27T00:00:00+09:00","coverageKinds":{"admissions":"admissions","curriculum":"curriculum","curriculum_role_skill":"career","employer_requirement_profile":"career","funding_programme_mapping":"funding","hypothetical_affordability_scenario":"hypothetical_cost_examples","international_career_support":"career","international_requirement":"admissions","living_cost_reference":"living","prior_tuition_reference":"tuition","role_profile":"career","tuition_resolution":"tuition"},"degreeChecks":{"degree_mba":"mba","degree_specialized_masters":"specialized_masters","degree_undergraduate":"undergraduate"},"inputs":{"coverage":["intelligence/coverage/reviewed-v1.json","0c50651675f52833e47922e72be778f3ff04b5fcfe2a82d001e1f73f8442d072"],"journey":["intelligence/journey/reviewed-v1.json","2278ef272c975e012f6d8b352a8bdbf9d162e9cefc1a20bc425f2ac3d3e1f389"]},"intents":{"budget":["tuition","living","hypothetical_cost_examples"],"career":["career","curriculum","portfolio","workplans"],"funding":["funding","funding_rechecks","tuition"],"mba":["admissions","curriculum","tuition","funding"],"specialized_masters":["curriculum","admissions","documents","tuition"],"undergraduate":["admissions","documents","curriculum","tuition"]},"messages":{"bad_query":"Use a programme or employer from this guide and one of the six listed goals.","conflicting_evidence":"These records conflict. No single value or requirement is selected. Compare the original editions.","incompatible_requirements":"A single programme cannot simultaneously be two different degree routes. Choose one degree level.","live_status":"An archived listing does not establish that applications or jobs are open now.","missing_evidence":"No directly linked, source-backed reference for this question was found in this snapshot.","personal_outcome":"Published criteria do not establish your personal admission, award, sponsorship or job outcome.","request_outside_intent":"Choose a goal that covers this evidence question.","requirements_missing":"One or more requested references are missing; no complete match is established.","scoped_reference":"Use these dated references to decide what to check next.","unconfirmed_degree":"The reviewed route does not establish that degree category for this item.","unknown_request":"This question is outside the documented reference questions.","unknown_total":"The records do not establish an individual invoice or a full payable budget. Missing costs are not zero.","unsupported_anchor":"This item has no supported programme or employer journey.","unsupported_clock":"This guide only supports its stated evidence snapshot; use the official source for another date.","unsupported_input":"This guide cannot answer that combination of inputs.","unsupported_intent":"Choose one of the six supported student goals.","unsupported_requirement":"Only the listed degree and evidence checks can be combined.","unsupported_route":"The original evidence does not support this goal for the selected item."},"mode":"reference-v1","requests":{"admissions_reference":"admissions","curriculum_reference":"curriculum","funding_reference":"funding","housing_reference":"living","role_reference":"career","tuition_reference":"tuition"},"sectionFields":{"admissions":["admissions_evidence","international_rules"],"career":["employer_role","explicit_skill_profile"],"curriculum":["published_curriculum"],"funding":["funding_mapping"],"living":["housing_reference"],"tuition":["tuition_reference"]},"sections":{"admissions":["Admissions evidence","Check the exact programme, degree and intake in the official admissions guide."],"career":["Role and career evidence","Compare the documented role or service with your goals. Verify vacancies and personal requirements separately."],"curriculum":["Course and curriculum evidence","Compare the documented curriculum with your interests; confirm the courses for your intended term."],"documents":["Application documents","Check which documents apply to this route and intake."],"funding":["Funding pathways","Read the award rules, selection conditions and application route; do not subtract an unconfirmed award."],"funding_rechecks":["Dated funding checks","Check the provider’s current call, not just the archived date."],"hypothetical_cost_examples":["Illustrative cost examples","Use illustrative components only to identify costs to verify, not as a payable total."],"living":["Housing and living-cost references","Verify residence, room type, billing period and excluded expenses with the provider."],"portfolio":["Practice activities","Use the practice activity to prepare an example of your work, not as an employer requirement."],"tuition":["Tuition and related fees","Confirm the fee period, currency and included charges. Request the current official invoice before budgeting."],"workplans":["Preparation steps","Treat the suggested workplan as a learning aid, not an admissions or hiring condition."]}}, own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k), clamp=s=>typeof s==='string'?s:'',
 clean=s=>{s=clamp(s).trim();return /\bb\d+-|\bstaging\b|\bwrapper\b|\breviewer\b|sha-?256|provenance pin/i.test(s)?'':s;},
 obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v),
 https=s=>{if(typeof s!=='string'||!s.startsWith('https://'))return false;try{const u=new URL(s);return !u.username&&!u.password&&!!u.hostname;}catch{return false;}},
 dig=async b=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join(''),
 txt=b=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b)),
 cmp=(a,b)=>a===b?0:(a<b?-1:1);
function sourceRows(ss){
 return (Array.isArray(ss)?ss:[]).filter(s=>obj(s)&&https(s.url)).map(s=>({
 url:s.url,title:clean(s.title)||'Official source',locator:clean(s.locator),scope:clean(s.scope),checkedAt:clamp(s.retrieved_at),rights:clamp(s.rights)
 }));
}
function card(x,section,overlay){
 const f=overlay?x:(x.facts_or_editorial_material||{}),ss=sourceRows(x.sources);
 if(!ss.length)return null;
 const title=clean(x.title)||clean(f.label)||P.sections[section][0];
 const historical=overlay?x.historical===true:['historical','reference_only'].includes(x.temporal);
 return {section,kind:x.kind,title,summary:clean(f.summary)||clean(f.claim)||clean(f.evidence_summary)||clean(f.documented_service)||clean(f.qualifications)||clean(f.duties)||clean(f.deliverable),scope:clean(x.scope)||clean(f.scope)||clean(f.scope_note)||'See the named source for its precise scope.',limitation:clean(f.limitation)||clean(f.limitations)||clean(f.unknowns)||clean(f.scope_limit)||clean(f.stop_rule),historical,sources:ss};
}
function make(j,c){
 if(j.schema!=='pulse.journey.browser.v1'||j.as_of!==P.clock||c.schema!=='pulse.evidence-closure.v1'||Object.keys(j.cards).length!==1080||Object.keys(c.cards).length!==518)throw Error('PULSE: incompatible evidence contracts');
 const intents=Object.keys(P.intents),supported=new Set(Object.keys(c.records)), valid=new Set(Object.keys(j.nodes).filter(k=>supported.has(k)&&['degree','company'].includes(j.nodes[k].k)));
 function options(i){if(!intents.includes(i))return [];return [...valid].filter(a=>own(j.plans,a)&&own(j.plans[a],i)).sort(cmp).map(id=>{const n=j.nodes[id];return{id,title:n.name,host:n.host||'',kind:n.k}})}
 function plan(q){
  let res={status:'abstain',reason:'bad_query',message:P.messages.bad_query,asOf:P.clock,intent:null,anchor:null,request:null,basePlan:null,actions:[],evidence:[],cautions:[],gaps:[],available:[]};
  const stop=why=>({...res,status:'abstain',reason:why,message:P.messages[why]});
  if(!obj(q)||!(Object.getPrototypeOf(q)===Object.prototype||Object.getPrototypeOf(q)===null))return stop('bad_query');
  const keys=Object.keys(q);if(!['asOf','intent','anchor'].every(k=>own(q,k)))return stop('bad_query');
  if(keys.some(k=>!['asOf','intent','anchor','request','requirements'].includes(k)))return stop('unsupported_input');
  if(q.asOf!==P.clock)return stop('unsupported_clock');
  if(!intents.includes(q.intent))return stop('unsupported_intent');res.intent=q.intent;
  if(!valid.has(q.anchor))return stop('unsupported_anchor');res.anchor=q.anchor;
  const req=own(q,'request')?q.request:'evidence';
  if(typeof req!=='string'||!(req==='evidence'||own(P.requests,req)||own(P.blocked,req)))return stop('unknown_request');
  res.request=req;if(own(P.blocked,req))return stop(P.blocked[req]);
  let demands=[];
  if(own(q,'requirements')){
    const d=q.requirements;if(!Array.isArray(d)||!d.length||d.length>9||new Set(d).size!==d.length||!d.every(v=>typeof v==='string'&&(own(P.requests,v)||own(P.degreeChecks,v))))return stop('unsupported_requirement');
    demands=d;
  }
  const degrees=new Set(demands.filter(k=>own(P.degreeChecks,k)).map(k=>P.degreeChecks[k]));
  if(['undergraduate','mba','specialized_masters'].includes(q.intent))degrees.add(q.intent);
  if(degrees.size>1)return stop('incompatible_requirements');
  if(demands.some(k=>own(P.degreeChecks,k))&&(!own(j.plans,q.anchor)||![...degrees].every(d=>own(j.plans[q.anchor],d))))return stop('unconfirmed_degree');
  const base=own(j.plans,q.anchor)?j.plans[q.anchor][q.intent]:null;
  if(!base)return stop('unsupported_route');
  let sel=P.intents[q.intent];
  const demandSections=[...new Set([...(req==='evidence'?[]:[P.requests[req]]),...demands.filter(k=>own(P.requests,k)).map(k=>P.requests[k])])];
  if(demandSections.some(k=>!sel.includes(k)))return stop('request_outside_intent');
  if(demandSections.length)sel=sel.filter(k=>demandSections.includes(k));
  const rec=c.records[q.anchor];let anyHist=false,conflict=false;
  for(const sec of sel){
   const part=base.sections[sec],items=new Map(),sig=new Set(),unknown=P.sections[sec][0];
   const conflicted=part.state==='conflict'||(P.sectionFields[sec]||[]).some(k=>rec.fields[k]==='conflicting');
   if(conflicted)conflict=true;
   const add=(x,isOverlay)=>{
    // A broad legacy section may include application fees or a student service: never promote these to a tuition figure or a role.
    if(demandSections.includes(sec)&&!conflicted){
      const f=x.facts_or_editorial_material||{};
      if(sec==='tuition' && !(rec.programme?.tuition===true && (['prior_tuition_reference','tuition_resolution'].includes(x.kind) || (Array.isArray(f.components)&&f.components.some(v=>['published_tuition','published_tuition_component','inclusive_tuition_invoice'].includes(v.classification))))))return;
      if(sec==='curriculum' && !(rec.programme?.curriculum===true && x.kind==='curriculum'))return;
      if(sec==='career' && !['employer_skill','employer_requirement_profile','role_profile'].includes(x.kind))return;
      if(sec==='living' && x.kind==='institution_accommodation' && !(Array.isArray(f.components)&&f.components.some(v=>['published_room_option','published_housing_option'].includes(v.classification))))return;
    }
    if(items.has(x.id))return;const r=card(x,sec,isOverlay);if(!r)return;
    const k=JSON.stringify([r.title,r.scope,r.summary,r.sources.map(s=>s.url)]);if(sig.has(k))return;sig.add(k);items.set(x.id,r)};
   for(const id of rec.cards){const x=c.cards[id];if(!x||!x.anchors.includes(q.anchor))continue;if(P.coverageKinds[x.kind]===sec)add(x,true)}
   for(const id of part.items){const x=j.items[id];if(x)add(x,false)}
   const rows=[...items.values()];res.available.push({section:sec,referenceCount:rows.length,conflict:conflicted});
   if(conflicted)res.gaps.push(unknown+': sources disagree.');
   if(!rows.length)res.gaps.push(unknown+': no directly linked reference in this view.');
   // When a field conflicts, show source scope only, never an amount or conflicting requirement as a selected value.
   for(const r of rows.slice(0,P.capPerSection)){if(r.historical)anyHist=true;
     if(conflicted)res.evidence.push({...r,title:unknown,summary:'Compare the original sources; no single value is selected.',scope:'Conflicting records: inspect each cited source and reporting period.',limitation:P.cautions.conflict});
     else res.evidence.push(r);}
   if(rows.length)res.actions.push({section:sec,text:conflicted?'Compare the conflicting editions with their official sources.':P.sections[sec][1]});
  }
  res.cautions=[P.cautions.clock,P.cautions[['budget','funding','career'].includes(q.intent)?q.intent:'admissions']];
  if(anyHist)res.cautions.push(P.cautions.historical);if(conflict)res.cautions.push(P.cautions.conflict);
  if(demandSections.length&&conflict)return stop('conflicting_evidence');
  if(demandSections.length&&res.available.some(s=>!s.referenceCount))return stop(demandSections.length>1?'requirements_missing':'missing_evidence');
  if(!res.actions.length)res.actions.push({section:'evidence',text:'Open the original catalogue record and verify the missing details before acting.'});
  return {...res,status:'scoped',reason:'scoped_reference',message:res.evidence.length?P.messages.scoped_reference:'No source-backed answer is available in these sections. The original record is provided for orientation, not as evidence of eligibility or a cost.',basePlan:structuredClone(base)};
 }
 return Object.freeze({asOf:P.clock,options,plan});
}
async function fromBytes(jBytes,cBytes){
 if(!globalThis.crypto?.subtle)throw Error('PULSE: secure browser context required');
 // Own both snapshots before the first await; hash and decode the very same bytes.
 const both=[jBytes,cBytes].map(b=>{
   if(!(b instanceof Uint8Array||b instanceof ArrayBuffer))throw TypeError('PULSE: expected raw bytes');
   return new Uint8Array(b instanceof ArrayBuffer?new Uint8Array(b):b);
 });
 for(let i=0;i<2;i++){if(await dig(both[i])!==P.inputs[i?'coverage':'journey'][1])throw Error('PULSE: evidence integrity check failed')}
 return make(txt(both[0]),txt(both[1]));
}
async function load({baseURL,fetchImpl=globalThis.fetch}={}){
 const base=baseURL||(typeof document!=='undefined'?document.baseURI:null);if(!base)throw Error('PULSE: base URL required');
 const bytes=await Promise.all(['journey','coverage'].map(async k=>{
   const u=new URL(P.inputs[k][0],base);const r=await fetchImpl(u.href,{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error('PULSE: evidence unavailable');return new Uint8Array(await r.arrayBuffer());
 }));return fromBytes(...bytes);
}
const api=Object.freeze({asOf:P.clock,intents:Object.freeze(Object.keys(P.intents)),requests:Object.freeze(Object.keys(P.requests)),fromBytes,load});
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(root)root.PulseUnifiedJourneyV1=api;
})(typeof globalThis!=='undefined'?globalThis:null);
