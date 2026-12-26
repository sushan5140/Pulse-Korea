'use strict';
const HoduReactions = (() => {
 const {sin,cos,PI,min,max,abs}=Math, S=430, pad=56, size=S+pad*2;
 const clamp=x=>max(0,min(x,1));
 function ease(x){x=clamp(x);return x*x*(3-2*x)}
 const bell=(t,len=1)=>sin(PI*clamp(t/len))**2;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const rigs=new Map(), actors=new Map();
 const faces=[
  {eyes:[[179,160],[273,136]],chin:'L315 218Q236 243 166 238L99 204L32 181'},
  {eyes:[[163,175],[248,155]],chin:'L312 219Q225 250 146 248L95 212L42 196'},
  {eyes:[],chin:'L312 212Q230 236 153 226L86 190L35 167'},
  {eyes:[[176,184],[271,161]],chin:'L306 230Q230 262 143 251L90 216L32 193'}
 ];
 function art(i,cls='',cue=''){
  return '<span aria-hidden="true" class="cub '+cls+'" data-cub="'+i+'" data-cue="'+cue+'"><img width="430" height="430" alt="" src="assets/ink/guide'+i+'.webp"><canvas width="'+size+'" height="'+size+'"></canvas></span>'
 }
 function oval(x,y,w,h){const p=new Path2D();p.ellipse(x,y,w,h,0,0,PI*2);return p}
 function layer(src,path,blur=1,paint){
  const c=document.createElement('canvas');c.width=c.height=S;
  const g=c.getContext('2d');
  if(path){
   g.filter='blur('+blur+'px)';g.fill(typeof path==='string'?new Path2D(path):path);
   g.filter='none';g.globalCompositeOperation='source-in';
  }
  g.drawImage(src,0,0,S,S);g.globalCompositeOperation='source-over';paint?.(g);
  return (ctx,x=0,y=0)=>ctx.drawImage(c,x,y)
 }
 function joint(g,x,y,dx,dy,angle,draw,depth=1){
  g.save();g.translate(x+dx,y+dy);g.rotate(angle);g.scale(depth,depth);g.translate(-x,-y);draw(g);g.restore()
 }
 // The original four portraits share a coordinate system. Recess the sockets
 // and sleeves under their movable parts, keeping the feet and book planted.
 function prepare(i,img){
  if(rigs.has(i))return rigs.get(i);
  img=Wardrobe.yarn(img);
  const {eyes,chin}=faces[i], [fx,fy]=[[202,119],[185,121],[180,102],[196,136]][i];
  const lining=layer(img,oval(fx,fy,15,15),1.4);
  const fur=(g,x,y,r=25)=>{
   g.save();g.translate(x,y);g.scale(r/15,r/15);lining(g,-fx,-fy);g.restore()
  };
  const sleeve=(g,x,y,w,h)=>{
   const [sx,sy]=[[170,262],[180,272],[201,240],[191,266]][i];
   g.save();g.clip(oval(x,y,w,h));
   for(let b=y-h;b<y+h;b+=14)for(let a=x-w;a<x+w;a+=18)
    g.drawImage(img,sx,sy,18,14,a,b,18,14);
   g.fillStyle='rgba(6,16,55,.2)';g.fillRect(x-w,y-h,2*w,2*h);g.restore()
  };
  const pupils=eyes.map(([x,y])=>layer(img,oval(x,y,21,21),1));
  const handPaths=[
   ['M65 214C69 186 113 178 130 215 C152 218 168 251 164 266 L124 290Q79 271 80 255Q58 239 65 214Z'],
   ['M88 210 C103 186 139 200 147 229 Q153 248 138 260 L142 267 Q167 260 166 294 L174 312 Q176 319 166 317L158 307 C148 330 109 326 113 292 Q113 275 130 269 L127 263 C97 263 74 230 88 210 Z'],
   [oval(159,243,30,29),oval(301,236,30,29)],
   ['M126 220L142 213L169 256L182 285L195 304L182 301L173 296Q149 325 126 299Q115 269 146 257Z']
  ][i];
  const hands=handPaths.map(p=>layer(img,p,1.2));
  const under=g=>{
   if(i===0){
    g.fillStyle='white';g.fillRect(44,184,85,74);g.fill(oval(82,257,23,17));
    sleeve(g,128,253,36,32);
   }
   if(i===1){
    g.fillStyle='white';g.fillRect(67,188,65,84);g.fillRect(131,211,19,54);
    sleeve(g,142,292,34,29);
   }
   if(i===2){
    sleeve(g,157,246,34,32);sleeve(g,301,239,33,31)
   }
   if(i===3){
    sleeve(g,152,278,38,29);
   }
  };
  const base=layer(img,null,0,g=>{
   g.fillStyle='white';g.fillRect(0,0,430,189);
   g.fill(new Path2D('M15 165H412V219H312L273 212L148 224L112 238H15Z'));
   if(i===2)g.fillRect(30,177,68,44);
   under(g);
  });
  const head=layer(img,'M18 0H398V187L350 194'+chin+'Z',1.4,g=>{
   eyes.forEach(([x,y])=>fur(g,x,y));
   if(i===2){
    g.fillStyle='white';g.fillRect(25,148,68,70);g.fillRect(353,126,54,91)
   }
   if(i===0){g.fillStyle='white';g.fillRect(55,188,43,19)}
   if(i===1){
    g.fillStyle='white';g.fillRect(56,196,46,44);
    fur(g,116,214,16);fur(g,128,224,19);fur(g,140,232,13)
   }
   if(i===3){fur(g,143,230,16);fur(g,156,242,13)}
  });
  const rig={base,head,eyes,pupils,hands};rigs.set(i,rig);return rig
 }
 function sparkle(g,x,y,r,color='#ffbd1a'){
  g.save();g.translate(x,y);g.scale(r,r);g.fillStyle=color;
  g.fill(new Path2D('M0 -1.32Q.14 -.14 1 0Q.14 .14 0 1.32Q-.14 .14 -1 0Q-.14 -.14 0 -1.32'));g.restore()
 }
 function cheer(g,t){
  const p=clamp(t/1.42);if(!p||p>=1)return;
  g.save();g.globalAlpha=1-ease((p-.6)/.4);
  for(let j=0;j<13;j++){
   const a=PI*(1.04+.92*j/12),d=142+(110+j%4*14)*(1-(1-p)**3);
   const x=215+cos(a)*d,y=192+sin(a)*d+135*p*p;
   const color=['#ffb909','#2263fa','#ff846b'][j%3];
   if(j%3===0)sparkle(g,x,y,18*ease(p*7),color);
   else{
    g.save();g.translate(x,y);g.rotate(j+p*8);g.fillStyle=color;g.fillRect(-5,-11,10,22*cos(j+p*7));g.restore()
   }
  }
  g.restore()
 }
 function render(a,now){
  const {ctx:g,i,rig:{head,base,hands,pupils,eyes},cue}=a;
  const t=(now-a.start)/1000,b=(now-a.blink)/1000;
  const shut=bell(b,.19),active=bell(t,1.2);
  const wave=cue==='wave',win=cue==='win',write=cue==='write',think=cue==='think',scan=cue==='scan'||cue==='glow',match=cue==='equal';
  const ink=write?ease(t/.095)*(1-ease((now-a.last-500)/250)):0;
  const cheerTime=win?max(0,t-.28):0,hop=win?bell(cheerTime,.52)+.52*bell(cheerTime-.54,.38):0;
  const lean=(think ? -.115 : scan||wave ? .085 : 0)*active+(win ? .08*hop : 0);
  const nod=(write?7*ink+2*sin(t*14)*ink:0)+(cue==='nod'||match?9*bell(t,.47):0)+7*bell(b,.31);
  // Project the gaze around the nose. The nearer eye moves slightly further.
  const yaw=a.x*.19+(scan ? .22*sin(2*PI*t)*active : 0),pitch=a.y*.11+ink*.09;
  g.setTransform(1,0,0,1,pad,pad);g.clearRect(-pad,-pad,size,size);
  g.save();g.translate(0,-36*hop);
  const outfit=Wardrobe.outfit;
  if(outfit.hat){g.translate(14,24);g.scale(.937,.937)}
  Wardrobe.back(g,outfit,198,282,1,.04*sin(t*3));
  g.save();
  if(outfit.bag){
   const edge=['M138 211L89 251Q99 294 138 293Q86 320 106 360','M140 218L98 271Q90 302 117 317Q90 329 102 365','M148 215Q78 255 127 302Q96 331 103 369','M137 231Q74 266 111 322Q95 342 110 367'][i];
   g.clip(new Path2D(edge+'L59 430H430V0H148Z'))
  }
  base(g);g.restore();
  Wardrobe.jacket(g,outfit,218,278,.89,i===3?.74:.92,0,0);
  joint(g,217,224,26*sin(yaw),26*sin(pitch)+nod,lean+.12*yaw,()=>{
   g.save();
   if(outfit.bag)g.clip(new Path2D('M0 0H430V400H157L159 246Q99 217 86 171H0Z'));
   head(g);g.restore();
   eyes.forEach(([x,y],j)=>{
    const z=65-(x-216)*sin(yaw),dx=z*sin(yaw)*.29,dy=z*sin(pitch)*.45;
    g.save();g.translate(x+dx,y+dy);g.rotate(-.22);
    if(shut>.84){
     g.lineWidth=5;g.lineCap='round';g.strokeStyle='#3b2522';g.beginPath();g.moveTo(-14,2);g.quadraticCurveTo(0,10,14,2);g.stroke()
    }else{
     g.scale(cos(yaw),1-shut);g.rotate(.22);pupils[j](g,-x,-y)
    }
    g.restore()
   });
   Wardrobe.head(g,outfit,eyes.length?eyes:[[174,148],[275,128]],-.12+.18*hop+.1*sin(t*3),i===1)
  });
  if(i===0){
   const w=wave?active:0;
   joint(g,137,283,0,-9*w,w*(.41*sin(t*15)-.12),hands[0],1+.06*w)
  }else if(i===1){
   const lift=(scan||think||match)?active:0;
   joint(g,142,297,6*lift,-10*lift,.34*lift+lift*.15*sin(8*t),()=>{
    hands[0](g);
    if(lift>.1)sparkle(g,100+t*28,225,19*lift,'white')
   },1+.12*lift);
   if(think){
    g.save();g.globalAlpha=active;g.fillStyle='#164fe4';g.font='bold 85px Manrope,sans-serif';g.translate(358,113-active*25);g.rotate(.23);g.fillText('?',0,0);g.restore()
   }
  }else if(i===2){
   const paws=match?active:hop;
   hands.forEach((hand,j)=>joint(g,j?298:159,264,(j?1:-1)*paws*9,-23*paws,(j?1:-1)*.14*paws,hand,1+.08*paws));
   g.save();g.lineCap='round';g.strokeStyle='#ffc728';g.lineWidth=8;
   for(const side of [-1,1])for(const k of [-1,0,1]){
    const x=222+side*(145+hop*11),y=176-10*side+k*14;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+side*(16+8*hop),y+k*10);g.stroke()
   }
   g.restore();
   if(hop)sparkle(g,242,292,27*hop,'white')
  }else{
   const dx=(sin(t*8)*10+sin(t*24)*3)*ink,dy=(abs(sin(t*16))*-8+4)*ink;
   joint(g,192,303,dx,dy,ink*.13*sin(t*16),hands[0]);
   if(ink>.1){
    g.save();g.globalAlpha=ink;g.lineWidth=7;g.lineCap='round';g.strokeStyle='#1958e9';
    g.beginPath();g.moveTo(15,272);g.lineTo(65+dx,272);g.moveTo(32,292);g.lineTo(71-dx,292);g.stroke();g.restore()
   }
   if(write)sparkle(g,338,240,25*bell((now-a.last-590)/1000,.55))
  }
  g.restore();
  if(win)cheer(g,cheerTime);
  if(match||cue==='glow'||wave){
   sparkle(g,362,110,30*bell(t,.73));sparkle(g,67,126,21*bell(t-.28,.75),'#3978ff')
  }
 }


 let raf=0,alarm=0;
 function wake(){
  if(raf||motion.matches||document.hidden)return;
  clearTimeout(alarm);raf=requestAnimationFrame(frame)
 }
 function frame(now){
  raf=0;if(motion.matches||document.hidden)return;
  let next=Infinity;
  actors.forEach((a,el)=>{
   if(!a.on||!a.rig||!el.isConnected)return;
   if(!a.start)a.start=a.last=now;
   if(!a.blink)a.blink=now+2100+Math.random()*2600;
   if(now-a.blink>360){a.blink=now+3000+Math.random()*3700;a.dirty=true}
   const moving=abs(a.x-a.tx)+abs(a.y-a.ty)>.009;
   const live=now<a.start+1750||now<a.last+1190||now>=a.blink||moving;
   if(live||a.dirty){
    a.x+=(a.tx-a.x)*.19;a.y+=(a.ty-a.y)*.19;
    render(a,now);el.classList.add('playing');a.dirty=live
   }
   next=min(next,live?0:a.blink-now)
  });
  if(next===0)wake();else if(isFinite(next))alarm=setTimeout(wake,next+2)
 }
 const view=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   const a=actors.get(target);if(!a)continue;
   a.on=isIntersecting;a.dirty=true;
   if(!isIntersecting){a.tx=a.ty=0;continue}
   if(target.closest('#palette')){a.cue='scan';a.start=0}
   const img=target.querySelector('img');
   const load=()=>{
    if(!actors.has(target)||motion.matches||!img.naturalWidth)return;
    a.rig=prepare(a.i,img);wake()
   };
   if(img.complete)load();else img.onload=load
  }
 },{threshold:0});
 function attach(el){
  if(motion.matches||actors.has(el))return;
  const i=Number(el.dataset.cub),ctx=el.querySelector('canvas').getContext('2d');
  if(!ctx)return;
  actors.set(el,{i,ctx,x:0,y:0,tx:0,ty:0,start:0,cue:el.dataset.cue||['wave','scan','win','write'][i]});
  view.observe(el)
 }
 function play(el,cue,tx){
  if(!el||motion.matches)return;
  attach(el);
  const a=actors.get(el);if(!a)return;
  const now=performance.now();
  if(cue!==a.cue||now-a.last>550||(cue==='scan'&&now-a.start>1250))a.start=now;
  if(tx!==undefined)a.tx=tx;
  a.last=now;a.cue=cue;a.dirty=true;wake()
 }
 function still(el){
  const img=el.querySelector('img');
  function display(){
   if(!motion.matches||!el.isConnected||!img.naturalWidth)return;
   const i=Number(el.dataset.cub),ctx=el.querySelector('canvas').getContext('2d');
   render({ctx,i,rig:prepare(i,img),cue:'rest',start:0,blink:0,x:0,y:0,last:0},3000);
   el.classList.add('dressed-still')
  }
  if(img.complete)display();else img.onload=display
 }
 function refresh(){
  for(const el of actors.keys()){
   if(!el.isConnected||motion.matches){
    el.classList.remove('playing');view.unobserve(el);actors.delete(el)
   }
  }
  document.querySelectorAll('.cub').forEach(el=>{
   if(motion.matches)still(el);
   else{el.classList.remove('dressed-still');attach(el)}
  });
 }
 function titleCub(){return document.querySelector('#main :is(.intro4,.v-masthead,.dossier-guide) .cub')}
 function writer(t){
  return t.closest('.paper4,.r6-note-inspector,#modalcontent')?.querySelector('.cub')
 }
 function activity(t){
  if(t.matches('textarea'))play(writer(t),'write');
  else if(t.id==='command-input')play(document.querySelector('.palette-head .cub'),'scan');
  else if(t.matches('#main input:not(#adjust4),#main select'))play(titleCub(),'scan')
 }
 function init(){
  window.addEventListener('hodu-outfit',()=>{
   rigs.clear();
   if(motion.matches)refresh();
   for(const [el,a] of actors){
    const img=el.querySelector('img');
    if(img?.naturalWidth){a.rig=prepare(a.i,img);a.dirty=true}
   }
   wake()
  });
  const palette=document.querySelector('.palette-head .search-icon');
  if(palette)palette.outerHTML=art(1,'finder');
  const observer=new MutationObserver(changes=>{
   if(changes.some(c=>[...c.addedNodes,...c.removedNodes].some(n=>n.nodeType===1&&(n.matches('.cub')||n.querySelector('.cub')))))refresh()
  });
  observer.observe(document.body,{childList:true,subtree:true});
  refresh();motion.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',wake);
  document.addEventListener('input',e=>activity(e.target),true);
  document.addEventListener('focusin',e=>{
   if(e.target.matches('textarea'))play(writer(e.target),'nod');
   if(e.target.matches('.choices4 button'))play(document.querySelector('.hint4 .cub'),'nod')
  });
  document.addEventListener('toggle',e=>{
   if(e.target.matches('.hint4'))play(e.target.querySelector('.cub'),e.target.open?'glow':'scan')
  },true);
  document.addEventListener('click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.matches('[data-filter4],[data-action^="r4-"],[data-action^="r5-"],[data-action^="r7-"],[data-action^="r8-"],[data-action^="r9-"]'))
    play(titleCub(),'scan');
   if(b.matches('[data-action^="r6-"]'))play(titleCub(),'write')
  });
  document.addEventListener('pointerover',e=>{
   const el=e.target.closest('.cub');
   if(el&&!el.contains(e.relatedTarget)&&!el.closest('.counsel'))play(el,el.dataset.cue||['wave','scan','win','write'][+el.dataset.cub]);
   const link=e.target.closest('.links4 a');
   if(link&&!link.contains(e.relatedTarget))play(titleCub(),'wave')
  });
  document.addEventListener('pointerdown',e=>{
   const el=e.target.closest('.cub');
   if(el&&!el.closest('summary'))play(el,el.dataset.cue||['wave','scan','win','write'][+el.dataset.cub])
  });
  document.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||motion.matches)return;
   for(const [el,a] of actors){
    if(!a.on||a.i===2||el.closest('#toast')||e.target.id==='adjust4'||e.target.closest('#r5-reveal'))continue;
    const box=el.getBoundingClientRect();
    const x=e.clientX-box.left-box.width*.5,y=e.clientY-box.top-box.height*.4;
    const distance=Math.hypot(x,y,70);
    a.tx=x/distance;a.ty=y/distance;wake()
   }
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{
   for(const a of actors.values())a.tx=a.ty=0;wake()
  })
 }
 function notify(el,msg){
  el.textContent=msg;
  const happy=/\b(saved|followed|added|updated)\b/i.test(msg)&&!/removed|could not|unavailable/i.test(msg);
  el.classList.toggle('with-cub',happy);
  if(happy)el.insertAdjacentHTML('afterbegin',art(0,'','wave'))
 }
 function compare(r,x){
  const old=typeof r.base==='function'?r.base(x):r.base;
  play(document.querySelector('.counsel .cub'),r.value(x)===old?'equal':'nod',2*(x-r.lo)/(r.hi-r.lo)-1)
 }
 function reveal(percent){play(titleCub(),percent===50?'equal':'scan',percent/50-1)}
 return {art,init,notify,compare,reveal}
})();
