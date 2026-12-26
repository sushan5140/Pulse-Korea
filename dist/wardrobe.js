'use strict';
const Wardrobe=(()=>{
 const pieces=[
  ['specs','Round glasses','eyes'],['bag','Star backpack','bag'],
  ['varsity','Varsity jacket','jacket'],['suit','Business suit','jacket'],
  ['beret','Cherry beret','hat'],['cap','Graduation cap','hat']
 ];
 const {sin,cos,PI,min,max}=Math;
 let fitting=false;
 const available=()=>briefs4.filter(r=>done4(r)||Snacks.completed(r)).length;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const storage='pulse_hodu_wardrobe_v1';
 let worn={},stage={},preview=-1,dialog,opener,canvas,model,anim,greeting=0,saved=true;
 // Match the underlying knit at the joints so it never flashes blue between poses.
 const threads=new WeakMap();
 function yarn(source,look=worn){
  if(!look.jacket)return source;
  let variants=threads.get(source);
  if(!variants){variants={};threads.set(source,variants)}
  if(variants[look.jacket])return variants[look.jacket];
  const c=document.createElement('canvas');c.width=source.naturalWidth||source.width;c.height=source.naturalHeight||source.height;
  const ctx=c.getContext('2d');ctx.drawImage(source,0,0);
  const pixels=ctx.getImageData(0,0,c.width,c.height),a=pixels.data;
  const suit=look.jacket==='suit';
  for(let i=0;i<a.length;i+=4){
   const blue=a[i+2],green=a[i+1],red=a[i];
   const mix=min(1,(blue-max(green,red)-3)/16);
   if(mix<=0)continue;
   const v=.34*blue+.49*green+.17*red;
   a[i]+=mix*((suit?.39:.16)*v-red);
   a[i+1]+=mix*((suit?.48:.83)*v-green);
   a[i+2]+=mix*((suit?.76:.64)*v-blue)
  }
  ctx.putImageData(pixels,0,0);variants[look.jacket]=c;return c
 }
 // The glasses are registered to the eye pair. All other wearable coordinates
 // use a 96-unit eye separation, including the large seated homepage portrait.
 const cuts={
  cap:[0,159,11,935,424],specs:[0,190,456,874,287],
  beret:[0,145,752,719,460],fringe:[0,910,732,195,513],
  bag:[1,84,0,933,1085],strap:[1,1066,8,308,1073],
  suit:[2,25,40,1203,579],varsity:[2,25,641,1203,605]
 };
 const library={};
 function loadSheet(name,index){
  const img=new Image();img.src='assets/ink/hodu-'+name+'.webp';
  return img.decode().then(()=>{
   for(const [key,[i,x,y,w,h]] of Object.entries(cuts)){
    if(index!==i)continue;
    const layer=document.createElement('canvas');
    layer.width=w;layer.height=h;
    const g=layer.getContext('2d');
    if(key==='fringe'){g.beginPath();g.moveTo(0,24);g.lineTo(64,0);g.lineTo(w,0);g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.clip()}
    g.drawImage(img,x,y,w,h,0,0,w,h);
    library[key]=layer
   }
   if(index===2){
    // Separate the left sleeve along its seam, with its wrist as origin.
    for(const [id,y,edge] of [
     ['suit',0,'M0 0H241C329 25 376 312 278 374Q258 460 147 480L0 487Z'],
     ['varsity',607,'M0 0H224C335 49 352 282 284 315Q265 433 146 495L0 499Z']
    ]){
     const sleeve=document.createElement('canvas');sleeve.width=340;sleeve.height=505;
     const g=sleeve.getContext('2d');
     g.translate(170,425);g.rotate(-.45);g.translate(-116,-433);
     g.clip(new Path2D(edge));g.drawImage(img,0,-y);
     library[id+'Cuff']=sleeve
    }
   }
   return true
  }).catch(()=>false)
 }
 let loading;
 function ready(){
  return loading??=Promise.all(['details','satchel','tailoring'].map(loadSheet)).then(result=>{
   if(result.includes(false))loading=null;
   return result.every(Boolean)
  })
 }
 function wear(g,id,x,y,w,h,depth=0){
  const item=library[id];if(!item)return;
  if(!depth){g.drawImage(item,x,y,w,h);return}
  const m=g.getTransform(),unit=Math.hypot(m.a,m.b)*depth;
  g.save();g.shadowColor='rgba(48,23,13,.42)';g.shadowBlur=unit*1.5;g.shadowOffsetY=unit;
  g.shadowOffsetX=unit*.35;g.drawImage(item,x,y,w,h);g.restore()
 }
 function glasses(g,light=0){
  // Pale reflections move across the lenses while the eyes blink beneath.
  for(const x of [-48,48]){
   g.save();g.translate(x,0);g.beginPath();g.arc(0,0,33,0,2*PI);g.clip();
   const shine=g.createLinearGradient(-19+light,-29,9+light,29);
   shine.addColorStop(0,'#ebf9ff47');shine.addColorStop(.11,'#ffffff60');
   shine.addColorStop(.15,'#ebfbff29');shine.addColorStop(.43,'#b9dcff00');
   shine.addColorStop(1,'#ffe1a60f');g.fillStyle=shine;g.fillRect(-34,-34,68,68);g.restore()
  }
  wear(g,'specs',-112,-37,224,74,3)
 }
 function back(g,look,x,y,scale,angle=0,side=0){
  if(!look.bag)return;
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
  g.translate(-99-16*side,4);g.rotate(-.13);
  wear(g,'bag',-59,-78,121,143);g.restore()
 }
 function jacket(g,look,x,y,sx,sy,angle=0,front=0,portrait=false){
  if(!look.jacket&&!look.bag)return;
  g.save();g.translate(x,y);g.rotate(angle);g.scale(sx,sy);
  g.translate(front*23,0);g.scale(1-.14*Math.abs(front),1);
  if(look.jacket){
   g.save();
   if(portrait){
    // The hero has its own folded arms. Tuck the hem behind the knees and book.
    g.clip(new Path2D('M-114 -75H114V20Q109 53 81 49Q45 42 37 70H-35Q-49 43 -86 48Q-114 42 -114 20Z'));
    wear(g,look.jacket,-114,-52,224,121)
   }else{
    wear(g,look.jacket,-114,-64,228,133)
   }
   g.restore()
  }
  if(look.bag){
   for(const side of [-1,1]){
    g.save();g.scale(side,1);g.rotate(portrait?-.06:-.13);
    wear(g,'strap',portrait?61:47,portrait?-44:-51,22,portrait?71:72,2.1);
    g.restore()
   }
  }
  g.restore()
 }
 function cuff(g,look,sign,x,y,w,h,angle=0){
  const id=look.jacket+'Cuff';
  if(!library[id])return false;
  g.save();g.translate(x,y);g.rotate(angle);g.scale(-sign,1);
  wear(g,id,-w*.5,-h*.84,w,h);g.restore();return true
 }
 function hat(g,style,beat){
  if(style==='cap'){
   // The tassel hangs opposite his ear star. Give the fringe its own hinge.
   g.save();g.scale(-1,1);
   wear(g,'cap',-119,-58,238,105,4);
   g.save();g.translate(101,-6);g.rotate(-beat);
   wear(g,'fringe',-12,-4,24,72,1.6);g.restore();g.restore()
  }else wear(g,'beret',-91,-66,182,114,3.5)
 }
 function head(g,look,eyes,beat=0,baked=false){
  if(!look.eyes&&!look.hat)return;
  const [[x,y],[u,v]]=eyes,zoom=Math.hypot(u-x,v-y)/96;
  g.save();g.translate((x+u)/2,(y+v)/2);g.rotate(Math.atan2(v-y,u-x));g.scale(zoom,zoom);
  if(look.eyes&&!baked)glasses(g,beat*16);
  if(look.hat){
   g.translate(look.hat==='cap'?-8:-14,-131);
   g.rotate(look.hat==='cap'?.14:-.018);hat(g,look.hat,beat)
  }
  g.restore()
 }
 function paintIcon(canvas,id){
  const g=canvas.getContext('2d');g.save();g.clearRect(0,0,256,232);g.translate(128,116);
  if(id==='cap'){g.scale(.92,.92);g.translate(0,-4);hat(g,id,-.04)}
  else {
   const [, , ,w,h]=cuts[id],s=min(228/w,192/h);
   wear(g,id,-w*s/2,-h*s/2,w*s,h*s,3)
  }
  g.restore()
 }
 const hanger='<svg width="26" height="26" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.8 7.5a3.2 3.2 0 1 1 5.1 2.6Q14 11.2 14 13L3 20q-2.1 2 1 2h20q3.1 0 1-2L14 13"/></svg>';
 const lock='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.5" y="7" width="11" height="8" rx="2"/><path d="M5 7V4a3 3 0 0 1 6 0v3"/></svg>';
 const tick='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 8l3.3 3.4L13 4.5"/></svg>';
 function restore(){
  let data={};try{data=JSON.parse(pulseGuardRaw(storage,raw=>{const x=JSON.parse(raw);return pulseObj(x)&&Object.entries(x).every(([slot,id])=>pieces.some(p=>p[0]===id&&p[2]===slot))}))||{}}catch{}
  const count=available();worn={};
  pieces.slice(0,count).forEach(([id,,slot])=>{if(data[slot]===id)worn[slot]=id})
 }
 function look(){
  if(preview<0)return stage;
  const [id,,slot]=pieces[preview];return {...stage,[slot]:id}
 }
 function draw(t){
  if(!dialog.open||!model)return;
  const time=motion.matches?0:t/1000;
  const hello=motion.matches?0:Math.min(1,(t-greeting)/1000);
  const wave=hello>0&&hello<1?sin(PI*hello)**2:0;
  model({outfit:look(),time,look:sin(time*1.7)*.33,turn:sin(time*1.6)*.22,blink:motion.matches?0:max(0,cos(time*2.2))**180,wave});
  if(!motion.matches)anim=requestAnimationFrame(draw)
 }
 function update(){
  const count=available(),show=look(),locked=preview!==-1;
  dialog.querySelector('.wd-count').textContent=count+' of 6 unlocked';
  dialog.querySelector('.wd-top p').textContent=fitting?'Try on all six pieces, including the ones you’re still earning.':count===6?'Mix and match. Tap a piece again to take it off.':'Mix and match. Tap a locked piece to preview it.';
  dialog.querySelectorAll('[data-piece]').forEach((b,i)=>{
   const [id,name,slot]=pieces[i],on=show[slot]===id,open=fitting||i<count;
   b.classList.toggle('wd-locked',!open);
   b.setAttribute('aria-pressed',String(on));
   b.setAttribute('aria-label',open?name:'Preview '+name+' · Unlock after '+(i+1)+(i?' cases':' case'));
   b.querySelector('i').innerHTML=open?(on?tick:''):lock;
   b.querySelector('small').textContent=!open?(i+1)+(i?' cases':' case'):on?'On Hodu':'Try on'
  });
  const note=dialog.querySelector('.wd-note');
  note.textContent=fitting?'Try any combination. Your saved outfit stays the same.':locked?'Preview only · Finish '+(preview+1-count)+' more case'+(preview===count?'':'s')+' to wear this.':
   !count?'Finish your first case to unlock the glasses.':count===6?'All six pieces are yours!':'One more case unlocks the '+pieces[count][1].toLowerCase()+'.';
  dialog.querySelector('.wd-save').textContent=fitting||locked?'End preview':'Save outfit';
  dialog.querySelector('.wd-reset').disabled=!locked&&!Object.keys(stage).length;
  dialog.querySelector('.wd-caption').textContent=fitting?'Outfit preview':locked?pieces[preview][1]+' preview':Object.keys(stage).length?'Ready for class!':'Classic Hodu';
  canvas.setAttribute('aria-label','Hodu wearing '+(pieces.filter(([id,,slot])=>show[slot]===id).map(a=>a[1]).join(', ')||'his blue sweater'));
  cancelAnimationFrame(anim);greeting=performance.now();draw(greeting)
 }
 function open(sample=false){
  if(dialog.open)return;
  if(!loading)dress();
  fitting=sample;
  stage=sample?{hat:'cap',eyes:'specs',bag:'bag',jacket:'suit'}:{...worn};
  preview=-1;dialog.showModal();dialog.scrollTop=0;update()
 }
 function commit(){
  if(fitting){fitting=false;stage={...worn};preview=-1;update();return}
  if(preview!==-1){preview=-1;update();return}
  worn={...stage};
  try{saved=pulseSetRaw(storage,JSON.stringify(worn))}catch{saved=false}
  dialog.close();redress();
  toast(saved?'Outfit saved':'Outfit changed for this visit')
 }
 function redress(){
  window.dispatchEvent(new Event('hodu-outfit'))
 }
 function reward(fresh=false){
  const slot=document.querySelector('.case-outfit');if(!slot)return;
  const n=available();
  if(!n)return;
  const next=pieces[n];
  const text=fresh?pieces[n-1][1]+' unlocked':next?'Next up · '+next[1].toLowerCase():'All six pieces unlocked';
  slot.innerHTML='<button type="button" data-open-closet>'+hanger+'<span>'+text+'</span><b>Dress Hodu</b></button>';
  slot.classList.toggle('new-piece',fresh);
  if(fresh)opener.classList.add('wd-new')
 }
 function dress(){return ready().then(ok=>{
   dialog.querySelectorAll('[data-piece]').forEach((b,i)=>paintIcon(b.querySelector('canvas'),pieces[i][0]));
   if(dialog.open)update();
   if(Object.keys(worn).length)redress();
   if(!ok&&dialog.open)dialog.querySelector('.wd-note').textContent='Some pieces couldn’t load. Reopen to retry.'
  })}
 function setup(){
  restore();
  opener=document.createElement('button');opener.id='dress-hodu';opener.type='button';
  opener.setAttribute('aria-label','Hodu’s wardrobe');opener.title='Hodu’s wardrobe';opener.innerHTML=hanger;
  opener.setAttribute('aria-haspopup','dialog');opener.dataset.openCloset='';
  document.querySelector('#command').before(opener);
  dialog=document.createElement('dialog');dialog.id='wardrobe';dialog.setAttribute('aria-labelledby','wd-title');
  dialog.innerHTML='<header class="wd-top"><div><h2 id="wd-title">Hodu’s wardrobe</h2><p>Mix and match. Tap a locked piece to preview it.</p></div><button class="wd-close" aria-label="Close wardrobe" autofocus>×</button></header>'+
   '<div class="wd-main"><div class="wd-stage"><svg aria-hidden="true" viewBox="0 0 260 270"><path fill="#1753fd" d="M34 79Q36 94 47 95Q36 96 34 111Q32 96 21 95Q32 94 34 79Z"/><path fill="#ffb523" d="M213 35Q215 52 229 54Q215 56 213 73Q211 56 197 54Q211 52 213 35Z"/><path fill="#6e98f5" d="M219 171Q220 182 229 183Q220 184 219 195Q217 184 209 183Q217 182 219 171Z"/></svg>'+
   '<canvas width="540" height="540" role="img"></canvas><strong class="wd-caption"></strong></div>'+
   '<div class="wd-grid">'+pieces.map(([id,name],i)=>'<button type="button" data-piece="'+i+'"><i></i><canvas width="256" height="232" aria-hidden="true"></canvas><span>'+name+'</span><small></small></button>').join('')+
   '</div></div><div class="wd-progress"><b class="wd-count"></b><span class="wd-note" role="status"></span></div>'+
   '<footer><button class="wd-reset">Original look</button><button class="wd-save">Save outfit</button></footer>';
  document.body.append(dialog);
  canvas=dialog.querySelector('.wd-stage canvas');
  dialog.querySelectorAll('[data-piece]').forEach((b,i)=>{
   const [id,,slot]=pieces[i];
   b.onclick=()=>{
    if(!fitting&&i>=available())preview=preview===i?-1:i;
    else{
     preview=-1;
     if(stage[slot]===id)delete stage[slot];else stage[slot]=id
    }
    update()
   }
  });
  if(Object.keys(worn).length)dress();
  const photo=new Image();
  photo.onload=()=>{model=hoduStride(canvas,photo);if(dialog.open)update()};
  photo.src='assets/ink/guide0.webp';
  document.addEventListener('click',e=>{
   if(e.target.closest('[data-open-closet]')){opener.classList.remove('wd-new');open()}
  });
  dialog.querySelector('.wd-close').onclick=()=>dialog.close();
  dialog.querySelector('.wd-save').onclick=commit;
  dialog.querySelector('.wd-reset').onclick=()=>{stage={};preview=-1;update()};
  dialog.onclose=()=>{fitting=false;cancelAnimationFrame(anim)};
  const url=new URL(location.href);
  if(url.searchParams.get('wardrobe')==='graduation'&&!url.searchParams.has('room')){
   url.searchParams.delete('wardrobe');history.replaceState(history.state,'',url);
   requestAnimationFrame(()=>{opener.focus({preventScroll:true});open(true)})
  }
  dialog.addEventListener('keydown',e=>{if(e.key!=='Escape')e.stopPropagation()});
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()});
  window.addEventListener('storage',e=>{
   if(e.key===storage){restore();if(!loading)dress();redress()}
  });
  motion.addEventListener('change',()=>{if(dialog.open)update()})
 }
 return {setup,reward,head,jacket,back,yarn,cuff,ready,get outfit(){return worn}}
})();
