'use strict';
// R10B: private, browser-local business portfolio. Sample records are always labelled.
let r10Data,r10View='overview',r10Date=r10Seed.selectedDate,r10Entry='entry-32',r10Portfolio=r10Seed.selectedPortfolio,r10Milestone=r10Seed.selectedMilestone,r10Weeks=12,r10Category='All categories',r10Query='',r10PortfolioCategory='All categories',r10Stage='All stages',r10MilestoneStatus='All milestones',r10MilestoneCategory='All categories';
const r10Categories=['Market research','Finance','Casework','Learning','Other'],r10Stages=['Draft','In progress','Completed','Planned'],r10Statuses=['Completed','In progress','Planned'];
const r10Clone=o=>JSON.parse(JSON.stringify(o)),r10Uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),r10Today=()=>{const t=new Date();return new Date(t.getTime()-t.getTimezoneOffset()*60000).toISOString().slice(0,10)};
function r10Init(){
 if(r10Data)return;
 const kept=read('r10b_profile',null);
 if(kept&&kept.profile&&Array.isArray(kept.contributions)&&Array.isArray(kept.portfolio)&&Array.isArray(kept.milestones))r10Data=kept;
 else{
  r10Data=r10Clone(r10Seed);
  const old=read('profile',null);
  if(old?.name)r10Data.profile={...r10Data.profile,name:old.name,interest:old.interest||r10Data.profile.interest};
  const logs=read('milestones',[]);
  if(Array.isArray(logs))for(const l of logs)if(l?.name&&/^\d{4}-\d{2}-\d{2}$/.test(l.date))r10Data.contributions.push({id:r10Uid(),date:l.date,title:l.name,category:'Other',note:'Imported from your previous contribution log.',sample:false,portfolioItem:null,evidenceStatus:'source-needed'});
 }
 if(!r10Data.contributions.some(x=>x.id===r10Entry))r10Entry=r10Data.contributions[0]?.id||'';
}
function r10Save(next){
 try{localStorage.setItem('pulse_r10b_profile',JSON.stringify(next));r10Data=next;return true}
 catch{toast('Browser storage is full or unavailable. Your existing records were preserved.');return false}
}
function r10OnEnter(id){r10Init();r10View=['overview','portfolio','milestones'].includes(id)?id:'overview';}
function r10Nav(){r1Nav();$('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Profile Building</strong><span class="r10-mobile-brand" aria-hidden="true"><span class="mark"><i></i><i></i><i></i></span>PULSE</span>';$('#profile').textContent=(r10Data.profile.name||'A').slice(0,1).toUpperCase()}
const r10Fmt=(d,opts={day:'numeric',month:'short',year:'numeric'})=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{...opts,timeZone:'UTC'});
function r10AddDays(d,n){const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)}
function r10Range(){const newest=r10Data.contributions.reduce((a,e)=>e.date>a?e.date:a,r10Seed.end),anchor=r10Date>newest||r10Date<r10AddDays(newest,-(7*r10Weeks-1))?r10Date:newest;const last=r10AddDays(anchor,(7-new Date(anchor+'T12:00:00Z').getUTCDay())%7);return [r10AddDays(last,1-7*r10Weeks),last]}
const r10Visible=a=>r10Data.hideSamples?a.filter(e=>!e.sample):a;
const r10Sample=e=>e.sample?'Sample':'Personal';
function r10Btn(label,action,id='',primary=false,icon='',extra=''){return '<button type="button" class="r10-btn'+(primary?' primary':'')+'" data-action="'+action+'" data-id="'+esc(id)+'" '+extra+'>'+(icon?r1Icon(icon):'')+esc(label)+'</button>'}
function r10Select(id,choices,val,label){return '<label class="r10-select"><span class="p04-sr">'+esc(label)+'</span><select id="'+id+'" aria-label="'+esc(label)+'">'+choices.map(v=>'<option'+(String(v)===String(val)?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'+r1Icon('chevron')+'</label>'}
function r10Badge(text='SOURCE NEEDED',type=''){return '<span class="r10-badge '+type+'">'+esc(text)+'</span>'}
function r10Photo(p,cls){if(!p.image)return '<span class="r10-photo '+cls+' r10-no-photo" aria-hidden="true">'+r1Icon('document')+'</span>';return '<img class="r10-photo '+cls+'" src="assets/r10/'+esc(p.image)+'" srcset="assets/r10/'+esc(p.image.replace('.webp','-small.webp'))+' 540w, assets/r10/'+esc(p.image)+' 756w" sizes="(max-width:600px) 120px, '+(cls==='thumb'?'210px':'420px')+'" alt="'+esc(p.title+' — illustrative business-school photograph')+'" loading="lazy" decoding="async" width="1536" height="1024">'}
function r10Tabs(){return '<nav class="r10-tabs" aria-label="Profile Building views">'+[['overview','Overview'],['portfolio','Portfolio'],['milestones','Milestones']].map(([id,name])=>'<button type="button" class="'+(r10View===id?'active':'')+'" data-action="r10-tab" data-id="'+id+'" '+(r10View===id?'aria-current="page"':'')+'>'+name+'</button>').join('')+'<span class="r10-demo">'+(r10Data.hideSamples?'LOCAL WORKSPACE':'DEMO WORKSPACE')+'</span></nav>'}
function r10Profile(){
 r10Init();
 return '<div class="r10-page"><header class="r10-hero"><h1>Profile Building</h1><p>Build your business profile through casework, market research and strategy.</p><span class="r10-title-rule"></span></header><div class="r10-body">'+r10Tabs()+'<div id="r10-content">'+(r10View==='overview'?r10Overview():r10View==='portfolio'?r10PortfolioView():r10MilestonesView())+'</div><footer class="r10-footer">'+(r10Data.hideSamples?'Personal records · stored locally in this browser.':'Illustrative profile data · Sample records, not verified achievements. Local workspace.')+' '+r10Btn(r10Data.hideSamples?'Show sample records':'Hide sample records','r10-samples')+'</footer></div></div>'
}
function r10Overview(){
 const p=r10Data.profile,[start,end]=r10Range(),list=r10Visible(r10Data.contributions).filter(e=>e.date>=start&&e.date<=end&&(r10Category==='All categories'||e.category===r10Category)),counts={};
 list.forEach(e=>counts[e.date]=(counts[e.date]||0)+1);
 if(r10Date<start||r10Date>end)r10Date=end;
 const selected=list.filter(e=>e.date===r10Date);
 if(!selected.some(e=>e.id===r10Entry))r10Entry=selected[0]?.id||'';
 const sampleCount=list.filter(e=>e.sample).length,rec=[...list].sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id)).slice(0,2);
 return '<section class="r10-profile-strip"><span class="r10-monogram">'+esc((p.name||'A').slice(0,1).toUpperCase())+'</span><div><h2>'+esc(p.name)+'</h2><p class="r10-meta">'+esc(p.interest)+'</p></div>'+r10Btn('Edit profile','r10-edit-profile','',false,'profile')+'</section><div class="r10-layout r10-overview-layout"><section class="r10-canvas"><div class="r10-canvas-head"><div><h2>Contribution activity</h2><p class="r10-meta">'+r10Fmt(start,{day:'numeric',month:'short'})+' – '+r10Fmt(end)+' · '+r10Weeks+' weeks</p></div><div class="r10-filters">'+r10Select('r10-category',['All categories',...r10Categories],r10Category,'Contribution category')+r10Select('r10-weeks',['4 weeks','8 weeks','12 weeks'],r10Weeks+' weeks','Contribution time span')+'</div></div>'+
 '<div class="r10-mobile-log">'+r10Btn('Log contribution','r10-log','',true,'document')+'</div><div class="r10-metrics"><span><b>'+list.length+'</b> '+(sampleCount===list.length&&sampleCount?'sample contributions':'contributions')+'</span><span><b>'+Object.keys(counts).length+'</b> active days</span></div>'+r10Heatmap(start,counts)+'<div class="r10-heat-foot"><div class="r10-legend">0 <i></i><i></i><i></i><i></i> 3+ entries</div><span class="r10-meta">Select a day to inspect entries</span></div><section class="r10-recent"><div class="r10-recent-heading"><h3>Recent contributions</h3>'+r10Btn('View all entries','r10-all')+'</div>'+(rec.map(r10FeedRow).join('')||'<p class="r10-empty">No contributions match this selection.</p>')+'</section></section>'+
 '<aside class="r10-inspector r10-day-inspector" id="r10-day-inspector"><h2>Selected day</h2><p class="r10-meta">'+r10Fmt(r10Date,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p><div class="r10-desktop-log">'+r10Btn('Log contribution','r10-log','',true,'document')+'</div><div class="r10-entry-list"><h3>'+selected.length+' '+(selected.length&&selected.every(e=>e.sample)?'sample ':'')+'contribution'+(selected.length===1?'':'s')+'</h3>'+(selected.map(e=>'<article class="r10-entry'+(e.id===r10Entry?' selected':'')+'"><button type="button" class="r10-entry-title" data-action="r10-entry" data-id="'+esc(e.id)+'" aria-pressed="'+(e.id===r10Entry)+'">'+esc(e.title)+'</button><p class="r10-meta">'+esc(e.category)+' · '+r10Sample(e)+' contribution</p><p>'+esc(e.note)+'</p>'+r10Badge(e.evidenceStatus==='attached'?'EVIDENCE LINKED':'SOURCE NEEDED')+'</article>').join('')||'<p class="r10-empty">No contributions on this date. Log one to get started.</p>')+'</div><div class="r10-actions">'+r10Btn('Edit selected entry','r10-edit-entry',r10Entry,false,'profile',r10Entry?'':'disabled')+r10Btn('View portfolio','r10-linked-portfolio',r10Entry,false,'saved')+'</div></aside></div>'
}
function r10Heatmap(start,counts){
 const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];let h='<div class="r10-heatmap" style="--r10-weeks:'+r10Weeks+'" aria-label="Contribution calendar"><span></span>';
 for(let w=0;w<r10Weeks;w++){const day=r10AddDays(start,w*7),show=w===0||day.slice(0,7)!==r10AddDays(day,-7).slice(0,7);h+='<span class="r10-month">'+(show?r10Fmt(day,{month:'short'}):'')+'</span>'}
 for(let i=0;i<7;i++){h+='<span class="r10-day-label">'+days[i]+'</span>';for(let w=0;w<r10Weeks;w++){const d=r10AddDays(start,w*7+i),n=counts[d]||0,active=d===r10Date;h+='<button type="button" class="r10-cell level-'+Math.min(n,3)+(active?' selected':'')+'" data-action="r10-day" data-id="'+d+'" aria-pressed="'+active+'" aria-label="'+r10Fmt(d)+' — '+n+' contribution'+(n===1?'':'s')+'" title="'+r10Fmt(d)+' · '+n+' contributions">'+(active&&n?n:'')+'</button>'}}
 return h+'</div>'
}
function r10FeedRow(e){return '<button type="button" class="r10-feed-row'+(e.id===r10Entry?' selected':'')+'" data-action="r10-feed" data-id="'+esc(e.id)+'" aria-pressed="'+(e.id===r10Entry)+'">'+r1Icon('document')+'<span><strong>'+esc(e.title)+'</strong><small>'+esc(e.category)+' · '+r10Fmt(e.date,{day:'numeric',month:'short'})+' · '+r10Sample(e)+'</small></span>'+r1Icon('chevron')+'</button>'}
function r10PortfolioList(){return r10Visible(r10Data.portfolio).filter(p=>(r10PortfolioCategory==='All categories'||p.category===r10PortfolioCategory)&&(r10Stage==='All stages'||p.stage===r10Stage)&&[p.title,p.summary,p.category].join(' ').toLowerCase().includes(r10Query.toLowerCase()))}
function r10Status(p){return p.files?.length?'Evidence attached':'Source needed'}
function r10PortfolioView(){
 const list=r10PortfolioList();if(!list.some(p=>p.id===r10Portfolio))r10Portfolio=list[0]?.id||'';const p=list.find(x=>x.id===r10Portfolio);
 return '<div class="r10-filterbar"><label class="r10-search">'+r1Icon('search')+'<input id="r10-search" value="'+esc(r10Query)+'" placeholder="Search portfolio..." aria-label="Search portfolio"></label>'+r10Select('r10-portfolio-category',['All categories',...r10Categories],r10PortfolioCategory,'Portfolio category')+r10Select('r10-stage',['All stages',...r10Stages],r10Stage,'Portfolio stage')+'<div class="r10-filter-end">'+r10Btn('Add portfolio item','r10-add-portfolio','',true,'document')+'</div></div><div class="r10-layout r10-portfolio-layout"><section class="r10-canvas"><div class="r10-canvas-head"><div><h2>Business portfolio</h2><p class="r10-meta">'+list.length+' '+(list.length&&list.every(x=>x.sample)?'sample ':'')+'record'+(list.length===1?'':'s')+' · analysis, modeling and casework.</p></div></div><div class="r10-records">'+(list.map(x=>'<article class="r10-port-row'+(x.id===r10Portfolio?' selected':'')+'">'+r10Photo(x,'thumb')+'<div class="r10-port-copy"><p class="r10-eyeline">'+esc(x.category)+'</p><h3>'+esc(x.title)+'</h3><p class="r10-summary">'+esc(x.summary)+'</p><p class="r10-record-status">'+esc(x.stage)+' · '+r10Status(x)+(x.sample?' · Sample':'')+'</p></div>'+r10Btn('Open','r10-open-portfolio',x.id,false,'','aria-label="Open '+esc(x.title)+'" aria-pressed="'+(x.id===r10Portfolio)+'"')+'</article>').join('')||'<p class="r10-empty">No matching portfolio records.</p>')+'</div></section>'+r10PortfolioInspector(p)+'</div>'
}
function r10PortfolioInspector(p){
 if(!p)return '<aside class="r10-inspector" id="r10-portfolio-inspector"><h2>Portfolio inspector</h2><p class="r10-empty">Add a portfolio item or change the filters.</p></aside>';
 const links=r10Visible(r10Data.contributions).filter(e=>e.portfolioItem===p.id),files=p.files||[];
 return '<aside class="r10-inspector r10-portfolio-inspector" id="r10-portfolio-inspector"><h2>Portfolio inspector</h2>'+r10Photo(p,'inspector')+'<p class="r10-eyeline">'+esc(p.category)+' / '+esc(p.stage)+'</p><h3 class="r10-inspector-title">'+esc(p.title)+'</h3>'+r10Badge(files.length?'EVIDENCE ATTACHED':'SOURCE NEEDED',files.length?'attached':'')+'<p class="r10-copy">'+esc(p.summary)+'</p><section class="r10-evidence"><h3>Supporting evidence</h3>'+(p.sourceNeeded||[]).map((v,i)=>'<label class="r10-check"><input type="checkbox" data-r10-check="'+i+'" '+((p.checked||[]).includes(i)?'checked':'')+'>'+esc(v)+'</label>').join('')+'<p class="r10-meta">'+links.length+' linked '+(links.length&&links.every(e=>e.sample)?'sample ':'')+'contribution'+(links.length===1?'':'s')+' · '+(files.length?files.length+' file'+(files.length===1?'':'s')+' attached':'No files attached')+'</p>'+(files.length?'<ul class="r10-files">'+files.map(f=>'<li><button type="button" data-action="r10-download" data-id="'+esc(f.id)+'" class="r10-file-name">'+esc(f.name)+'</button>'+r10Btn('Remove','r10-remove-file',f.id)+'</li>').join('')+'</ul>':'')+'</section><div class="r10-actions">'+r10Btn('Attach evidence','r10-attach',p.id,true,'document')+r10Btn('Edit item','r10-edit-portfolio',p.id,false,'profile')+'</div></aside>'
}
function r10MilestonesView(){
 const list=r10Visible(r10Data.milestones).filter(m=>(r10MilestoneStatus==='All milestones'||m.status===r10MilestoneStatus)&&(r10MilestoneCategory==='All categories'||m.category===r10MilestoneCategory));if(!list.some(m=>m.id===r10Milestone))r10Milestone=list[0]?.id||'';const m=list.find(x=>x.id===r10Milestone);
 return '<div class="r10-filterbar">'+r10Select('r10-milestone-status',['All milestones',...r10Statuses],r10MilestoneStatus,'Milestone status')+r10Select('r10-milestone-category',['All categories',...r10Categories,'Portfolio'],r10MilestoneCategory,'Milestone category')+'<div class="r10-filter-end">'+r10Btn('Add milestone','r10-add-milestone','',true,'document')+'</div></div><div class="r10-layout r10-milestone-layout"><section class="r10-canvas"><div class="r10-canvas-head"><div><h2>Business journey</h2><p class="r10-meta">Define your next step and link its evidence.</p></div></div><div class="r10-journey">'+(list.map(x=>'<article class="r10-road-row'+(x.id===r10Milestone?' selected':'')+'"><span class="r10-road-point '+(x.status==='Completed'?'completed':'')+'" aria-hidden="true">'+(x.status==='Completed'?'✓':x.id===r10Milestone?'●':'')+'</span><div class="r10-road-copy"><p class="r10-eyeline '+(x.status==='Completed'?'completed':'')+'">'+esc(x.status)+'</p><h3>'+esc(x.title)+'</h3><p class="r10-summary">'+esc(x.note)+'</p><p class="r10-meta">'+esc(x.category)+' · '+(x.status==='Completed'?(x.sample?'Example date: ':'Completed: '):'Target: ')+r10Fmt(x.date)+(x.sample?' · Sample':'')+'</p></div>'+r10Btn('Inspect','r10-inspect-milestone',x.id,false,'','aria-label="Inspect '+esc(x.title)+'" aria-pressed="'+(x.id===r10Milestone)+'"')+'</article>').join('')||'<p class="r10-empty">No matching milestones.</p>')+'</div></section><aside class="r10-inspector r10-milestone-inspector" id="r10-milestone-inspector"><h2>Milestone inspector</h2>'+(m?'<p class="r10-eyeline">'+esc(m.status)+' / '+r10Sample(m)+' milestone</p><h3 class="r10-inspector-title">'+esc(m.title)+'</h3><p class="r10-meta">'+(m.status==='Completed'?'Completed: ':'Target: ')+r10Fmt(m.date,{day:'numeric',month:'long',year:'numeric'})+'</p><p class="r10-copy">'+esc(m.note)+'</p><div class="r10-actions">'+r10Btn('Edit milestone','r10-edit-milestone',m.id,false,'profile')+r10Btn('Open portfolio','r10-milestone-portfolio',m.id,true,'document')+'</div>':'<p class="r10-empty">Add a milestone to plan your next step.</p>')+'<section class="r10-skills"><div class="r10-recent-heading"><h2>Skills &amp; interests</h2>'+r10Btn('Edit','r10-edit-skills')+'</div><h3>Skills</h3><ul>'+r10Data.profile.skills.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><h3>Interests</h3><ul>'+r10Data.profile.interests.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></section></aside></div>'
}
function r10FormField(name,label,value='',type='text',choices=[]){
 const req=['note','summary','skills','interests','sourceNeeded','portfolioItem','relatedPortfolio'].includes(name)?'':' required';
 const raw=type==='select'?'<select name="'+name+'"'+req+'>'+choices.map(o=>{const v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return '<option value="'+esc(v)+'"'+(v===value?' selected':'')+'>'+esc(l)+'</option>'}).join('')+'</select>':type==='textarea'?'<textarea name="'+name+'" rows="3" maxlength="900"'+req+'>'+esc(value)+'</textarea>':'<input name="'+name+'" type="'+type+'" '+(type==='file'?'accept=".pdf,.png,.jpg,.jpeg,.webp,.csv,.txt,.xlsx,.docx,.pptx"':'value="'+esc(value)+'" maxlength="150"')+req+'>';
 return '<label>'+esc(label)+raw+'</label>'
}
function r10Form(title,type,id,fields,extra=''){openModal(esc(title),'<form class="form-stack r10-form" id="r10-form" data-type="'+type+'" data-id="'+esc(id)+'">'+fields+extra+'<button class="r10-btn primary" type="submit">'+(type==='attach'?'Attach file':'Save')+'</button></form>')}
const r10PortfolioChoices=()=>[['','No linked item'],...r10Visible(r10Data.portfolio).map(p=>[p.id,p.title+(p.sample?' (sample)':'')])];
function r10EditEntry(id=''){const e=r10Data.contributions.find(x=>x.id===id);r10Form(e?'Edit contribution':'Log contribution','entry',id,r10FormField('title','Contribution',e?.title||'')+r10FormField('date','Date',e?.date||r10Date,'date')+r10FormField('category','Category',e?.category||'Market research','select',r10Categories)+r10FormField('note','Notes',e?.note||'','textarea')+r10FormField('portfolioItem','Portfolio item',e?.portfolioItem||'','select',r10PortfolioChoices()),e?.sample?'<p class="r10-meta">This example stays labelled as a sample.</p>':'')}
function r10EditPortfolio(id=''){const p=r10Data.portfolio.find(x=>x.id===id);r10Form(p?'Edit portfolio item':'Add portfolio item','portfolio',id,r10FormField('title','Title',p?.title||'')+r10FormField('category','Category',p?.category||'Market research','select',r10Categories)+r10FormField('stage','Stage',p?.stage||'Draft','select',r10Stages)+r10FormField('summary','Summary',p?.summary||'','textarea')+r10FormField('sourceNeeded','Evidence checklist (one item per line)',(p?.sourceNeeded||[]).join('\n'),'textarea'),p?.sample?'<p class="r10-meta">This example stays labelled as a sample.</p>':'')}
function r10EditMilestone(id=''){const m=r10Data.milestones.find(x=>x.id===id);r10Form(m?'Edit milestone':'Add milestone','milestone',id,r10FormField('title','Milestone',m?.title||'')+r10FormField('category','Category',m?.category||'Market research','select',[...r10Categories,'Portfolio'])+r10FormField('status','Status',m?.status||'Planned','select',r10Statuses)+r10FormField('date','Target or completion date',m?.date||r10Today(),'date')+r10FormField('note','Next steps',m?.note||'','textarea')+r10FormField('relatedPortfolio','Linked portfolio item',m?.relatedPortfolio||'','select',r10PortfolioChoices()),m?.sample?'<p class="r10-meta">This example stays labelled as a sample.</p>':'')}
function r10EditProfile(){const p=r10Data.profile;r10Form('Edit profile','profile','',r10FormField('name','Name',p.name)+r10FormField('interest','Focus',p.interest))}
function r10EditSkills(){const p=r10Data.profile;r10Form('Edit skills & interests','skills','',r10FormField('skills','Skills (one per line)',p.skills.join('\n'),'textarea')+r10FormField('interests','Interests (one per line)',p.interests.join('\n'),'textarea'))}
function r10Scroll(id){if(matchMedia('(max-width:1100px)').matches)requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start',behavior:'auto'}))}
function r10GoPortfolio(id){if(id)r10Portfolio=id;r10Query='';r10PortfolioCategory='All categories';r10Stage='All stages';route('profile','portfolio')}
function r10SelectEntry(id,scroll=true){const e=r10Data.contributions.find(x=>x.id===id);if(!e)return;r10Date=e.date;r10Entry=e.id;r10Category='All categories';const [start,end]=r10Range();if(e.date<start||e.date>end){r10Weeks=12;}if($('#modal').open)$('#modal').close();render();if(scroll)r10Scroll('r10-day-inspector')}
const r10Actions={
 'r10-tab':id=>route('profile',id),
 'r10-edit-profile':r10EditProfile,'r10-edit-skills':r10EditSkills,
 'r10-day':id=>{r10Date=id;r10Entry='';render();r10Scroll('r10-day-inspector')},
 'r10-entry':id=>{r10Entry=id;render()},
 'r10-feed':id=>r10SelectEntry(id),
 'r10-all':()=>{const list=r10Visible(r10Data.contributions).filter(e=>r10Category==='All categories'||e.category===r10Category).sort((a,b)=>b.date.localeCompare(a.date));openModal('Contribution log','<div class="r10-modal-feed">'+(list.map(r10FeedRow).join('')||'<p>No contributions yet.</p>')+'</div>')},
 'r10-log':()=>r10EditEntry(),'r10-edit-entry':id=>id&&r10EditEntry(id),
 'r10-linked-portfolio':id=>r10GoPortfolio(r10Data.contributions.find(e=>e.id===id)?.portfolioItem),
 'r10-add-portfolio':()=>r10EditPortfolio(),'r10-edit-portfolio':r10EditPortfolio,
 'r10-open-portfolio':id=>{r10Portfolio=id;render();r10Scroll('r10-portfolio-inspector')},
 'r10-add-milestone':()=>r10EditMilestone(),'r10-edit-milestone':r10EditMilestone,
 'r10-inspect-milestone':id=>{r10Milestone=id;render();r10Scroll('r10-milestone-inspector')},
 'r10-milestone-portfolio':id=>r10GoPortfolio(r10Data.milestones.find(m=>m.id===id)?.relatedPortfolio),
 'r10-samples':()=>{const n=r10Clone(r10Data);n.hideSamples=!n.hideSamples;if(r10Save(n)){render();toast(n.hideSamples?'Example records hidden':'Example records visible')}},
 'r10-attach':id=>r10Form('Attach supporting evidence','attach',id,r10FormField('file','Choose a local file (up to 1 MB)','','file'),'<p class="r10-meta">Files are saved in this browser only. Attaching a file does not verify its contents.</p>'),
 'r10-download':id=>{const f=r10Data.portfolio.find(p=>p.id===r10Portfolio)?.files?.find(x=>x.id===id);if(f&&/^data:[^,]*;base64,/.test(f.data)){const a=document.createElement('a');a.href=f.data;a.download=f.name;document.body.append(a);a.click();a.remove()}},
 'r10-remove-file':id=>{const n=r10Clone(r10Data),p=n.portfolio.find(x=>x.id===r10Portfolio);if(!p)return;p.files=(p.files||[]).filter(f=>f.id!==id);if(r10Save(n)){render();toast('Evidence file removed')}}
};
const r10Lines=s=>String(s||'').split(/\n/).map(x=>x.trim()).filter(Boolean).slice(0,12);
document.addEventListener('submit',async e=>{
 if(e.target.id!=='r10-form')return;e.preventDefault();const f=e.target,t=f.dataset.type,id=f.dataset.id,d=Object.fromEntries(new FormData(f)),n=r10Clone(r10Data);for(const k in d)if(typeof d[k]==='string')d[k]=d[k].trim();
 if(t==='attach'){
  const file=d.file,p=n.portfolio.find(x=>x.id===id);
  if(!p||!file?.size){toast('Choose a file first');return}
  if(file.size>1048576||!(/\.(pdf|png|jpe?g|webp|csv|txt|xlsx|docx|pptx)$/i.test(file.name))){toast('Choose a supported file under 1 MB');return}
  const btn=f.querySelector('[type=submit]');btn.disabled=true;
  try{const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});p.files=[...(p.files||[]),{id:r10Uid(),name:file.name,size:file.size,data}];if(!r10Save(n)){btn.disabled=false;return}r10Portfolio=id}
  catch{btn.disabled=false;toast('Could not read the evidence file');return}
 }else{
  if(['entry','milestone','portfolio'].includes(t)&&!d.title||t==='profile'&&(!d.name||!d.interest)){toast('Please complete the required fields');return}
  if(t==='profile')n.profile={...n.profile,name:d.name,interest:d.interest};
  if(t==='skills')n.profile={...n.profile,skills:r10Lines(d.skills),interests:r10Lines(d.interests)};
  if(t==='entry'){
   const old=n.contributions.find(x=>x.id===id),v={...(old||{id:r10Uid(),sample:false,evidenceStatus:'source-needed'}),title:d.title,date:d.date,category:d.category,note:d.note||'No notes added.',portfolioItem:d.portfolioItem||null};
   if(old)n.contributions=n.contributions.map(x=>x.id===id?v:x);else n.contributions.push(v);
   r10Date=v.date;r10Entry=v.id;r10Weeks=12;r10Category='All categories';
  }
  if(t==='portfolio'){
   const old=n.portfolio.find(x=>x.id===id),checklist=r10Lines(d.sourceNeeded),v={...(old||{id:r10Uid(),sample:false,image:null,files:[],checked:[]}),title:d.title,category:d.category,stage:d.stage,summary:d.summary,sourceNeeded:checklist,checked:(old?.checked||[]).map(i=>checklist.indexOf(old.sourceNeeded[i])).filter(i=>i>=0)};
   if(old)n.portfolio=n.portfolio.map(x=>x.id===id?v:x);else n.portfolio.unshift(v);r10Portfolio=v.id;r10Query='';r10PortfolioCategory='All categories';r10Stage='All stages';
  }
  if(t==='milestone'){
   const old=n.milestones.find(x=>x.id===id),v={...(old||{id:r10Uid(),sample:false,evidenceStatus:'source-needed'}),title:d.title,category:d.category,status:d.status,date:d.date,note:d.note,relatedPortfolio:d.relatedPortfolio||null};
   if(old)n.milestones=n.milestones.map(x=>x.id===id?v:x);else n.milestones.push(v);r10Milestone=v.id;r10MilestoneStatus='All milestones';r10MilestoneCategory='All categories';
  }
  if(!r10Save(n))return;
  if(t==='profile')put('profile',{name:n.profile.name,interest:n.profile.interest});
 }
 $('#modal').close();render();toast(t==='attach'?'Evidence attached locally':'Saved locally');
});
document.addEventListener('change',e=>{
 if(typeof state==='undefined'||state.page!=='profile')return;const t=e.target,v=t.value;
 if(t.dataset.r10Check!==undefined){const n=r10Clone(r10Data),p=n.portfolio.find(p=>p.id===r10Portfolio),i=Number(t.dataset.r10Check);if(!p)return;p.checked=t.checked?[...new Set([...(p.checked||[]),i])]:(p.checked||[]).filter(x=>x!==i);if(!r10Save(n))t.checked=!t.checked;return}
 switch(t.id){
 case 'r10-category':r10Category=v;break;case 'r10-weeks':r10Weeks=parseInt(v,10);break;case 'r10-portfolio-category':r10PortfolioCategory=v;break;case 'r10-stage':r10Stage=v;break;case 'r10-milestone-status':r10MilestoneStatus=v;break;case 'r10-milestone-category':r10MilestoneCategory=v;break;default:return
 }render()
});
document.addEventListener('input',e=>{if(e.target.id!=='r10-search')return;const pos=e.target.selectionStart;r10Query=e.target.value;$('#r10-content').innerHTML=r10PortfolioView();const el=$('#r10-search');el.focus({preventScroll:true});el.setSelectionRange(pos,pos)});
