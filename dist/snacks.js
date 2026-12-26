'use strict';
const Snacks=(()=>{
 const {sin,cos,min,max,PI}=Math;
 const names=['Fish-shaped bread','Yakgwa','Strawberry rice cake'];
 const key=r=>'pulse_hodu_treat_v1_'+r.key;
 const session=new Map();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const selector='.little-hodu,.front .hodu,#main .cub';
 const get=r=>{
  if(session.has(r.key))return session.get(r.key);
  try{return pulseGuardRaw(key(r),raw=>raw==='ready'||raw==='fed')}catch{return null}
 };
 function save(r,value){
  try{if(!pulseSetRaw(key(r),value))throw Error('storage unavailable');session.delete(r.key)}
  catch{session.set(r.key,value)}
 }
 function earn(r){
  if(get(r))return false;
  save(r,'ready');return true
 }
 const bag=()=>briefs4.filter(r=>get(r)==='ready');
 const kind=r=>briefs4.indexOf(r)%3;
 let opener,panel,status,drag,meal,overlay,paint,ready=false,blockClick=null;
 const tiger=new Image();
 const limit=t=>min(1,max(0,t));
 const ease=x=>(x=limit(x),x*x*(3-2*x));
 const pulse=x=>sin(PI*limit(x))**2;
 // Bake the three miniature pastries once. All sizes share the same artwork
 // and the same bite contours, including the piece in Hodu's paws.
 const sprites=new Map();
 function bake(i,n){
  const c=document.createElement('canvas');c.width=c.height=256;
  const g=c.getContext('2d');g.scale(2.56,2.56);g.lineJoin=g.lineCap='round';
  function oval(x,y,w,h=w,a=0){const p=new Path2D();p.ellipse(x,y,w,h,a,0,PI*2);return p}
  function path(d,fill,edge,width=2){
   const p=typeof d==='string'?new Path2D(d):d;
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke(p)}
  }
  function color(...colors){
   const s=g.createLinearGradient(39,12,60,89);colors.forEach((v,j)=>s.addColorStop(j/(colors.length-1),v));return s
  }
  if(i===0){
   g.translate(50,50);g.rotate(-.18);g.translate(-50,-50);
   const fish='M72 38Q80 26 94 29Q99 32 92 47Q101 62 95 67Q88 71 74 61Q68 75 51 76Q35 87 29 75Q11 73 4 56Q0 35 23 25Q34 11 56 19L60 26Q68 29 72 38Z';
   g.save();g.translate(0,4);path(fish,'#ae4d19','#983c15',3);g.restore();
   path(fish,color('#ffec8a','#ffb737','#e57a1c'),'#ac4919',3);
   path('M39 27Q54 49 36 71M74 41L88 35M75 50L88 55M48 31Q51 40 57 35M58 39Q61 49 67 43M56 56Q60 65 66 59M46 48Q49 58 56 51M44 62Q48 71 54 65',null,'#c45a1b',3);
   path('M10 45Q14 33 30 30M44 31Q55 48 44 59M79 43L89 39',null,'#ffe785',3);
   path(oval(24,44,5.1),'#672b13');path(oval(23,42,1.75),'#fffbd7');
   path('M11 54Q16 61 21 55',null,'#842e12',2.6);path(oval(29,54,5,3),'#ff8451')
  }else if(i===1){
   for(const layer of [5,0]){
    g.save();g.translate(50,50+layer);
    const petal=new Path2D();
    for(let j=0;j<8;j++){
     const a=j*PI/4;
     petal.arc(27*cos(a),27*sin(a),16,a-1.85,a+1.85)
    }
    petal.closePath();
    const syrup=g.createRadialGradient(-10,-18,4,0,0,47);
    syrup.addColorStop(0,'#ffcd61');syrup.addColorStop(.7,'#e58022');syrup.addColorStop(1,'#b54513');
    path(petal,layer?'#933710':syrup,'#8c310d',2.5);
    if(!layer){
     for(let j=0;j<8;j++){
      g.rotate(PI/4);
      path('M-5 12Q0 22 -10 31M5 14Q3 21 8 29',null,'#ac420e',3);
      path('M-4 36Q2 40 7 35M0 19L-2 25',null,'#ffda72',2.5)
     }
     path(oval(0,0,12),'#cc5a12','#95360e');
     for(let j=0;j<3;j++){g.rotate(2*PI/3);path(oval(0,-5,2.8,5),'#fff1ad')}
    }
    g.restore()
   }
  }else{
   path('M7 63C7 20 89 10 93 62C97 102 2 101 7 63Z',color('#fff7eb','#fff0ec','#f39fad'),'#ce6873',3);
   path('M18 55Q22 43 35 41',null,'#fff',6);
   path('M32 29C30 15 48 4 58 11Q82 25 63 40Q34 48 32 29Z',color('#ff7572','#e5224b'),'#bf2140',2.5);
   path('M36 20Q23 16 28 11Q33 9 43 14Q48 0 54 13Q72 4 62 18Q50 24 36 20Z','#66b868','#287647');
   for(const [x,y] of [[40,26],[48,34],[53,25],[63,30]])path(oval(x,y,1.6,2.6),'#ffed9b');
   path('M71 50Q83 63 75 72',null,'#ffd3cd',5);
   for(const x of [36,61])path(oval(x,63,3.2,4),'#703a3c');
   path('M44 67Q49 73 54 67',null,'#803a44',2)
  }
  g.setTransform(2.56,0,0,2.56,0,0);
  g.globalCompositeOperation='destination-out';
  if(n>=1)for(const [x,y,r] of [[29,22,19],[51,16,20],[14,30,14]])path(oval(x,y,r),'black');
  if(n>=2)for(const [x,y,r] of [[70,15,35],[35,28,29],[6,34,28]])path(oval(x,y,r),'black');
  return c
 }
 function art(i,n=0){
  const id=3*i+n;
  if(!sprites.has(id))sprites.set(id,bake(i,n));
  return sprites.get(id)
 }
 function icon(i){
  const c=document.createElement('canvas');c.width=c.height=168;c.setAttribute('aria-hidden','true');
  c.getContext('2d').drawImage(art(i),0,0,168,168);return c
 }
 const bites=[890,1690,2460];
 function pose(target,t){
  if(!meal||meal.target!==target)return null;
  const age=max(0,t-meal.start);
  if(age>=3600)return null;
  const n=bites.filter(at=>age>=at).length;
  const at=bites.findLast(b=>age>=b);
  const lift=bites.reduce((sum,b)=>sum+pulse((age-b+400)/720),0);
  const chew=at===undefined?0:pulse((age-at)/310)+.66*pulse((age-at-310)/295);
  const close=at===undefined?0:ease((age-at)/95)*(1-ease((age-at-425)/190));
  const hold=ease(age/350)*(1-ease((age-2520)/570));
  const bliss=ease((age-2440)/230)*(1-ease((age-3170)/380));
  const size=(1-.14*n)*ease((age+65)/280);
  return {kind:meal.i,n,hold,age,size,chew,lift,joy:max(bliss,close),bliss,crumb:at===undefined?-1:(age-at)/500}
 }
 function draw(g,f,x,y,width){
  const w=width*f.size;
  if(f.n<3){
   g.save();g.translate(x,y);g.rotate(sin(f.age*.008)*.09-.1);
   g.drawImage(art(f.kind,f.n),-w/2,-w/2,w,w);g.restore()
  }
  if(f.crumb<0||f.crumb>1)return;
  const k=f.crumb;
  g.save();g.globalAlpha=1-k;
  for(let j=0;j<6;j++){
   const a=(j%2?1:-1)*(.2+k*(.2+j*.071)),b=-.26-k*(.55+j*.08)+1.26*k*k;
   g.fillStyle=f.kind===2?'#ff8398':j%3?'#eba026':'#ffdb75';
   g.beginPath();g.arc(x+width*a,y+width*b,width*(.035+.009*(j%3)),0,2*PI);g.fill()
  }
  g.restore()
 }
 function announce(s){status.textContent=s}
 function show(open){
  panel.hidden=!open;opener.setAttribute('aria-expanded',String(open));
  if(open)refresh()
 }
 function makeButton(r,count=1){
  const b=document.createElement('button'),i=kind(r);
  b.type='button';b.className='treat';b.dataset.treat=r.key;
  b.setAttribute('aria-label','Feed Hodu '+names[i]+(count>1?', '+count+' left':''));
  b.append(icon(i));if(count>1)b.insertAdjacentHTML('beforeend','<b>'+count+'</b>');
  return b
 }
 function refresh(fresh){
  const treats=bag(),count=treats.length;
  opener.querySelector('b').textContent=count||'';
  opener.setAttribute('aria-label','Hodu’s snack box, '+count+' snack'+(count===1?'':'s'));
  const items=panel.querySelector('.pastries');
  items.replaceChildren();
  for(let i=0;i<3;i++){
   const list=treats.filter(r=>kind(r)===i);
   if(!list.length)continue;
   const b=makeButton(list[0],list.length);
   const name=document.createElement('span');name.textContent=names[i];b.append(name);items.append(b)
  }
  panel.querySelector('p').textContent=count?'Drag a snack to Hodu or tap it to feed him.':
   briefs4.every(r=>get(r)==='fed')?'All six snacks shared. Thanks for studying with me!':'Finish a case to earn a snack for Hodu. Each case earns one.';
  panel.querySelector('a').hidden=!!count||briefs4.every(r=>get(r)==='fed');
  const row=document.querySelector('.case-snack');
  if(row){
   const r=briefs4.find(r=>r.key===row.dataset.reward);
   const held=get(r)==='ready';
   row.classList.toggle('shared',!held);
   row.replaceChildren();
   const msg=document.createElement('div');
   if(held){
    row.append(makeButton(r));
    msg.innerHTML='<strong>'+names[kind(r)]+' for Hodu</strong><span>Drag it to Hodu or tap to feed him.</span>';
    if(fresh===r)announce('You earned a snack for Hodu. '+names[kind(r)]+'.')
   }else{
    msg.innerHTML='<strong>Snack shared with Hodu</strong><span>Thanks for studying with me!</span>';
    row.insertAdjacentHTML('afterbegin','<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18C8 16 1 12 1 6.8C1 1 8 0 10 5C12 0 19 1 19 6.8C19 12 12 16 10 18Z" fill="#ef5773"/></svg>')
   }
   row.append(msg)
  }
 }
 const targets=()=>[...document.querySelectorAll(selector)].filter(b=>{
  const r=b.getBoundingClientRect();
  return r.width>0&&r.top+r.height*.6>0&&r.top+r.height*.4<innerHeight&&r.left<innerWidth&&r.right>0&&
   !b.closest('.resting,[hidden],details:not([open])')&&getComputedStyle(b).visibility==='visible'
 });
 function targetAt(x,y){
  return targets().reverse().find(b=>{
   const r=b.getBoundingClientRect(),m=min(22,r.width*.21);
   return x>=r.left-m&&x<=r.right+m&&y>=r.top-m&&y<=r.bottom+m
  })
 }
 function closest(){
  const list=targets();
  return list.find(t=>t.closest('.counsel,.front'))||list.find(t=>t.matches('.little-hodu'))||list[0]
 }
 function stopMeal(){
  if(!meal)return;
  const t=meal.target;
  t.classList.remove('feasting');overlay?.remove();overlay=paint=null;
  meal=null;HoduWalk.snackPause(false)
 }
 function feed(r,target){
  if(!target||!ready||meal||get(r)!=='ready'){
   announce('Give Hodu a moment. Your snack is still in the box.');return
  }
  const fromBox=!panel.hidden;
  show(false);HoduWalk.snackPause(true);
  meal={target,i:kind(r),start:performance.now()};
  target.classList.add('feasting');
  if(!reduced.matches&&(target.matches('.cub')||target.matches('.hodu:not(.live)'))){
   overlay=document.createElement('canvas');overlay.width=overlay.height=430;overlay.className='meal-pose';
   overlay.setAttribute('aria-hidden','true');target.append(overlay);paint=hoduStride(overlay,tiger)
  }
  save(r,'fed');refresh();
  if(fromBox)opener.focus({preventScroll:true});
  const left=bag().length;
  announce('Hodu is enjoying the '+names[meal.i].toLowerCase()+'. '+left+' snack'+(left===1?'':'s')+' left.');
  const current=meal;
  const frame=t=>{
   if(meal!==current)return;
   const food=pose(target,t);
   if(!food||!target.isConnected){stopMeal();return}
   if(food.bliss>.7&&!current.happy){
    current.happy=true;
    const heart=document.createElement('i');heart.className='hodu-heart snack-love';heart.setAttribute('aria-hidden','true');
    heart.innerHTML='<svg viewBox="0 0 24 24"><path fill="#ff5377" stroke="white" stroke-width="1.4" d="M12 21C10 18 1 13 1 7.6C1 1 9 -1 12 5C15 -1 23 1 23 7.6C23 13 14 19 12 21Z"/></svg>';
    target.append(heart);heart.addEventListener('animationend',()=>heart.remove(),{once:true});
    setTimeout(()=>heart.remove(),1500)
   }
   if(paint)paint({time:t/1000,food});
   requestAnimationFrame(frame)
  };
  if(reduced.matches)setTimeout(()=>{if(current===meal)stopMeal()},950);
  else requestAnimationFrame(frame)
 }
 function byButton(b){return briefs4.find(r=>r.key===b.dataset.treat)}
 function finishDrag(e,cancel=false){
  if(!drag||(e&&e.pointerId!==drag.id))return;
  const d=drag;drag=null;
  if(d.b.hasPointerCapture(d.id))d.b.releasePointerCapture(d.id);
  if(!d.ghost)return;
  d.ghost.remove();d.b.classList.remove('lifting');d.target?.classList.remove('expecting');
  document.body.classList.remove('sharing');
  HoduWalk.snackPause(false);
  blockClick=d.b;setTimeout(()=>{if(blockClick===d.b)blockClick=null},450);
  const target=!cancel&&e&&targetAt(e.clientX,e.clientY);
  if(target)feed(byButton(d.b),target);
  else announce('Snack saved. Drag it to Hodu or tap it to feed him.')
 }
 function setup(){
  tiger.onload=()=>{ready=true};tiger.src='assets/ink/guide0.webp';
  for(const r of briefs4)if(done4(r))earn(r);
  const holder=document.createElement('div');holder.className='snack-holder';
  holder.innerHTML='<button id="snack-box" type="button" aria-expanded="false" aria-controls="snack-menu" title="Hodu’s snack box"><b></b></button>'+
   '<section id="snack-menu" aria-label="Hodu’s snack box" hidden><div class="snack-title">Hodu’s snack box<button type="button" aria-label="Close snack box">×</button></div><p></p><div class="pastries"></div><a href="#practice">Browse cases</a></section>';
  document.querySelector('#command').before(holder);
  opener=holder.firstElementChild;opener.prepend(icon(0));panel=holder.lastElementChild;
  status=document.createElement('div');status.className='snack-status';status.setAttribute('role','status');document.body.append(status);
  opener.onclick=()=>show(panel.hidden);
  panel.querySelector('button').onclick=()=>{show(false);opener.focus()};
  panel.querySelector('a').onclick=()=>show(false);
  refresh();
  document.addEventListener('pointerdown',e=>{
   if(!holder.contains(e.target))show(false);
   const b=e.target.closest('.treat');
   if(!b||!e.isPrimary||e.button!==0||drag||meal)return;
   blockClick=null;
   drag={b,x:e.clientX,y:e.clientY,id:e.pointerId};
   b.setPointerCapture(e.pointerId)
  });
  document.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const d=drag;
   if(!d.ghost){
    if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;
    d.ghost=icon(kind(byButton(d.b)));d.ghost.className='snack-ghost';document.body.append(d.ghost);
    d.b.classList.add('lifting');document.body.classList.add('sharing');
    HoduWalk.snackPause(true)
   }
   d.ghost.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0) translate(-50%,-50%) rotate(-10deg)';
   const target=targetAt(e.clientX,e.clientY);
   if(target!==d.target){d.target?.classList.remove('expecting');target?.classList.add('expecting');d.target=target}
  });
  document.addEventListener('pointerup',e=>finishDrag(e));
  for(const type of ['pointercancel','lostpointercapture'])document.addEventListener(type,e=>finishDrag(e,true));
  window.addEventListener('blur',()=>finishDrag(null,true));
  document.addEventListener('click',e=>{
   const b=e.target.closest('.treat');
   if(!b)return;
   e.stopImmediatePropagation();e.preventDefault();
   if(b===blockClick&&e.detail){blockClick=null;return}
   feed(byButton(b),closest())
  },true);
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){finishDrag(null,true);if(!panel.hidden){show(false);opener.focus()}}
  });
  window.addEventListener('storage',e=>{if(e.key?.startsWith('pulse_hodu_treat_v1_')){finishDrag(null,true);refresh()}});
  window.addEventListener('hashchange',()=>{finishDrag(null,true);show(false)})
 }
 return {setup,earn,refresh,pose,draw,completed:r=>['ready','fed'].includes(get(r)),busy:()=>!!meal||!!drag?.ghost}
})();
