'use strict';
const HoduTalk=(()=>{
 // Each entry has one reply for each possible choice, then a transferable
 // principle and a question. Nothing here depends on the student's note text.
 const lines={
  delivery:[
   'You caught it! More orders can still leave the app with less money.',
   'I see the appeal of more orders. Let’s check how much each one earns.',
   'A tie is worth checking. How many orders would make up for the lost fee?',
   'I start with one order. What’s left after serving that customer?',
   'Would free delivery change how often you order, or just how much you spend?'],
  music:[
   'You found the extra ₩6 million! Now let’s subtract the cost of opening the shop.',
   'Yes! You remembered the shop setup cost. That’s the tricky bit.',
   'Let’s try this together. Which channel pays the label more per album?',
   'One setup bill can cover many sales. Try spreading it over twice as many albums.',
   'How many fans would find the shop without a distributor?'],
  chips:[
   'The savings per chip are real. Let’s see if they pay for the whole line.',
   'You’re thinking about break-even. Try a slightly higher order volume.',
   'Nice call! At this volume, the cheaper chip comes with a bigger annual bill.',
   'Before buying a machine, ask how many units it’ll make in a slow year.',
   'What would one week of factory downtime cost?'],
  beauty:[
   'You got it! You compared the cost of winning one buyer.',
   'I noticed that smaller ad bill too. Let’s divide it by the buyers it brought in.',
   'Same spending per buyer is a useful clue. What did it cost to win each buyer?',
   'I’d check who comes back for a second order before increasing the ad budget.',
   'How would you tell a new customer from a returning one?'],
  cafe:[
   'You’re on the right track. Each cup has to pay for its own ingredients first.',
   'Exactly! You put the monthly rent and daily cups on the same clock.',
   'Let’s check it together. Did the cost of each cup sneak in twice?',
   'Match the time periods first. How much rent does one day of sales need to cover?',
   'If the café closes on Sundays, what changes on the other days?'],
  freight:[
   'Air is safer here. Let’s see how much that certainty costs.',
   'Let’s check the odds. The penalty only applies to late shipments.',
   'Yes! You weighed both the size of the penalty and its chance.',
   'A rare delay can still matter. Could the exporter afford one bad shipment?',
   'What happens if the buyer cancels the next order after a delay?']
 };
 const tips={
  home:['I’ve got a case for you. Can more sales leave a business earning less?', 'Pick a company you know. Who pays it, and what keeps them coming back?', 'When I read a forecast, I ask which number could change my mind.'],
  practice:['Try making a prediction before you reach for a calculator.', 'Stuck? Start with one customer, one order or one day.', 'Try a case twice. What changed your mind the second time?'],
  lab:['I give each claim a source and a date. Future me is always grateful.', 'What evidence would make you change your mind?', 'When two reports disagree, check whether they measured the same things.'],
  company:['I like to start with the customer. Who actually pays this company?', 'Pick a competitor. What would make a customer switch?', 'A company can grow sales and lose cash. Check when customers pay.'],
  dna:['Follow one product from supplier to buyer. Where does the company earn its share?', 'If a supplier raised prices, who would absorb the extra cost?'],
  parallax:['Try comparing the same product in both markets. Which local cost changes most?', 'Check the currency and time period before comparing two prices.'],
  radar:['A signal is a clue. What second source could confirm it?', 'Would this news change sales, costs or both?'],
  cases:['Pause before the decision. What would you have done with the information available then?', 'Which assumption does this strategy depend on most?'],
  tools:['Choose a question first. Are you curious about a company, a market or a decision?', 'Try following one company through two different tools. What stands out?'],
  schools:['Check the language of instruction for the courses you want to take.', 'I’d compare two course lists. Which has more projects you’d enjoy doing?'],
  notebook:['Try finishing a note with “I’d change my mind if…”', 'Pick yesterday’s case. Can you explain the decision in a single sentence?'],
  saved:['Which saved source best supports your argument?', 'Save one example that challenges your idea, too.']
 };
 const trial=()=>state.page==='practice'&&briefs4.find(r=>r.key===state.selected);
 const bank=()=>state.page==='explore'?Intel.tip():state.page==='study'?tips.schools:trial()?lines[trial().key].slice(3):tips[state.page]||tips.lab;
 function reply(r){
  const a=record4(r).answer,right=a===r.correct;
  return '<div class="hodu-words'+(right?' bravo':'')+'"><h2 aria-label="'+(right?'Correct answer':'Incorrect answer')+' · Hodu"><span aria-hidden="true">✦ </span>Hodu</h2><div>'+lines[r.key][a]+'</div></div>'
 }
 function adjust(r,x){
  const v=r.value(x),base=typeof r.base==='function'?r.base(x):r.base;
  if(v===base)return r.key==='cafe'?'Right there! The café covers every cost. What would one more cup earn?':'There’s the tipping point! Try moving one step in either direction.';
  const copy={
   delivery:['More orders, less per order. Keep going until the totals match.', 'Now free delivery pulls ahead. Could the kitchen handle that many orders?'],
   chips:['The line is cheaper now. How confident are you in that demand?', 'The yearly bill is still too big here. Try increasing demand.'],
   music:['The label still needs to recover the shop setup cost.', 'Direct sales win here. Could the shop reach enough fans?'],
   cafe:['Rent is still waiting! Try a few more cups per day.', 'The rent is covered. Each extra cup adds ₩3,000 here.'],
   beauty:['The creator costs less per buyer here. Would those buyers come back?', 'Search wins here. Try increasing the creator’s buyer count.'],
   freight:['Sea costs less on average. What if this shipment is urgent?', 'Now air costs less on average. A higher chance of delay changes the decision.']
  };
  return copy[r.key][Number(v>base)]
 }
 const filters={
  'All':'Try predicting a case outcome before doing the maths.',
  'Completed':'What would have to change for your second choice to win?',
  'To try':'Pick a case from an industry you’d like to work in.',
  'Saved':'I’d group these by the decision you’re trying to make.'
 };
 const prompts={
  'r4-archive-tab':'Pick two companies. Are they competing for the same customer?',
  'r4-sector':'Which cost do businesses in this sector share?',
  'r5-mode':'What looks different when you switch perspectives?',
  'r6-tab':'Try pairing each claim with one piece of evidence.',
  'r6-doc':'What would you need to verify before citing this?',
  'r7-layer':'How does this part of the business affect the final price?',
  'r7-mode':'Look for a weak link. What happens if one layer slows down?',
  'r8-view':'Which option would you defend in class?',
  'r9-view':'Would this change your forecast, or just make you curious?'
 };
 function header(message){
  const el=document.querySelector('#main :is(.intro4,.v-masthead)>.cub');
  if(!el||document.documentElement.clientWidth<1090)return;
  const area=el.parentElement;
  let cloud=area.querySelector('.aside-tip');
  if(!cloud){
   cloud=document.createElement('aside');cloud.className='aside-tip';cloud.setAttribute('aria-label','Hodu’s tip');
   area.append(cloud)
  }
  cloud.textContent=message||bank()[0];
  // A bubble only belongs here if both the headline and description have room.
  const anchor=el.getBoundingClientRect(),panel=area.getBoundingClientRect();
  cloud.style.right=(panel.right-anchor.left+16)+'px';
  cloud.hidden=false;
  const left=anchor.left-16-cloud.offsetWidth;
  const crowded=Array.from(area.querySelectorAll('h1,p,button,a')).some(title=>{
   const range=document.createRange();range.selectNodeContents(title);
   return Array.from(range.getClientRects()).some(b=>b.right>left-15)
  });
  if(crowded||cloud.offsetHeight>panel.height-8)cloud.remove()
 }
 function init(){
  document.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   const message=filters[btn.dataset.filter4]||prompts[btn.dataset.action];
   if(message)requestAnimationFrame(()=>header(message))
  });
  addEventListener('resize',()=>{document.querySelector('.aside-tip')?.remove();requestAnimationFrame(()=>header())});
  document.fonts.ready.then(()=>header())
 }
 return {reply,adjust,bank,trial,init,header}
})();
