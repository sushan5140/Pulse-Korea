'use strict';
const HoduWalk=(()=>{
 let pats,checkSpace=false;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const {round,min,max,abs,sin,cos,PI,hypot,random}=Math;
 const clamp=x=>max(0,min(1,x)), smooth=x=>(x=clamp(x),x*x*(3-2*x));
 const pulse=x=>sin(PI*clamp(x))**2;
 const pick=items=>items[Math.floor(random()*items.length)];
 const now=()=>performance.now();
 let host,button,canvas,box,copy,pause,roam,paint,preview,blink=0,epoch=0,next=0,hold=0,frame=0,last=0;
 let W,H,size,spot,path,arrived=0,cueAt=-9999,quiet=false,focused=false,menu=false;
 let pageKey=null,rounds=0,tip=0,spoken=-20000,tipTimer,manual=false,scrollEnd=0,typing;
 let triedIntro=false;
 let point={x:0,y:0},mouse={x:0,y:0},glance=0,focusY=0,prev=0;
 const inkling=()=>!!document.querySelector('dialog[open],#sidebar.open');
 // Dropped positions are relative to the usable viewport, so a resize retains
 // the student's choice. Automatic destinations use the two outer margins.
 const SLEEP_AFTER=60000, EASE_IN=3200, linger=60000;
 let grasp=null,drop=null,lastInput=0,sleep=0,awakeAt=-5000,ignoreClick=false,hovering=false;
 let grabTimer,drift=1,hibernate=false,pendulum=0,velocity=0,dragLift=0;
 const limit=(x,l,r)=>max(l,min(x,r));
 function bounded(x,y){
  return {x:limit(x,0,W-size),y:limit(y,0,H-size)}
 }
 function pin(p){
  return {left:p.x+size*.5<W*.5,ratio:clamp(p.y/max(1,H-size)),u:clamp(p.x/max(1,W-size))}
 }
 function clearDrop(p){
  // Use actual lines, so the empty part of a heading is still a valid perch.
  const buttons=obstacles(),words=[];
  for(const el of document.querySelectorAll('.shell :is(h1,h2,h3,h4,p,li,small,.trail span,.subject,.diff4,.metric,.hodu-words,.aside-tip)')){
   const b=el.getBoundingClientRect();if(!b.width||b.bottom<0||b.top>H)continue;
   const r=document.createRange();r.selectNodeContents(el);
   words.push(...r.getClientRects())
  }
  const footprint=q=>({left:q.x+size*.05,right:q.x+size*.95,top:q.y+size*.05,bottom:q.y+size*.95});
  const empty=q=>!hits(footprint(q),buttons,2),legible=q=>!hits(footprint(q),words,3);
  let fallback=empty(p)?p:null;
  if(fallback&&legible(p))return p;
  for(let radius=8;radius<max(W,H);radius+=8){
   for(let j=0;j<32;j++){
    const a=j*PI/16;
    const q=bounded(p.x+radius*cos(a),p.y+radius*sin(a));
    if(!empty(q))continue;
    fallback??=q;
    if(legible(q))return q
   }
   if(fallback&&radius>max(size*3,190))break
  }
  return fallback||p
 }
 function cancelRoute(){
  if(!path)return;
  path=null;spot=pin(point);drift=1;arrived=0;host.classList.remove('running')
 }
 function activity(){
  const t=now();
  if(sleep>.01||hibernate){
   if(!awakeAt||t-awakeAt>1200){awakeAt=t;next=max(next,t+19000);blink=t+2000}
   if(hibernate)document.dispatchEvent(new Event('hodu-wake'));host.classList.remove('asleep');hibernate=false;last=0;schedule()
  }
  lastInput=t
 }
 function pickup(){
  if(!grasp||grasp.lifted)return;
  pats.cancel();grasp.lifted=true;grasp.time=now();
  ignoreClick=true;hideWords();host.classList.add('carried');
  triedIntro=true;
  velocity=0;pendulum=0;drop=null;arrived=0;schedule()
 }
 function putDown(p,t){
  const q=clearDrop(bounded(p.x,p.y));
  spot=pin(q);next=t+linger;arrived=0;cueAt=-9999;triedIntro=true;spoken=-20000;
  const walkOff=hypot(p.x-q.x,p.y-q.y)>size*.36;
  drop={from:p,to:walkOff?p:q,t,lift:dragLift,swing:pendulum,ms:245,walkOff};
  if(motion.matches){setSpot(q);drop=null}
  host.classList.remove('carried');last=0;activity();schedule()
 }
 function release(e){
  if(!grasp||(e&&e.pointerId!==grasp.id))return;
  clearTimeout(grabTimer);
  const held=grasp;grasp=null;
  if(held.rubbing){ignoreClick=true;next=now()+15000}
  if(held.lifted){
   if(e?.type==='pointerup')setSpot(bounded(held.start.x+e.clientX-held.x,held.start.y+e.clientY-held.y));
   putDown(point,now())
  }
  if(button.hasPointerCapture(held.id))button.releasePointerCapture(held.id)
 }
 function snackPause(on){
  if(on){
   cancelRoute();hideWords();pats.cancel();activity();arrived=0;triedIntro=true;
   if(drop){spot=pin(point);drop=null}
  }else{checkSpace=true;next=max(next,now()+8000)}
  schedule()
 }
 function hands(){
  button.addEventListener('pointerdown',e=>{
   if(Snacks.busy()||grasp||e.button!==0||!e.isPrimary)return;
   ignoreClick=false;cancelRoute();drop=null;next=max(next,now()+5500);
   const crown=e.pointerType==='touch'&&pats.onHead(e);
   if(crown)pats.sample(e);
   grasp={crown,id:e.pointerId,x:e.clientX,y:e.clientY,start:point,px:e.clientX,at:now(),force:0,lifted:false};
   button.setPointerCapture(e.pointerId);
   grabTimer=setTimeout(pickup,210)
  });
  button.addEventListener('pointermove',e=>{
   if(!grasp){
    if(!Snacks.busy()&&!e.buttons&&!drop&&!motion.matches)pats.sample(e);
    return
   }
   if(grasp.id!==e.pointerId)return;
   const dx=e.clientX-grasp.x,dy=e.clientY-grasp.y;
   if(grasp.crown&&!grasp.lifted){
    if(!grasp.rubbing&&abs(dx)>6&&abs(dy)<abs(dx)*.7&&abs(dx)<size*.48){
     clearTimeout(grabTimer);grasp.rubbing=true;ignoreClick=true
    }
    if(grasp.rubbing&&hypot(dx,dy)<size*.76){pats.sample(e);return}
    grasp.rubbing=false
   }
   if(!grasp.lifted&&hypot(dx,dy)>(e.pointerType==='touch'?7:4))pickup();
   if(!grasp.lifted)return;
   const t=now(),dt=max(6,t-grasp.at);
   grasp.force=limit((e.clientX-grasp.px)/dt,-1,1);
   grasp.px=e.clientX;grasp.at=t;
   setSpot(bounded(grasp.start.x+dx,grasp.start.y+dy));schedule()
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,release);
  button.addEventListener('contextmenu',e=>e.preventDefault());
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovering=true});
  button.addEventListener('pointerleave',()=>{hovering=false});
  button.addEventListener('keydown',e=>{
   const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(!d)return;
   e.preventDefault();hideWords();cancelRoute();
   const stride=e.shiftKey?64:24;
   const p=position(spot);
   putDown(bounded(p.x+d[0]*stride,p.y+d[1]*stride),now())
  });
  addEventListener('blur',()=>{release();hovering=false});
  for(const name of ['pointermove','pointerdown','keydown','wheel','input','scroll','touchstart'])
   document.addEventListener(name,activity,{passive:true,capture:true})
 }
 function carryPose(t,pose,dt){
  if(grasp?.lifted){
   const age=t-grasp.time;
   // A damped swing trails the pointer, even when the hand stops abruptly.
   const force=grasp.force*Math.exp(-max(0,t-grasp.at)/100);
   velocity+=(force*145-144*pendulum-16*velocity)*dt;
   pendulum=limit(pendulum+velocity*dt,-1.15,1.15);
   dragLift=smooth(age/165);
   pose.carry=dragLift;pose.wiggle=age/1000;pose.swing=pendulum;
   pose.look=.74*pendulum;pose.up=.8;pose.wave=pose.talk=pose.turn=0;
  }else if(drop){
   const u=clamp((t-drop.t)/drop.ms),f=smooth(u),age=t-drop.t-drop.ms;
   setSpot({x:drop.from.x+(drop.to.x-drop.from.x)*f,y:drop.from.y+(drop.to.y-drop.from.y)*f});
   dragLift=drop.lift*(1-u*u);
   pose.carry=drop.lift*(1-f);pose.swing=drop.swing*(1-f);
   pose.landing=pulse(age/240)-.38*pulse((age-210)/230)+.1*pulse((age-430)/180);
   pose.lean+=.55*pulse((age-210)/470);pose.blink=max(pose.blink,pulse((age+20)/190));
   pose.wave=pose.talk=0;
   if(age>470){
    const walkOff=drop.walkOff;drop=null;pendulum=0;dragLift=0;
    if(walkOff)walkTo(spot,t,true)
   }
  }else dragLift=0;
  const y=min(point.y,size*.115*dragLift);
  button.style.transform=y&&!motion.matches?'translateY('+(-y).toFixed(2)+'px)':''
 }
 function sleepPose(t,pose,dt){
  const idle=t-lastInput;
  const allowed=!grasp&&!drop&&!path&&idle>SLEEP_AFTER-EASE_IN;
  const goal=allowed?smooth((idle-SLEEP_AFTER+EASE_IN)/EASE_IN):0;
  sleep=goal>sleep?goal:max(goal,sleep-dt*2.25);
  if(allowed&&!hibernate&&sleep>.82){
   hibernate=true;document.dispatchEvent(new Event('hodu-sleep'));last=0;hideWords();host.classList.add('asleep')
  }
  if(sleep>0){
   pose.nap=sleep;pose.look*=1-sleep;pose.up*=1-sleep;
   pose.turn*=1-sleep;pose.lean*=1-sleep;pose.blink=max(pose.blink,smooth(sleep*1.7));
   pose.wave=pose.talk=0
  }
  const nod=(idle-SLEEP_AFTER+10500)/1000;
  pose.drowse=allowed||(!path&&!manual&&!grasp&&!drop)?pulse(nod/2.6)+.65*pulse((nod-3.3)/2.9):0;
  pose.blink=max(pose.blink,.88*pose.drowse);
  if(!grasp&&!drop&&t-awakeAt<1400){
   pose.lean+=pulse((t-awakeAt-180)/950)*.8;
   pose.blink=max(pose.blink,pulse((t-awakeAt-610)/200))
  }
 }
 function readPreference(){try{return pulseGuardRaw('pulse_hodu_stay',v=>v==='yes'||v==='no')==='yes'}catch{return false}}
 function hideWords(){
  clearTimeout(tipTimer);box.hidden=true;button.setAttribute('aria-expanded','false');manual=false
 }
 function elsewhere(ms=4500){
  if(!host)return;
  release();hideWords();hold=now()+ms;checkSpace=true
 }
 function newPage(){
  if(!host||pageKey===location.hash)return;
  pageKey=location.hash;tip=0;hideWords();hold=now()+1150;triedIntro=false;
  if(state.page==='home'&&!rounds)hold=now()+6000;
  if(!path)next=max(next,now()+3800);
  requestAnimationFrame(()=>{checkSpace=true;schedule()})
 }
 function controls(){
  pause.hidden=motion.matches;roam.hidden=motion.matches||quiet;pause.textContent=quiet?'Let me roam':'Stay here';
  button.setAttribute('aria-expanded',String(!box.hidden))
 }
 function setSpot(p){
  point=p;host.style.transform='translate3d('+p.x.toFixed(2)+'px,'+p.y.toFixed(2)+'px,0)';
  host.classList.toggle('at-left',p.x+size*.5<W/2);
  host.classList.toggle('high',p.y<H*.5)
 }
 function layout(){
  const w=document.documentElement.clientWidth,h=innerHeight;
  if(W===w&&H===h){checkSpace=true;return}
  release();drop=null;cancelRoute();
  const before=W&&pin(point),oldWidth=W;
  W=w;H=h;
  const margin=document.querySelector('.shell').getBoundingClientRect().left;
  size=round(min(106,max(W<681?54:62,margin*1.025)));
  host.style.setProperty('--cub',size+'px');
  if(!spot)spot={left:false,ratio:.91};
  path=null;host.classList.remove('running');
  if(before){
   const x=oldWidth===W?point.x:before.u*(W-size);
   setSpot(bounded(x,point.y));
   if(spot.u!==undefined)spot=pin(point);
   else spot.ratio=clamp(point.y/max(1,H-size))
  }else setSpot(position(spot));
  checkSpace=true;if(!box.hidden)align()
 }
 function position(s){
  if(s.u!==undefined)return bounded(s.u*(W-size),s.ratio*(H-size));
  const inset=0;
  return {x:s.left?inset:W-size-inset,y:max(9,min(H-size-12,s.ratio*(H-size)))}
 }
 function obstacles(text=false){
  const sel='a,button,input,textarea,summary,select,[tabindex="0"],[role="slider"],label'+(text?',h1,h2,h3,h4,p,li,.subject,.diff4,.metric,.cub,table,figure,.small4,.hodu-words,.r6-body,.r8-body':'');
  return Array.from(document.querySelectorAll('.shell '+sel.split(',').join(',.shell '))).filter(el=>!el.closest('#sidebar:not(.open)')).map(el=>el.getBoundingClientRect()).filter(b=>b.width&&b.height&&b.bottom>0&&b.top<H)
 }
 function hits(rect,list,margin=2){
  return list.some(b=>b.right+margin>rect.left&&b.left-margin<rect.right&&b.bottom+margin>rect.top&&b.top-margin<rect.bottom)
 }
 function vacant(p,list){
  return !hits({left:p.x+size*.10,right:p.x+size*.92,top:p.y+.09*size,bottom:p.y+.95*size},list,4)
 }
 function safe(s,boxes){
  const p=position(s);
  if(vacant(p,boxes))return s;
  for(let k=1;k<20;k++)for(const sign of [-1,1]){
   const ratio=s.ratio+sign*k*.045;
   if(ratio<.02||ratio>.99)continue;
   const r={left:s.left,ratio};if(vacant(position(r),boxes))return r
  }
  return null
 }
 function bounds(){
  const x=point.x+size*.5<W/2?point.x+size+6:point.x-box.offsetWidth-6;
  const y=point.y<H*.5?point.y+size*.12:point.y+size*.88-box.offsetHeight;
  return {left:x,right:x+box.offsetWidth,top:y,bottom:y+box.offsetHeight}
 }
 function align(){
  const r=bounds(),h=box.offsetHeight;
  const shift=max(8-r.left,min(0,W-8-r.right));
  box.style.setProperty('--shift',shift+'px');
  box.classList.toggle('stacked',abs(shift)>5);
  if(abs(shift)>5){
   const above=point.y>H*.5;
   box.style.setProperty('--anchor',limit(point.x+size*.5-r.left-shift-8,16,box.offsetWidth-30)+'px');
   box.style.setProperty('--offset',(above?point.y-12-r.bottom:point.y+size+12-r.top)+'px');
   return
  }
  let offset=max(9-r.top,min(0,H-9-r.bottom));
  if(manual){
   const fields=Array.from(document.querySelectorAll('textarea,input,select,.choices4,.start,.note-prompt,.aside-tip')).map(el=>el.getBoundingClientRect()).filter(b=>b.width&&b.bottom>0&&b.top<H&&b.left<r.right&&b.right>r.left);
   const options=[offset,...fields.flatMap(b=>[b.top-10-r.bottom,b.bottom+10-r.top])];
   const possible=options.filter(d=>r.top+d>=8&&r.bottom+d<=H-8&&!hits({top:r.top+d,bottom:r.bottom+d,left:r.left,right:r.right},fields));
   if(possible.length)offset=possible.sort((a,b)=>abs(a)-abs(b))[0]
  }
  box.style.setProperty('--offset',offset+'px');
  box.style.setProperty('--tail',max(13,min(h-29,point.y+size*.48-r.top-offset-8))+'px')
 }
 function speak(user=false){
  if(!host||document.hidden||inkling()||path||grasp?.lifted)return;
  if(!user&&(document.querySelector('.aside-tip')?.getBoundingClientRect().bottom>0||manual||quiet||motion.matches||now()<hold||H<450))return;
  const lines=HoduTalk.bank();
  if(!tip&&document.querySelector('.aside-tip')?.textContent===lines[0])tip++;
  copy.textContent=lines[tip%lines.length];manual=user;
  box.classList.toggle('asked',user);
  box.hidden=false;controls();align();
  if(!user&&hits(bounds(),obstacles(true),6)){hideWords();return}
  tip++;spoken=cueAt=now();clearTimeout(tipTimer);
  if(!user)tipTimer=setTimeout(hideWords,7800)
 }
 // Short trips stay on one rail. To cross, walk around the outside corners.
 // Each leg begins and ends with both feet at rest.
 function travel(t,invited=false){
  const boxes=obstacles(W<1100);
  // A short, side-on promenade and a look back before returning to the edge.
  // Keep the same screen position as the start of each subsequent leg.
  if(invited||rounds%3===0){
   const dir=point.x<W/2?1:-1;
   const reach=min(size*(2.05+random()*.8),W*.34);
   const turn=bounded(point.x+reach*dir,point.y);
   const curb=point.y>H/2?H-size-6:6;
   const edge=bounded(point.x,curb);
   const lane=abs(curb-point.y)<size*1.35;
   if(lane||invited){
    const stops=lane?[edge,{x:turn.x,y:edge.y},edge]:[turn];
    walkTo(pin(point),t,false,stops);return
   }
  }
  const across=rounds%5===4;
  const dir=spot.ratio>.67?-1:spot.ratio<.33?1:pick([-1,1]);
  const ratio=limit(spot.ratio+dir*size*(1.8+1.55*random())/max(1,H-size),.07,.94);
  let dest=safe({left:across?!spot.left:spot.left,ratio:across?(spot.ratio>.5 ? .91 : .09):ratio},boxes);
  if(!dest||hypot(position(dest).x-point.x,position(dest).y-point.y)<size*1.35){
   dest=safe({left:spot.left,ratio:spot.ratio>.5 ? .22 : .81},boxes)
  }
  if(!dest&&W<1100)dest=safe({left:!spot.left,ratio:spot.ratio>.5 ? .14 : .92},obstacles());
  if(!dest){next=t+9000;return}
  walkTo(dest,t,false)
 }
 function walkTo(dest,t,adjust,stops=[]){
  const end=position(dest),points=[point,...stops];
  if(!stops.length&&hypot(end.x-point.x,end.y-point.y)<2)return;
  if(motion.matches){spot=dest;setSpot(end);return}
  if(!stops.length&&!adjust&&dest.left!==spot.left){
   const top=spot.ratio<.5;
   const y=top?9:H-size-9;
   if(abs(point.y-y)>size*.5)points.push({x:point.x,y});
   if(abs(end.y-y)>size*.5)points.push({x:end.x,y});
  }
  points.push(end);
  const legs=[];let duration=0;
  for(let j=1;j<points.length;j++){
   const a=points[j-1],b=points[j],dx=b.x-a.x,dy=b.y-a.y,d=hypot(dx,dy);
   if(d<2)continue;
   const vertical=abs(dy)>abs(dx);
   const steps=max(1,round(d/(size*(vertical ? .64 : .60))));
   const stride=min(vertical?54:88,d*430/(4*steps*size*.82));
   const ms=steps*(vertical?865:820)*(1+random()*.08)+325;
   legs.push({a,b,dx,dy,steps,ms,vertical,stride,delay:duration});
   duration+=ms+220
  }
  if(!legs.length){next=t+5500;return}
  hideWords();host.classList.add('running');
  drift=1;path={legs,dest,adjust,clock:0,previous:t,duration:duration+520};
  if(!adjust)rounds++;schedule()
 }
 function walk(t,pose){
  const delta=limit(t-path.previous,0,65);path.previous=t;
  const want=hovering&&!path.adjust&&t-lastInput<950?0:1;
  drift+=(want-drift)*(1-Math.exp(-delta/(hovering?55:200)));
  const elapsed=path.clock+=drift*delta;
  if(elapsed>=path.duration){
   spot=path.dest;path=null;arrived=t;
   host.classList.remove('running');
   next=max(next,t+24000+random()*9600);return
  }
  const u=elapsed-(path.adjust?185:460);
  const leg=path.legs.find(l=>u<l.delay+l.ms+220)||path.legs.at(-1);
  const {a,dx,dy,steps,ms,vertical,stride,delay}=leg;
  const k=clamp((u-delay)/ms),ramp=min(.3,435/ms);
  // Integrate a trapezoidal speed curve, so the stride and speed share one clock.
  const distance=k<ramp?k*k/(2*ramp):k>1-ramp?1-ramp-(1-k)**2/(2*ramp):k-ramp/2;
  const f=distance/(1-ramp),cycle=f*steps,arc=sin(cycle*PI)**2;
  const pace=smooth(k/ramp)*smooth((1-k)/ramp)*drift,aim=smooth(elapsed/340);
  const dir=vertical?(a.x<W/2?1:-1):Math.sign(dx);
  const turnIn=smooth((u-delay+95)/240),turnOut=1-smooth((u-delay-ms+145)/240);
  const bow=vertical?dir*min(size*.32,abs(dy)*.24)*sin(f*PI)**2:0;
  const x=a.x+dx*f+bow;
  const y=a.y+dy*f-(vertical?0:arc*size*.018);
  setSpot({x,y});
  pose.phase=cycle*2*PI;pose.stride=stride;pose.pace=pace;pose.turn=dir*(vertical ? .51 : .99)*aim*turnIn*turnOut;
  pose.climb=vertical?1:0;pose.look=dir*.66*aim*turnIn*turnOut;pose.up=vertical?Math.sign(dy)*.94*aim*turnIn*turnOut:0;
  pose.lean=dir*(.28*pace-.38*pulse(elapsed/420));
  pose.crouch=pulse((elapsed-110)/350)*.52+(vertical ? .15 : 0)*cos(cycle*2*PI)*pace;
  pose.wave=0;pose.talk=0
 }
 function refreshIdle(){
  if(!host||Snacks.busy()||path||manual||grasp||drop||pats.active(now())){checkSpace=true;return}
  checkSpace=false;
  if(spot.u===undefined&&vacant(point,obstacles(W<1100)))return;
  const p=clearDrop(bounded(point.x,point.y));
  if(hypot(point.x-p.x,point.y-p.y)<2)return;
  // Only move as far as the nearest gap. Never switch edges on a reflow.
  walkTo(pin(p),now(),true)
 }
 function tick(t){
  frame=0;
  if(document.hidden)return;
  const active=!motion.matches,dt=limit(t-prev,0,42)/1000;
  const resting=!grasp&&(menu||document.documentElement.clientWidth<280);
  const pat=pats.pose(t),loved=pats.active(t);
  host.classList.toggle('loved',loved);
  if(resting||!paint){
   if(!host.classList.contains('resting')){hideWords();host.classList.add('resting')}
   if(path){cancelRoute();next=t+21000}
   schedule(220);return
  }
  if(host.classList.contains('resting')){
   host.classList.remove('resting');refreshIdle();cueAt=t;
   if(next<t+2500)next=t+6500
  }
  if(path&&(!active||quiet&&!path.adjust))cancelRoute();
  if(checkSpace&&!Snacks.busy()&&!path&&!manual&&!grasp&&!drop&&!loved&&t>scrollEnd)refreshIdle();
  const occupied=Snacks.busy()||loved||t<hold||focused||manual||grasp||drop||quiet||button.matches(':focus-visible')||hovering||t-lastInput>SLEEP_AFTER-14000||sleep>.001;
  if(active&&!path&&!occupied&&!triedIntro&&t>hold+1300){
   triedIntro=true;
   if(t-spoken>22000&&next>t+7900)speak()
  }
  if(active&&!path&&t>=next&&!occupied&&t>scrollEnd)travel(t);
  if(!path&&arrived&&t-arrived>500){
   arrived=0;refreshIdle();if(!occupied&&t-spoken>22000)speak()
  }
  const focus=(mouse.x-point.x-size*.5),height=mouse.y-point.y-size*.36,mag=hypot(focus,height,100);
  const nudge=1-Math.exp(-min(100,t-prev)/138);prev=t;
  glance+=((mouse.x?focus/mag:spot.left ? .54 : -.54)-glance)*nudge;
  focusY+=((mouse.y?height/mag:0)-focusY)*nudge;
  if(t-blink>195)blink=t+2450+random()*3900;
  const dialog=t-spoken,age=t-cueAt;
  const pose={time:t/1000,look:glance,up:focusY,blink:pulse((t-blink)/195),wave:pulse(age/1130),
   talk:dialog<1900?abs(sin(dialog*.017)*cos(dialog*.004)):0,
   crouch:arrived?pulse((t-arrived)/360)*.45:0,lean:glance*.15,turn:glance*.14};
  if(path&&!path.adjust&&t-lastInput>SLEEP_AFTER-11500){
   cancelRoute();next=t+24000;refreshIdle()
  }
  if(path)walk(t,pose);
  sleepPose(t,pose,dt);carryPose(t,pose,dt);
  if(loved){
   pose.pat=pat;pose.blink=max(pose.blink,pat.love);
   pose.wave=pose.talk=0;pose.look*=1-pat.love;pose.up*=1-pat.love
  }
  pose.food=Snacks.pose(button,t);
  if(active||last!==-1){
   paint(active?pose:{time:0,look:0,nap:hibernate?1:0,blink:hibernate?1:0});last=active?t:-1
  }
  schedule(pose.food||loved||grasp||drop||path?0:!active?260:hibernate?64:age<1200||dialog<2100||t>=blink||sleep>0?0:42)
 }
 let timer;
 function schedule(ms=0){
  clearTimeout(timer);if(frame||document.hidden)return;
  if(ms)timer=setTimeout(()=>schedule(),ms);else frame=requestAnimationFrame(tick)
 }

 function init(){
  host=document.createElement('div');host.id='hodu-walk';host.className='resting';
  host.innerHTML='<button class="little-hodu" type="button" aria-expanded="false" aria-label="Ask Hodu for a business tip" aria-controls="hodu-says" aria-description="Rub my head to pet me. Drag me or use arrow keys to move me. Tap for a tip."><canvas width="352" height="352" aria-hidden="true"></canvas><span aria-hidden="true">•••</span><i class="snooze" aria-hidden="true"><b>z</b><b>z</b><b>Z</b></i></button>'+
   '<div id="hodu-says" hidden><div class="talk-heading"><b>✦ Hodu</b><button type="button" class="hush" aria-label="Close Hodu’s tip">×</button></div><p aria-live="polite"></p><div class="tip-buttons"><button type="button" class="another">Another tip</button><button type="button" class="go-walk">Go explore</button><button type="button" class="pause"></button></div></div>';
  document.body.appendChild(host);button=host.querySelector('button');canvas=host.querySelector('canvas');
  box=host.querySelector('#hodu-says');copy=box.querySelector('p');pause=box.querySelector('.pause');
  roam=box.querySelector('.go-walk');
  roam.onclick=()=>{
   button.focus({preventScroll:true});hideWords();drop=null;
   if(!motion.matches&&!quiet&&!path){pats.cancel();travel(now(),true)}
  };
  quiet=readPreference();layout();controls();menu=inkling();
  preview=new Image();
  preview.onload=()=>{paint=hoduStride(canvas,preview);schedule()};
  preview.src='assets/ink/guide0.webp';
  pats=hoduPats(button,true,()=>{
   cancelRoute();hideWords();next=max(next,now()+13000);arrived=0;triedIntro=true;schedule()
  });
  epoch=lastInput=now();hold=epoch+2100;next=epoch+19500+random()*3600;hands();
  button.onclick=e=>{
   if(Snacks.busy())return;
   if(ignoreClick&&e.detail){ignoreClick=false;return}
   cancelRoute();if(manual)hideWords();else speak(true)
  };
  box.querySelector('.another').onclick=()=>speak(true);
  box.querySelector('.hush').onclick=()=>{hideWords();button.focus({preventScroll:true})};
  pause.onclick=()=>{
   quiet=!quiet;try{pulseSetRaw('pulse_hodu_stay',quiet?'yes':'no')}catch{}
   controls();next=now()+2500;last=0;schedule()
  };
  const watch=new MutationObserver(()=>{menu=inkling();if(menu)elsewhere(600);schedule()});
  for(const el of document.querySelectorAll('dialog,#sidebar'))watch.observe(el,{attributes:true,attributeFilter:['open','class']});
  let scrollTimer;
  document.addEventListener('scroll',()=>{
   scrollEnd=now()+900;
   if(!box.hidden)hideWords();
   clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{checkSpace=true;schedule()},210)
  },{passive:true});
  addEventListener('pulse-grid-resize',()=>{checkSpace=true;schedule()});
  addEventListener('resize',()=>{hideWords();layout();refreshIdle();schedule()});
  new ResizeObserver(()=>{
   if(W!==document.documentElement.clientWidth){layout();schedule()}
  }).observe(document.documentElement);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)release();else{layout();next=max(next,now()+19000);schedule()}});
  document.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouse={x:e.clientX,y:e.clientY}},{passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){if(host.contains(document.activeElement))button.focus({preventScroll:true});hideWords()}});
  document.addEventListener('pointerdown',e=>{
   if(!host.contains(e.target))hideWords();
   if(e.target.closest('.hodu,.hint4,.choices4,.paper4,.counsel,[data-retry]'))elsewhere(6300)
  },true);
  document.addEventListener('focusin',e=>{
   focused=e.target.matches('textarea,input:not([type="checkbox"]):not([type="radio"]),[contenteditable="true"],select');
   if(!host.contains(e.target)&&manual)hideWords();
   if(focused)elsewhere(1700)
  });
  document.addEventListener('focusout',()=>{focused=false});
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.matches('[data-choice],[data-retry],.hodu'))elsewhere(8600);
   if(b.matches('[data-pin],[data-action$="-save"],[data-action="save"]'))elsewhere(2650)
  });
  window.addEventListener('hodu-outfit',()=>{last=0;schedule()});
  motion.addEventListener('change',()=>{controls();hideWords();next=now()+13000;last=0;schedule()});
  document.addEventListener('toggle',e=>{if(e.target.matches('.hint4'))elsewhere(4900)},true)
 }
 function onNote(field,saved){
  const status=field.closest('.paper4')?.querySelector('.ink-status');
  if(!status)return;
  clearTimeout(typing);
  if(!saved){status.textContent='This visit only';return}
  status.textContent='✦ Hodu · I’m writing along!';
  typing=setTimeout(()=>{status.textContent='Saved in this browser'},1800)
 }
 return {init,newPage,onNote,snackPause}
})();
