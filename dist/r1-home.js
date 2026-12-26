'use strict';
// All R1 presentation and interactions are confined to the Home route.
const r1Paths={
 home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/><path d="m2 11 10-8 10 8"/>',
 university:'<path d="m3 8 9-5 9 5H3zm2 2v8m5-8v8m4-8v8m5-8v8M3 20h18M2 22h20"/>',
 faculty:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3zm13-9a3 3 0 0 0 0-6m2 8a5 5 0 0 1 3 4v3"/>',
 company:'<path d="m12 3 10 6-10 6L2 9l10-6zM3 14l9 5 9-5M3 19l9 5 9-5" transform="translate(0 -1)"/>',
 parallax:'<path d="M3 20h18M4 17l6-7 4 4 7-9m-6 0h6v6"/>',
 lab:'<path d="M9 3h6m-5 0v7L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M8 16h8"/>',
 dna:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a16 16 0 0 1 0 20m0-20a16 16 0 0 0 0 20M4 7h16M4 17h16"/>',
 cases:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 7h18m-11-1h4v3h-4z"/>',
 radar:'<path d="M3 19l5-8 5 4 8-10m-6 0h6v6"/>',
 profile:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3zm14-13 2-2m-2 5h4m-4 5h5"/>',
 collab:'<circle cx="12" cy="7" r="3"/><circle cx="4" cy="10" r="2"/><circle cx="20" cy="10" r="2"/><path d="M7 21v-4a5 5 0 0 1 10 0v4ZM2 20v-4a3 3 0 0 1 3-3m17 7v-4a3 3 0 0 0-3-3"/>',
 programs:'<path d="M5 3h14v19l-7-5-7 5z"/><path d="m12 6 1.4 3 3.3.5-2.4 2.3.6 3.2-2.9-1.5L9 15l.6-3.2-2.4-2.3 3.3-.5z"/>',
 saved:'<path d="M5 3h14v19l-7-5-7 5z"/>',
 collections:'<path d="m12 3 10 6-10 6L2 9l10-6zM3 14l9 5 9-5M3 19l9 5 9-5" transform="translate(0 -1)"/>',
 alerts:'<path d="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 10h18c0-2-3-2-3-10m-8 12a2 2 0 0 0 4 0"/>',
 history:'<circle cx="12" cy="12" r="10"/><path d="M12 5v7l4 2"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 external:'<path d="M5 19 19 5M6 5h13v13"/>',
 research:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v3zm13-9a3 3 0 0 0 0-6m2 8a5 5 0 0 1 3 4v3"/>',
 market:'<path d="M3 21h19M5 18v-6m5 6V7m5 11V10m5 8V3"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 trophy:'<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v3a5 5 0 0 0 4 5m10-8h4v3a5 5 0 0 1-4 5m-5 2v5m-5 1h10"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
 graduation:'<path d="m2 9 10-5 10 5-10 5-10-5zm5 3v5c3 3 7 3 10 0v-5m5-3v7"/>',
 user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-3a8 8 0 0 1 16 0v3z"/>',
 document:'<path d="M5 2h10l4 4v16H5zm10 0v5h4M8 11h8m-8 4h8m-8 4h6"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10h.01"/>'
};
function r1Icon(name,cls=''){return '<svg class="r1-icon '+cls+'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(r1Paths[name]||r1Paths.document)+'</svg>'}
const r1Briefs=[
 {id:'semiconductor',title:'The semiconductor research ecosystem',category:'Research',filters:['Research','Academic'],img:'chip',desc:'Explore the relationships between semiconductor manufacturing, scientific computing and materials research. This is an illustrative topic brief, not a report of a new event.',route:'lab',record:'d1'},
 {id:'navigation',title:'Autonomous navigation and global logistics',category:'Business',filters:['Business'],img:'shipping',desc:'Examine autonomous maritime navigation as an example of how engineering research and logistics strategy intersect. Explore the research and company intelligence modules to investigate related questions.',route:'parallax'},
 {id:'wind',title:'Offshore wind research pathways',category:'Research',filters:['Research','Academic'],img:'wind',desc:'Investigate offshore wind stability through academic research, engineering expertise and energy-related business questions. The example does not assert confirmed collaborations.',route:'lab'}
];
const r1Continue=[
 {title:'University Shortlist',icon:'university',key:'university',page:'university'},
 {title:'Faculty Contacts',icon:'user',key:'faculty',page:'faculty'},
 {title:'Research Topics',icon:'collections',key:'research',page:'lab'},
 {title:'Company Watchlist',icon:'cases',key:'watchlist',page:'radar'}
];
const r1Radar=[
 {title:'Competitions',icon:'trophy',key:'competitions'},
 {title:'Internships',icon:'calendar',key:'internships'},
 {title:'Research Positions',icon:'lab',key:'research'},
 {title:'Scholarships',icon:'graduation',key:'scholarships'},
 {title:'Collaborations',icon:'collab',key:'collaborations'}
];
let r1Filter='All';
function r1Nav(){
 const first=pages.slice(0,12),last=pages.slice(12);
 const link=([id,label])=>'<button class="navlink'+(state.page===id?' active':'')+'" data-action="page" data-id="'+id+'" '+(state.page===id?'aria-current="page"':'')+'>'+r1Icon(id)+'<span>'+esc(label)+'</span></button>';
 $('#navigation').innerHTML='<div class="r1-nav-main">'+first.map(link).join('')+'</div><div class="r1-nav-workspace"><div class="r1-nav-title">My Workspace</div>'+last.map(link).join('')+'</div>';
 $('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Home</strong>';
 $('#top-alert').innerHTML=r1Icon('alerts');
 $('#r1-command').innerHTML=r1Icon('search')+'<span>Search universities, faculty, companies, topics…</span><span class="r1-shortcut"><kbd>Ctrl</kbd><kbd>K</kbd></span>';
 $('#profile').innerHTML='A';
}
function r1Thumb(img,extra=''){return '<span class="r1-thumb r1-img-'+img+' '+extra+'" role="img" aria-label="'+({chip:'Illustrative semiconductor wafer manufacturing',shipping:'Illustrative container ship and port',wind:'Illustrative offshore wind turbines'}[img]||'Illustrative image')+'"></span>'}
function r1BriefList(){
 const items=r1Briefs.filter(x=>r1Filter==='All'||x.filters.includes(r1Filter));
 return items.map(x=>'<button class="r1-brief-row" data-action="r1-brief" data-id="'+x.id+'">'+r1Thumb(x.img)+'<span class="r1-brief-copy"><strong>'+esc(x.title)+'</strong><span>'+x.category+' <i>·</i> Illustrative</span></span>'+r1Icon('external','r1-row-arrow')+'</button>').join('')||'<p class="r1-empty">No briefs in this category yet.</p>';
}
function r1HomeActivity(){
 const useful=state.history.filter(x=>x.id&&get(x.id)).slice(0,3);
 if(!useful.length)return '<div class="r1-activity-empty">'+r1Icon('document')+'<span>Your research activity appears here.</span></div>';
 return '<div class="r1-activity-list">'+useful.map((x,i)=>'<button class="r1-activity-row" data-action="record" data-id="'+esc(x.id)+'"><span class="r1-activity-marker '+(i===0?'first':'')+'"></span><span>'+esc(x.title)+'</span><time datetime="'+esc(x.time)+'">'+new Date(x.time).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+'</time></button>').join('')+'</div>';
}
function r1Home(){
 const marks=[
 {title:'Academic<br>Intelligence',icon:'university',page:'university',x:21.6,y:52,end:90},
 {title:'Research<br>Intelligence',icon:'research',page:'faculty',x:37.0,y:35,end:72},
 {title:'Company<br>Intelligence',icon:'company',page:'company',x:52.4,y:18,end:65},
 {title:'Market<br>Insights',icon:'market',page:'parallax',x:68.1,y:9,end:53},
 {title:'Opportunities<br>&amp; Programs',icon:'target',page:'programs',x:85.6,y:6,end:39}
 ];
 return '<div class="r1-home-content">'+
 '<section class="r1-title-band"><h1>Your Intelligence Workspace</h1><p>Discover researchers, companies and opportunities across academia and industry.</p><span class="r1-title-rule" aria-hidden="true"></span></section>'+
 '<section class="r1-continuum" aria-label="The Strategic Continuum"><div class="r1-continuum-copy"><h2>THE STRATEGIC CONTINUUM<span aria-hidden="true"></span></h2><p>Explore connected intelligence<br>domains.</p></div><div class="r1-wave-pins">'+marks.map(m=>'<button class="r1-pin" data-action="page" data-id="'+m.page+'" style="--x:'+m.x+'%;--y:'+m.y+'%;--end:'+m.end+'%" aria-label="Explore '+m.title.replace('<br>',' ').replace('&amp;','and')+'"><span class="r1-pin-label">'+r1Icon(m.icon)+'<strong>'+m.title+'</strong></span><span class="r1-pin-stem" aria-hidden="true"></span></button>').join('')+'</div></section>'+
 '<div class="r1-workspace-body"><div class="r1-columns">'+
 '<section class="r1-panel r1-brief-panel"><div class="r1-panel-heading"><h2>Intelligence Brief</h2><div class="r1-filters" aria-label="Filter intelligence briefs">'+['All','Research','Business','Academic'].map(t=>'<button data-action="r1-filter" data-id="'+t+'" class="'+(r1Filter===t?'selected':'')+'" aria-pressed="'+(r1Filter===t)+'">'+t+'</button>').join('')+'</div></div><div class="r1-brief-list">'+r1BriefList()+'</div></section>'+
 '<section class="r1-panel r1-continue-panel"><div class="r1-panel-heading"><h2>Continue Exploring</h2><button class="r1-icon-action" data-action="page" data-id="history" aria-label="View history">'+r1Icon('arrow')+'</button></div><div class="r1-shortlist">'+r1Continue.map((r,i)=>'<button class="r1-list-row" data-action="r1-continue" data-id="'+r.key+'">'+r1Icon(r.icon,i===0?'r1-accent':'')+'<strong>'+r.title+'</strong></button>').join('')+'</div></section>'+
 '<section class="r1-panel r1-radar-panel"><div class="r1-panel-heading"><h2>Opportunity Radar</h2><button class="r1-icon-action" data-action="page" data-id="programs" aria-label="Browse all opportunities">'+r1Icon('arrow')+'</button></div><div class="r1-opportunity-list">'+r1Radar.map(r=>'<button class="r1-list-row" data-action="r1-radar" data-id="'+r.key+'">'+r1Icon(r.icon)+'<strong>'+r.title+'</strong></button>').join('')+'</div></section>'+
 '</div><div class="r1-bottom"><section class="r1-panel r1-connection-panel"><div class="r1-panel-heading"><h2>Cross-Module Connections</h2><button class="r1-icon-action r1-info" data-action="r1-cross" aria-label="About cross-module connections">'+r1Icon('info')+'</button><span class="r1-preview-label">Illustrative preview</span></div><div class="r1-connection"><button class="r1-connection-topic" data-action="r1-cross">'+r1Thumb('wind')+'<strong>Offshore Wind Stability</strong></button>'+r1Icon('arrow','r1-accent')+'<div class="r1-connection-links">'+[['university','University'],['faculty','Research'],['company','Company'],['programs','Program']].map(([p,t])=>'<button data-action="page" data-id="'+p+'">'+t+'</button>').join('<span>·</span>')+'</div></div></section>'+
 '<section class="r1-panel r1-activity-panel"><div class="r1-panel-heading"><h2>Your Activity</h2><button class="r1-icon-action" data-action="page" data-id="history" aria-label="View activity history">'+r1Icon('arrow')+'</button></div>'+r1HomeActivity()+'</section></div></div></div>';
}
const r1Actions={
 'r1-filter':id=>{if(['All','Research','Business','Academic'].includes(id)){r1Filter=id;$('.r1-brief-list').innerHTML=r1BriefList();$$('.r1-filters button').forEach(b=>{b.classList.toggle('selected',b.dataset.id===id);b.setAttribute('aria-pressed',String(b.dataset.id===id))})}},
 'r1-brief':id=>{const b=r1Briefs.find(x=>x.id===id);if(!b)return;openModal(esc(b.title),'<div class="r1-modal-feature">'+r1Thumb(b.img)+'</div><p class="meta" style="margin:12px 0">'+b.category+' · Illustrative research brief</p><p class="dossier-copy">'+esc(b.desc)+'</p><button class="btn primary" data-action="r1-go" data-id="'+b.route+(b.record?'/'+b.record:'')+'">Explore '+pageName(b.route)+'</button>')},
 'r1-go':id=>{if($('#modal').open)$('#modal').close();const [p,r]=id.split('/');route(p,r||null)},
 'r1-continue':id=>{const item=r1Continue.find(x=>x.key===id);if(!item)return;if(id==='watchlist'){route('radar');return}let rs=[];if(id==='university')rs=state.saved.map(get).filter(r=>r&&r.id.startsWith('u'));if(id==='faculty')rs=[...new Set([...state.saved,...state.history.map(x=>x.id)])].map(get).filter(r=>r&&r.id.startsWith('f'));if(id==='research')rs=docs;openModal(item.title,'<div class="open-list">'+(rs.length?rs.slice(0,8).map(row).join(''):'<p class="empty">No '+(id==='faculty'?'researchers viewed or saved':'universities saved')+' yet.</p>')+'</div><button class="btn primary" data-action="r1-go" data-id="'+item.page+'" style="margin-top:16px">Browse '+pageName(item.page)+'</button>')},
 'r1-radar':id=>{const x=r1Radar.find(v=>v.key===id);if(!x)return;if(id==='collaborations'){route('collab');return}const list=programs.filter(p=>id==='internships'?p.focus==='Internship':id==='research'?p.focus==='Research':id==='scholarships'?p.focus==='Funding':false);openModal(x.title,'<p class="meta" style="margin-bottom:12px">Illustrative opportunity examples, not verified current listings.</p>'+(list.length?list.map(opportunity).join(''):'<p class="empty">No competition listings are available in this preview.</p>')+'<button class="btn primary" data-action="r1-go" data-id="programs" style="margin-top:16px">Browse programs</button>')},
 'r1-cross':()=>openModal('Offshore Wind Stability','<div class="r1-modal-feature">'+r1Thumb('wind')+'</div><p class="dossier-copy" style="margin-top:15px">A thematic research example connecting academic expertise, energy engineering and industry questions. These are discovery directions, not verified partnerships.</p><div class="dossier-buttons">'+[['university','Universities'],['faculty','Researchers'],['company','Companies'],['programs','Programs']].map(([p,t])=>'<button class="btn" data-action="r1-go" data-id="'+p+'">'+t+'</button>').join('')+'</div>')
};
