"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const elements = new Map(), storage = new Map();
function element() {
  return {innerHTML:"",textContent:"",value:"",open:false,dataset:{},listeners:{},
    classList:{remove(){},toggle(){return false}},setAttribute(){},
    addEventListener(type,fn){this.listeners[type]=fn},querySelector(){return null},
    querySelectorAll(){return []},focus(){}};
}
const document = {querySelector(s){if(!elements.has(s))elements.set(s,element());return elements.get(s)},addEventListener(){},title:""};
const location={hash:"#home"}, window={addEventListener(){},scrollTo(){}};
const localStorage={getItem(k){return storage.get(k)??null},setItem(k,v){storage.set(k,v)}};
const app = new Function("document","location","window","localStorage",source+"\nreturn {home,faculty,comparePage,savedPage,historyPage,researchMap,matching,demo,render};")(document,location,window,localStorage);
const main=document.querySelector("#main");
const click=dataset=>main.listeners.click({target:{closest:()=>({dataset})}});
const change=(dataset,value,checked)=>main.listeners.change({target:{dataset,value,checked}});
assert.match(app.home(),/THE STRATEGIC CONTINUUM/);
assert.equal(app.matching().length,5);
click({brief:"Research"});
assert.match(app.home(),/Explore digital transformation research/);
assert.doesNotMatch(app.home(),/Compare business models/);
location.hash="#faculty";app.render();
assert.match(main.innerHTML,/5 Researchers/);
change({filter:"region"},"International");
assert.equal(app.matching().length,1);
assert.match(main.innerHTML,/Researcher E/);
click({reset:""});
assert.equal(app.matching().length,5);
click({select:"r2"});
assert.match(main.innerHTML,/Researcher B/);
click({save:"r2"});
assert.deepEqual(JSON.parse(storage.get("pulse.saved")),["r2"]);
assert.match(app.savedPage(),/Researcher B/);
change({compare:"r1"},"",true);
change({compare:"r2"},"",true);
assert.match(app.comparePage(),/Researcher A/);
assert.match(app.comparePage(),/Researcher B/);
assert.deepEqual(JSON.parse(storage.get("pulse.compare")),["r1","r2"]);
click({view:"Research Map"});
assert.match(main.innerHTML,/Research topic overlap network/);
assert.match(app.historyPage(),/Saved Researcher B/);
console.log("PULSE smoke checks passed.");
