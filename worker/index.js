const siteAssets = /* Build: assets */ {};
const assessmentKeys = /* Build: assessment keys */ {};
const encoder = new TextEncoder();
const period = 180 * 24 * 60 * 60;
const cookie = 'ia_corso_session';
const accessAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const shield = {
  'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'same-origin',
  'X-Frame-Options':'SAMEORIGIN',
  'Content-Security-Policy':"default-src 'self'; base-uri 'none'; object-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; form-action 'self'; frame-ancestors 'self'",
};
class Problem extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const json = (body,status=200,extra={}) => new Response(JSON.stringify(body),{
  status, headers:{...shield,'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store',...extra},
});
const seconds = () => Math.floor(Date.now()/1000);
const required = (test,message) => {if (!test) throw new Problem(400,message);};
const query = (db,statement,...values) => db.prepare(statement).bind(...values);
const hex = bytes => Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
const randomToken = () => hex(crypto.getRandomValues(new Uint8Array(32)));
async function digest(text) {
  return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(text))));
}
function sessionCookie(url,token,age) {
  return cookie+'='+token+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+age+(url.protocol==='https:'?'; Secure':'');
}
function sessionToken(request) {
  return (request.headers.get('Cookie')||'').match(new RegExp('(?:^|;\\s*)'+cookie+'=([a-f0-9]{64})(?=;|$)'))?.[1];
}
async function requestData(request,url) {
  if (request.headers.get('Origin')!==url.origin || !/^application\/json(?:$|;)/i.test(request.headers.get('Content-Type')||'')) {
    throw new Problem(403,'Apri il corso dal suo indirizzo e riprova.');
  }
  const declared = request.headers.get('Content-Length');
  if (declared && Number(declared)>16384) throw new Problem(413,'Dati troppo lunghi.');
  const reader = request.body?.getReader();
  if (!reader) throw new Problem(400,'Dati mancanti.');
  const text = new TextDecoder();
  let body='', length=0;
  try {
    while (true) {
      const {done,value} = await reader.read();
      if (done) break;
      length+=value.byteLength;
      if (length>16384) {await reader.cancel();throw new Problem(413,'Dati troppo lunghi.');}
      body+=text.decode(value,{stream:true});
    }
    body+=text.decode();
    const input=JSON.parse(body);
    required(input && typeof input==='object' && !Array.isArray(input),'Dati mancanti.');
    return input;
  } catch (error) {
    if (error instanceof Problem) throw error;
    throw new Problem(400,'Formato dei dati non valido.');
  } finally { reader.releaseLock(); }
}
function emailAddress(value) {
  const clean=typeof value==='string'?value.trim().toLowerCase():'';
  required(clean.length<=254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean),'Inserisci un indirizzo email valido.');
  return clean;
}
function personName(value,label) {
  const clean=typeof value==='string'?value.trim().normalize('NFC').replace(/\s+/g,' '):'';
  required(clean.length<=80 && /^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u.test(clean),'Controlla il campo '+label+'.');
  return clean;
}
function phoneNumber(value) {
  const clean=typeof value==='string'?value.trim():'';
  const digits=clean.replace(/\D/g,'');
  required(clean.length<=38 && /^\+?[\d ()-]+$/.test(clean) && digits.length>=7 && digits.length<=15,'Inserisci un numero di telefono valido.');
  return clean;
}
async function rateLimit(env,request,kind) {
  const limit=kind==='register'?80:140;
  const now=seconds();
  const hostKey=env.RATE_KEY_SEED || 'corso-ia-auth';
  const address=request.headers.get('CF-Connecting-IP') || 'direct';
  const span=900;
  const key=await digest(hostKey+'|'+kind+'|'+address+'|'+Math.floor(now/span));
  const result=await query(env.DB,'INSERT INTO request_limits(key,count,expires_at) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count',key,now+span).first();
  if (result.count>limit) throw new Problem(429,'Troppi tentativi. Riprova tra qualche minuto.');
  await query(env.DB,'DELETE FROM request_limits WHERE expires_at < ?',now-span).run();
}
async function accountFor(request,db) {
  const token=sessionToken(request);
  if (!token) return null;
  const who=await query(db,'SELECT l.id,l.first_name,l.last_name FROM sessions s JOIN learners l ON l.id=s.learner_id WHERE s.token_hash=? AND s.expires_at>?',await digest(token),seconds()).first();
  return who?{id:who.id,firstName:who.first_name,lastName:who.last_name}:null;
}
async function createSession(db,url,learner,registration=null) {
  const token=randomToken(),now=seconds();
  const statements=[
    query(db,'DELETE FROM sessions WHERE expires_at <= ?',now),
    query(db,'INSERT INTO sessions(token_hash,learner_id,expires_at) VALUES(?,?,?)',await digest(token),learner.id,now+period),
  ];
  if (registration) statements.unshift(registration);
  await db.batch(statements);
  return {learner,headers:{'Set-Cookie':sessionCookie(url,token,period)}};
}
async function register(request,url,env,input) {
  const learner={id:crypto.randomUUID(),firstName:personName(input.firstName,'nome'),lastName:personName(input.lastName,'cognome')};
  const phone=phoneNumber(input.phone), email=emailAddress(input.email);
  await rateLimit(env,request,'register');
  const code=Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>accessAlphabet[b&31]).join('');
  const registration=query(env.DB,'INSERT INTO learners(id,first_name,last_name,email,phone,code_hash,created_at) VALUES(?,?,?,?,?,?,?)',
    learner.id,learner.firstName,learner.lastName,email,phone,await digest(code),seconds());
  const s=await createSession(env.DB,url,learner,registration);
  return json({learner:s.learner,code:code.match(/.{4}/g).join('-')},201,s.headers);
}
async function login(request,url,env,input) {
  const email=emailAddress(input.email);
  const code=typeof input.code==='string' && input.code.length<80?input.code.trim().toUpperCase().replace(/[-\s]/g,''):'';
  await rateLimit(env,request,'login');
  const learner=code.length===24?await query(env.DB,'SELECT id,first_name,last_name FROM learners WHERE email=? AND code_hash=?',email,await digest(code)).first():null;
  if (!learner) throw new Problem(401,'Controlla email e codice personale.');
  const s=await createSession(env.DB,url,{id:learner.id,firstName:learner.first_name,lastName:learner.last_name});
  return json({learner:s.learner},200,s.headers);
}
const quizValid = id => typeof id==='string' && Object.hasOwn(assessmentKeys,id);
function quizRow(row) {
  return {id:row.id,quiz:row.quiz,revision:row.revision,answers:JSON.parse(row.answers),step:row.cursor,
    done:row.submitted_at!==null,score:row.score,updatedAt:row.updated_at,submittedAt:row.submitted_at};
}
async function readCourse(db,learner) {
  const [visits,latest,best]=await db.batch([
    query(db,'SELECT lesson FROM visits WHERE learner_id=? ORDER BY visited_at DESC,lesson DESC',learner.id),
    query(db,'SELECT * FROM (SELECT *,ROW_NUMBER() OVER (PARTITION BY quiz ORDER BY updated_at DESC,id DESC) AS position FROM attempts WHERE learner_id=?) WHERE position=1',learner.id),
    query(db,'SELECT quiz,MAX(score) AS score FROM attempts WHERE learner_id=? AND submitted_at IS NOT NULL GROUP BY quiz',learner.id),
  ]);
  return {visits:visits.results.map(row=>row.lesson),latest:latest.results.map(quizRow),best:Object.fromEntries(best.results.map(row=>[row.quiz,row.score]))};
}
async function saveAttempt(db,learner,input) {
  required(quizValid(input.quiz),'Verifica sconosciuta.');
  required(typeof input.id==='string' && /^[a-f0-9-]{36}$/i.test(input.id),'Identificativo della verifica non valido.');
  const key=assessmentKeys[input.quiz];
  required(Number.isSafeInteger(input.revision) && input.revision>=0 && input.revision<1000000,'Revisione non valida.');
  required(Number.isInteger(input.step) && input.step>=0 && input.step<key.length,'Domanda non valida.');
  required(typeof input.done==='boolean' && Array.isArray(input.answers) && input.answers.length===key.length &&
    input.answers.every(n=>n===null || Number.isInteger(n) && n>=0 && n<=2),'Risposte non valide.');
  if (input.done) required(input.answers.every(Number.isInteger),'Rispondi a tutte le domande.');
  const now=Date.now(), submitted=input.done?now:null;
  const score=input.done?key.filter((value,index)=>input.answers[index]===value).length:null;
  const answers=JSON.stringify(input.answers);
  const result=input.revision===0
    ? await query(db,'INSERT INTO attempts(learner_id,id,quiz,revision,answers,cursor,updated_at,submitted_at,score) VALUES(?,?,?,1,?,?,?,?,?) ON CONFLICT(learner_id,id) DO NOTHING RETURNING *',
      learner.id,input.id,input.quiz,answers,input.step,now,submitted,score).first()
    : await query(db,'UPDATE attempts SET revision=revision+1,answers=?,cursor=?,updated_at=?,submitted_at=?,score=? WHERE learner_id=? AND id=? AND quiz=? AND revision=? AND submitted_at IS NULL RETURNING *',
      answers,input.step,now,submitted,score,learner.id,input.id,input.quiz,input.revision).first();
  if (result) return json({attempt:quizRow(result)});
  const current=await query(db,'SELECT * FROM attempts WHERE learner_id=? AND id=? AND quiz=?',learner.id,input.id,input.quiz).first();
  if (current && current.answers===answers && current.cursor===input.step && (current.submitted_at!==null)===input.done) return json({attempt:quizRow(current)});
  return json({error:'La verifica è stata aggiornata da un altro dispositivo.',attempt:current?quizRow(current):null},409);
}
async function api(env,request,url) {
  const route=url.pathname, method=request.method;
  if (route==='/api/account' && method==='GET') return json({learner:await accountFor(request,env.DB)});
  if (method==='POST') {
    const input=await requestData(request,url);
    if (route==='/api/account/register') return register(request,url,env,input);
    if (route==='/api/account/login') return login(request,url,env,input);
    if (route==='/api/account/logout') {
      const token=sessionToken(request);
      if (token) await query(env.DB,'DELETE FROM sessions WHERE token_hash=?',await digest(token)).run();
      return json({learner:null},200,{'Set-Cookie':sessionCookie(url,'',0)});
    }
    const learner=await accountFor(request,env.DB);
    if (!learner) throw new Problem(401,'Accedi per continuare a salvare i progressi.');
    if (route==='/api/progress/visit') {
      required(Number.isInteger(input.lesson) && input.lesson>=1 && Object.hasOwn(assessmentKeys,String(input.lesson)),'Lezione non valida.');
      await query(env.DB,'INSERT INTO visits(learner_id,lesson,visited_at) VALUES(?,?,?) ON CONFLICT(learner_id,lesson) DO UPDATE SET visited_at=MAX(visited_at,excluded.visited_at)',learner.id,input.lesson,Date.now()).run();
      return json({saved:true});
    }
    if (route==='/api/progress/attempt') return saveAttempt(env.DB,learner,input);
  }
  if (method==='GET' && (route==='/api/progress'||route==='/api/progress/history')) {
    const learner=await accountFor(request,env.DB);
    if (!learner) throw new Problem(401,'Accedi per vedere i progressi.');
    if (route==='/api/progress') return json(await readCourse(env.DB,learner));
    const quiz=url.searchParams.get('quiz'), before=url.searchParams.get('before');
    required(quizValid(quiz),'Verifica sconosciuta.');
    const time=before===null?Number.MAX_SAFE_INTEGER:Number(before);
    required(Number.isSafeInteger(time) && time>0,'Pagina non valida.');
    const {results}=await query(env.DB,'SELECT * FROM attempts WHERE learner_id=? AND quiz=? AND submitted_at IS NOT NULL AND submitted_at<? ORDER BY submitted_at DESC LIMIT 25',learner.id,quiz,time).all();
    return json({items:results.map(quizRow),next:results.length===25?results.at(-1).submitted_at:null});
  }
  throw new Problem(404,'Pagina non trovata.');
}
export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    try {
      if (url.pathname.startsWith('/api/')) return await api(env,request,url);
      if (request.method!=='GET' && request.method!=='HEAD') return new Response('Metodo non disponibile',{status:405,headers:shield});
      const name=url.pathname==='/'?'/index.html':url.pathname;
      const asset=Object.hasOwn(siteAssets,name)?siteAssets[name]:null;
      if (!asset) return new Response('Pagina non trovata',{status:404,headers:shield});
      const [type,data]=asset;
      const cache=name.startsWith('/assets/')?'public, max-age=3600':'public, max-age=0, must-revalidate';
      return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(data),c=>c.charCodeAt(0)),{headers:{...shield,'Content-Type':type,'Cache-Control':cache}});
    } catch (error) {
      if (error instanceof Problem) return json({error:error.message},error.status);
      console.error('Richiesta non completata',url.pathname,error.name);
      return json({error:'Il servizio non è disponibile. Riprova tra poco.'},503);
    }
  },
};
