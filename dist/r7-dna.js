'use strict';
// R7 Business DNA only. The separate image layers are conceptual metallic business layers,
// not verified facilities or company data. Keep the pre-existing radar evolution untouched.
const r7LayerInfo=[
 {short:'Demand & competition',file:'R7-Metallic-Market.webp',ratio:3.87812500,offset:0.76390008,details:['Identify documented customer groups and demand indicators.','Review official market reports and comparable products.']},
 {short:'Products & value',file:'R7-Metallic-Business-Model.webp',ratio:5.69266055,offset:0.58823529,details:['Examine the stated value proposition and revenue model.','Review official product categories and business segments.']},
 {short:'Production & supply chain',file:'R7-Metallic-Operations.webp',ratio:5.12809917,offset:0.39323127,details:['Identify documented supplier relationships and inputs.','Review official operating reports and distribution channels.']},
 {short:'Research, people & assets',file:'R7-Metallic-Resources.webp',ratio:4.77307692,offset:0.18372280,details:['Review documented research capabilities and areas of expertise.','Examine infrastructure, investment and resource disclosures.']},
 {short:'Governance & strategy',file:'R7-Metallic-Foundations.webp',ratio:5.44298246,offset:0.00000000,details:['Review the published governance and organizational structure.','Examine stated strategic priorities and relevant constraints.']}
];
let r7Selected=2,r7Chapter=2,r7Mode='photos',r7AssemblyTimer=null;
const r7ChapterPrompts=['Trace founding direction and early activities.','Investigate how products, markets and capabilities expanded.','Investigate strategic, technological and operational shifts.','Examine current capabilities and stated strategic direction.'];
const r7ChapterSources=['Founding records · archived corporate histories','Annual reports · milestone documentation','Annual reports · official strategy disclosures','Latest available reports · public research disclosures'];
function r7Company(){return companies.find(c=>c.id===state.company)||companies[0]}
function r7Nav(){
 r1Nav();
 $('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>Business DNA</strong>';
 $('#r1-command').innerHTML=r1Icon('search')+'<span>Search researchers, topics, institutions...</span><span class="r1-shortcut"><kbd>Ctrl</kbd><kbd>K</kbd></span>';
}
function r7Toolbar(r){
 return '<div class="r7-toolbar"><div class="r7-company-field"><label for="r7-company">Company</label><span class="r7-select-wrap"><select id="r7-company" aria-label="Choose a company">'+companies.map(c=>'<option value="'+c.id+'" '+(c.id===r.id?'selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select>'+r1Icon('down')+'</span></div><div class="r7-company-context" id="r7-company-context">'+'Structural view'+'</div><div class="r7-mode-controls" role="group" aria-label="Architecture view">'+[['photos','Photos'],['exploded','Exploded'],['assembled','Assembled']].map(([v,n])=>'<button type="button" data-action="r7-mode" data-id="'+v+'" aria-pressed="'+(r7Mode===v)+'" class="'+(r7Mode===v?'active':'')+'">'+n+'</button>').join('')+'</div></div>';
}
function r7LayerList(){
 return '<aside class="r7-layer-list" aria-labelledby="r7-structure-title"><h2 id="r7-structure-title">Business structure</h2><div class="r7-layer-options" role="group" aria-label="Business structure layers">'+layers.map((l,i)=>'<button type="button" class="r7-layer-option '+(i===r7Selected?'active':'')+'" data-action="r7-layer" data-id="'+i+'" aria-pressed="'+(i===r7Selected)+'"><strong>'+esc(l[0])+'</strong><span>'+esc(r7LayerInfo[i].short)+'</span></button>').join('')+'</div></aside>';
}
const r7Scenes=[
 ['market','Shoppers carrying bags along a busy street'],
 ['payment','A customer paying at a card terminal'],
 ['company','Assembly workers sorting parts on a production line'],
 ['resources','An engineer measuring a gear with calipers'],
 ['foundations','An office meeting room overlooking Seoul']
];
function r7PhotoView(){
 const [key,alt]=r7Scenes[r7Selected];
 return `<div class="dna-images" ${r7Mode==='photos'?'':'hidden'}>
 <img class="dna-scene" src="assets/field/${key}.webp" width="756" height="504" alt="${alt}">
 <div class="dna-choices" role="group" aria-label="Explore business layers">${r7Scenes.map(([id],i)=>`<button type="button" data-action="r7-layer" data-id="${i}" aria-pressed="${i===r7Selected}" aria-label="${esc(layers[i][0])}" title="${esc(layers[i][0])}"><img src="assets/field/${id}.webp" alt=""></button>`).join('')}</div></div>`
}
function r7Model(){
 return `<figure class="r7-architecture">${r7PhotoView()}<div ${r7Mode==='photos'?'hidden':''} id="r7-model" class="r7-model ${r7Mode}" role="group" aria-label="Interactive five-layer business model"><img class="r7-master" src="assets/r7/R7-Metallic-Exploded-Master.webp" alt="Conceptual exploded model of five metallic business layers" decoding="async" fetchpriority="low"><span class="r7-stage-label">5 aligned layers</span><span id="r7-stage-mode">${r7Mode==='assembled'?'Assembled':'Exploded'}</span><div class="r7-ground" aria-hidden="true"></div>${r7LayerInfo.map((l,i)=>`<div class="r7-plate ${i===r7Selected?'active':''}" data-layer="${i}" style="--slot:${4-i};--plate-ratio:${l.ratio};--plate-offset:${l.offset};--layer-z:${5-i}"><img src="assets/r7/layers/${l.file}" alt="" draggable="false" decoding="async"><button type="button" class="r7-plate-hit" disabled data-action="r7-layer" data-id="${i}" aria-label="Examine ${esc(layers[i][0])} layer" aria-pressed="${i===r7Selected}" title="${esc(layers[i][0])}"></button></div>`).join('')}<div class="r7-layer-callout" aria-hidden="true" style="--selected-slot:${4-r7Selected};--selected-ratio:${r7LayerInfo[r7Selected].ratio};--selected-offset:${r7LayerInfo[r7Selected].offset}"><i></i><span>${esc(layers[r7Selected][0])}</span></div><span class="r7-aligning" aria-hidden="true">Aligning layers</span><div class="p04-layer-retry" hidden><span>Some layers could not load.</span><button type="button" data-action="p04-retry-dna">Retry layers</button></div></div></figure>`;
}
function r7Evidence(r){
 const l=layers[r7Selected],extra=r7LayerInfo[r7Selected];
 return `<div class="r7-lens-content"><h2 class="r7-lens-heading" id="r7-lens-title">Structural lens</h2><p class="r7-lens-meta">${esc(r.name)}</p><h3 class="r7-active-layer">${esc(l[0])}</h3><p class="r7-lens-desc">${esc(extra.short)}</p><div class="r7-evidence"><h3>Evidence to examine</h3>${extra.details.map(s=>`<div class="r7-evidence-row">${r1Icon('document')}<p>${esc(s)}</p></div>`).join('')}</div><button type="button" class="r7-perspective" data-action="page" data-id="parallax">Compare market perspective</button></div>`;
}
function r7ChapterContent(){
 const c=chapters[r7Chapter];
 return `<div class="r7-chapter-question"><h3>${esc(c[0])}</h3><p>${esc(r7ChapterPrompts[r7Chapter])}</p></div><div class="r7-chapter-evidence"><div><h4>Sources to connect</h4><p>${esc(r7ChapterSources[r7Chapter])}</p></div><span class="pulse-evidence" data-state="source-needed">Source needed</span></div>`;
}
function r7Timeline(){
 return '<section class="r7-evolution" aria-labelledby="r7-evolution-title"><div class="r7-evolution-heading"><h2 id="r7-evolution-title">Company evolution</h2><span>Undated research chapters</span></div><div class="r7-evolution-track-wrap"><div class="r7-evolution-track" role="group" aria-label="Company evolution chapters">'+chapters.map((c,i)=>'<button type="button" data-action="r7-chapter" data-id="'+i+'" class="'+(i===r7Chapter?'active':'')+'" aria-pressed="'+(i===r7Chapter)+'"><span class="r7-stop" aria-hidden="true"></span><strong>'+esc(c[0])+'</strong></button>').join('')+'</div><div class="r7-chapter" id="r7-chapter" aria-live="polite">'+r7ChapterContent()+'</div></div></section>';
}
function r7Dna(){
 const r=r7Company();
 return '<div class="r7-page"><header class="r7-hero"><h1>Business DNA</h1><p>Deconstruct a company into the layers that explain how it operates.</p><span class="r7-title-rule"></span></header><div class="r7-body">'+r7Toolbar(r)+'<div class="r7-columns">'+r7LayerList()+r7Model()+'<aside class="r7-lens" aria-labelledby="r7-lens-title" id="r7-lens">'+r7Evidence(r)+'</aside></div>'+r7Timeline()+'<p class="r7-qualification r7-footer">AI-generated scenes illustrate each layer across all companies. The timeline offers research prompts about company history.</p><div id="r7-announcement" class="r7-sr" role="status" aria-live="polite"></div></div></div>';
}
function r7OnRender(){
 const stage=$('#r7-model');if(!stage)return;
 const imgs=[...stage.querySelectorAll('.r7-plate img')];
 // The full approved master remains visible while the independent alpha artworks load.
 // Actual controls and animation are driven by the five individual plates once ready.
 const ready=()=>{if(!stage.isConnected)return;const success=imgs.every(im=>im.complete&&im.naturalWidth>0),failure=imgs.some(im=>im.complete&&!im.naturalWidth);stage.classList.toggle('ready',success);stage.querySelectorAll('.r7-plate-hit').forEach(b=>b.disabled=!success);stage.querySelector('.p04-layer-retry').hidden=!failure;if(failure)r7Announce('Some architecture layers are unavailable. Layer list and evidence remain usable. Retry to restore the model.');};
 imgs.forEach(im=>{im.addEventListener('load',ready,{once:true});im.addEventListener('error',ready,{once:true})});
 ready();
}
function r7Announce(message){const live=$('#r7-announcement');if(live)live.textContent=message}
function r7SelectLayer(value){
 const i=Number(value);if(state.page!=='dna'||!Number.isInteger(i)||i<0||i>=layers.length)return;
 if(i===r7Selected)return;
 r7Selected=i;
 const photo=$('.dna-scene');
 if(photo){photo.src='assets/field/'+r7Scenes[i][0]+'.webp';photo.alt=r7Scenes[i][1]}
 document.querySelectorAll('.r7-layer-option,.r7-plate-hit,.dna-choices button').forEach(b=>{const active=Number(b.dataset.id)===i;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 document.querySelectorAll('.r7-plate').forEach(plate=>plate.classList.toggle('active',Number(plate.dataset.layer)===i));
 const callout=$('.r7-layer-callout');if(callout){callout.style.setProperty('--selected-slot',4-i);callout.style.setProperty('--selected-ratio',r7LayerInfo[i].ratio);callout.style.setProperty('--selected-offset',r7LayerInfo[i].offset);callout.querySelector('span').textContent=layers[i][0]}
 $('#r7-lens').innerHTML=r7Evidence(r7Company());
 r7Announce(layers[i][0]+' layer selected');
}
function r7SelectMode(mode){
 if(state.page!=='dna'||!['photos','exploded','assembled'].includes(mode)||mode===r7Mode)return;
 r7Mode=mode;
 const stage=$('#r7-model');stage.hidden=mode==='photos';$('.dna-images').hidden=mode!=='photos';
 stage.classList.remove('photos');
 stage.classList.toggle('assembled',mode==='assembled');stage.classList.toggle('exploded',mode==='exploded');
 document.querySelectorAll('.r7-mode-controls button').forEach(b=>{const active=b.dataset.id===mode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 clearTimeout(r7AssemblyTimer);
 if(mode==='photos'){stage.classList.remove('assembling');r7Announce('Business layer photos');return}
 const title=$('#r7-stage-mode');
 const finish=()=>{if(!stage.isConnected)return;stage.classList.remove('assembling');title.textContent=mode==='assembled'?'Assembled':'Exploded';r7Announce(mode==='assembled'?'Company layers assembled':'Company layers exploded')};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish()}else{stage.classList.add('assembling');title.textContent=mode==='assembled'?'Assembling':'Exploding';r7AssemblyTimer=setTimeout(finish,380)}
}
function r7SelectChapter(value){
 const i=Number(value);if(state.page!=='dna'||!Number.isInteger(i)||i<0||i>=chapters.length||i===r7Chapter)return;
 r7Chapter=i;
 document.querySelectorAll('.r7-evolution-track button').forEach(b=>{const active=Number(b.dataset.id)===i;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 $('#r7-chapter').innerHTML=r7ChapterContent();
}
const r7Actions={'r7-mode':r7SelectMode,'r7-layer':r7SelectLayer,'r7-chapter':r7SelectChapter};
document.addEventListener('change',e=>{
 if(typeof state==='undefined'||state.page!=='dna'||e.target.id!=='r7-company')return;
 const company=companies.find(c=>c.id===e.target.value);if(!company)return;
 state.company=company.id;
 $('#r7-company-context').textContent='Structural view';$('#r7-lens').innerHTML=r7Evidence(company);
 r7Announce('Examining '+company.name);
});
document.addEventListener('keydown',e=>{
 if(typeof state==='undefined'||state.page!=='dna'||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 const target=e.target.closest('.r7-layer-option,.r7-plate-hit,.r7-evolution-track button');if(!target)return;
 const isTimeline=target.dataset.action==='r7-chapter',n=isTimeline?chapters.length:layers.length,cur=isTimeline?r7Chapter:r7Selected;
 e.preventDefault();
 const next=e.key==='Home'?0:e.key==='End'?n-1:(cur+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+n)%n;
 if(isTimeline){r7SelectChapter(next);document.querySelector('.r7-evolution-track button[data-id="'+next+'"]')?.focus({preventScroll:true})}
 else{r7SelectLayer(next);const cls=target.classList.contains('r7-plate-hit')?'.r7-plate-hit':'.r7-layer-option';document.querySelector(cls+'[data-id="'+next+'"]')?.focus({preventScroll:true})}
});
