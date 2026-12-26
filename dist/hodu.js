'use strict';
// The two existing photographs supply textures. Distances use the 1254-unit
// portrait. Project each joint about its own pivot, with feet fixed on the desk.
const mountHodu=(()=>{
 const N=1254,PI=Math.PI,{cos,sin,min,max,exp}=Math;
 const clamp=(x,a=0,b=1)=>max(a,min(b,x));
 const smooth=x=>(x=clamp(x),x*x*(3-2*x));
 const windowed=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)));
 const project=(x,y,z,yaw,pitch)=>{
  const u=x*cos(yaw)+z*sin(yaw),v=z*cos(yaw)-x*sin(yaw);
  const w=v*cos(pitch)-y*sin(pitch),perspective=3400/(3400-w);
  return [u*perspective,(y*cos(pitch)+v*sin(pitch))*perspective,perspective]
 };
 function surface(w,h){
  const a=document.createElement('canvas');
  a.width=w;a.height=h;return a.getContext('2d')
 }
 function oval(x,y,w,h,angle=0){
  const p=new Path2D();p.ellipse(x,y,w,h,angle,0,PI*2);return p
 }
 // Feather contours once, outside the animation loop. Each piece keeps its
 // own origin, so moving joints never resample the previous frame.
 function piece(source,box,path,soft=0,paint=null){
  const [x,y,w,h]=box,c=surface(w,h);
  c.translate(-x,-y);
  if(path){
   if(soft)c.filter='blur('+soft+'px)';
   c.fill(typeof path==='string'?new Path2D(path):path);
   c.filter='none';c.globalCompositeOperation='source-in';
  }
  c.drawImage(source,0,0,N,N);
  c.globalCompositeOperation='source-over';
  if(paint)paint(c);
  return (g,dx=0,dy=0)=>g.drawImage(c.canvas,x+dx,y+dy)
 }
 function prepare(photo,guide){
  const eyes=[[465,488],[759,406]];
  const eyePieces=eyes.map(([x,y])=>piece(photo,[x-78,y-78,156,156],oval(x,y,63,63),4));
  const muzzle=piece(photo,[517,436,252,145],oval(641,510,106,54,-.25),7);
  const head=piece(photo,[65,0,995,746],
   'M70 0H1050V629L845 642 Q810 661 744 672 Q648 697 570 694 Q437 722 345 708 Q254 676 208 573 H70Z',2,g=>{
    // Areas beneath the independent eyes and nose are lined with matching fur.
    for(const [x,y] of eyes){
     const swatch=piece(photo,[486,282,166,166],oval(569,365,72,72),5);
     swatch(g,x-569,y-365)
    }
    const snout=piece(photo,[474,295,233,128],oval(590,359,107,52,-.12),5);
    g.save();g.translate(642,511);g.rotate(-.13);snout(g,-590,-359);g.restore()
   });
  const tail=piece(photo,[924,771,330,413],'M940 1174Q970 1121 982 1040L993 1014L1003 932L993 792H1225V1170Z',4);
  // Pin the tail root behind the haunch. Only the higher joint sways.
  const haunch=piece(photo,[892,975,197,219],
   'M914 1027L1001 1007Q1016 990 1021 987L1056 1043L1049 1177H901Z',6);
  const feet=piece(photo,[225,934,765,312],
   'M260 1109Q266 968 416 963Q507 961 550 1042L570 1070L665 1070Q743 945 835 969 Q916 965 935 1043L941 1218H240Z',2);
  const book=piece(photo,[446,812,385,264],
   'M471 862L504 839Q603 860 634 915 Q652 873 758 837 L795 861 L778 928 L776 991 Q720 1038 650 1053 L602 1052 Q526 1038 476 988Z',2);
  const palms=[
   piece(photo,[320,788,204,200],'M497 860Q482 813 421 815 C347 816 328 916 387 952 Q437 981 475 946L470 863Z',3),
   piece(photo,[745,792,177,205],'M768 853 C821 774 947 881 882 950 Q833 996 779 944L792 862Z',3)
  ];
  // Yarn texture for the hidden side of each sleeve, visible as the cub reaches.
  const knit=piece(photo,[303,731,177,94],oval(392,779,74,27,-.23),4);
  const cloth=surface(290,280);
  cloth.fillStyle='#122b73';cloth.fillRect(0,0,290,280);
  for(let y=-5;y<336;y+=42)for(let x=-25;x<326;x+=110)knit(cloth,x-392,y-779);
  // Keep the folded sleeve in shadow when the palm rises.
  cloth.fillStyle='rgba(4,16,60,.35)';cloth.fillRect(0,0,290,280);
  const body=piece(photo,[138,605,865,649],
   'M155 724L351 707Q422 672 560 662L824 627L890 671L924 723L987 960Q981 1004 940 1049L918 1148L992 1225V1254H140Z',2,g=>{
    // The neck and wrists overlap the sweater. The original outline is untouched.
    g.save();g.clip(new Path2D('M359 724 Q562 742 855 666 Q837 641 798 622 L448 650Q404 676 359 724Z'));
    for(let x=320;x<884;x+=270)g.drawImage(cloth.canvas,x,595);
    g.restore();
    g.save();g.clip(new Path2D('M330 873Q342 790 471 809 L493 832 L775 829 Q886 774 919 896 L904 968 Q834 983 750 991 L692 1043 Q609 1079 551 1030 L452 964 Q335 986 330 873'));
    g.drawImage(cloth.canvas,322,792,320,300);
    g.drawImage(cloth.canvas,625,792,302,300);g.restore();
    // Preserve the chest embroidery above the book.
    const chest=piece(photo,[468,780,328,157],'M482 798 H768V838Q669 862 633 917Q595 877 507 842Z',2);
    chest(g);
    if(Wardrobe.outfit.jacket){
     // Extend the knit through the original chest lettering under the lapel.
     const swatch=piece(photo,[489,736,136,130],oval(553,803,58,61),5);
     swatch(g,166,-10)
    }
    g.save();g.fillStyle='#142558';
    g.beginPath();g.ellipse(626,1036,81,22,0,0,PI*2);g.fill();g.restore();
    feet(g)
   });
  // Palm and knitted wrist form a single continuous moving joint.
  const forearm=piece(guide,[155,520,387,411],
   'M191 684 C173 638 203 568 265 562 Q339 552 370 624 Q416 639 440 677 Q509 707 504 778 Q494 862 410 884 Q353 898 288 832 Q238 799 235 748 Q208 734 191 684Z',3);
  const mitten=piece(photo,[326,794,184,197],oval(414,888,57,59),4);
  return {eyes,eyePieces,muzzle,head,tail,haunch,body,book,palms,forearm,mitten,sleeve:cloth.canvas}
 }
 function eye(g,texture,x,y,dx,dy,closed,happy){
  g.save();g.translate(x+dx,y+dy);g.rotate(-.26);
  const bow=happy?-28:16,mid=happy?7:12;
  if(closed<.995){
   if(closed>.001){
    const top=mid*closed-83*(1-closed),bottom=mid*closed+83*(1-closed);
    g.beginPath();g.moveTo(-82,top);
    g.quadraticCurveTo(0,top+bow*closed-16*(1-closed),82,top);
    g.lineTo(82,bottom);g.quadraticCurveTo(0,bottom+bow*closed+16*(1-closed),-82,bottom);g.closePath();g.clip()
   }
   g.rotate(.26);texture(g,-x,-y);g.rotate(-.26)
  }
  g.restore();
  if(closed>.38){
   g.save();g.translate(x+dx,y+dy);g.rotate(-.26);
   g.globalAlpha=smooth((closed-.38)/.5);
   g.lineWidth=10+closed*4;g.lineCap='round';g.strokeStyle='#452b23';
   g.beginPath();g.moveTo(-45,mid);g.quadraticCurveTo(0,mid+bow,45,mid);g.stroke();g.restore()
  }
 }
 function paint(g,r,pose){
  const {x,y,lx,ly,time,blink,wave,beat,joy,hover,pat,food}=pose;
  const {love,flop,tilt,nuzzle,tuck,wig}=pat,outfit=Wardrobe.outfit;
  const breath=sin(time*1.91),lift=5*breath+12*joy-21*tuck-12*love-(food?food.lift*28+food.chew*13:0);
  g.save();
  const scale=1-.115*flop-.063*Math.abs(sin(tilt*2));
  g.translate(627,627+55*flop+8*wig);g.rotate(tilt);g.scale(scale,scale);g.translate(-627,-627);
  const nod=sin(time*1.46)*.005;
  const roll=.057*x+.022*hover+nod-.05*joy+.083*nuzzle+.034*love*sin(time*5)-.072*wig;
  const yaw=x*.094,pitch=y*.057;
  g.save();g.translate(968,1089);
  g.rotate(.056*sin(time*2.32)+.072*hover+.105*love*sin(time*7)+.09*wave*sin(beat));
  r.tail(g,-968,-1089);g.restore();
  Wardrobe.back(g,outfit,563,859,3.05,-.02+.036*sin(time*2.32),x*.36);
  r.haunch(g);
  g.save();
  if(outfit.bag)g.clip(new Path2D('M360 700Q280 734 258 826Q238 870 271 914Q214 970 246 1030L246 1108L60 1216V1254H1254V0H360Z'));
  r.body(g);g.restore();
  Wardrobe.jacket(g,outfit,628,821,3.35,3.26,.012*x,x*.22,true);
  // Neck joint and face. Eyes lead the head; the muzzle protrudes further.
  g.save();g.translate(589+14*x,681-lift+6*y);g.rotate(roll);g.translate(-589,-681);
  g.save();
  if(outfit.bag)g.clip(new Path2D('M0 0H1254V1254H392Q382 739 331 704Q206 631 199 555H0Z'));
  r.head(g);g.restore();
  const nose=project(0,0,236,yaw,pitch);
  g.save();g.translate(641+nose[0],510+nose[1]);g.rotate(-.25);g.scale(1+.16*love,1+.14*love+(food?.chew||0)*.39);g.rotate(.25);r.muzzle(g,-641,-510);g.restore();
  if(love){
   g.save();g.globalAlpha=.33*love;
   for(const [cx,cy] of [[393,574],[859,456]]){
    const tint=g.createRadialGradient(cx,cy,2,cx,cy,74);
    tint.addColorStop(0,'#ff4369');tint.addColorStop(1,'#ff608600');
    g.fillStyle=tint;g.fill(oval(cx,cy,75,51,-.26))
   }
   g.restore()
  }
  r.eyes.forEach(([cx,cy],i)=>{
   const at=project(cx-612,cy-447,190,yaw,pitch);
   const rest=project(cx-612,cy-447,190,0,0);
   const gazeX=at[0]-rest[0]+lx*10,gazeY=at[1]-rest[1]+ly*10;
   eye(g,r.eyePieces[i],cx,cy,gazeX,gazeY,blink,joy>.12)
  });
  Wardrobe.head(g,outfit,r.eyes,-.17+.14*sin(time*2.8)+.26*wig+.07*wave);
  g.restore();
  const rock=.024*sin(time*1.84)+.032*x+.025*wave+.033*wig;
  const h=4+5*breath+4*sin(time*3.81)+12*hover+5*joy+28*flop+7*wig;
  g.save();g.translate(632,950-h);g.rotate(rock);g.translate(-632,-950);
  const grasp=food?.hold||0;
  g.save();g.translate(632,943+grasp*76);g.scale(1,1-grasp*.46);g.translate(-632,-943);r.book(g);g.restore();
  if(grasp>0){
   const x=630+food.lift*12+8*sin(food.age*.006),y=812-food.lift*(172+25*food.n)-food.chew*22;
   const gap=117*food.size+19;
   const hands=[];
   for(const s of [-1,1]){
    const px=(632+s*206)*(1-grasp)+(x+s*gap)*grasp;
    const py=890*(1-grasp)+(y+30)*grasp;
    const ax=632+s*240,ay=832;
    const d=Math.hypot(px-ax,py-ay);
    g.save();g.translate(ax,ay);g.rotate(Math.atan2(ay-py,ax-px)-PI/2);
    g.clip(oval(0,-d/2,83,d/2+54));
    g.drawImage(r.sleeve,-87,-d-56,174,d+115);
    const seam=g.createLinearGradient(-83,0,83,0);
    seam.addColorStop(0,'#031d58b3');seam.addColorStop(.5,'#3d69b31a');seam.addColorStop(1,'#00133a91');
    g.fillStyle=seam;g.fillRect(-85,-d-56,170,d+115);
    g.restore();
    Wardrobe.cuff(g,outfit,s,px,py,193,d+80,Math.atan2(ax-px,py-ay));
    hands.push([px,py,s])
   }
   Snacks.draw(g,food,x,y,357);
   for(const [px,py,s] of hands){
    g.save();g.translate(px,py);g.rotate(s*grasp*.39);g.scale(1.27,1.28);r.mitten(g,-414,-888);g.restore()
   }
  }else{
  g.save();g.translate(836,896);g.rotate(-.055*sin(time*2.13));r.palms[1](g,-836,-896+3*sin(time*2.28));g.restore();
  if(wave<.002){
   r.palms[0](g,2*sin(time*2.35),4*sin(time*2.2));
  }else{
   // Reach forward, turn the wrist, then wave from the elbow.
   const theta=beat,elbowX=361,elbowY=832;
   const az=.71+.34*sin(theta),travel=wave*PI/2;
   const ex=sin(travel),ez=sin(travel*2);
   const wrist=project(62*(1-ex)-221*ex*sin(az),58*(1-ex)-221*ex*cos(az),ez*151+ex*57,0,0);
   const wx=elbowX+wrist[0],wy=elbowY+wrist[1];
   // Turn the raised paw to expose its pads as the elbow extends.
   const open=smooth((wave-.18)/.42);
   g.save();g.translate(wx,wy);g.rotate((.76-az)*ex+.17*ez);
   g.scale(wrist[2],wrist[2]);
   if(wave>.05){
    g.save();
    g.globalAlpha=smooth((wave-.05)/.23);
    // Let the stuffed paw overlap the ribbed edge, including on the upswing.
    if(Wardrobe.cuff(g,outfit,-1,46,51,286,284,2.34)){
     g.clip(oval(0,0,94,94))
    }
    r.forearm(g,-285,-653);
    g.restore()
   }
   if(open<1){
    g.save();g.globalAlpha=1-open;
    if(wave<=.16)r.palms[0](g,-423,-890);
    else{g.scale(1.61,1.61);r.mitten(g,-414,-888)}
    g.restore()
   }
   g.restore()
  }
  }
  g.restore();
  // Fade the desk shadow in the source texture as his paws lift off.
  if(flop>0){
   g.save();
   g.globalCompositeOperation='destination-out';
   g.globalAlpha=smooth(flop*3.5);
   const fade=g.createLinearGradient(0,1146,0,1194);
   fade.addColorStop(0,'transparent');fade.addColorStop(1,'black');
   g.fillStyle=fade;g.fillRect(115,1146,1050,145);g.restore()
  }
  g.restore();
  if(flop>0){
   g.save();g.globalCompositeOperation='destination-over';
   g.translate(627,1161);g.scale(1,.083);
   const shade=g.createRadialGradient(0,0,0,0,0,471);
   shade.addColorStop(0,'#4e2d203d');shade.addColorStop(1,'#4e2d2000');
   g.globalAlpha=smooth(flop*3.5);g.fillStyle=shade;g.fillRect(-480,-480,960,960);
   g.restore()
  }
 }

 let stop=null;
 return function mount(button){
  stop?.();stop=null;if(!button)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clean=new AbortController(),on=(node,name,fn)=>node.addEventListener(name,fn,{signal:clean.signal,passive:true});
  const img=button.querySelector('img'),palm=new Image();
  palm.src='assets/ink/guide0.webp';
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');
  const g=canvas.getContext('2d');
  let rig=null,active=false,visible=true,raf=0,last=0,nextBlink=1.7,bAt=-3,again=false;
  let px=0,py=0,lx=0,ly=0,x=0,y=0,near=false,hover=0,pointAt=-8,clock=0;
  const pats=hoduPats(button,false,()=>{joyAt=clock;nextGreeting=clock+15});
  let waveAt=-10,joyAt=-10,nextGreeting=1.01,entered=-10;
  function greet(){
   if(clock-waveAt<1.74)return;
   waveAt=clock;joyAt=clock;nextGreeting=clock+17+Math.random()*13
  }
  function orient(e){
   if(!active||!e.isPrimary)return;
   const box=button.getBoundingClientRect();if(!box.width)return;
   const tx=(e.clientX-box.left)/box.width-.49,ty=(e.clientY-box.top)/box.height-.35;
   if(e.type==='pointermove'&&!Snacks.busy())pats.sample(e);
   px=Math.tanh(tx*2.25);py=Math.tanh(ty*2.4);
   pointAt=clock;
   const within=tx*tx+ty*ty<.203;
   if(within&&!near&&clock-entered>3.2){entered=clock;greet()}
   near=within
  }
  function reset(){near=false;pointAt=-10}
  function draw(now){
   if(!button.isConnected){finish();return}
   if(!active)return;
   const dt=last?min((now-last)*.001,.06):.016;
   const food=Snacks.pose(button,now),pat=pats.pose(now),live=food||pats.active(now)||clock-pointAt<.8||clock-waveAt<1.8||clock-bAt<.35||nextBlink-clock<.12;
   if(last&&dt<(live?.014:.032)){raf=requestAnimationFrame(draw);return}
   last=now;clock+=dt;
   if(clock>=nextGreeting&&!pat.love)greet();
   if(clock>=nextBlink){
    bAt=clock;nextBlink=clock+(again?.34:3.1+Math.random()*2.7);
    again=again?false:Math.random()<.18
   }
   const wt=clock-waveAt,jt=clock-joyAt;
   const wave=windowed(wt,0,.39,1.28,1.73)*(1-pat.love),joy=max(pat.love,windowed(jt,0,.3,1.05,1.65));
   const smile=windowed(jt,.27,.393,.58,.73);
   const blink=max(pat.love,smile,windowed(clock-bAt,0,.089,.126,.249));
   const look=near||clock-pointAt<3.4;
   const read=look?0:windowed(clock%9,4.4,4.95,6.15,6.65);
   const tx=look?px:.13*sin(clock*.93),ty=look?py:read*.94;
   lx+=(tx-lx)*(1-exp(-dt*17));ly+=(ty-ly)*(1-exp(-dt*17));
   x+=(lx-x)*(1-exp(-dt*5));y+=(ly-y)*(1-exp(-dt*5));
   hover+=((Number(near))-hover)*(1-exp(-dt*6));
   g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);
   const scale=canvas.width/(N*1.1);
   g.setTransform(scale,0,0,scale,N*.05*scale,N*.05*scale);
   if(Wardrobe.outfit.hat){
    const fit=Wardrobe.outfit.hat==='cap'?.9:.93;
    g.translate(627*(1-fit),1180*(1-fit));g.scale(fit,fit)
   }
   if(food){
    pat.love=food.joy;pat.flop=pat.tilt=pat.tuck=pat.wig=pat.nuzzle=0;
    paint(g,rig,{time:clock,x:0,y:0,lx:0,ly:.55,blink:food.joy,wave:0,joy:food.joy,pat,food,beat:0,hover:0})
   }else paint(g,rig,{time:clock,x,y,lx,ly,blink,wave,joy,pat,beat:(wt-.39)*PI*4.65,hover});
   button.classList.add('live');raf=requestAnimationFrame(draw)
  }
  function resize(){
   const d=Math.ceil(min(1340,button.offsetWidth*1.1*min(2.5,Math.max(1.65,devicePixelRatio||1))));
   if(d>0&&canvas.width!==d){canvas.width=canvas.height=d}
  }
  function sync(){
   const run=!!rig&&!reduced.matches&&visible&&!document.hidden&&button.isConnected&&!document.getElementById('dorm')?.open;
   if(active!==run){
    active=run;cancelAnimationFrame(raf);last=0;
    if(run){resize();canvas.hidden=false;raf=requestAnimationFrame(draw)}
    else{reset();button.classList.remove('live');canvas.hidden=true}
   }
  }
  const io=new IntersectionObserver(([s])=>{visible=s.isIntersecting;sync()});
  io.observe(button);
  function finish(){
   active=false;clean.abort();io.disconnect();cancelAnimationFrame(raf);
   canvas.remove();button.classList.remove('live');rig=null
  }
  stop=finish;
  if(!g)return;
  button.setAttribute('aria-description','Rub my head back and forth for a cuddle.');
  on(window,'pointermove',orient);on(button,'pointerdown',orient);
  on(document.documentElement,'pointerleave',reset);
  on(window,'blur',reset);on(window,'scroll',reset);
  on(window,'pointerup',e=>{if(e.pointerType==='touch')near=false});
  on(button,'click',()=>{if(active){greet();if(clock-waveAt>.82)joyAt=clock}});
  on(document,'visibilitychange',sync);on(document,'dorm-change',sync);on(reduced,'change',sync);on(window,'resize',resize);
  Promise.all([img.decode(),palm.decode()]).then(()=>{
   if(clean.signal.aborted)return;
   const change=()=>{
    rig=prepare(Wardrobe.yarn(img),Wardrobe.yarn(palm));
    if(reduced.matches&&button.isConnected){
     resize();const s=canvas.width/(N*1.1);
     g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,canvas.width,canvas.height);
     g.setTransform(s,0,0,s,N*.05*s,N*.05*s);
     if(Wardrobe.outfit.hat){g.translate(63,118);g.scale(.9,.9)}
     paint(g,rig,{x:0,y:0,lx:0,ly:0,time:0,blink:0,wave:0,beat:0,joy:0,hover:0,pat:{love:0,flop:0,tilt:0,nuzzle:0,tuck:0,wig:0}});
     button.classList.add('live');canvas.hidden=false
    }
   };
   img.after(canvas);on(window,'hodu-outfit',change);on(reduced,'change',change);change();sync()
  }).catch(finish)
 }
})();

