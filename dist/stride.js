'use strict';
// Separate joints in the original 430-unit portrait. Pose in world units,
// project toward the screen, and use the distance travelled as the gait clock.
function hoduStride(canvas,photo){
 const rigs=new Map();
 return pose=>{
  const look=pose.outfit||Wardrobe.outfit;
  if(!rigs.has(look.jacket))rigs.set(look.jacket,knittedCub(canvas,Wardrobe.yarn(photo,look)));
  rigs.get(look.jacket)({...pose,outfit:look})
 }
}
function knittedCub(canvas,photo){
 const g=canvas.getContext('2d'),{sin,cos,PI,abs,min,max}=Math;
 const dot=(x,y,w,h)=>{const p=new Path2D();p.ellipse(x,y,w,h,0,0,2*PI);return p};
 function part(mask,x,y,w,h,finish){
  const off=document.createElement('canvas');off.width=w;off.height=h;
  const c=off.getContext('2d');c.translate(-x,-y);
  c.filter='blur(1.25px)';c.fill(typeof mask==='string'?new Path2D(mask):mask);c.filter='none';
  c.globalCompositeOperation='source-in';c.drawImage(photo,0,0,430,430);c.globalCompositeOperation='source-over';
  if(finish)finish(c);
  return (ctx,cx=0,cy=0)=>ctx.drawImage(off,x-cx,y-cy)
 }
 const fur=part(dot(203,120,22,22),176,93,54,54);
 const eyes=[[179,160],[273,136]], pupils=eyes.map(([x,y])=>part(dot(x,y,21,21),x-24,y-24,48,48));
 const head=part('M58 90 Q66 32 144 56 Q199 21 256 37 C284 -22 383 10 339 96 Q366 144 345 190 Q313 237 172 240 Q145 232 123 205 L104 193 L99 154 Q54 134 58 90Z',44,0,325,249,c=>{
  eyes.forEach(([x,y])=>fur(c,203-x,120-y))
 });
 const tail=part('M323 382Q344 346 335 333L344 309C306 240 398 251 385 327Q381 374 323 385Z',312,250,88,148);
 const patch=part(dot(247,276,15,18),229,256,36,42);
 const knit=document.createElement('canvas');knit.width=185;knit.height=144;
 const cloth=knit.getContext('2d');
 for(let y=0;y<144;y+=30)for(let x=0;x<185;x+=38)
  cloth.drawImage(photo,182,266,38,30,x,y,38,30);
 cloth.globalCompositeOperation='source-atop';
 const falloff=cloth.createRadialGradient(93,65,26,93,62,94);
 falloff.addColorStop(0,'rgba(10,19,56,0)');falloff.addColorStop(1,'rgba(0,12,65,.62)');
 cloth.fillStyle=falloff;cloth.fillRect(0,0,185,144);
 const sleeve=part(dot(295,283,29,34),260,244,70,76);
 const paw=part(dot(276,313,28,19),243,289,66,48);
 // The soles are underneath. Use unmarked white plush for the instep.
 const foot=part(dot(274,314,23,15),245,291,62,44,c=>{
  c.globalCompositeOperation='source-atop';
  const shade=c.createLinearGradient(0,295,0,331);
  shade.addColorStop(0,'#fffdf356');shade.addColorStop(.65,'#fffdf311');shade.addColorStop(1,'#894a262e');
  c.fillStyle=shade;c.fillRect(245,291,62,44)
 });
 const pad=part(dot(97,225,32,32),60,185,75,79);
 const muzzle=part(dot(235,188,24,18),205,164,60,50);
 // Replace the open smile with a small sleeping muzzle behind the nose.
 const chin=part(dot(200,213,15,15),180,193,40,40);
 const nose=part(dot(231,160,12,8),215,149,32,22);
 const smooth=x=>(x=max(0,min(x,1)),x*x*(3-2*x));
 function draw(sprite,x,y,angle,w,h,cx,cy){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(w,h);sprite(g,cx,cy);g.restore()
 }
 function soft(x,y,rx,ry,dark,light){
  const shade=g.createRadialGradient(x-rx*.22,y-ry*.35,1,x,y,max(rx,ry));
  shade.addColorStop(0,light);shade.addColorStop(1,dark);
  g.fillStyle=shade;g.fill(dot(x,y,rx,ry))
 }
 return ({outfit,time,phase=0,pace=0,look=0,up=0,turn=0,lean=0,crouch=0,wave=0,blink=0,talk=0,climb=0,carry=0,swing=0,wiggle=0,nap=0,drowse=0,landing=0,pat={},curl=0,writing=0,sit=0,nod=0,cheer=0,stride=0,food=null,uncovered=0})=>{
  if(food){
   pat={love:food.joy};talk=wave=0;look=turn=nap=0;
   blink=food.joy;up=.6*(1-food.joy);
   lean=.29*sin(food.age*.006);crouch=.4*food.lift+.23*food.chew
  }
  const {love=0,flop=0,tilt:roll=0,nuzzle=0,tuck=0,wig=0}=pat;
  const s=430, slow=sin(time*1.64),breath=(sin(time*2.35)*2.3+sin(time*1.13)*1.1)*(1-nap)+slow*5*nap;
  const kick=sin(8.4*wiggle+.6*sin(3.2*wiggle)), droop=nap*(1+.05*slow);
  const reach=carry*(1-.08*cos(5*wiggle));
  const bob=pace*(8*cos(2*phase+.34)-3),sway=12*cos(phase+.18)*pace;
  const cuddle=flop*(.5+.5*sin(time*10));
  const pStride=sign=>phase+(sign>0?PI:0);
  const lift=46*sit+breath+bob+crouch*21+landing*18+13*tuck+love*5+droop*41, tilt=lean*.095+sway*.0048-.037*wig;
  const yaw=turn*.94+look*.095, side=sin(yaw),forward=cos(yaw);
  
  g.setTransform(canvas.width/s,0,0,canvas.height/s,0,0);g.clearRect(0,0,s,s);
  g.save();g.translate(215,0);
  if(outfit.hat){
   const fit=outfit.hat==='cap'?.851:.884;
   g.translate(0,396*(1-fit));g.scale(fit,fit)
  }
  g.globalAlpha=1-.76*carry;g.fillStyle='#532c1718';g.fill(dot(0,396,103-pace*18-32*carry+nap*13,12-5*carry));g.globalAlpha=1;
  // Tuck the hind paws before rolling over, then relax into a belly-up wiggle.
  if(roll){
   const fit=1-.154*flop-.085*abs(sin(2*roll));
   g.translate(0,215+48*flop+12*curl);g.rotate(roll);g.scale(fit,fit);g.translate(0,-215)
  }
  // A held cub pivots near the scruff. The feet lag behind the hand.
  g.translate(0,115);g.rotate(.18*swing);g.translate(0,-115);
  if(curl){g.save();g.translate((-71+8*uncovered)*curl,(76-36*uncovered)*curl*curl)}
  const project=(x,z)=>[x*forward+z*side,z*forward-x*side];
  const tailSide=1-2*smooth((turn-.06)/.68);
  const wag=.21*sin(time*2.9)*(1-nap)+.19*sin(phase-.82)*pace-.29*swing+.16*kick*carry+.25*love*sin(time*7)+.27*flop;
  if(curl)g.globalAlpha=1-smooth((curl-.18)*2);
  draw(tail,tailSide*55,345+lift*.48,tailSide*(.23+wag+.68*nap),tailSide*.94,.95,325,380);
  if(curl)g.globalAlpha=1-smooth(curl*2);
  Wardrobe.back(g,outfit,sway,270+lift,1,tilt+.046*sin(time*3)+.09*pace*sin(phase)-.16*swing,side);
  if(curl)g.globalAlpha=1;
  function leg(sign){
   const p=pStride(sign),swing=sin(p);
   // Linear stance matches ground speed. The raised foot swings past
   // the planted one, toes leading and heel touching down first.
   const air=max(0,cos(p)),rise=air*pace;
   const plant=2*Math.asin(swing)/PI;
   const shank=(plant+.34*air*swing)*stride*pace;
   const [x,z]=project(sign*(49+sit*33+nap*20+carry*(9+sign*kick*8)+flop*16),shank),q=1+z/710;
   const h=367+sit*2-rise*(34+climb*5)+min(0,lift*.1)+carry*(7+sign*kick*9)-nap*4-flop*15+sign*wig*13;
   const hip=project(sign*41,0)[0]+sway;
   const ky=327+(lift-nap*41)*.47;
   g.save();g.translate(hip,ky);g.rotate(Math.atan2(hip-x,h-ky));
   const l=Math.hypot(x-hip,h-ky);
   soft(0,l*.49,31*q,l*.5+14,'#cfb7a3','#fff6ef');g.restore();
   draw(foot,x,h,sign*(-.11-.24*sit-.35*nap+.27*wig)+.28*air*swing*pace+.26*carry*kick,q*(1.72+.2*sit),q*(1.84+.37*sit+.27*rise+.23*nap+.2*flop),274,314)
  }
  const far=side>=0?1:-1;
  function feet(){
   g.save();if(curl)g.globalAlpha=1-smooth(curl*2);leg(far);leg(-far);g.restore()
  }
  if(nap<.38&&sit<.5)feet();
  function arm(sign){
   const [x,z]=project(sign*(77+cheer*4),-sin(pStride(sign)-.34)*27*pace);
   const q=1+z/490, hello=sign===-1?wave:0;
   const pawBeat=sin(10.2*wiggle+sign*1.22+.59*sin(4*wiggle));
   const r=sign*(-.32+.1*sin(phase)*pace+.86*nap-reach*(.72+.47*pawBeat))
    -sign*cheer*(2.45+.23*sin(time*14))+hello*(1.95+.30*sin(time*15))+.65*sin(pStride(sign)-.32)*side*pace-.28*swing
    +sign*(.62*love-flop*(1.69+.36*cuddle));
   g.save();g.globalAlpha=(1-writing)*(1-smooth(curl*1.4));g.translate(x+sway,255+lift);g.rotate(r);g.scale(q,q);
   if(!Wardrobe.cuff(g,outfit,sign,0,51,70,91))draw(sleeve,0,26,0,1.07,1.19,295,283);
   const showPad=max(cheer,flop,smooth((reach-.08)/.65),smooth((hello-.30)/.3));
   if(showPad<1)draw(paw,0,58,0,.94,1.18,276,313);
   if(showPad>0){
    g.globalAlpha=showPad*(1-smooth(curl*1.4));
    draw(pad,0,61+carry*4*pawBeat,-r+sign*carry*.3*pawBeat,.86,.86,97,225)
   }
   g.restore()
  }
  if(pace>.05)arm(far);
  g.save();g.translate(sway,281+lift);g.rotate(tilt);
  soft(0,29,76,47,'#c8b3a3','#fffbf3');
  g.clip(dot(0,-3,86,70));g.drawImage(knit,-92,-74);
  if(!outfit.jacket)draw(patch,17+side*58,-2,0,forward,1,247,276);
  Wardrobe.jacket(g,outfit,0,-1,1,1,0,side);g.restore();
  if(nap>=.38||sit>=.5)feet();
  if(curl&&uncovered){
   g.save();g.globalAlpha=smooth(curl)*uncovered;
   const h=lift+351;
   draw(foot,19,h+4,-.42,1.03,1.08,274,314);
   draw(foot,-24,h-8,.21,1.12,1.16,274,314);
   g.restore()
  }
  if((!food||food.hold===0)&&!cheer){
   if(pace<=.05)arm(far);arm(-far)
  }
  if(curl)g.restore();
  const hx=sway+lean*16+side*17-16*nap,hy=232+nod*12+lift+3*sin(time*2.4-.65)+34*droop+11*drowse-7*carry+landing*9+love*(8+4*sin(time*5));
  g.save();g.translate(hx,hy);g.rotate(.082+tilt+.055*sin(time*1.8)*(1-nap)+.08*look-.31*nap-.09*drowse-.115*swing+.105*nuzzle+.053*love*sin(time*5)+.12*wig);
  g.scale(.946-.074*side*side,.92-.035*nod-.045*crouch-.035*landing);
  if(curl){g.translate(0,-104);g.rotate(.99*curl);g.translate(0,104)}
  head(g,210,230);
  for(const [j,[x,y]] of eyes.entries()){
   const dx=x-210+look*6+side*6,dy=y-230+up*5;
   if(blink>.85){
    g.strokeStyle='#34231f';g.lineCap='round';g.lineWidth=5+2.6*love;g.beginPath();
    g.moveTo(dx-13,dy+3);g.quadraticCurveTo(dx,dy+8-29*love,dx+13,dy-3);g.stroke()
   }else draw(pupils[j],dx,dy,0,1-.08*side,1-blink,x,y)
  }
  if(love>0){
   g.save();g.globalAlpha=love;
   draw(muzzle,25,-42,0,1+.24*love,1+.18*love,235,188);
   g.fillStyle='#ff709565';
   g.fill(dot(-47,-46,18,10));g.fill(dot(89,-81,18,10));
   g.restore()
  }
  if(talk>0)draw(muzzle,25,-42+talk*1.9,0,1,1+talk*.12,235,188);
  if(nap>.1){
   g.globalAlpha=smooth((nap-.1)/.5);
   draw(chin,25,-43,0,1.7,1.45,200,213);
   draw(nose,21,-70,0,1,1,231,160);
   g.strokeStyle='#683533';g.lineWidth=4;g.lineCap='round';
   g.beginPath();g.moveTo(22,-64);g.lineTo(24,-57);g.bezierCurveTo(20,-49,13,-48,10,-52);
   g.moveTo(24,-57);g.bezierCurveTo(30,-50,38,-54,38,-59);g.stroke()
  }
  if(curl)g.globalAlpha=1-smooth(curl*2);
  Wardrobe.head(g,outfit,[[-31,-70],[63,-94]],-.16+.13*sin(time*3.1)+.24*pace*sin(phase-.55)+.18*swing+.27*wig);
  g.restore();
  if(cheer){arm(far);arm(-far)}
  if(food&&food.hold>0){
   const {lift:raise,chew,hold,size,n}=food;
   const x=10+14*raise+3*sin(food.age*.007);
   const y=290-raise*(54+13*n)-chew*9;
   const gap=48*size+8;
   const hands=[];
   for(const sign of [-1,1]){
    const u=sign*92*(1-hold)+(x+sign*gap)*hold;
    const v=312*(1-hold)+(y+12)*hold;
    const ax=sign*74,ay=267+lift,theta=Math.atan2(ax-u,v-ay);
    const d=Math.hypot(ax-u,v-ay);
    if(!Wardrobe.cuff(g,outfit,sign,u,v,68,d+38,theta))draw(sleeve,(ax+u)*.5,(ay+v)*.5,theta,1.06,(d+48)/68,295,283);
    hands.push([u,v,sign])
   }
   Snacks.draw(g,food,x,y,145);
   for(const [u,v,s] of hands)draw(paw,u,v,s*.48,1.09,1.39,276,313)
  }
  g.restore()
 }
}
