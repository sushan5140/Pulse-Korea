'use strict';
// Coordinates are in a 1000 x 562 miniature stage. Separate planes let the
// tiger pass behind the desk, jump onto the mattress and tuck into the quilt.
const DormArt=(()=>{
 const {sin,cos,PI,max,min}=Math;
 let c;
 const context=g=>{c=g;c.lineCap='round';c.lineJoin='round'};
 function paint(shape,color,edge,width=1){
  const d=typeof shape==='string'?new Path2D(shape):shape;
  if(color){c.fillStyle=color;c.fill(d)}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(d)}
 }
 function rect(x,y,w,h,r,...args){
  const d=new Path2D();d.roundRect(x,y,w,h,r);paint(d,...args)
 }
 function oval(x,y,w,h,...args){
  const d=new Path2D();d.ellipse(x,y,w,h,0,0,2*PI);paint(d,...args)
 }
 function line(d,color,w){paint(d,null,color,w)}
 function grad(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v);colors.forEach((v,j)=>g.addColorStop(j/(colors.length-1),v));return g
 }
 const down=(y,h,...a)=>grad(0,y,0,y+h,...a),across=(x,w,...a)=>grad(x,0,x+w,0,...a);
 function place(x,y,s,r,fn){
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(r);fn();c.restore()
 }
 function glow(x,y,w,h,color){
  c.save();c.translate(x,y);c.scale(w,h);
  const a=c.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,color);a.addColorStop(1,color.startsWith('#')?color.slice(0,7)+'00':color.replace(/,[^,]+\)$/,',0)'));
  oval(0,0,1,1,a);c.restore()
 }
 const shadow=(x,y,w,h)=>glow(x,y,w,h,'#61251372');
 function star(x,y,r){
  const d=new Path2D();
  for(let j=0;j<10;j++){
   const a=j*PI/5,l=r*(j%2?.55:1);
   d.lineTo(x+sin(a)*l,y-cos(a)*l)
  }
  d.closePath();
  paint(d,down(y-r,r*2,'#fff6a1','#ffd040','#ec8a0a'),'#e9a023',r*.09)
 }
 function lights(t,lit){
  piece(9,-116,-17,232,59);
  if(lit)for(const [x,y] of [[-93,15],[-61,22],[-31,29],[0,28],[31,29],[61,22],[93,15]]){
   glow(x,y,31+2*sin(t+x),29,'rgba(255,194,56,'+lit*(.7+.09*sin(t*2+x))+')')
  }
 }
 function diploma(){piece(10,-73,-58,146,116)}
 const smooth=x=>(x=max(0,min(x,1)),x*x*(3-2*x));
 let sheets,photo;
 // Image index followed by the source rectangle in each photographic plate.
 const sprites=[
  [2,103,18,473,640], [0,674,821,447,428], [0,161,828,305,406],
  [3,6,146,644,567], null, [1,25,690,1209,548],
  [2,709,9,435,648],[2,3,781,629,444],[2,634,747,616,405],
  [3,0,778,1254,322],[3,669,202,577,464]
 ];
 function piece(i,x,y,w,h=w*sprites[i][4]/sprites[i][3]){
  const [source,u,v,sw,sh]=sprites[i];
  c.drawImage(sheets[source],u,v,sw,sh,x,y,w,h)
 }
 // Anchor objects where they touch wood, with broader, softer shadows beyond.
 function foot(x,y,w){
  glow(x+6,y,w*2.6,7,'#48281463');
  glow(x,y-1,w,3.6,'#351906bc')
 }
 function cast(dx,dy,blur,colour,fn){
  const s=c.canvas.width/1000;
  c.save();c.shadowOffsetX=dx*s;c.shadowOffsetY=dy*s;c.shadowBlur=blur*s;c.shadowColor=colour;
  fn();c.restore()
 }
 function icon(el,i){
  context(el.getContext('2d'));c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,120,106);
  if(i<4){
   const r=sprites[i][3]/sprites[i][4],w=min(111,96*r);
   piece(i,60-w/2,53-w/r/2,w)
  }else if(i===4)place(60,50,.52,0,()=>lights(1,true));
  else place(60,53,.67,0,diploma)
 }
 let mattress,roomPhotos,windowPlates,linen;
 function pillowBed(){
  glow(803,459,237,55,'#44261aae');glow(809,478,227,17,'#44241390');
  foot(612,485,13);foot(965,485,13);
  cast(10,6,17,'#52271446',()=>c.drawImage(mattress,591,267,402,222))
 }
 // Extract the existing photographic duvet and cable-knit throw as a single
 // cloth layer. Only the textiles move; the mattress and frame stay pinned.
 function textile(){
  const layer=document.createElement('canvas');layer.width=1209;layer.height=548;
  const g=layer.getContext('2d');
  g.clip(new Path2D('M295 447Q290 430 304 407Q287 383 298 344Q302 309 321 265Q335 232 351 207Q369 171 401 150Q448 118 482 126L538 137Q570 108 619 111L705 141Q745 110 788 123L873 142L972 160L1080 187L1150 220L1209 275L1209 426L1010 422L955 537L863 519L722 456Q595 428 552 437Q488 427 446 442Q400 427 363 440Z'));
  g.drawImage(sheets[1],25,690,1209,548,0,0,1209,548);
  return layer
 }
 function quilt(t,curl,cozy){
  const v=cozy?.blanket??1,fold=1-v;
  const x=591+97+133*fold,y=267+44*fold-(cozy?.blanketLift??0)*.6;
  const w=305-133*fold,h=222-44*fold;
  // Use the fabric pixels at their original size near the right hem; a
  // compressed width suggests gathered folds as the blanket is drawn back.
  c.save();c.translate(x,y-curl*v*(3+.85*sin(t*1.64)));
  c.scale(w/914,h/548);
  c.drawImage(linen,295,0,914,548,0,0,914,548);
  c.restore()
 }
 function surroundings(i,coat){
  const src=roomPhotos[i],sx=src.width/1000,sy=src.height/562;
  const blit=(x,y,w,h,X,Y,W=w,H=h)=>c.drawImage(src,x*sx,y*sy,w*sx,h*sy,X,Y,W,H);
  // Clean only the strip under the cord, using the same photographed trim
  // lower on this very window. The original star is a separate moving layer.
  blit(753,219,29,50,753,70,29,141);
 }
 function blind(i,v,cord,swing){
  const src=roomPhotos[i],sx=src.width/1000,sy=src.height/562;
  const blit=(x,y,w,h,X,Y,W=w,H=h)=>c.drawImage(src,x*sx,y*sy,w*sx,h*sy,X,Y,W,H);
  const travel=219*v,edge=70+travel;
  if(travel>.3){
   c.save();c.beginPath();c.rect(226,35,546,edge-35);c.clip();
   // Reuse the original indigo weave, keeping the top and side seams
   // stationary while the weighted bottom hem descends.
   for(let y=35;y<edge;y+=35)blit(226,0,546,35,226,y,546,35);
   for(let y=105;y<edge-17;y+=76){
    rect(227,y,544,9,0,down(y,9,'#07172d00','#07172d3d','#ffffff14','#07172d00'))
   }
   blit(226,35,546,35,226,edge-35,546,35);
   c.restore();
   rect(230,edge,539,7,0,down(edge,7,'#29303b45','#29303b00'))
  }
  const dy=cord-9*v,angle=swing||0;
  c.save();c.translate(764,48);c.rotate(angle);
  // The exact original photographed cord and star, including ceramic beads.
  line('M0 0L0 '+(94+dy),'#89714b',1.7);
  line('M-.6 0L-.6 '+(94+dy),'#f7e9bc',.7);
  c.translate(-764,-48+dy);
  const clip=new Path2D('M763 135Q772 137 772 145L770 151Q774 159 769 168L765 173L770 180L780 185L778 193L773 197L773 205L765 209L758 204L749 207L746 200L750 194L745 188L747 182L757 180L760 173L758 168Q751 160 758 152L757 149Q753 137 763 135Z');
  c.clip(clip);blit(744,134,37,77,744,134);
  c.restore()
 }
 function snooze(t,curl){
  const a=smooth((curl-.38)/.55);
  c.save();c.globalAlpha=a;
  for(const [x,y] of [[673,364],[700,367]]){
   place(x,y+1.6*sin(t*1.64)+13*(1-a),.7,.25,()=>{
    shadow(0,15,34,11);
    const m=new Path2D();m.ellipse(0,0,27,18,0,0,2*PI);c.clip(m);
    c.drawImage(photo,-276,-313,430,430);
    oval(0,0,27,18,down(-18,36,'#fff6e236','#ffefd500','#4f1f144f'))
   })
  }
  c.restore()
 }
 function note(t,writing){
  const f=(t%6)/6,row=min(3,Math.floor(4*f)),u=(4*f)%1;
  const x=169+42*min(1,u*1.25),y=331+row*6+1.2*sin(u*39)-4*sin(PI*max(0,(u-.8)*5));
  glow(223,353,104,11,'#46281984');
  piece(7,143,317,160,49);
  for(let j=0;j<4;j++){
   const yy=331+j*6;
   if(j>row)break;
   c.beginPath();c.moveTo(169,yy);
   for(let k=0;k<=(j===row?x-169:42);k++)c.lineTo(169+k,yy+1.5*sin(k*.76)*cos(k*.28)+sin(k*.32));
   c.strokeStyle='#3c577f';c.lineWidth=1.16;c.stroke()
  }
  for(let i=0;i<4;i++)rect(236+i*11,345-i*4,8,6+i*4,1.5,i===3?'#f7ae30':'#5089ce');
  function paw(x,y,a){
   glow(x+3,y+11,31,8,'#5d341887');
   place(x,y,1,a,()=>{
    const fur=Wardrobe.yarn(photo);
    function patch(cx,cy,w,h,dy,scale){
     c.save();const d=new Path2D();d.ellipse(0,dy,w,h,0,0,PI*2);c.clip(d);
     c.drawImage(fur,-scale*cx,dy-scale*cy,430*scale,430*scale);
     oval(0,dy,w,h,down(dy-h,h*2,'#ffedd62b','#ffffff00','#59250633'));c.restore()
    }
    patch(295,283,21,18,-15,.78);
    Wardrobe.cuff(c,Wardrobe.outfit,x<225?-1:1,0,-3,52,45,x<225?-.22:.32);
    patch(276,313,20,13,0,.74)
   })
  }
  if(writing>.002){
   c.save();c.globalAlpha=writing;
   paw(276+4*sin(t*1.5),334+2*sin(t*2)-18*(1-writing),.29);c.restore()
  }
  const px=132+(x-132)*writing,py=346+(y-346)*writing;
  if(writing<1)glow(90,351,52,4,'rgba(71,34,8,'+.56*(1-writing)+')');
  place(px,py,1,(-1.46)*(1-writing)+(-.8+.105*sin(t*12))*writing,()=>{
   paint('M0 0L-4 -12H4Z','#d29048');paint('M0 0L-1.7 -5H1.7Z','#39261d');
   rect(-4,-76,8,64,1,across(-4,8,'#d97515','#ffd84a','#f49e18'));
   rect(-4,-85,8,11,3,'#f18072');rect(-4.5,-77,9,6,1,'#bcc8cd')
  });
  if(writing>.002){
   c.save();c.globalAlpha=writing;
   paw(x-21,y-13-19*(1-writing),-.27+.08*sin(15*t));c.restore()
  }
 }
 // Soft two-joint sleeves use the same knit and fur as the roaming cub.
 function hold(f,targets,drawProp){
  const k=f.size/430*(Wardrobe.outfit.hat?.86:1);
  const fabric=Wardrobe.yarn(photo);
  function patch(x,y,angle,w,h,p,q,sw,sh){
   place(x,y,1,angle,()=>{
    const d=new Path2D();d.ellipse(0,0,w,h,0,0,2*PI);c.clip(d);
    c.drawImage(fabric,-p*w/sw,-q*h/sh,430*w/sw,430*h/sh);
    oval(0,0,w,h,down(-h,2*h,'#fff6df28','#ffffff00','#47231948'))
   })
  }
  c.save();c.globalAlpha=smooth(f.grip*4);
  const hands=targets.map(([x,y],i)=>{
   const sign=i?1:-1;
   const sx=f.x+sign*68*k*cos(.75*f.turn)+(f.kind==="water"?18*f.raise:0),sy=f.y-(130-44*f.sit-19*f.crouch)*k;
   const close=f.kind==='book'&&i===1?smooth((f.pull-.18)/.62):1;
   const u=sx+(x-sx)*f.grip*close,v=sy+43*k+(y-sy-43*k)*f.grip*close;
   const angle=Math.atan2(sx-u,v-sy);
   const length=Math.hypot(sx-u,v-sy);
   if(!Wardrobe.cuff(c,Wardrobe.outfit,sign,u,v,62*k,length+33*k,angle)){
    patch((u+sx)/2,(v+sy)/2,angle,28*k,length/2+10*k,295,283,28,33)
   }
   return [u,v,sign]
  });
  c.restore();drawProp();
  c.save();c.globalAlpha=smooth(f.grip*4);
  for(const [x,y,sign] of hands){
   shadow(x,y+8,19,9);
   patch(x,y,sign*.32,k*26,k*21,276,313,27,18)
  }
  c.restore()
 }
 function readBook(f,t){
  const fit=f.size/430*(Wardrobe.outfit.hat?.86:1);
  const a=f.pull,b=f.open;
  const x=158+(f.x-158)*a-16*sin(PI*a),y=169+(f.y-(99-37*f.sit)*fit-169)*a+20*sin(PI*a)+1.8*a*sin(2.35*t);
  const w=8+20*a+b*34,h=23+8*a-5*b;
  const rot=-.22*sin(a*PI)+.05*a*sin(2*t);
  const turn=sin(f.flip*PI);
  hold(f,[[x-w+2,y+7],[x+w-2,y+8-16*turn]],()=>{
   if(a<.001)return;
   place(x,y,1,rot,()=>{
    shadow(0,h,1.2*w,9);
    if(b<.02){
     rect(-w,-h,w*2,h*2,min(w,5),across(-w,w*2,'#193488','#376ddd','#194697'),'#163a76',1);
     rect(-w+2,-h+4,w*2-4,2,1,'#ffe49c');
     rect(-w+2,h-6,w*2-4,2,1,'#ffe49c');
     star(0,-2,min(11,w*.69));return
    }
    // Fan the leaves from the spine as the covers open.
    c.scale(w/62,h/26);
    for(const s of [-1,1]){
     c.save();c.scale(s,1);
     paint('M0 -17Q27 -33 59 -29L63 19Q28 17 0 28Z','#fff2c7','#b58948',1.2);
     for(let i=0;i<3;i++)line('M0 '+(-16+i*2)+'Q27 '+(-30+i*2)+' 59 '+(-27+i*2),'#d8b06a',.8);
     paint('M0 -12Q27 -26 62 -23L64 24Q28 20 0 32Z',across(0,64,'#102d76','#2458c6','#326eda'),'#173d85',2);
     line('M6 -9Q29 -21 57 -19 M6 25Q29 15 58 20','#fbd372',1.4);
     c.restore()
    }
    if(turn>0){
     place(0,-15,1,0,()=>{
      c.scale(cos(PI*f.flip),1);
      const rise=-13-20*turn;
      paint('M0 0Q18 '+(rise-3)+' 52 '+rise+'L48 -9Q21 -12 0 3Z','#fff6d6','#dcb875',1)
     })
    }
    rect(-3,-13,6,45,3,'#122f7a');star(32,-1,12);
    paint('M-23 22L-22 38L-17 34L-12 38L-13 21Z','#ff855d')
   })
  })
 }
 function can(f,t){
  const x=f?.canX??441,y=f?.canY??415,angle=f?.angle??0;
  const transform=(u,v)=>[x+cos(angle)*u-sin(angle)*v,y+sin(angle)*u+cos(angle)*v];
  function vessel(){
   place(x,y,1,angle,()=>{
    piece(8,-43,-45,108,70)
   })
  }
  shadow(443,438,48,9);
  foot(443,438,25);
  if(!f){vessel();return}
  if(f.pour>.05){
   const [sx,sy]=transform(56,-36);
   for(let j=0;j<20;j++){
    const u=(t*1.7+j*.279)%1,d=(j%5-2)*6;
    const xx=sx+6*sin(PI*u)+u*(548+d-sx),yy=sy+u*u*(347-sy);
    c.save();c.globalAlpha=f.pour*(1-smooth((u-.88)/.12));
    oval(xx,yy,2.5,3.1+2*u,'#70dcff','#f1fcff',1.2);c.restore()
   }
   for(let i=0;i<7;i++){
    const u=(t*1.8+i*.323)%1;
    c.save();c.globalAlpha=f.pour*sin(PI*u);
    oval(548+u*(i-3)*9,346-16*sin(u*PI)+u*6,2.9,2.9,'#9ceaff','#fff');
    c.restore()
   }
  }
  hold(f,[transform(-38,6),transform(2,16)],vessel)
 }
 function celebrate(f,t){
  // Drift outward from the first bloom. Each heart has its own flight.
  c.save();c.globalAlpha=f.cheer;
  for(let i=0;i<9;i++){
   const p=((f.rest-2.1)*.76+i*.297)%1;
   if(p<0)continue;
   const a=i*2.4;
   c.globalAlpha=f.cheer*sin(PI*p);
   place(460+cos(a)*(89+80*p),213+42*sin(a)-105*p,.76+.42*p,.28*sin(t*3+i),()=>{
    if(i%3===0)star(0,0,11);
    else paint('M0 11C-22 -3 -8 -17 0 -7C9 -17 22 -3 0 11Z','#ff7794','#fff7e5',1.6)
   })
  }
  c.restore()
 }
 function outing(f,t,pose,cub,blink){
  shadow(f.x,f.shadowY,77,10);
  pose({time:t,phase:f.phase,pace:f.pace,turn:f.turn,stride:68,look:f.look,up:f.up,blink:max(blink,f.love||0),
   cheer:f.cheer,pat:{love:f.love||0},carry:f.carry,wiggle:t,swing:f.swing,
   lean:f.lean,crouch:f.crouch,wave:f.wave,writing:max(f.writing,smooth(f.grip*4)),sit:f.sit,nod:f.nod||0,outfit:Wardrobe.outfit});
  c.drawImage(cub,f.x-f.size/2,f.y-f.size*396/430,f.size,f.size);
  if(f.kind==='book')readBook(f,t);
  if(f.kind==='water'){
   can(f,t);
   if(f.cheer>.02)celebrate(f,t)
  }
 }
 function prepare([day,night,furniture,guide,garden,oak,stationery,wall,bare]){
  Garden.setAtlas(garden);
  sheets=[furniture,oak,stationery,wall];photo=guide;roomPhotos=[day,night];mattress=bare;linen=textile();
  const cub=document.createElement('canvas');cub.width=cub.height=400;
  const pose=hoduStride(cub,guide);
  // Rebuild the static layers only when the student redecorates.
  let writingTime=0,last=0,layout=null;
  const plates=[day,night].map(()=>document.createElement('canvas'));
  const table=document.createElement('canvas');
  function cache(g,flags){
   const [,rug,planter,shelf,,certificate]=flags;
   plates.forEach((layer,i)=>{
    layer.width=g.canvas.width;layer.height=g.canvas.height;
    context(layer.getContext('2d'));
    c.setTransform(layer.width/1000,0,0,layer.height/562,0,0);

    if(shelf)cast(5,7,10,'#50281062',()=>piece(3,29,71,161,132))
    if(certificate)cast(4,5,7,'#50281061',()=>place(894,143,.98,.012,diploma));
    if(rug){shadow(508,500,202,58);piece(1,332,411,350,140)}
    if(planter)shadow(532,437,77,11);
    pillowBed();
    shadow(206,478,115,24);
    foot(138,482,10);foot(271,482,10);
    piece(6,131,257,148,229);
   });
   table.width=Math.ceil(g.canvas.width*.47);table.height=g.canvas.height;
   context(table.getContext('2d'));
   c.setTransform(g.canvas.width/1000,0,0,g.canvas.height/562,0,0);
   glow(222,489,240,46,'#4524139e');glow(360,507,75,21,'#452519bb');
   for(const x of [34,302,391])foot(x,515,12);
   foot(54,488,11);
   // Keep the desk edge at the height of the writing paws.
   // Join all three strips on physical pixel boundaries to avoid hairline gaps.
   const edge=y=>Math.round(y*g.canvas.height/562)*562/g.canvas.height;
   const rear=edge(312),lip=edge(354);
   c.drawImage(oak,73,0,1110,142,16,262,390,rear-262);
   c.drawImage(oak,73,142,1110,74,16,rear,390,lip-rear);
   c.drawImage(oak,73,216,1110,451,16,lip,390,519-lip);
   if(flags[0]){
    glow(89,335,50,8,'#512711ae');
    glow(73,337,28,4,'#441d10b0');
    piece(0,41,212,94,128);
    glow(129,332,118,24,'#ffe28c84')
   }
   layout=flags;context(g)
  }
  return function draw(g,flags,t,r,bed,reduced,f,cozy){
   context(g);c.setTransform(c.canvas.width/1000,0,0,c.canvas.height/562,0,0);
   const [lamp,,,,fairy]=flags;
   const dusk=f?.dusk??smooth((r-.5)/5.65),u=max(0,min(1,(r-.65)/3.65));
   const walk=u-.64*sin(2*PI*u)/(2*PI),hop=smooth((r-4.3)/1.12),curl=smooth((r-5.42)/1.23);
   const writing=f?f.writing:1-smooth(r/.64),pace=smooth((r-.58)/.6)*(1-smooth((r-3.94)/.48)),arc=sin(hop*PI);
   if(writing>.98)writingTime+=min(.08,t-last);
   last=t;if(reduced)writingTime=4.3;
   if(layout!==flags)cache(g,flags);
   const closed=cozy?.blind??0;
   // The photographic layer is cleaned and redrawn during the fabric gesture.
   c.drawImage(day,0,0,1000,562);surroundings(0);blind(0,closed,cozy?.cord??0,cozy?.swing??0);
   if(dusk>0){c.globalAlpha=dusk;c.drawImage(night,0,0,1000,562);surroundings(1);blind(1,closed,cozy?.cord??0,cozy?.swing??0);c.globalAlpha=1}
   c.drawImage(plates[0],0,0,1000,562);
   const inBed=!f&&r>5.18;
   if(!inBed)quilt(t,0,cozy);
   if(fairy)for(const x of [103,897])place(x,21,.86,0,()=>lights(t,false));
   // Sunlight catches a few floating flecks of wool.
   for(let j=0;j<23;j++){
    const a=j*17.6+t*.67;
    oval(250+(j*83)%508+sin(a)*15,78+(j*127)%346+24*cos(a*.54),1.6,1.6,'rgba(255,252,211,'+(.24+.22*cos(a))+')')
   }
   const x=222+327*walk+210*hop-52*curl;
   const y=441+19*walk+6*sin(walk*PI)-80*hop-88*arc+12*curl+12*sin(PI*curl)-(Wardrobe.outfit.hat?46:21)*(1-smooth((r-.5)/.66));
   const size=308-20*walk+8*hop+(Wardrobe.outfit.hat?28:0)*curl;
   const downLook=writing*(.65+.33*sin(writingTime*4));
   const blink=max(smooth(curl*1.72),reduced?0:max(0,cos(2.1*t+sin(t*.52)))**170);
   const plant=smooth((r-4.03)/.24)*(1-smooth((r-4.26)/.29));
   const land=smooth((r-5.17)/.28)*(1-smooth((r-5.45)/.35));
   const turn=(bed?1:-1)*(.92*pace+.45*arc);
   if(flags[2]){Garden.paint(c,t);if(f?.kind!=='water')can(null,t)}
   if(flags[3]&&f?.pull>0)rect(149,145,18,48,1,down(145,48,'#351e0c','#7b451f','#43270e'));
   if(writing>0)glow(214,385,92,14,'rgba(70,33,11,'+.54*writing+')');
   if(curl>0&&!f)glow(684,358,112,53,'rgba(63,29,11,'+.68*curl+')');
   if(f){
    if(!f.front)outing(f,t,pose,cub,blink)
   }else{
   shadow(x,y+80*arc,(72+22*arc),9);
   pose({time:t,phase:walk*PI*6,pace,turn,stride:68,up:downLook-.47*arc,look:writing*(-.4+.38*sin(writingTime*4.2))+.39*turn,
     blink,crouch:plant*.86+land*.72+writing*(.12+.1*sin(t*4)),lean:.3*turn+writing*.29*sin(writingTime*4.2),wave:arc*.64,
     nap:.49*curl,drowse:curl*.25,curl,uncovered:1-(cozy?.blanket??1),writing,pat:{flop:.82*curl,tilt:-1.22*curl},outfit:Wardrobe.outfit});
   c.drawImage(cub,x-size/2,y-size*396/430,size,size);
   if(curl>.38)snooze(t,curl);
   if(inBed)quilt(t,curl,cozy)
   }
   c.drawImage(table,0,0,table.width*1000/g.canvas.width,562);
   if(writing>0)glow(225,315,101,20,'rgba(72,35,11,'+.47*writing+')');
   note(writingTime,writing);
   if(f?.front)outing(f,t,pose,cub,blink);
   if(dusk>0||closed>.01){
    // The shade screens the upper wall. Keep the lit oak and paper warm at night.
    const tint=c.createRadialGradient(138,328,12,138,328,232);
    for(const [offset,alpha] of [[0,.015],[.35,.08],[.72,.29],[1,.34]]){
     tint.addColorStop(offset,'rgba(9,28,77,'+Math.max(dusk,closed*.34)*(lamp?alpha:.34)+')')
    }
    rect(0,0,1000,562,0,tint);
    glow(814,337,258,171,'rgba(255,185,88,'+.14*dusk+')');
    if(fairy)for(const x of [103,897])place(x,21,.86,0,()=>lights(t,dusk))
   }
   if(lamp){
    c.save();c.globalCompositeOperation='screen';
    glow(109,257,33,29,'rgba(255,183,64,'+(.3+dusk*.62)+')');
    place(130,293,1,-.5,()=>glow(0,0,46,82,'rgba(255,165,44,'+(.06+dusk*.23)+')'));
    glow(149,333,129,23,'rgba(255,193,77,'+.31*dusk+')');c.restore()
   }
   if(!f&&curl>.6){
    for(let i=0;i<3;i++){
     const p=(t/3.5+i/3)%1;
     c.save();c.globalAlpha=sin(p*PI)*smooth((curl-.6)/.4);
     place(708+30*p+7*sin(7*p),246-96*p,.75+p*.6,.13*sin(t+i),()=>{
      c.font='800 25px Manrope, sans-serif';c.fillStyle='#fff3c7';c.shadowColor='#343568';c.shadowBlur=4;c.fillText('z',0,0)
     });c.restore()
    }
   }
   return {x:f?.x??x,y:f?.y??y,size:f?.size??size,dusk,curl:f?0:curl,writing}
  }
 }
 return {prepare,icon}
})();
