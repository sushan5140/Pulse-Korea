// One-time materialization / release integrity verification. No refresh, no mutable inputs.
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname, resolve, sep} from 'node:path';
const base = 'https://pulse-redesigned.susan5140s.chatgpt.site/';
const manifest = JSON.parse(await readFile(new URL('./manifest.json',import.meta.url),'utf8'));
const root=resolve('dist'), sha=b=>createHash('sha256').update(b).digest('hex');
const checked=new Set();
for(const f of manifest){
 if(typeof f.path!=='string'||f.path.split('/').some(x=>!x||x==='.'||x==='..')||!resolve(root,f.path).startsWith(root+sep)||checked.has(f.path))throw new Error('Invalid path');
 checked.add(f.path);
}
const encodePath=x=>x.split('/').map(encodeURIComponent).join('/');
async function copy(f){
 const target=resolve(root,f.path);
 let bytes;
 try {bytes=await readFile(target)} catch(e){if(e.code!=='ENOENT')throw e;}
 if(bytes===undefined){
  if(f.path==='index.html') bytes=await readFile(new URL('./index.html',import.meta.url));
  else {
   const url=new URL(encodePath(f.path),base);
   const response=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(60000)});
   if(!response.ok)throw new Error(f.path+': HTTP '+response.status);
   bytes=Buffer.from(await response.arrayBuffer());
  }
  if(bytes.length!==f.size||sha(bytes)!==f.sha256)throw new Error('Release integrity mismatch: '+f.path);
  await mkdir(dirname(target),{recursive:true});await writeFile(target,bytes);
 }else if(bytes.length!==f.size||sha(bytes)!==f.sha256)throw new Error('Release integrity mismatch: '+f.path);
}
for(let i=0;i<manifest.length;i+=8){await Promise.all(manifest.slice(i,i+8).map(copy));}
console.log('Verified '+manifest.length+' PULSE v1.0 files.');
