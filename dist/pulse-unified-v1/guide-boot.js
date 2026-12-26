'use strict';
/* PULSE private integration v1. Do not fetch planner data on home; keep legacy UI
   mounted and functional if a guide asset is unavailable. No browser storage. */
(()=>{
 const base=new URL('./',document.currentScript.src);let promise,pending=false;
 function style(){if(!document.querySelector('link[data-pu-style]')){const l=document.createElement('link');l.rel='stylesheet';l.href=new URL('guide.css',base);l.dataset.puStyle='';document.head.append(l)}}
 function load(){if(!promise)promise=new Promise((ok,bad)=>{const s=document.createElement('script');s.src=new URL('guide.js',base);s.onload=()=>window.PulseGuideV1?ok(window.PulseGuideV1):bad(Error('unavailable'));s.onerror=()=>{s.remove();bad(Error('unavailable'))};document.head.append(s)}).catch(e=>{promise=null;throw e});return promise}
 function mount(){pending=false;const record=location.hash.startsWith('#explore/'),hero=document.querySelector(record?'#main .pi-detail .pi-rail':'#main .sn-hero');if(!hero||hero.dataset.puLoading)return;hero.dataset.puLoading='true';style();load().then(app=>{if(hero.isConnected)(record?app.mountRecord:app.mount)(hero,base)}).catch(()=>{if(!hero.isConnected)return;delete hero.dataset.puLoading;const p=document.createElement('p');p.className='pu-unavailable';p.setAttribute('role','status');p.textContent='The guided view is unavailable. The original planning tools are still available below.';if(!hero.querySelector('.pu-unavailable'))hero.append(p)})}
 function schedule(){if(!pending&&(location.hash.split('/')[0]==='#navigator'||location.hash.startsWith('#explore/'))){pending=true;requestAnimationFrame(mount)}}
 const main=document.getElementById('main');if(main)new MutationObserver(schedule).observe(main,{childList:true});window.addEventListener('hashchange',schedule);schedule();
})();
