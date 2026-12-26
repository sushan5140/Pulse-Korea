'use strict';
const Dorm=(()=>{
 const gifts=['Desk lamp','Star rug','Tiger planter','Bookshelf','Fairy lights','Diploma'];
 const icons={
  auto:'<path d="M6 14 9 10q3-3 6 0l3 4q4 8-6 5-10 3-6-5Z"/><circle cx="4" cy="9" r="1.5"/><circle cx="20" cy="9" r="1.5"/><circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/>',
  room:'<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7M18 7V4"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  moon:'<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/><path d="M17 2v6m-3-3h6"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  check:'<path d="m5 12 5 5 9-10"/>'
 };
 const svg=id=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[id]+'</svg>';
 const storage='pulse_dorm_v1',reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const completed=()=>briefs4.filter(r=>done4(r)||Snacks.completed(r)).length;
 let hidden=[],dialog,door,ctx,draw,ready,frame=0,toast,room,items,plate,opening=0;
 let route=0,toBed=false,previous=0,clock=0,idle=0,manual=false,late=false;
 const duration=6.65;
 let cozy=DormCozy.create(),fabricDrag=null;
 let activity=null,pending='',auto=!reduced.matches,preview=false,scene,lastTrip='',until=0;
 const available=kind=>kind==='book'?scene[3]:kind==='water'?scene[2]:kind==='rug'?scene[1]:true;
 function request(kind){
  if(!available(kind)||grasp)return;
  if(trip){trip=null;route=0}
  toBed=false;manual=false;idle=performance.now();
  if(reduced.matches){
   route=0;activity=DormLife.start(kind,true);pending=''
  }else if(activity?.kind!==kind||activity.back||activity.recall||activity.watered)pending=kind;
  else pending='';
  labels();schedule()
 }
 function choose(){
  const options=['book','water','walk'];
  if(scene[1]&&!scene[3])options.push('rug');
  const pool=options.filter(v=>available(v)&&v!==lastTrip);
  return pool.length?pool[Math.floor(Math.random()*pool.length)]:'walk'
 }
 function explore(dt){
  if(activity){
   const stop=!!pending||toBed||activity.recall||!available(activity.kind);
   if(reduced.matches?stop:DormLife.step(activity,dt,stop)){
    activity=null;scene=preview?gifts.map(()=>true):items;until=performance.now()+8000+Math.random()*7000
   }
  }
  if(!activity&&!toBed&&!route&&(pending||auto&&performance.now()>=until&&!reduced.matches&&performance.now()-idle<49000)){
   const kind=pending||choose();pending='';
   if(available(kind)){
    activity=DormLife.start(kind,reduced.matches);lastTrip=kind
   }
  }
  if(scene[2]&&Garden.pour(activity,clock,reduced.matches)){
   syncPlant();toast.textContent=activity.first?'My first flower!':'The plant grew!';
   if(reduced.matches)activity.rest=2.7
  }
  return activity?DormLife.sample(activity,reduced.matches?1.64:clock):null
 }
 function load(){
  try{const v=JSON.parse(pulseGuardRaw(storage,raw=>{const x=JSON.parse(raw);return Array.isArray(x)&&x.every(Number.isInteger)}));if(Array.isArray(v))hidden=v.filter(Number.isInteger)}catch{}
 }
 function reward(fresh){
  const slot=document.querySelector('.case-outfit'),n=completed();
  if(!slot||!n)return;
  const b=document.createElement('button');b.type='button';b.dataset.openDorm='';
  b.innerHTML=svg('room')+'<span>'+(fresh?gifts[n-1]+' unlocked':n===6?'All six room pieces unlocked':'Next up · '+gifts[n].toLowerCase())+'</span><b>Visit dorm</b>';
  slot.append(b);
  if(fresh)door.classList.add('new-decor')
 }
 function syncPlant(){
  const hint=dialog.querySelector('.plant-hint');
  hint.hidden=!scene[2];hint.innerHTML='<svg width="15" height="16" viewBox="0 0 20 22" aria-hidden="true"><path d="M10 1C8 5 3 10 3 14a7 7 0 1 0 14 0C17 10 12 5 10 1Z" fill="#3e95dd"/><path d="M6 14q0 3 3 3" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round"/></svg>'+Garden.progress();
  hint.setAttribute('aria-label','Water plant · '+Garden.progress());
  dialog.querySelector('.spot-water').title='Water the plant · '+Garden.progress()
 }
 function update(){
  const count=completed();
  items=gifts.map((name,i)=>{
   const b=dialog.querySelectorAll('.room-piece')[i],open=i<count,inUse=open&&!hidden.includes(i);
   b.disabled=!open||preview;b.setAttribute('aria-pressed',String(inUse));
   b.querySelector('i').innerHTML= open ? inUse?svg('check'):'' : svg('lock');
   const label=open?inUse?'In room':'Add':(i+1)+(i?' cases':' case');
   b.querySelector('small').textContent=label;
   b.setAttribute('aria-label',name+' · '+label);return inUse
  });
  scene=preview?gifts.map(()=>true):items;
  dialog.classList.toggle('demo',preview);
  const demo=dialog.querySelector('.room-demo');
  demo.hidden=count===6&&!preview;demo.textContent=preview?'End preview':'Preview all';
  demo.setAttribute('aria-pressed',String(preview));
  for(const [select,i] of [['.spot-water',2],['.spot-shelf',3],['.spot-rug',1]])dialog.querySelector(select).hidden=!scene[i];
  if(pending&&!available(pending))pending='';
  if(activity&&!available(activity.kind)){
   activity.recall=true;
   // Let him put a borrowed item away before removing its furniture.
   const keep={book:3,water:2,rug:1}[activity.kind];
   if(keep!==undefined){scene=scene.slice();scene[keep]=true}
  }
  syncPlant();
  dialog.querySelector('.room-count').textContent=count+' of 6 unlocked';
  toast.textContent=scene[3]&&scene[2]?'Drag Hodu to bed or to his desk.':scene[3]?'Tap the bookshelf to read.':scene[2]?'Tap the plant to water it.':scene[1]?'Tap the star rug for a break.':count?'Next unlock · '+gifts[count]:'Complete a case to earn the desk lamp.';
 }
 function labels(framePose){
  const moving=toBed?route<duration:route>0;
  const mode=grasp?.lifted?'Picked up':trip?(toBed?'Bedtime':'To the desk'):activity?(framePose||DormLife.sample(activity,clock)).label:moving?(toBed?'Heading to bed':'Back to the books'):toBed?'Fast asleep':'Studying';
  const tab=toBed?'bed':auto?'auto':activity?'trip':'desk';
  if(room.dataset.mode===mode&&room.dataset.tab===tab)return;
  room.dataset.tab=tab;
  dialog.querySelector('.room-auto').setAttribute('aria-pressed',String(auto&&!toBed));
  dialog.querySelector('.room-read').setAttribute('aria-pressed',String(!toBed&&!auto&&!activity));
  dialog.querySelector('.room-sleep').setAttribute('aria-pressed',String(toBed));
  if(room.dataset.mode===mode)return;
  room.dataset.mode=mode;
  dialog.querySelector('.room-state').textContent=mode;
  room.setAttribute('aria-label','Hodu in his Seoul dorm. '+mode+'.');

 }
 let actor=null,grasp=null,trip=null,quick=false,swallow=0;
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 const ease=p=>(p=clamp(p,0,1),p*p*(3-2*p));
 function interrupt(){
  pending='';activity=null;trip=null;quick=false;
  scene=preview?gifts.map(()=>true):items
 }
 function setMode(bed,byUser=true,dropped=false){
  const from=actor;
  interrupt();
  toBed=bed;manual=byUser;idle=performance.now();
  if(byUser)auto=false;
  until=idle+9000;
  if(!byUser||reduced.matches||!from){
   if(reduced.matches||!from)route=bed?duration:0
  }else if(!dropped&&((bed&&route===duration)||(!bed&&from.writing>.98))){
   route=bed?duration:0
  }else{
   // Direct commands start at the last visible position. No old activity
   // can run a reverse path, grab an object, or restart after this point.
   const x=bed?759:222,y=bed?380:441-(Wardrobe.outfit.hat?46:21);
   const dist=Math.hypot(x-from.x,y-from.y);
   trip={from,x,y,bed,dropped,start:idle,length:dropped?clamp(150+dist*.6,160,335):clamp(dist*2.85,260,1650)};
   route=0
  }
  labels();schedule()
 }
 function direct(t){
  if(grasp?.lifted){
   const {x,y,size,dusk,swing}=grasp;
   return {x,y,size,shadowY:469,dusk,carry:1,swing,front:true,writing:0,grip:0,label:'Picked up'}
  }
  const {from,x,y,bed,dropped,start,length}=trip;
  const p=clamp((t-start)/length,0,1),w=ease(p),arc=Math.sin(Math.PI*p);
  if(p>=1){
   trip=null;route=bed?5.42:0;quick=bed;
   return null
  }
  const dx=x-from.x,travel=clamp(Math.abs(dx)/280,0,1),pace=dropped?0:arc*travel;
  return {x:from.x+dx*w,y:from.y+(y-from.y)*w-arc*(dropped?10:32),size:from.size+((bed?296:308)-from.size)*w,
   front:dropped&&p<.64||bed&&p>.55,shadowY:440,pace,turn:Math.sign(dx)*pace*.86,phase:w*Math.PI*2*Math.abs(dx)/119,
   carry:dropped?1-w:0,grip:0,writing:bed?0:ease((p-.66)/.34),dusk:from.dusk+((bed?1:0)-from.dusk)*w}
 }
 function point(e){
  const b=room.getBoundingClientRect();
  return {x:(e.clientX-b.left)*1000/b.width,y:(e.clientY-b.top)*562/b.height}
 }
 function onCub(p){
  if(!actor)return false;
  const {x,y,size,curl,writing}=actor;
  const cx=x-curl*36,cy=y-size*(.48+.11*writing-.21*curl);
  return ((p.x-cx)/(.345*size))**2+((p.y-cy)/(size*(.485-.17*curl-.1*writing)))**2<=1
 }
 function fabricLabels(){
  for(const k of ['blind','blanket']){
   const b=dialog.querySelector('.spot-'+k);
   const closed=cozy[k+'Target']>.5;
   b.setAttribute('aria-pressed',String(closed));
   b.title=k==='blind'?(closed?'Pull up or tap to raise the blind':'Pull down or tap to lower the blind'):(closed?'Drag toward the foot or tap to fold the blanket':'Drag toward the pillow or tap to tuck in');
   b.setAttribute('aria-label',k==='blind'?(closed?'Raise the window blind':'Lower the window blind'):(closed?'Fold back the blanket':'Pull up the blanket'));
  }
 }
 function finishFabric(e,cancel=false){
  if(!fabricDrag||fabricDrag.id!==e.pointerId)return false;
  const d=fabricDrag;fabricDrag=null;plate.classList.remove('fabric-holding');
  if(DormCozy.release(cozy,d,cancel)){
   swallow=performance.now()+360;
   if(!preview)DormCozy.save(cozy);
   fabricLabels();drawNow();
  }
  idle=performance.now();until=idle+8000;schedule();return true
 }
 function dragSetup(){
  plate.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||grasp||fabricDrag||!draw)return;
   const p=point(e),b=e.target.closest('.spot-blind,.spot-blanket');
   // Keep Hodu's face and his draggable body in front of the bedding.
   if(b&&(b.classList.contains('spot-blind')||!onCub(p)||p.x>790)){
    fabricDrag=DormCozy.begin(cozy,b.classList.contains('spot-blind')?'blind':'blanket',p,e.pointerId);
    b.setPointerCapture(e.pointerId);return;
   }
   if(!onCub(p))return;
   grasp={id:e.pointerId,start:p,sx:e.clientX,sy:e.clientY,offset:clamp(actor.y-p.y,70,202),
    dx:clamp(actor.x-p.x,-65,65),size:296,dusk:actor.dusk,swing:0,lifted:false};
   e.target.setPointerCapture(e.pointerId)
  },true);
  plate.addEventListener('pointermove',e=>{
   const p=point(e);
   if(fabricDrag){
    if(fabricDrag.id===e.pointerId&&DormCozy.shift(cozy,fabricDrag,p)){
     plate.classList.add('fabric-holding');schedule();e.preventDefault()
    }
    return
   }
   if(!grasp){plate.classList.toggle('over-cub',onCub(p));return}
   if(grasp.id!==e.pointerId)return;
   if(!grasp.lifted){
    if(Math.hypot(e.clientX-grasp.sx,e.clientY-grasp.sy)<5)return;
    grasp.lifted=true;interrupt();route=0;toBed=false;
    plate.classList.add('holding')
   }
   const x=clamp(p.x+grasp.dx,100,900);
   grasp.swing=clamp((x-(grasp.x||x))*.018,-.72,.72);grasp.x=x;
   grasp.y=clamp(p.y+grasp.offset,271,549);
   plate.dataset.drop=p.x>=595?'bed':p.x<=403?'desk':'middle';
   schedule();e.preventDefault()
  },true);
  function release(e){
   if(finishFabric(e,e.type!=='pointerup'))return;
   if(!grasp||grasp.id!==e.pointerId)return;
   const held=grasp;grasp=null;
   plate.classList.remove('holding','over-cub');delete plate.dataset.drop;
   if(!held.lifted){schedule();return}
   swallow=performance.now()+360;idle=performance.now();
   const p=e.type==='pointerup'?point(e):held;
   actor={...held,writing:0,curl:0};
   if(p.x>=595||p.x<=403)setMode(p.x>=595,true,true);
   else{
    // A floor drop is a rest at the rug before free play resumes.
    interrupt();route=0;toBed=manual=false;
    activity=DormLife.start(scene[1]?'rug':'walk',true);
    activity.far=clamp(p.x,431,571);activity.rest=0;activity.pause=2.4
   }
   drawNow()
  }
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])plate.addEventListener(ev,release,true);
  plate.addEventListener('click',e=>{
   if(e.detail&&performance.now()<swallow){e.preventDefault();e.stopPropagation()}
  },true);
  plate.onpointerleave=()=>plate.classList.remove('over-cub');
  for(const k of ['blind','blanket'])dialog.querySelector('.spot-'+k).onclick=()=>{
   DormCozy.toggle(cozy,k);if(!preview)DormCozy.save(cozy);
   fabricLabels();idle=performance.now();drawNow()
  }
 }
 function drawNow(){
  cancelAnimationFrame(frame);frame=0;
  if(draw&&dialog.open){previous=0;render(performance.now())}
 }
 function schedule(){
  if(!frame&&dialog.open&&!document.hidden&&draw)frame=requestAnimationFrame(render)
 }
 function render(t){
  frame=0;
  if(!dialog.open||document.hidden||grasp&&!grasp.lifted)return;
  const dt=previous?Math.max(0,Math.min(.25,(t-previous)*.001)):0;
  const moving=fabricDrag||trip||grasp||activity||(toBed?route<duration:route>0);
  if(previous&&!reduced.matches&&dt<(moving?1/65:toBed?1/22:1/36)){schedule();return}
  previous=t;clock+=dt;DormCozy.step(cozy,dt,reduced.matches,!!fabricDrag);
  if(!toBed&&auto&&!grasp&&!fabricDrag&&!trip&&t-idle>=60000&&!activity&&!pending)setMode(true,false);
  let excursion=null;
  if(trip||grasp){
   excursion=direct(t);
   if(grasp)grasp.swing*=Math.exp(-9*dt)
  }else{
   excursion=fabricDrag?(activity?DormLife.sample(activity,clock):null):explore(dt);
   if(!activity)route=reduced.matches?(toBed?duration:0):clamp(route+(toBed?dt*(quick?2.6:1):-dt),0,duration);
   if(route===duration||!toBed)quick=false
  }
  labels(excursion);
  actor=draw(ctx,scene,reduced.matches?1.63:clock,route,activity?true:toBed,reduced.matches,excursion,cozy);
  if(!reduced.matches||trip)schedule()
 }
 function open(){
  if(dialog.open)return;
  door.classList.remove('new-decor');load();cozy=DormCozy.create();DormCozy.read(cozy);fabricLabels();Garden.load(preview);update();
  until=performance.now()+6000+Math.random()*3000;
  if(late&&!manual){activity=null;pending='';route=duration;toBed=true;manual=false}
  else if(!manual&&route===duration)toBed=false;
  opening=idle=performance.now();previous=0;
  dialog.showModal();document.dispatchEvent(new Event('dorm-change'));dialog.scrollTop=0;labels();
  if(!ready){
   const sources=['spring-day.webp','spring-night.webp','dorm-furniture.webp','guide0.webp','garden.webp','oak.webp','stationery.webp','keepsakes.webp','bare-bed.webp'];
   ready=Promise.all(sources.map(async name=>{
    const img=new Image();img.src='assets/ink/'+name;await img.decode();return img
   })).then(images=>{
    draw=DormArt.prepare(images);
    for(const [j,el] of dialog.querySelectorAll('.room-piece canvas').entries())DormArt.icon(el,j);
    plate.querySelector('span').hidden=true;previous=0;schedule()
   }).catch(()=>{
    plate.querySelector('span').textContent='The room could not load. Close and reopen to retry.';ready=null
   })
  }
  schedule()
 }
 function setup(){
  load();
  door=document.createElement('button');door.type='button';door.id='visit-dorm';door.dataset.openDorm='';
  door.innerHTML=svg('room');door.title='Hodu’s dorm';door.setAttribute('aria-label','Hodu’s dorm');door.setAttribute('aria-haspopup','dialog');
  document.querySelector('.snack-holder').before(door);
  dialog=document.createElement('dialog');dialog.id='dorm';dialog.setAttribute('aria-labelledby','dorm-title');
  dialog.innerHTML='<header><div class="room-title"><h2 id="dorm-title">Hodu’s dorm</h2><span class="room-state" role="status"></span></div>'+
   '<div class="room-switch"><button class="room-auto" title="Let Hodu explore">'+svg('auto')+'Auto</button><button class="room-read">'+svg('book')+'Study</button><button class="room-sleep">'+svg('moon')+'Bedtime</button></div>'+
   '<button class="room-close" aria-label="Close dorm" autofocus>'+svg('close')+'</button></header>'+
   '<div class="room-view"><canvas width="1300" height="731" role="img"></canvas><span>Opening Hodu’s room…</span>'+
   '<button class="spot-water" aria-label="Water the tiger planter" title="Water the plant"></button><button class="spot-shelf" aria-label="Pick a book and read" title="Read a book"></button><button class="spot-rug" aria-label="Sit on the star rug" title="Take a rug break"></button>'+
   '<button class="spot-desk" aria-label="Study at the desk"></button><button class="spot-bed" aria-label="Curl up in bed"></button><button class="spot-blind" aria-label="Lower the window blind"></button><button class="spot-blanket" aria-label="Fold back the blanket"></button></div><div class="cozy-hint">Pull the star to adjust the blind · Drag the blanket to tuck Hodu in</div>'+
   '<section class="room-decor" aria-label="Furniture and decorations"><div class="room-bar"><b>Decorate</b><span class="room-count"></span><button class="room-demo"></button><span class="room-message" role="status"></span><button class="plant-hint" aria-live="polite" title="Water the plant"></button></div>'+
   '<div class="room-grid">'+gifts.map((name,i)=>'<button class="room-piece" data-piece-id="'+i+'"><i></i><canvas aria-hidden="true" width="240" height="212"></canvas><b>'+name+'</b><small></small></button>').join('')+'</div></section>';
  document.body.append(dialog);plate=dialog.querySelector('.room-view');room=plate.querySelector('canvas');if(innerWidth<681){room.width=900;room.height=506}ctx=room.getContext('2d',{alpha:false});
  ctx.fillStyle='#fbefd9';ctx.fillRect(0,0,room.width,room.height);
  toast=dialog.querySelector('.room-message');
  dialog.querySelector('.room-close').onclick=()=>dialog.close();
  dialog.querySelectorAll('.room-piece').forEach((b,i)=>b.onclick=()=>{
   if(i>=completed())return;
   const was=hidden.includes(i);hidden=was?hidden.filter(v=>v!==i):hidden.concat(i);
   update();toast.textContent=gifts[i]+(was?' added.':' put away.');
   try{if(!pulseSetRaw(storage,JSON.stringify(hidden)))throw Error('storage unavailable')}catch{toast.textContent='Room changed for this visit.'}
   schedule()
  });
  dialog.querySelector('.room-demo').onclick=()=>{
   preview=!preview;if(!preview){cozy=DormCozy.create();DormCozy.read(cozy);fabricLabels()}Garden.load(preview);update();until=performance.now()+4000;
   if(activity?.kind==='water')activity.recall=true;
   schedule()
  };
  dragSetup();
  dialog.querySelector('.spot-water').onclick=dialog.querySelector('.plant-hint').onclick=()=>request('water');
  dialog.querySelector('.spot-shelf').onclick=()=>request('book');
  dialog.querySelector('.spot-rug').onclick=()=>request(scene[3]?'book':'rug');
  dialog.querySelector('.room-auto').onclick=()=>{
   if(grasp)return;trip=null;quick=false;auto=true;manual=toBed=false;idle=performance.now();
   if(!activity||reduced.matches)request(choose());
   labels();schedule()
  };
  for(const el of dialog.querySelectorAll('.room-read,.spot-desk'))el.onclick=()=>setMode(false);
  for(const el of dialog.querySelectorAll('.room-sleep,.spot-bed'))el.onclick=()=>setMode(true);
  document.addEventListener('click',e=>{if(e.target.closest('[data-open-dorm]'))open()});
  document.addEventListener('hodu-sleep',()=>{late=true});
  document.addEventListener('hodu-wake',()=>{setTimeout(()=>{late=false},2900)});
  for(const name of ['pointermove','pointerdown','keydown','wheel','input']){
   document.addEventListener(name,e=>{
    idle=performance.now();
    if(dialog.open&&!manual&&!grasp&&!fabricDrag&&!e.target.closest?.('.spot-blind,.spot-blanket')&&toBed&&performance.now()-opening>3400)setMode(false,false)
   },{passive:true,capture:true})
  }
  dialog.addEventListener('keydown',e=>{if(e.key!=='Escape')e.stopPropagation()});
  const url=new URL(location.href);
  if(url.searchParams.get('room')==='hodu')requestAnimationFrame(()=>{preview=url.searchParams.get('preview')==='all';door.focus({preventScroll:true});open()});
  dialog.addEventListener('close',()=>{
   cancelAnimationFrame(frame);frame=0;document.dispatchEvent(new Event('dorm-change'));
   grasp=null;fabricDrag=null;trip=null;quick=false;actor=null;plate.classList.remove('holding','over-cub','fabric-holding');delete plate.dataset.drop;
   route=toBed?duration:0;activity=null;pending='';preview=false;
   const current=new URL(location.href);
   if(current.searchParams.get('room')==='hodu'){
    current.searchParams.delete('room');if(current.searchParams.get('preview')==='all')current.searchParams.delete('preview');history.replaceState(history.state,'',current)
   }
  });
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()});
  document.addEventListener('visibilitychange',()=>{previous=0;schedule()});
  reduced.addEventListener('change',()=>{
   auto=!reduced.matches;activity=null;pending='';until=performance.now()+7000;previous=0;schedule()
  });
  setInterval(()=>{if(dialog.open&&reduced.matches&&auto&&!toBed&&performance.now()-idle>=60000)setMode(true,false)},1000)
 }
 return {setup,reward}
})();
