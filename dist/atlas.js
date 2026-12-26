'use strict';
const atlasMotion=matchMedia('(prefers-reduced-motion: reduce)');
const atlasIcon=(name)=>'<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(name==='grid'?'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>':name==='list'?'<path d="M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6"/>':(r1Paths[name]||r1Paths.document))+'</svg>';
function atlasSetup(page){
 {
  const hero=$('#main :is(.p02-hero,header[class$="-hero"],.page-head)');
  const companyPage=$('.p02-company-dossier');
  document.body.classList.toggle('r4-dossier-view',!!companyPage);
  if(companyPage)companyPage.insertAdjacentHTML('afterbegin','<div class="dossier-guide"><a class="v-return" href="#company">All companies</a>'+ink(1)+'</div>');
  if(hero&&!companyPage&&!hero.querySelector('figure')){
   hero.classList.add('v-masthead');
   const i=({university:6,faculty:0,company:4,parallax:4,lab:2,dna:4,cases:4,radar:4,profile:0,collab:3,programs:1,saved:7,collections:2,alerts:3,history:8})[page]??8;
   hero.insertAdjacentHTML('beforeend',campusArt(i));
  }
 }
}
function atlasSearch(){
 const q=$('#command-input').value.trim().toLowerCase();
 const commands=[
 ...briefs4.map((r,i)=>({name:r.title,group:'Case',icon:atlasIcon('cases'),terms:[r.key,r.label,r.skill,r.story].join(' '),action:()=>route('practice',r.key)})),
 ...['study','tools','notebook','home','practice','saved'].map(id=>({name:pageName(id),group:'Page',icon:atlasIcon(id),action:()=>route(id),terms:''}))];
 const score=r=>r.name.toLowerCase().startsWith(q)?0:r.name.toLowerCase().includes(q)?1:2;
 commandItems=[...Intel.commands(q),...commands.filter(r=>q.split(/\s+/).every(w=>(r.name+' '+r.terms+' '+r.group).toLowerCase().includes(w))).sort((a,b)=>score(a)-score(b))].slice(0,40);
 commandIndex=0;renderCommands();$('#command-results').scrollTop=0;
}
Object.assign(r1Actions,{
 'v-search':id=>showCommand(id),
 'v-top':()=>window.scrollTo({top:0,behavior:atlasMotion.matches?'instant':'smooth'})
});
