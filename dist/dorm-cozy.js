'use strict';
// Two independent textile gestures. These values live in stage coordinates,
// not in CSS pixels, so touch, mouse and responsive layouts behave alike.
const DormCozy=(()=>{
 const clamp=n=>Math.max(0,Math.min(1,n));
 const storage='pulse_dorm_cozy_v1';
 const create=()=>({blind:0,blanket:1,blindTarget:0,blanketTarget:1,cord:0,swing:0,pull:0,blanketLift:0});
 function restore(state,raw){
  const v=typeof raw==='string'?JSON.parse(raw):raw;
  for(const k of ['blind','blanket'])if(v?.[k]===0||v?.[k]===1)state[k]=state[k+'Target']=v[k]
 }
 const read=s=>{try{restore(s,pulseGuardRaw(storage,raw=>{const x=JSON.parse(raw);return pulseObj(x)&&Object.entries(x).every(([k,v])=>['blind','blanket'].includes(k)&&[0,1].includes(v))}))}catch{}};
 const save=s=>{try{pulseSetRaw(storage,JSON.stringify({blind:s.blindTarget,blanket:s.blanketTarget}))}catch{}};
 function begin(s,kind,point,id){
  return {kind,id,point,initial:s[kind],target:s[kind+'Target'],moved:false}
 }
 function shift(s,d,p){
  const dx=p.x-d.point.x,dy=p.y-d.point.y;
  if(!d.moved&&Math.hypot(dx,dy)<8)return false;
  d.moved=true;
  // Down draws the blind. Up or toward the pillow pulls the covers up.
  const delta=d.kind==='blind'?dy/135:(-dx-.65*dy)/185;
  const target=clamp(d.initial+delta);
  s[d.kind+'Target']=target;
  if(d.kind==='blind'){s.pull=Math.max(-13,Math.min(39,dy*.22));s.swing=Math.max(-.19,Math.min(.19,dx*.006))}
  else s.blanketLift=Math.max(-5,Math.min(12,-dy*.12));
  d.delta=delta;return true
 }
 function release(s,d,cancel=false){
  if(!d.moved)return false;
  s[d.kind+'Target']=cancel?d.target:Math.abs(d.delta)>.10?Number(d.delta>0):d.target;
  s.pull=0;s.blanketLift=0;s.swing*=.5;return true
 }
 function toggle(s,k){s[k+'Target']=s[k+'Target']>.5?0:1}
 function step(s,dt,reduced,drag){
  const a=reduced?1:1-Math.exp(-(drag?19:7.3)*dt);
  for(const k of ['blind','blanket']){
   s[k]+=(s[k+'Target']-s[k])*a;
   if(Math.abs(s[k]-s[k+'Target'])<.001)s[k]=s[k+'Target']
  }
  s.cord+=(s.pull-s.cord)*(reduced?1:1-Math.exp(-12*dt));
  s.swing*=reduced?0:Math.exp(-6*dt)
 }
 return {create,read,save,restore,begin,shift,release,toggle,step}
})();
