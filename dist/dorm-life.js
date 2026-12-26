'use strict';
// Each outing has an approach, a pause and a return. The same path brings
// a book or watering can back to its exact spot, even on an early recall.
const DormLife=(()=>{
 const {min,max,PI,sin}=Math;
 const clamp=x=>max(0,min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
 const mix=(a,b,f)=>a+(b-a)*f;
 const journeys={
  book:[5.75,8.6],water:[3.85,3.35],rug:[3.95,3.5],walk:[5.7,2.15]
 };
 function start(kind,reduced=false){
  const [length,pause]=journeys[kind];
  return {kind,length,pause,at:reduced?length:0,rest:reduced?.8:0,back:false,far:756+Math.random()*122}
 }
 function step(a,dt,stop){
  if(stop&&!a.back){
   if(a.kind==='water')a.at-=1.61*ease((a.rest-1.12)/1.04);
   a.rest=0;a.back=true
  }
  if(a.back){a.at=max(0,a.at-dt*(stop?1.36:1));return a.at<=0}
  if(a.at<a.length)a.at=min(a.length,a.at+dt);
  else if((a.rest+=dt)>=a.pause){
   if(a.kind==='water')a.at=2.24;
   a.back=true
  }
  return false
 }
 function sample(a,t){
  const {kind,back,rest}=a,dir=back?-1:1;
  // Lower the can exactly once. He is free to bounce after setting it down.
  const r=kind==='water'&&!back?a.at-1.61*ease((rest-1.12)/1.04):a.at;
  const ramp=(s,d)=>ease((r-s)/d),pulse=(s,d)=>sin(PI*clamp((r-s)/d))**2;
  const hat=Wardrobe.outfit.hat,desk=441-(hat?46:21);
  const writing=1-ramp(0,.58);
  const f={kind,writing,x:222,y:desk,size:308,phase:0,pace:0,turn:0,lean:0,up:writing*.88,look:-.36*writing,
   grip:0,sit:0,crouch:0,wave:0,front:false,rest,shadowY:442,label:back?'Returning':'Exploring'};
  function stroll(from,to,cycles){
   const v=clamp((r-from)/(to-from)),w=v-.47*sin(2*PI*v)/(2*PI);
   f.pace=ease(v*6)*ease((1-v)*6);f.phase=w*PI*2*cycles;
   f.turn=.94*dir*f.pace;f.lean=.24*f.turn;f.look=.62*f.turn;
   return w
  }
  if(kind==='book'){
   const hop=ramp(.56,.91),reach=ramp(1.43,.62),pull=ramp(2.05,.87),jump=ramp(3.08,1.18);
   const slide=stroll(4.22,5.22,1),settle=ramp(5.08,.67);
   f.label=back?(r<.72?'Settling in':'Returning book'):r<2.12?'Choosing a book':r<5.25?'Carrying a book':'Reading';
   f.x=222+42*hop-31*reach+34*pull+128*jump+108*slide;
   f.y=desk+(326-desk)*hop-41*sin(PI*hop)-12*reach+12*pull+167*jump-117*sin(PI*jump)+12*slide;
   f.shadowY=441-115*hop+167*jump+12*slide;
   f.size=308-53*hop+39*jump+15*slide;
   f.crouch=.65*pulse(.25,.55)+.43*pulse(1.22,.42)+.72*pulse(2.73,.64)+.77*pulse(4.04,.48);
   f.front=hop>.68;f.sit=settle;
   f.turn+=-.73*reach*(1-pull)+.54*dir*sin(PI*jump);
   f.lean+=-.72*reach*(1-pull)+.16*settle*sin(2*t);
   f.up+=-.72*ramp(.45,.62)*(1-pull)+settle*.97;
   f.look+=-.8*ramp(.45,.8)*(1-pull)+settle*(.69*sin(rest*2.5)-.13);
   f.grip=reach;f.pull=pull;f.open=ramp(5.15,.6);
   f.flip=back?0:ease((rest%3.2-2.28)/.87);
   f.nod=settle*(.52+.36*sin(rest*2.4));
   return f
  }
  const water=kind==='water',rug=kind==='rug',end=water?2.52:rug?3.21:5.7;
  const w=stroll(.57,end,water?2:rug?2.5:5);
  f.x=mix(222,water?405:rug?497:a.far,w);
  f.y=mix(desk,441,ramp(.52,.58))+(water?-5:rug?59:74)*w+10*sin(PI*w);
  f.size=308-(water?-10:10)*w;f.shadowY=441+(f.y-441)*w;
  if(water){
   const bend=pulse(2.32,.98),raise=ramp(2.85,1),tilt=ramp(3.42,.43);
   f.label=back?(a.watered?'Heading back':'Putting can back'):r<3.43?'Getting the can':'Watering';
   f.crouch=1.32*bend;f.lean+=.46*bend-.47*raise+.14*tilt*sin(4*t);
   f.turn+=.43*ramp(2.18,.47);f.up+=bend*.86-.16*raise;f.look+=.8*w;
   f.grip=ramp(2.36,.5);f.raise=raise;f.tilt=tilt;
   f.pour=tilt*(back?0:1-ease((rest-.84)/.29));
   if(a.watered&&!back){
    const joy=ease((rest-2.12)/.26)*(1-ease((rest-a.pause+.54)/.44));
    const hop=Math.max(0,Math.sin((rest-2.28)*Math.PI*2.5));
    f.label=rest<1.24?'Watering':rest<2.12?'Growing!':a.first?'First flower!':'New growth';
    f.x-=12*joy;f.look=.94;f.up-=.89*joy;f.turn+=.29*joy;
    f.lean+=.35*joy*sin(t*5);f.wave=joy;
    if(a.first){
     f.cheer=joy;f.wave=0;f.x-=42*joy;f.y-=(hop*52+13)*joy;f.crouch+=.46*(1-hop)*joy;
     f.love=joy*(.8+.2*hop);f.look*=1-joy*.7
    }
   }
   f.canX=441+46*raise;f.canY=415-80*raise+2*raise*sin(t*3);
   f.angle=-.15*sin(PI*raise)+tilt*(.4+.045*sin(t*3.4));f.front=false;
  }else{
   const stop=ramp(end-.27,.27),watch=ramp(end-.44,.44);
   f.front=f.x>461;
   f.sit=rug?ramp(3.17,.78):0;
   f.label=back?'Heading back':rug&&r>3.5?'Rug break':'Exploring';
   f.look+=watch*sin(2.32*t)*.91;f.turn+=.17*watch*sin(t*2.32-.44);
   f.up-=.83*watch;f.lean+=.43*stop*sin(2.4*t);
   f.wave=stop*(back?0:sin(PI*clamp((rest-.19)/1.27))**2);
   f.nod=f.sit*.52;
  }
  return f
 }
 return {start,step,sample}
})();
