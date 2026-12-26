'use strict';
// A stroke changes direction on the crown. Count travel in head widths,
// independent of pixels, mouse polling rate, and frame rate.
function hoduPats(button,small,onPat){
 const {abs,min,max,sin,PI}=Math,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const ease=x=>(x=max(0,min(1,x)),x*x*(3-2*x));
 let prev=null,travel=0,last=-5000,started=0,turns=0,sign=0,run=0;
 let cuddled=-5000,rollAt=-5000,heartsAt=-5000,petAt=-5000,side=1,lean=0;
 const heart='M12 21C10 18 1 13 1 7.6C1 1 9 -1 12 5C15 -1 23 1 23 7.6C23 13 14 19 12 21Z';
 function burst(t,extra=false){
  if(t-heartsAt<580)return;
  heartsAt=t;
  const b=button.getBoundingClientRect(),low=b.top<54,dir=b.left+b.width/2>innerWidth/2?-1:1;
  for(let i=0;i<(reduce.matches?1:extra?5:3);i++){
   const h=document.createElement('i'),d=(i%2?1:-1)*dir;
   h.className='hodu-heart';h.setAttribute('aria-hidden','true');
   h.innerHTML='<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="white" stroke-width="1.4" d="'+heart+'"/><path d="M5 8Q5 5 8 5" stroke="#fff9" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
   const w=(small?14:24)*[.87,1.17,.74,1,.78][i];
   const x=50+d*(i===2?3:i>2?30:22),dx=d*(small?10:29),dy=low?12:-(small?43:69);
   Object.assign(h.style,{width:w+'px',left:'calc('+x+'% - '+w/2+'px)',top:(low?13:7)+'%',color:['#ff577b','#f73764','#ff95aa','#ff784b','#ed3468'][i]});
   button.append(h);
   const frames=reduce.matches?[{opacity:1},{opacity:0}]:[
    {opacity:0,transform:'scale(.15)'},
    {opacity:1,transform:'translate('+dx*.6+'px,'+dy*.2+'px) rotate('+d*17+'deg) scale(1.16)',offset:.2},
    {opacity:1,transform:'translate('+dx*.36+'px,'+dy*.65+'px) rotate('+d*5+'deg) scale(.91)',offset:.65},
    {opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate('+d*21+'deg) scale(.55)'}];
   const fx=h.animate(frames,{duration:1040+i*44,delay:i*108,easing:'ease-out',fill:'both'});
   fx.onfinish=fx.oncancel=()=>h.remove()
  }
 }
 function onHead(e,r=button.getBoundingClientRect()){
  const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  return ((x-.49)/.43)**2+((y-.23)/.265)**2<=1
 }
 function reset(){prev=null;travel=run=turns=sign=0;started=0;last=-5000}
 function sample(e){
  const t=performance.now();
  if(t-rollAt<2750||!e.isPrimary)return;
  const r=button.getBoundingClientRect();
  if(!r.width||!onHead(e,r)){prev=null;return}
  if(t-last>790)reset();
  if(!prev){prev=e;last=t;return}
  const dx=(e.clientX-prev.clientX)/r.width,dy=(e.clientY-prev.clientY)/r.width;
  prev=e;
  const ds=Math.hypot(dx,dy);
  if(ds<.001)return;
  if(!started)started=t;
  const step=abs(dx)>abs(dy)?dx:dy;
  if(step*sign<0&&run>.074){turns++;run=0;sign=0}
  if(!sign)sign=Math.sign(step);
  run+=step*sign;travel+=min(.32,ds);last=t;
  if(!turns&&travel<.62||travel<.19)return;
  lean=max(-1,min(1,((e.clientX-r.left)/r.width-.5)*3));
  if(t-petAt>1250)cuddled=t;
  if(t-petAt>640)onPat();
  petAt=t;
  if(turns>=3&&t-started>1450&&travel>1.48&&!reduce.matches){
   rollAt=t;side=r.left+r.width*.5>innerWidth*.5?-1:1;
   heartsAt=-5000;burst(t,true);reset()
  }else burst(t)
 }
 function pose(t){
  const age=t-rollAt,hold=age<2750;
  const flop=ease((age-200)/760)*(1-ease((age-1830)/730));
  const love=max(ease((t-cuddled)/145)*(1-ease((t-petAt-720)/550)),hold?1-ease((age-2320)/430):0);
  const wave=sin((age-880)*.008)*flop;
  const curl=sin(PI*ease(age/400)),recover=sin(PI*ease((age-2450)/300));
  return {love,flop,tilt:side*(flop*2.01+.095*wave-.1*curl-.09*recover),
   nuzzle:lean*love*(1-flop),tuck:curl+recover,wig:wave}
 }
 return {sample,onHead,pose,active:t=>t-petAt<1310||t-rollAt<2750,
  cancel(){reset();petAt=rollAt=-5000;button.querySelectorAll('.hodu-heart').forEach(h=>h.remove())}}
}
