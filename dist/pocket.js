'use strict';
const Pocket=(()=>{
 const tools=[
  ['Schools','univ'],['Degrees','degree'],['Funding','funding','Scholarships and funding'],['Internships','profile','Internships and competitions'],
  ['Practice','#practice','Practice cases'],['Companies','company'],['Radar','radar','Company Radar'],['Notebook','#notebook'],
  ['Professors','faculty'],['Research','research','Research Lab'],['Groups','groups','Research groups'],['Case Vault','cases'],
  ['Markets','markets','Markets · Compare countries'],['Timelines','dna','Timelines · Business DNA']
 ];
 let page=0,expanded=false;
 function app([name,key,label=name],i){
  const href=key.startsWith('#')?key:'#explore/'+key;
  return `<a class="p-app" href="${href}" aria-label="${label}" title="${label}"><span aria-hidden="true" style="background-position:${.36+33.093*(i%4)}% ${.36+33.093*Math.floor(i/4)}%"></span>${name}</a>`
 }
 function highlights(){
  const available=pulseIndex.filter(r=>!Intel.past(r));
  const deadline=k=>available.filter(r=>r.k===k&&r.due&&r.window==='open_on_retrieval').sort((a,b)=>a.due.localeCompare(b.due))[0];
  const radar=available.filter(r=>r.k==='radar'&&r.when).sort((a,b)=>b.when.localeCompare(a.when))[0];
  const picks=[deadline('funding'),deadline('profile'),radar].filter(Boolean);
  if(!picks.length)return '';
  return `<section class="p-brief" aria-labelledby="glance"><h2 id="glance">At a glance</h2><div class="p-items">${picks.map(r=>{
    const date=(r.due||r.when).slice(0,10);
    const [day,month,year]=new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).split(' ');
    const label=r.due?'Deadline at review':'Radar';
    return `<a class="p-note" href="#explore/${r.id}"><time datetime="${date}"><span>${month}</span>${day}<small>${year}</small></time><span class="p-news"><small>${label} · ${esc(r.host)}</small><strong>${esc(r.name)}</strong></span>${atlasIcon('next')}</a>`
   }).join('')}</div></section>`
 }
 function home(){
  const apps=tools.map(app);
  return `<section class="p-launch${expanded?' p-full':''}" aria-labelledby="p-heading">
   <div class="p-top"><h2 id="p-heading">Explore PULSE</h2>
   <button class="p-toggle" aria-expanded="${expanded}" aria-controls="p-apps">${expanded?'Show fewer':'Show all'}</button></div>
   <div id="p-apps">${[0,8].map(n=>`<div class="p-page">${apps.slice(n,n+8).join('')}</div>`).join('')}</div>
   <div class="p-pages" role="group" aria-label="Shortcut pages">${[0,1].map(n=>`<button aria-label="Show shortcuts page ${n+1} of 2" aria-current="${page===n}" aria-controls="p-apps"></button>`).join('')}</div>
  </section>${highlights()}`
 }
 function setup(){
  const root=document.querySelector('.p-launch');
  if(!root)return;
  root.parentNode.querySelector('[data-pocket-search]').onclick=()=>showCommand();
  const rail=root.querySelector('#p-apps'),toggle=root.querySelector('.p-toggle'),dots=[...root.querySelectorAll('.p-pages button')];
  const move=(n,smooth)=>rail.scrollTo({left:rail.clientWidth*n,behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
  const sync=()=>{
   if(expanded||rail.scrollWidth<=rail.clientWidth)return;
   const n=Number(rail.scrollLeft>rail.clientWidth/2);
   page=n;dots.forEach((b,i)=>b.setAttribute('aria-current',i===page));
  };
  dots.forEach((b,i)=>b.onclick=()=>move(i,true));
  rail.addEventListener('scroll',sync,{passive:true});
  rail.addEventListener('focusin',e=>{
   if(!expanded&&e.target.matches(':focus-visible'))move(Number(rail.lastElementChild.contains(e.target)),false);
  });
  toggle.onclick=()=>{
    expanded=!expanded;
    root.classList.toggle('p-full',expanded);
    toggle.setAttribute('aria-expanded',expanded);
    toggle.textContent=expanded?'Show fewer':'Show all';
    if(!expanded){move(0,false);sync()}
    window.dispatchEvent(new Event("pulse-grid-resize"));
  };
  if(!expanded)move(page,false);
 }
 return {home,setup};
})();
