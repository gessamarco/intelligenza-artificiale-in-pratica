import {createServer} from 'node:http';
import {Readable} from 'node:stream';
import {parseArgs} from 'node:util';
import {openCourseDatabase} from './sqlite.mjs';
import worker from '../dist/server/index.js';

const {values:flags}=parseArgs({options:{host:{type:'string'},port:{type:'string'},strictPort:{type:'boolean'}}});
const port=Number(flags.port || process.env.PORT || 8787);
const bindAddress=flags.host || process.env.BIND_ADDRESS || '127.0.0.1';
const configuredOrigin=new URL(process.env.APP_ORIGIN || 'http://'+(flags.host || 'localhost')+':'+port);
if(configuredOrigin.protocol!=='https:' && !['localhost','127.0.0.1','[::1]'].includes(configuredOrigin.hostname)) {
  throw new Error('Per un indirizzo pubblico configura APP_ORIGIN con un URL HTTPS.');
}
const appOrigin=configuredOrigin.origin;
const database=await openCourseDatabase(process.env.COURSE_DATABASE || '.local-data/corso.sqlite');
const server=createServer(async (req,res)=>{
  try {
    const url=new URL(req.url,appOrigin);
    if(url.origin!==appOrigin){res.writeHead(400).end();return;}
    const headers=new Headers();
    for(const [name,value] of Object.entries(req.headers)) {
      if(name==='cf-connecting-ip'||value===undefined) continue;
      for(const entry of Array.isArray(value)?value:[value]) headers.append(name,entry);
    }
    const init={method:req.method,headers};
    if(req.method!=='GET'&&req.method!=='HEAD') {
      init.body=Readable.toWeb(req);
      init.duplex='half';
    }
    const result=await worker.fetch(new Request(url,init),database);
    res.writeHead(result.status,Object.fromEntries(result.headers));
    if(result.body) Readable.fromWeb(result.body).pipe(res);
    else res.end();
  } catch {
    if(!res.headersSent) res.writeHead(500);
    res.end();
  }
});
server.listen(port,bindAddress,()=>console.log('Corso disponibile su '+appOrigin));
function stop(){server.close(()=>{database.close();process.exit(0);});}
process.on('SIGINT',stop);
process.on('SIGTERM',stop);
