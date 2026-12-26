'use strict';
// A pour counts after the water lands, exactly once per outing.
// Trial growth is kept separate from the student's earned planter.
const Garden=(()=>{
 const {sin,cos,PI,min,max}=Math;
 const clamp=x=>max(0,min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
 const key='pulse_hodu_blossoms_v1';
 let actual=0,demo=0,trial=false,began=-100,atlas;
 function load(preview){
  trial=preview;began=-100;
  try{
   const v=Number(pulseGuardRaw(key,raw=>/^(0|[1-9][0-9]*)$/.test(raw)&&Number.isSafeInteger(Number(raw))));
   if(Number.isSafeInteger(v)&&v>=0)actual=max(actual,v)
  }catch{}
 }
 const count=()=>trial?demo:actual;
 const progress=()=>{
  const n=count();
  return n<3?['Sprout · 0/3','New leaves · 1/3','First bud · 2/3'][n]:n===3?'First flower!':n+' waterings'
 };
 function pour(a,t,still){
  if(!a||a.kind!=='water'||a.back||a.recall||a.watered||a.rest<.41)return false;
  a.watered=true;began=still?-100:t;
  if(trial)demo++;
  else{actual++;try{pulseSetRaw(key,String(actual))}catch{}}
  a.first=count()===3;a.pause=a.first?5.35:3.58;
  return true
 }
 const crops=[[43,191,345,417],[460,216,350,357],[891,222,341,359],[10,714,414,392],[430,716,416,392],[901,726,307,376]];
 function paint(c,t,small=false){
  const n=count(),age=t-began;
  const val=n-ease(1-age/1.25);
  const stage=max(0,val),sway=small?0:sin(1.62*t)*1.45;
  const rise=min(stage,6),sprung=age<1.7?sin(age*9)*Math.exp(-2*age):0;
  const base=345,tip=315-24*min(rise,1)-35*clamp(rise-1)-14*clamp(rise-2)-6*max(0,rise-3);
  const scale=1+.09*sprung;
  function draw(id,x,y,w,a=0,dir=1,ax=.5,ay=.5){
   if(w<.15)return;
   const src=crops[id],h=w*src[3]/src[2];
   c.save();c.translate(x,y);c.scale(dir,1);c.rotate(a);
   c.drawImage(atlas,...src,-w*ax,-h*ay,w,h);c.restore()
  }
  function stem(x,y,u,v,bend,w){
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2+bend,(y+v)/2,u,v);
   c.strokeStyle='#3c5d27';c.lineWidth=w;c.stroke();
   c.strokeStyle='#80a343';c.lineWidth=w*.48;c.stroke()
  }
  c.save();c.lineCap='round';
  draw(0,534,385,89);
  const x=536+sway+2*sprung;
  stem(533,base,x,tip,-8,6.5);
  for(const [i,s,at,frac,ang,w] of [[2,-1,-1,.32,.52,40],[1,1,-1,.48,.23,37],[2,1,0,.69,.45,45],[1,-1,0,.82,.17,43],[2,-1,1.1,.54,.38,53],[1,1,1.5,.26,.56,44]]){
   const q=ease(stage-at);
   const y=base+(tip-base)*frac;
   draw(i,531+sway*frac,y,(w+min(rise,4)*1.8)*q*scale,ang-.11*q+.04*sin(t*1.8+at),s,.09,.9)
  }
  const blooms=[[0,0,49,3],[-43,36,40,4],[41,24,39,5],[-31,-2,31,6],[29,-13,36,7]];
  for(let j=0;j<blooms.length;j++){
   const [dx,dy,size,index]=blooms[j],growth=ease((stage-index+1.83)/.83);
   if(!growth)continue;
   const u=x+dx*growth,v=tip+dy;
   if(j)stem(531,base-22,u,v-1,dx*.4,4.2);
   const open=ease(stage-index+1);
   const fresh=n>=8&&j===(n-8)%5;
   const bud=fresh?sin(PI*ease(age/1.4)):0;
   const turn=sin(t*1.43+j)*.065+sprung*.18;
   draw(5,u,v-4,(1-open+bud)*growth*23,turn);
   const color=j===0?3:j%2===0?3:4;
   const petals=n>=8&&Math.floor((n-8-j+(fresh&&age<.7?-1:0))/5)%2===0?7-color:color;
   draw(petals,u,v-5,size*open*(1-bud)*scale,turn+dx*.005)
  }
  c.restore()
 }
 return {load,pour,count,paint,progress,setAtlas(img){atlas=img}}
})();
