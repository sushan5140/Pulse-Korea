'use strict';
// R5 PARALLAX. All state, controls and listeners are confined to this route.
// Source images are illustrative generated photographs of manufacturing and shipping, not measured market data.
const r5Markets=['South Korea','India','United States'];
const r5Modes=['Company','Both','Market'];
let r5MarketA='South Korea',r5MarketB='India',r5Split=50,r5Pointer=null;
const r5Topics={
 c1:'Semiconductors · Electronics · AI',
 c2:'Vehicles · Mobility · Manufacturing',
 c3:'Batteries · Energy · Materials',
 c4:'Platforms · Cloud · AI'
};
const r5Evidence={
 'South Korea':['Review domestic demand','Identify domestic competitors','Review local channels and regulation'],
 India:['Examine local customer segments','Identify local alternatives','Review distribution and import rules'],
 'United States':['Examine U.S. customer segments','Identify U.S. competitors and alternatives','Review U.S. distribution and applicable rules']
};
function r5Nav(){
 r1Nav();
 $('#breadcrumb').innerHTML='<span>PULSE</span>'+r1Icon('chevron')+'<strong>PARALLAX</strong>';
 $('#r1-command').innerHTML=r1Icon('search')+'<span>Search researchers, topics, institutions...</span><span class="r1-shortcut"><kbd>Ctrl</kbd><kbd>K</kbd></span>';
}
function r5OnEnter(){r5Pointer=null;if(!r5Modes.includes(state.lens))state.lens='Both'}
function r5Select(id,aria,options,value){
 return '<span class="r5-select-wrap"><select id="'+id+'" aria-label="'+esc(aria)+'">'+options.map(([v,n])=>'<option value="'+esc(v)+'" '+(v===value?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select>'+r1Icon('down')+'</span>'
}
function r5Toolbar(){
 const markets=r5Markets.map(s=>[s,s]);
 return '<div class="r5-toolbar"><div class="r5-field r5-subject"><label for="company-select">Subject:</label>'+r5Select('company-select','Choose a company',companies.map(r=>[r.id,r.name]),state.company)+'</div><div class="r5-field r5-markets"><label for="r5-market-a">Compare markets:</label>'+r5Select('r5-market-a','First market',markets,r5MarketA)+r5Select('r5-market-b','Second market',markets,r5MarketB)+'</div><div class="r5-field r5-modes"><span id="r5-lens-label">Lens mode:</span><div class="r5-mode-controls" role="group" aria-labelledby="r5-lens-label">'+r5Modes.map(m=>'<button class="'+(state.lens===m?'active':'')+'" data-action="r5-mode" data-id="'+m+'" aria-pressed="'+(state.lens===m)+'">'+m+'</button>').join('')+'</div></div></div>'
}
function r5Focus(v=r5RevealValue()){return v>=60?'Company':v<=40?'Market':'Balanced'}
function r5Lens(title,sub,items){
 const key=title.split(' ')[0];
 return `<section class="r5-lens ${r5Focus()===key?'focused':''}" data-lens="${key}" aria-label="${title}"><h2>${title}</h2><p class="r5-lens-sub">${sub}</p><dl>${items.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>`;
}
function r5RevealValue(){return state.lens==='Company'?100:state.lens==='Market'?0:r5Split}
function r5ValueText(v){return v+'% company lens, '+(100-v)+'% market lens'}
function r5Reveal(){
 const v=r5RevealValue(),both=state.lens==='Both';
 return `<figure class="r5-reveal-figure"><div id="r5-reveal" class="r5-reveal ${both?'both':state.lens.toLowerCase()}" style="--r5-split:${v}%" ${both?`role="slider" tabindex="0" aria-label="Perspective reveal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" aria-valuetext="${r5ValueText(v)}" aria-describedby="r5-reveal-hint"`:`role="img" aria-label="${state.lens} lens: illustrative industry photograph"`}><div class="r5-reveal-layer r5-market-image" aria-hidden="true"><img src="assets/r5/R5-Market-Shipping.webp" srcset="assets/r5/R5-Market-Shipping-720.webp 720w, assets/r5/R5-Market-Shipping.webp 756w" sizes="(max-width:650px) 95vw, (max-width:1120px) 80vw, 45vw" decoding="async" alt="" draggable="false"></div><div class="r5-reveal-layer r5-company-image" aria-hidden="true"><img src="assets/r5/R5-Company-Wafer.webp" srcset="assets/r5/R5-Company-Wafer-720.webp 720w, assets/r5/R5-Company-Wafer.webp 756w" sizes="(max-width:650px) 95vw, (max-width:1120px) 80vw, 45vw" decoding="async" alt="" draggable="false"></div><span class="r5-visual-label r5-visual-company" aria-hidden="true">COMPANY</span><span class="r5-visual-label r5-visual-market" aria-hidden="true">MARKET</span><div class="r5-divider" aria-hidden="true"></div><span class="r5-handle" aria-hidden="true"><svg viewBox="0 0 32 24" width="31" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6 6 12l6 6M20 6l6 6-6 6"/></svg><span class="r5-drag-tip">Drag to shift</span></span></div><div class="r5-position" aria-hidden="true" style="--r5-split:${v}%"><span>Company</span><span class="r5-position-track"><i></i></span><span>Market</span></div><figcaption id="r5-reveal-hint">${v}% company / ${100-v}% market · visual reveal only</figcaption></figure>`;
}
function r5Comparison(){
 const rows=['Demand & customers','Competition','Operating conditions'],f=r5Focus(),hot=f==='Company'?2:f==='Market'?0:-1;
 return `<section class="r5-comparison" aria-labelledby="r5-comparison-title"><div class="r5-compare-heading"><h2 id="r5-comparison-title">Market comparison</h2><span id="r5-perspective-focus" role="status" aria-live="polite">Perspective focus: ${f}</span></div><div class="r5-table-scroll" tabindex="0" aria-label="Scrollable market comparison"><table class="r5-comparison-table"><colgroup><col class="r5-evidence-col"><col><col></colgroup><thead><tr><th scope="col">Evidence to examine</th><th scope="col">${esc(r5MarketA)}</th><th scope="col">${esc(r5MarketB)}</th></tr></thead><tbody>${rows.map((label,i)=>`<tr data-evidence="${i}" class="${i===hot?'focused':''}"><th scope="row">${esc(label)}</th><td>${esc(r5Evidence[r5MarketA][i])}</td><td>${esc(r5Evidence[r5MarketB][i])}</td></tr>`).join('')}</tbody></table></div><p class="r5-note">Illustrative industry imagery and research prompts. Reveal percentages are UI positions, not market metrics.</p></section>`;
}
function r5Parallax(){
 const r=companies.find(x=>x.id===state.company)||companies[0];
 return '<div class="r5-page"><header class="r5-hero"><h1>PARALLAX</h1><p>One business. Multiple markets. Different realities.</p><span class="r5-title-rule"></span></header><div class="r5-body">'+r5Toolbar()+'<div class="r5-perspectives">'+r5Lens('Company lens','Inside the organization',[['Business model','Products, value proposition & revenue'],['Operating context',({c1:'Semiconductor and electronics ecosystem',c2:'Automotive and manufacturing ecosystem',c3:'Battery and energy ecosystem',c4:'Digital platforms and cloud ecosystem'}[r.id]||r.focus+' ecosystem')],['Research themes',r5Topics[r.id]||r.tags.join(' · ')]])+r5Reveal()+r5Lens('Market lens','Outside the organization',[['Demand','Customer needs & distribution'],['Competition','Comparable products & firms'],['Evidence needed','Filings, market studies, industry data']])+'</div><div id="r5-comparison-content">'+r5Comparison(r)+'</div></div></div>'
}
function r5SetSplit(value){
 if(!Number.isFinite(value))return;
 r5Split=Math.round(Math.max(0,Math.min(100,value)));
 const stage=$('#r5-reveal');if(!stage||state.lens!=='Both')return;
 stage.style.setProperty('--r5-split',r5Split+'%');stage.setAttribute('aria-valuenow',String(r5Split));stage.setAttribute('aria-valuetext',r5ValueText(r5Split));r5SyncFocus();
}
function r5SetMode(mode){
 if(!r5Modes.includes(mode)||state.page!=='parallax')return;
 state.lens=mode;r5Pointer=null;
 const stage=$('#r5-reveal');if(!stage)return;
 const both=mode==='Both',v=r5RevealValue();
 stage.classList.remove('both','company','market','dragging');stage.classList.add(mode.toLowerCase());
 stage.style.setProperty('--r5-split',v+'%');
 if(both){stage.setAttribute('role','slider');stage.setAttribute('tabindex','0');stage.setAttribute('aria-label','Perspective reveal');stage.setAttribute('aria-valuemin','0');stage.setAttribute('aria-valuemax','100');stage.setAttribute('aria-valuenow',String(v));stage.setAttribute('aria-valuetext',r5ValueText(v));stage.setAttribute('aria-describedby','r5-reveal-hint')}
 else{stage.setAttribute('role','img');stage.setAttribute('aria-label',mode+' lens: illustrative industry photograph');['tabindex','aria-valuemin','aria-valuemax','aria-valuenow','aria-valuetext','aria-describedby'].forEach(a=>stage.removeAttribute(a))}
 r5SyncFocus();
 $$('.r5-mode-controls button').forEach(b=>{const active=b.dataset.id===mode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))})
}
function r5SyncFocus(){
 const v=r5RevealValue(),focus=r5Focus(v),hot=focus==='Company'?2:focus==='Market'?0:-1;
 HoduReactions.reveal(v);
 const pos=$('.r5-position');if(pos)pos.style.setProperty('--r5-split',v+'%');
 const hint=$('#r5-reveal-hint');if(hint)hint.textContent=v+'% company / '+(100-v)+'% market · visual reveal only';
 const label=$('#r5-perspective-focus');if(label&&label.textContent!=='Perspective focus: '+focus)label.textContent='Perspective focus: '+focus;
 $$('.r5-lens').forEach(x=>x.classList.toggle('focused',x.dataset.lens===focus));
 $$('.r5-comparison-table tbody tr').forEach(x=>x.classList.toggle('focused',Number(x.dataset.evidence)===hot));
}
function r5MoveFromPointer(e,stage){const rect=stage.getBoundingClientRect();if(rect.width>0)r5SetSplit((e.clientX-rect.left)/rect.width*100)}
const r5Actions={'r5-mode':r5SetMode};
// A click anywhere on the optical viewport, pointer capture during a drag,
// and standard slider keys work without replacing the element or reloading artwork.
document.addEventListener('pointerdown',e=>{
 if(typeof state==='undefined'||state.page!=='parallax'||state.lens!=='Both'||!e.isPrimary||e.button!==0)return;
 const stage=e.target.closest('#r5-reveal');if(!stage)return;
 r5Pointer=e.pointerId;stage.classList.add('dragging');stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);r5MoveFromPointer(e,stage);
});
document.addEventListener('pointermove',e=>{
 if(r5Pointer!==e.pointerId||typeof state==='undefined'||state.page!=='parallax'||state.lens!=='Both')return;
 const stage=$('#r5-reveal');if(stage)r5MoveFromPointer(e,stage);
});
function r5FinishDrag(e){if(r5Pointer!==e.pointerId)return;r5Pointer=null;const stage=$('#r5-reveal');if(stage){stage.classList.remove('dragging');if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId)}}
document.addEventListener('pointerup',r5FinishDrag);document.addEventListener('pointercancel',r5FinishDrag);document.addEventListener('lostpointercapture',r5FinishDrag);
document.addEventListener('keydown',e=>{
 if(typeof state==='undefined'||state.page!=='parallax'||state.lens!=='Both'||e.target.id!=='r5-reveal')return;
 const step=e.shiftKey?10:1,values={ArrowLeft:r5Split-step,ArrowDown:r5Split-step,ArrowRight:r5Split+step,ArrowUp:r5Split+step,Home:0,End:100,PageDown:r5Split-10,PageUp:r5Split+10};
 if(Object.prototype.hasOwnProperty.call(values,e.key)){e.preventDefault();r5SetSplit(values[e.key])}
});
document.addEventListener('change',e=>{
 if(typeof state==='undefined'||state.page!=='parallax'||!r5Markets.includes(e.target.value))return;
 if(e.target.id==='r5-market-a'){const previous=r5MarketA;r5MarketA=e.target.value;if(r5MarketA===r5MarketB)r5MarketB=previous}
 else if(e.target.id==='r5-market-b'){const previous=r5MarketB;r5MarketB=e.target.value;if(r5MarketB===r5MarketA)r5MarketA=previous}
 else return;
 $('#r5-market-a').value=r5MarketA;$('#r5-market-b').value=r5MarketB;
 $('#r5-comparison-content').innerHTML=r5Comparison(companies.find(r=>r.id===state.company)||companies[0]);
});
