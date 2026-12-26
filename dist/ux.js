'use strict';
// Route-local history: never take a direct visitor away from PULSE.
const PulseUX=(()=>{
 let active=null,restore=null,scrollTimer,leaving=false,link=null;
 const routeKey=()=>location.hash||'#home';
 const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2);
 const meta=()=>history.state?.pulseNav;
 function describe(hash){
  const [page,id]=hash.replace(/^#/,'').split('/');
  if(page==='explore'){
   const record=pulseIndex.find(r=>r.id===id);
   return {name:Intel.caption(record?.k||id),detail:!!record}
  }
  return {name:({home:'Home',study:'Study in Korea',tools:'Business lab',practice:'Cases',notebook:'My notebook',saved:'Practice bookmarks'})[page]||pageName(page),detail:page==='practice'&&!!id}
 }
 function fallback(page,id){
  if(page==='explore'){
   const r=pulseIndex.find(x=>x.id===id),k=r?.k||id;
   if(r)return {href:'#explore/'+k,name:Intel.caption(k)};
   const href=k==='saved'?'#notebook':Intel.section()==='study'?'#study':'#tools';
   return {href,name:describe(href).name};
  }
  if(page==='practice'&&id)return {href:'#practice',name:'Cases'};
  if(page==='saved')return {href:'#notebook',name:'My notebook'};
  return {href:'#home',name:'Home'}
 }
 function write(value){
  try{history.replaceState({...history.state,pulseNav:value},'');return true}catch{return false}
 }
 function remember(){
  if(!active||leaving||meta()?.id!==active.id||routeKey()!==active.hash)return;
  const snap={...active,scroll:scrollY,link,
    context:state.page==='explore'?Intel.capture():state.page==='practice'?{filter:filter4}:null};
  write(snap);active=snap;
 }
 function before(){
  clearTimeout(scrollTimer);remember()
 }
 function enter(page,id){
  clearTimeout(scrollTimer);leaving=false;
  const previous=active,hash=routeKey(),found=meta(),same=previous?.id===found?.id&&previous?.hash===hash;
  const known=found?.hash===hash&&!!found.id;
  active=known?found:{id:newId(),hash,prev:previous&&previous.hash!==hash?previous.hash:null,scroll:0,link:null};
  link=active.link||null;
  restore=known?active:null;
  if(!known)write(active);
  if(restore?.context){
   if(page==='explore')Intel.restore(restore.context);
   if(page==='practice'&&['All','To try','Completed','Saved'].includes(restore.context.filter))filter4=restore.context.filter;
  }else if(page==='practice'&&!id&&!same)filter4='All';
 }
 function navigation(){
  const page=state.page,id=state.selected;
  if(page==='home')return '';
  const parent=fallback(page,id),prior=active?.prev;
  const back=prior?describe(prior):null;
  const label=back?.detail?'Back':back?'Back to '+back.name:'Back to '+parent.name;
  // Only one return action; a category shortcut is useful after cross-module jumps.
  const detail=page==='explore'&&!!pulseIndex.find(r=>r.id===id)||page==='practice'&&!!id;
  const extra=detail&&prior&&prior!==parent.href;
  return '<nav class="px-return'+(detail?' px-detail':'')+'" aria-label="Page navigation">'+
    (prior?'<button data-px-back class="px-back">'+atlasIcon('previous')+'<span>'+esc(label)+'</span></button>':'<a class="px-back" href="'+parent.href+'">'+atlasIcon('previous')+'<span>'+esc(label)+'</span></a>')+
    (extra?'<a class="px-parent" href="'+parent.href+'">All '+esc(parent.name.toLowerCase())+'</a>':'')+'</nav>'
 }
 function enhance(){
  const main=$('#main');if(!main||state.page==='home'||main.querySelector('.px-return'))return;
  const wrap=main.querySelector(':scope > .ink')||main;
  wrap.insertAdjacentHTML('afterbegin',navigation());
 }
 function apply(focus=true){
  if(!restore||restore.id!==active?.id)return;
  let target=null;
  if(restore.link){
   const anchors=[...document.querySelectorAll('#main a[href^="#"]')].filter(a=>a.getAttribute('href')===restore.link.href&&a.getClientRects().length);
   target=anchors.sort((a,b)=>Math.abs(a.getBoundingClientRect().top+scrollY-restore.link.y-restore.scroll)-Math.abs(b.getBoundingClientRect().top+scrollY-restore.link.y-restore.scroll))[0];
  }
  window.scrollTo({top:restore.scroll||0,behavior:'instant'});
  if(target){window.scrollBy({top:target.getBoundingClientRect().top-restore.link.y,behavior:'instant'});if(focus)target.focus({preventScroll:true})}
  else if(focus)p04FocusHeading();
 }
 function finish(was){
  if(restore){apply(); if(!document.querySelector('#pi-content')){restore=null;link=null}}
  else{window.scrollTo({top:0,behavior:'instant'});if(was)p04FocusHeading()}
 }
 function contentReady(el){
  if(!el?.isConnected||!restore)return;
  requestAnimationFrame(()=>{if(el.isConnected&&restore){apply(false);restore=null;link=null}})
 }
 function linkFor(e){
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.hash===location.hash||a.target==='_blank'||a.classList.contains('p04-skip'))return;
  const isMain=!!a.closest('#main');
  link=isMain?{href:a.getAttribute('href'),y:a.getBoundingClientRect().top}:null;
  before();
 }
 function share(){
  const address=location.origin+location.pathname+location.hash;
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText(address).then(()=>toast('Link copied. Ready to share.')).catch(()=>showLink(address))}
  else showLink(address);
 }
 function showLink(address){
  openModal('Share this page','<p>Copy this link to send this page to a friend.</p><label for="px-share">Page link</label><input id="px-share" readonly value="'+esc(address)+'" style="width:100%"><button class="btn" data-action="close-modal">Done</button>');
  const el=$('#px-share');el.focus();el.select()
 }
 history.scrollRestoration='manual';
 document.addEventListener('click',linkFor,true);
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-px-back],[data-px-share],[data-px-close-search]');
  if(!b)return;
  if(b.hasAttribute('data-px-back')){
   if(leaving)return;before();leaving=true;history.back();
   setTimeout(()=>{if(leaving)leaving=false},1500);
  }else if(b.hasAttribute('data-px-share'))share();else $('#palette').close();
 });
 window.addEventListener('scroll',()=>{if(restore) return;clearTimeout(scrollTimer);scrollTimer=setTimeout(remember,120)},{passive:true});
 for(const event of ['change','input','click'])document.addEventListener(event,()=>queueMicrotask(()=>{if(!restore)remember()}));
 window.addEventListener('pagehide',before);
 return {before,enter,enhance,finish,contentReady}
})();
