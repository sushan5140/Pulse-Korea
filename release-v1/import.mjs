// Validate the exact approved release already committed to GitHub. No network access.
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,sep,relative} from 'node:path';
const root=resolve('dist');
const manifest=JSON.parse(await readFile(new URL('./manifest.json',import.meta.url),'utf8'));
const expected=new Set();
for(const f of manifest){
 if(typeof f.path!=='string'||f.path.split('/').some(x=>!x||x==='.'||x==='..')||!resolve(root,f.path).startsWith(root+sep)||expected.has(f.path))throw Error('Invalid release path');
 expected.add(f.path);
 const bytes=await readFile(resolve(root,f.path));
 if(bytes.length!==f.size||createHash('sha256').update(bytes).digest('hex')!==f.sha256)throw Error('Release integrity mismatch: '+f.path);
}
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const p=resolve(dir,entry.name);if(entry.isDirectory())await walk(p);else if(!entry.isFile()||!expected.has(relative(root,p)))throw Error('Unexpected release file: '+p);}}
await walk(root);
console.log('Verified '+manifest.length+' PULSE v1.0 files from GitHub (offline).');
