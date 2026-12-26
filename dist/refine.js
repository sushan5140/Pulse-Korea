'use strict';
const Wayfinding=(()=>{
 const menus={
  study:[['univ','Business schools'],['degree','Degrees & MBAs'],['funding','Scholarships'],['profile','Internships & competitions'],['faculty','Professors'],['groups','Research groups']],
  tools:[['company','Company research'],['dna','Company timelines'],['markets','Compare countries'],['cases','Case Vault'],['radar','Company Radar'],['research','Research Lab']]
 };
 function menu(id){
  return `<div class="shortcuts">${menus[id].map(([k,name])=>`<a href="#explore/${k}">${name}</a>`).join('')}</div>`
 }
 function draw(links,make){
  return links.map(pair=>{
   const [id,name]=pair;
   if(!menus[id])return make(pair);
   return `<div class="shortcut-group">${make(pair)}<button type="button" aria-label="${name} shortcuts" aria-expanded="false" aria-controls="jump-${id}">${atlasIcon('next')}</button><div id="jump-${id}" hidden>${menu(id)}</div></div>`
  }).join('')
 }
 function close(skip){
  for(const b of document.querySelectorAll('.shortcut-group>button[aria-expanded="true"]')){
   if(b!==skip){b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true}
  }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('.shortcut-group>button');
  close(b);
  if(b){const open=b.nextElementSibling.hidden;b.setAttribute('aria-expanded',String(open));b.nextElementSibling.hidden=!open}

 });
 document.addEventListener('focusin',e=>close(e.target.closest('.shortcut-group')?.querySelector('button')));
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   const b=document.querySelector('.shortcut-group>button[aria-expanded="true"]');
   if(b){close();b.focus()}
  }
 });
 return {draw}
})();
