'use strict';
const studentPages=[['navigator','Student Navigator'],['explore','Explore'],['study','Study in Korea'],['practice','Case studies'],['tools','Business lab'],['schools','Business schools'],['notebook','My notebook']];
Object.assign(r1Paths,{practice:r1Paths.cases,notebook:r1Paths.saved,schools:r1Paths.university,tools:r1Paths.lab,arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',out:'<path d="M5 19 19 5M5 5h14v14"/>',next:'<path d="m9 5 7 7-7 7"/>',previous:'<path d="m15 5-7 7 7 7"/>',tick:'<path d="m4 12 5 5L20 6"/>'});
const briefs4=[
 {key:'delivery',label:'E-commerce',skill:'Unit economics',title:'Can free delivery pay for itself?',story:'A delivery app in Seoul earns ₩4,000 per order after variable costs, including the delivery fee. It handles 1,000 orders a day. Dropping the ₩1,500 fee could bring in 1,500 daily orders. Fixed costs stay the same.',ask:'Which plan earns more per day at the forecast volume?',opts:['Keep the delivery fee','Offer free delivery','Both earn the same'],correct:0,hint:'Work out how much is left per order once the delivery fee disappears. Multiply that by the new order count.',why:'Keeping the fee earns ₩4 million a day. Free delivery leaves ₩2,500 per order, or ₩3.75 million across 1,500 orders. The app needs 1,600 orders just to break even with the current plan.',slider:'Daily orders with free delivery',lo:1000,hi:2200,start:1500,step:50,metric:'Daily contribution',value:x=>2500*x,base:4000000,baseLabel:'Fee retained',newLabel:'Free delivery',note:'What might make customers order more often? How would you test that?'},
 {key:'music',label:'K-pop',skill:'Pricing',title:'Should a K-pop label go direct?',story:'An indie label in Hongdae expects to sell 2,000 albums. A distributor pays the label ₩8,000 per album after costs. A direct shop would earn ₩11,000 per album after costs, but costs ₩5 million to set up.',ask:'How much extra would the label earn by selling directly?',opts:['₩6 million more','₩1 million more','₩1 million less'],correct:1,hint:'Each direct sale pays a little more. How much of that gain goes into launching the shop?',why:'Direct sales bring in ₩22 million before setup and ₩17 million after. The distributor pays ₩16 million. Direct wins by ₩1 million, but only if the label can reach enough fans.',slider:'Albums sold through either channel',lo:500,hi:4000,start:2000,step:100,metric:'Income after channel costs',value:x=>11000*x-5000000,base:x=>8000*x,baseLabel:'Distributor',newLabel:'Direct shop',note:'How would losing the distributor’s reach change your decision?'},
 {key:'chips',label:'Semiconductors',skill:'Operations',title:'Is a new chip line worth the cost?',story:'A chip supplier in Suwon can outsource production for ₩18,000 per unit. Its own production line would cost ₩400 million a year plus ₩10,000 per unit. The sales team expects 45,000 units this year.',ask:'At that volume, which option costs less?',opts:['The new line','They cost the same','Outsourcing'],correct:2,hint:'The new line saves ₩8,000 per unit. Will that cover the annual cost?',why:'Outsourcing costs ₩810 million. The new line costs ₩850 million. The supplier saves ₩40 million by outsourcing at the forecast volume. At 50,000 units the costs match.',slider:'Annual unit demand',lo:20000,hi:80000,start:45000,step:1000,metric:'Annual production cost',value:x=>400000000+x*10000,base:x=>18000*x,baseLabel:'Outsource',newLabel:'New line',note:'What would you pay for more control over quality and delivery times?'},
 {key:'beauty',label:'K-beauty',skill:'Marketing',title:'Which campaign wins new buyers?',story:'A skincare brand in Seongsu has two options. A creator campaign costs ₩3 million and attracts 300 first-time buyers. Search ads cost ₩2 million and attract 160. Assume the two groups spend the same amount over time.',ask:'Which channel has the lower cost per new buyer?',opts:['The creator campaign','Search ads','They cost the same'],correct:0,hint:'Compare cost per person acquired. A smaller total budget can still buy fewer customers per won.',why:'The creator campaign costs ₩10,000 per new buyer. Search ads cost ₩12,500. The creator only needs 240 new buyers to match the search result.',slider:'First-time buyers from the creator',lo:100,hi:500,start:300,step:10,metric:'Cost per new buyer',value:x=>Math.round(3000000/x),base:12500,baseLabel:'Search ads',newLabel:'Creator',note:'What if buyers from search ads place more repeat orders?'},
 {key:'cafe',label:'Food & beverage',skill:'Break-even',title:'How many coffees cover the rent?',story:'A café by a university in Busan sells iced Americanos for ₩4,500. Ingredients and packaging cost ₩1,500 per cup. Rent, wages and all other fixed costs total ₩6.3 million a month. The café opens 30 days a month.',ask:'How many cups per day cover all costs?',opts:['47 cups','70 cups','90 cups'],correct:1,hint:'Subtract the cost of making one cup first. Then work out what one day of fixed costs amounts to.',why:'Each cup contributes ₩3,000. The café needs 2,100 cups a month to cover ₩6.3 million. Spread across 30 days, that is 70 cups a day.',slider:'Cups sold per day',lo:30,hi:140,start:70,step:5,metric:'Monthly break-even check',value:x=>90000*x,base:6300000,baseLabel:'Fixed costs',newLabel:'Cup contribution',note:'How would you plan for the weeks when students are away?'},
 {key:'freight',label:'Trade',skill:'Risk analysis',title:'Should an exporter pay for speed?',story:'An Incheon exporter can ship by sea for ₩2 million or by air for ₩5 million. A late shipment triggers a ₩10 million penalty. Sea freight has a 20% chance of delay. For this exercise, air freight always arrives on time.',ask:'Which choice has a lower expected cost?',opts:['Air freight','They cost the same','Sea freight'],correct:2,hint:'Multiply the penalty by its probability before adding it to the shipping price.',why:'The expected sea penalty is ₩2 million. Add the sea rate to get ₩4 million, which is ₩1 million less than air. The two options match when delay probability rises to 30%.',slider:'Chance of sea delay',unit:'%',lo:0,hi:80,start:20,step:5,metric:'Expected shipping cost',value:x=>2000000+100000*x,base:5000000,baseLabel:'Air freight',newLabel:'Sea freight',note:'Which customer relationships might justify paying for speed?'}
];
const workTools=[
 ['company','Company research','Explore Korean companies, their products and competitors.'],
 ['dna','Business DNA','Trace how a company creates value and earns revenue.'],
 ['parallax','Market comparison','Compare the same company across different markets.'],
 ['cases','Case archive','Read longer strategic decisions and compare the trade-offs.'],
 ['radar','Company radar','Build a watchlist and investigate sample business signals.'],
 ['lab','Research desk','Read sample briefs and organize evidence for a project.']
];
const ink=HoduReactions.art;
function campusArt(i){return ink(i===4?1:3,'v-tile')}
let ledger={},slide=0, filter4='All',tipIndex=-1;
const record4=r=>ledger[r.key]||{};
const done4=r=>Number.isInteger(record4(r).answer);
const next4=()=>briefs4.find(r=>!done4(r))||briefs4[0];
function store4(r,data){
 ledger[r.key]={...record4(r),...data};
 try{if(!put('casebook_v1',ledger))throw Error('storage unavailable');return true}
 catch{toast('Browser storage is unavailable. Your work will last for this visit.')}
}
function campusNav(){
 const p=state.page,section=p==="explore"?Intel.section():p==="study"?"study":({saved:'notebook',cases:'practice',schools:'tools',company:'company'})[p]||(['practice','home','notebook'].includes(p)?p:'tools');
 const links=[['home','Home'],['practice','Cases'],['company','Companies'],['tools','Business lab'],['study','Study in Korea']];
 const nav4=([id,name])=>'<a href="#'+(id==='company'?'explore/company':id)+'" '+(section===id?'aria-current="page"':'')+'>'+name+'</a>';
 $('#wide-nav').innerHTML=Wayfinding.draw(links,nav4);
 $('#navigation').innerHTML=[...links,['navigator','Student Navigator'],['explore/degree','Degrees & MBAs'],['explore/funding','Scholarships'],['explore/profile','Internships & competitions'],['notebook','My notebook']].map(nav4).join('');
 $('#command').innerHTML=atlasIcon('search');
 $('.booklink').innerHTML=atlasIcon('saved')+'<span>My notebook</span>';$('.booklink').setAttribute('aria-label','My notebook');
 $('.booklink').classList.toggle('inbook',section==='notebook');if(section==='notebook')$('.booklink').setAttribute('aria-current','page');else $('.booklink').removeAttribute('aria-current');
 document.title='Pulse · '+(p==='home'?'Korean business, case by case':pageName(p));
}
const tick4=()=>atlasIcon('tick'),arr4=()=>atlasIcon('arrow'),up4=()=>atlasIcon('out');
function pin4(r){
 let saved=!!record4(r).pin;
 return `<button class="pin" aria-label="${saved?'Unsave':'Save'} case · ${r.label}" aria-pressed="${saved}" data-pin="${r.key}">${atlasIcon('saved')}</button>`
}
function card4(r){
 return `<article class="lesson"><a href="#practice/${r.key}"><div class="cover"><img src="assets/ink/case-${r.key}.webp" alt="" width="508" height="508"></div>
 <div class="subject">${r.label}<b>·</b><span class="skill4">${r.skill}</span>${done4(r)?'<span class="passed">'+tick4()+' Done</span>':''}</div>
 <h3>${r.title}${up4()}</h3></a>${pin4(r)}</article>`
}
function feature4(){return [0,1,2,3].map(j=>card4(briefs4[(j+slide)%briefs4.length])).join('')}
function fieldImage(id){
 return `<span class="field-image"><img src="assets/field/${id}.webp" alt="" width="756" height="504" decoding="async" loading="lazy"></span>`
}
function toolList4(items=workTools){
 const onHome=state.page==='home';
 return `<div class="links4 field-links ${onHome?'field-compact':'field-gallery'}">${items.map(([id,t,d])=>
  `<a href="#${id==="company"?"explore/company":id}">${fieldImage(id)}<div><h3>${t}${up4()}</h3><p>${d}</p></div></a>`).join('')}</div>`
}
const label4=t=>'<span class="kicker">'+t+'</span>';
const progress4=()=>briefs4.filter(done4).length;
function studentHome(){
 return `<div class="ink">
 <section class="front"><div class="intro">
 <h1>Korean business,<br><span>case by case.<svg aria-hidden="true" viewBox="0 0 340 16" preserveAspectRatio="none"><path d="M3 13 Q126 -3 334 9" stroke="#ffc331" stroke-width="6" fill="none" stroke-linecap="round"/></svg></span></h1>
 <p>Find a business school, track scholarships and solve cases about Korean companies.</p>
 <div class="start"><a class="go" href="#practice/${next4().key}">${progress4()===6?'Replay a case':progress4()?'Next case':'Start a case'}${arr4()}</a><button class="go alt" data-pocket-search>${atlasIcon("search")}Search PULSE</button></div></div>
 <button class="hodu" aria-label="Meet Hodu and get a study tip" aria-expanded="false"><img fetchpriority="high" src="assets/ink/hodu.webp" width="1254" height="1254" alt="Hodu, the Pulse tiger cub, reading a book"><span class="hello4">Hi, I’m Hodu!<svg aria-hidden="true" width="64" height="45" viewBox="0 0 64 45" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M57 4C54 23 43 29 40 18C37 6 59 33 5 36m7-8-8 8 10 5"/></svg></span><svg class="star4" aria-hidden="true" viewBox="0 0 40 40"><path fill="#1049f6" d="M20 0Q22 18 40 20Q22 22 20 40Q18 22 0 20Q18 18 20 0"/></svg><span class="bubble" aria-live="polite" hidden></span></button></section>
 <a class="sn-entry" href="#navigator"><div><strong>Student Navigator</strong><span>Not sure where to start? Find your next step.</span></div><b>Get started</b></a>
 ${Pocket.home()}
 <section class="homecases"><div class="bar4"><h2>Featured cases</h2><a class="plainlink" href="#practice">View all cases ${arr4()}</a><div class="switch4"><button data-slide="-1" aria-label="Previous cases">${atlasIcon('previous')}</button><button data-slide="1" aria-label="Next cases">${atlasIcon('next')}</button></div></div>
 <div class="row4 featured" aria-live="polite">${feature4()}</div></section>
</div>`
}
function intro4(title,desc,i=1){return `<header class="intro4"><div><h1>${title}</h1><p>${desc}</p></div>${ink(i)}</header>`}
function caseList4(){
 const r=briefs4.find(r=>r.key===state.selected);
 if(r)return player4(r);
 return `<div class="ink">${intro4('Case studies','Practise with a short fictional case, or open Case Vault to study a real company decision.')}
 <div class="filters4">${['All','To try','Completed','Saved'].map(t=>'<button data-filter4="'+t+'" aria-pressed="'+(t===filter4)+'">'+t+'</button>').join('')}<a class="plainlink" href="#explore/cases">Real cases ${arr4()}</a></div><div class="row4 library4">${filtered4()}</div></div>`
}
function filtered4(){
 const items=briefs4.filter(r=>filter4==='All'||(filter4==='To try'?!done4(r):filter4==='Completed'?done4(r):record4(r).pin));
 return items.map(card4).join('')||'<p class="void4">'+(filter4==='Saved'?'Use a bookmark to save a case.':filter4==='To try'?'You’ve tried every case. Revisit one to test a different assumption.':'Answer a case to see it here.')+' <button data-filter4="All">Show all cases</button></p>'
}

const schoolSources=["https://biz.snu.ac.kr/en","https://biz.korea.ac.kr/eng/main/main","https://ysb.yonsei.ac.kr/ysb/index.do","https://www.business.kaist.ac.kr/html/en/sub03/sub03_0301.html","https://www.studyinkorea.go.kr/graduate/plan/scholarship.do?tab=etc-tab1","https://solbridge.ac.kr/story/main/index.jsp","https://biz.pusan.ac.kr/biz/8919/subview.do","https://cba.snu.ac.kr/en"];
const degreeTypes=['Bachelor’s','Master’s','MBA','PhD'];
const schoolList=[
 ['snu','Seoul National University','Seoul',[0,1,2,3],'Compare the MS and PhD route with full-time and executive MBA programs.',7],
 ['yonsei','Yonsei University','Seoul',[0,1,2,3],'Look at the Global MBA alongside the undergraduate and research degrees.',2],
 ['kubs','Korea University','Seoul',[0,1,2,3],'Explore the Global MBA, Finance MBA and the management research track.',1],
 ['kaist','KAIST College of Business','Seoul',[1,2,3],'Check management engineering and finance at the Seoul campus. Funding varies by program.',3],
 ['sol','SolBridge International School of Business','Daejeon',[0,1,3],'Explore the BBA, Master of Science and PhD in Global Management.',5],
 ['pusan','Pusan National University','Busan',[0,1,2,3],'Review marketing, operations and finance. Check who can apply for the professional MBA.',6]
].map(([key,name,city,degrees,detail,url])=>({key,name,city,degrees:degrees.map(n=>degreeTypes[n]),detail,url:schoolSources[url]}));
const won4=n=>'₩'+n.toLocaleString('en-US');
function graph4(r,x){
 const old=typeof r.base==='function'?r.base(x):r.base,val=r.value(x),max=Math.max(old,val);
 return [ [r.baseLabel,old],[r.newLabel,val] ].map(([label,num])=>`<div class="metric"><div>${label}<b>${won4(num)}</b></div><div><i style="width:${100*num/max}%"></i></div></div>`).join('')+
 '<strong class="diff4">'+(old===val?'Both amounts are equal.':r.newLabel+' is '+won4(Math.abs(old-val))+(val>old?' higher.':' lower.'))+'</strong>'
}
function response4(r){
 const right=record4(r).answer===r.correct,x=record4(r).x??r.start;
 const next=briefs4.find(a=>!done4(a));
 return `<section class="review" tabindex="-1"><div class="counsel">${ink(right?2:1,'',right?'win':'think')}${HoduTalk.reply(r)}</div><div class="case-snack" data-reward="${r.key}"></div><div class="case-outfit"></div><p class="reasoning">${r.why}</p>
 <div class="model4"><h2>What if things change?</h2><label for="adjust4">${r.slider} <output id="num4">${x.toLocaleString('en-US')}${r.unit||''}</output></label>
 <input id="adjust4" type="range" value="${x}" min="${r.lo}" max="${r.hi}" step="${r.step}"><div class="small4">${r.metric}</div><div id="fig4" aria-live="polite">${graph4(r,x)}</div><p class="slider-tip" aria-live="polite"></p></div>
 <div class="start"><button class="go alt" data-retry>Try again</button><a class="go" href="#${next?'practice/'+next.key:'notebook'}">${next?'Next case':'My notebook'}${arr4()}</a></div></section>`
}
function choices4(r){
 const a=record4(r).answer;
 return r.opts.map((t,i)=>`<button data-choice="${i}" ${done4(r)?'disabled':''} class="${done4(r)?i===r.correct?'correct':i===a?'wrong':'':''}"><span>${'ABC'[i]}</span>${t}${done4(r)&&i===r.correct?tick4():''}${a===i?'<small>Your pick</small>':''}</button>`).join('')
}
function player4(r){
 return `<div class="ink reader4"><div class="trail"><span>${r.label} / ${r.skill}</span>${pin4(r)}<button data-px-share class="px-text-button">Copy link</button></div>
 <div class="split4"><article><h1>${r.title}</h1><p>${r.story}</p>
 <h2>${r.ask}</h2><div class="choices4">${choices4(r)}</div>
 <div id="verdict">${done4(r)?response4(r):'<details class="hint4"><summary>'+ink(1)+' Get a hint from Hodu</summary><p>'+r.hint+'</p></details>'}</div></article>
 <aside><img src="assets/ink/case-${r.key}.webp" alt="" class="spot4"><div class="paper4"><div class="note-head"><h2>My notes</h2>${ink(3)}</div><p class="note-prompt">${r.note}</p><textarea id="notes4" aria-label="My case notes" placeholder="My reasoning…">${esc(record4(r).text)}</textarea><small><span class="ink-status">Saved in this browser</span> · <a href="#notebook">My notebook</a></small></div></aside></div><p class="small4">Practice scenario · Fictional business and figures</p></div>`
}
function notebook4(){
 const items=briefs4.filter(r=>done4(r)||record4(r).pin||record4(r).text);
 return `<div class="ink">${intro4('My notebook',progress4()+' of 6 cases answered. Bookmarks, answers and notes stay in this browser.',progress4()===6?2:3)}
 ${Intel.notebook()}<div class="bar4"><h2>My cases</h2><a class="plainlink" href="#saved">Practice bookmarks ${arr4()}</a></div>
 ${items.length?'<div class="notesList">'+items.map(r=>`<article><a href="#practice/${r.key}"><img src="assets/ink/case-${r.key}.webp" alt=""><div><h3>${r.title}</h3><p>${done4(r)?'Your pick · '+r.opts[record4(r).answer]:'Open case'}</p>${record4(r).text?'<p class="extract">'+esc(record4(r).text)+'</p>':''}</div></a>${pin4(r)}</article>`).join('')+'</div>':'<div class="void4 field-empty">'+fieldImage('pack')+'Bookmark a case or try a decision to start your notebook. <a href="#practice">Browse cases →</a></div>'}
 </div>`
}
function schools4(){
 let list=schoolList.slice().sort((a,b)=>Number(b.key===state.selected)-Number(a.key===state.selected));
 return `<div class="ink">${intro4('Business schools','Explore six Korean business schools. Follow each school’s official link for the current program list.',0)}<div class="links4">${list.map(r=>`<a href="${r.url}" target="_blank" rel="noopener">${atlasIcon('university')}<div><h3>${r.name}</h3><p>${r.city} · ${r.degrees.join(' · ')}</p><p>${r.detail}</p></div>${up4()}</a>`).join('')}</div></div>`
}
const campusViews={practice:caseList4,notebook:notebook4,schools:schools4,study:()=>Intel.hub(true),tools:()=>Intel.hub(),explore:Intel.page,navigator:StudentNavigator.page};
function campusSetup(p){
 if(p==="home")Pocket.setup();
 if(p==="navigator"){StudentNavigator.mount();ApplicationCompanion.mountNavigator();CareerNavigator.mountNavigator();JourneyPlanner.mountNavigator()}
 if(p==="practice"){const r=briefs4.find(v=>v.key===state.selected);if(r)document.title="Pulse · "+r.title}
 if(p==="explore"){document.title="Pulse · "+Intel.pageTitle();Intel.mount()}
 HoduWalk.newPage();Snacks.refresh();Wardrobe.reward();Dorm.reward();
 mountHodu(document.querySelector(".front .hodu"));
 if(p!=='home'&&!campusViews[p])atlasSetup(p);
 requestAnimationFrame(()=>HoduTalk.header());
 if(p==='saved'&&$('#main .v-masthead p'))$('#main .v-masthead p').innerHTML='Research saved on this device. Find your case answers in <a class="plainlink" href="#notebook">My notebook</a>.';
}
function campusInit(){
 HoduReactions.init();HoduTalk.init();
 ledger=read('casebook_v1',{})||{};Snacks.setup();Wardrobe.setup();Dorm.setup();HoduWalk.init();
 $('#drawer-close').onclick=()=>p04CloseNav();
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.closest('input,textarea,select,dialog,[contenteditable]')){e.preventDefault();showCommand()}});
 document.addEventListener('click',e=>{
  if(e.target.closest('#sidebar a'))p04CloseNav(false);
  const t=e.target.closest('button');if(!t)return;
  const d=t.dataset,r=briefs4.find(v=>v.key===state.selected);
  if(t.classList.contains('hodu')){
   const bubble=t.querySelector('.bubble');
   bubble.hidden=!bubble.hidden;
   t.setAttribute('aria-expanded',String(!bubble.hidden));
   if(!bubble.hidden)bubble.textContent=['Hi, I’m Hodu! Try the delivery case first.','Stuck? Look for me in glasses for a hint.','Move the slider after you answer to test a new idea.'][++tipIndex%3];
  }
  if(d.slide){
   slide=(slide+Number(d.slide)*(matchMedia('(max-width: 680px)').matches?1:2)+6)%6;
   $('.featured').innerHTML=feature4();
  }
  if(d.filter4){
   filter4=d.filter4;$$('.filters4 button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter4===filter4)));
   $('.library4').innerHTML=filtered4();
  }
  if(d.pin){
   const a=briefs4.find(v=>v.key===d.pin);
   if(store4(a,{pin:!record4(a).pin}))toast(record4(a).pin?'Saved to my notebook':'Bookmark removed');
   if(state.page==='notebook')render();
   else if($('.library4')&&filter4==='Saved')$('.library4').innerHTML=filtered4();
   else{t.setAttribute('aria-pressed',String(record4(a).pin));t.setAttribute('aria-label',(record4(a).pin?'Unsave':'Save')+' case · '+a.label)}
  }
  if(d.choice!==undefined&&r){
   store4(r,{answer:Number(d.choice)});
   const earned=Snacks.earn(r);
   $('.choices4').innerHTML=choices4(r);
   $('#verdict').innerHTML=response4(r);Snacks.refresh(earned?r:null);Wardrobe.reward(earned);Dorm.reward(earned);$('.review').focus({preventScroll:true});
   $('.review').scrollIntoView({behavior:atlasMotion.matches?'instant':'smooth',block:'start'});
  }
  if(d.retry!==undefined&&r){store4(r,{answer:null,x:r.start});render();$('.choices4 button').focus()}
 });
 document.addEventListener('input',e=>{
  const r=briefs4.find(v=>v.key===state.selected);if(!r)return;
  if(e.target.id==='notes4')HoduWalk.onNote(e.target,store4(r,{text:e.target.value}));
  if(e.target.id==='adjust4'){
   const x=Number(e.target.value);store4(r,{x});$('#num4').textContent=x.toLocaleString('en-US')+(r.unit||'');$('#fig4').innerHTML=graph4(r,x);HoduReactions.compare(r,x);
   const tip=$('.slider-tip'),words=HoduTalk.adjust(r,x);if(tip.textContent!==words)tip.textContent=words;
  }
 });
}
