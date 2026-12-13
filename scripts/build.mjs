import {cp,mkdir,readFile,readdir,rm,writeFile} from 'node:fs/promises';
import {join,extname,relative,sep} from 'node:path';
import {lessons,finalAssessment} from '../web/lessons.js';
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg'};
const assets={};
async function walk(directory) {
  for (const entry of (await readdir(directory,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
    const path=join(directory,entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (Object.hasOwn(types,extname(path))) assets['/'+relative('web',path).split(sep).join('/')]=[types[extname(path)],(await readFile(path)).toString('base64')];
  }
}
await walk('web');
const keys=Object.fromEntries([...lessons,finalAssessment].map(item=>[item.id,item.questions.map(q=>q.correct)]));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
const source=await readFile('worker/index.js','utf8');
if (!source.includes('/* Build: assets */ {}') || !source.includes('/* Build: assessment keys */ {}')) throw new Error('Dati del sito mancanti nel Worker');
await writeFile('dist/server/index.js',source.replace('/* Build: assets */ {}',()=>JSON.stringify(assets)).replace('/* Build: assessment keys */ {}',()=>JSON.stringify(keys)));
try { await cp('.openai/hosting.json','dist/.openai/hosting.json'); }
catch(error) { if(error.code!=='ENOENT')throw error; }
await cp('drizzle','dist/drizzle',{recursive:true});
console.log('Creato il sito con '+Object.keys(assets).length+' risorse e '+Object.keys(keys).length+' verifiche.');
