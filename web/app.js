import {units,lessons,finalAssessment} from './lessons.js';
import {api,setupAccount} from './account.js';

const byId=id=>document.getElementById(id);
const number=value=>String(value).padStart(2,'0');
const guestKey='ia-in-pratica:verifiche:v2';
const mobile=matchMedia('(max-width: 690px)');
const assessments=[...lessons,finalAssessment];
let account=null, view='lesson', syncTail=Promise.resolve(), syncPending=0;
const failed=new Map();

function loadGuest(){
  const guest={last:1,best:{},visits:[],attempts:{}};
  try {
    const saved=JSON.parse(localStorage.getItem(guestKey)||'{}');
    if(Number.isInteger(saved.last)&&lessons[saved.last-1]) guest.last=saved.last;
    if(Array.isArray(saved.visits)) guest.visits=[...new Set(saved.visits.filter(i=>Number.isInteger(i)&&lessons[i-1]))];
    for(const quiz of assessments) {
      const best=saved.best?.[quiz.id];
      if(Number.isInteger(best)&&best>=0&&best<=quiz.questions.length) guest.best[quiz.id]=best;
      const attempt=saved.attempts?.[quiz.id];
      if(attempt&&Array.isArray(attempt.answers)&&attempt.answers.length===quiz.questions.length&&
        Number.isInteger(attempt.step)&&attempt.step>=0&&attempt.step<quiz.questions.length &&
        attempt.answers.every(n=>n===null||Number.isInteger(n)&&n>=0&&n<=2) &&
        (!attempt.done||attempt.answers.every(Number.isInteger))) guest.attempts[quiz.id]=attempt;
    }
  } catch{}
  return guest;
}

const guest=loadGuest();
let progress=guest;
let attempts=new Map(Object.entries(guest.attempts));
let activeLesson=lessons[guest.last-1];

function element(tag,attributes={},children=[]){
  const node=document.createElement(tag);
  for(const [k,v] of Object.entries(attributes))node.setAttribute(k,v);
  node.append(...children);
  return node;
}
const button=(text,className='btn primary')=>element('button',{class:className,type:'button'},[text]);
const link=(text,href,className='btn secondary')=>element('a',{class:className,href},[text]);
const dateLabel=time=>new Intl.DateTimeFormat('it-IT',{dateStyle:'short',timeStyle:'short'}).format(time);

function saveGuest(){
  if(account)return;
  try {
    localStorage.setItem(guestKey,JSON.stringify({...guest,attempts:Object.fromEntries(attempts)}));
  } catch {
    byId('progress-note').textContent='Il browser salva i progressi solo durante questa visita.';
  }
}

function syncStatus(text='',error=false){
  const status=byId('sync-status');
  status.textContent=text;
  status.classList.toggle('sync-error',error);
  byId('sync-retry').hidden=failed.size===0;
}
function enqueue(key,work){
  const owner=account?.id;
  if(!owner)return;
  const entry={owner,work};
  syncPending++;
  syncStatus('Salvataggio in corso…');
  syncTail=syncTail.then(async()=>{
    if(account?.id!==owner)return;
    try {await work();failed.delete(key);}
    catch(error){if(account?.id===owner)failed.set(key,entry);}
  }).finally(()=>{
    syncPending--;
    if(account?.id!==owner)return;
    if(failed.size) syncStatus('Salvataggio da riprovare.',true);
    else if(!syncPending) syncStatus('Progressi salvati.');
  });
}
byId('sync-retry').addEventListener('click',()=>{
  for(const [key,entry] of failed) if(entry.owner===account?.id)enqueue(key,entry.work);
});

function visitLesson(id){
  const first=progress.visits[0];
  const index=progress.visits.indexOf(id);
  if(index!==-1)progress.visits.splice(index,1);
  progress.visits.unshift(id);
  progress.last=id;
  if(account&&first!==id) enqueue('visit-'+id,()=>api('/api/progress/visit',{lesson:id}));
  else saveGuest();
}

async function applyAccount(next){
  failed.clear();
  syncStatus();
  if(!next){
    await syncTail;
    account=null;
    progress=guest;
    attempts=new Map(Object.entries(loadGuest().attempts));
    activeLesson=lessons[progress.last-1];
    syncRoute(true);
    return;
  }
  account=next;
  progress={last:activeLesson.id,best:{},visits:[]};
  attempts=new Map();
  try {
    syncStatus('Carico i progressi del profilo…');
    const remote=await api('/api/progress');
    if(account?.id!==next.id)return;
    progress={last:remote.visits[0]||activeLesson.id,best:remote.best,visits:remote.visits};
    attempts=new Map(remote.latest.map(row=>[String(row.quiz),{...row,epoch:0}]));
    activeLesson=lessons[progress.last-1];
    syncStatus();
  } catch {
    syncStatus('Impossibile caricare i progressi. Riapri la pagina per riprovare.',true);
  }
  syncRoute(true);
}

function renderIndex(){
  const nav=byId('lesson-nav');
  for(const unit of units){
    nav.append(element('h3',{class:'unit-name'},[unit.title]));
    for(const lesson of unit.lessons){
      const row=link('','#lezione-'+number(lesson.id),'lesson-link');
      row.dataset.lesson=lesson.id;
      row.replaceChildren(element('span',{class:'lesson-num','aria-hidden':'true'},[number(lesson.id)]),element('span',{},[lesson.title]),element('span',{class:'lesson-score'}));
      nav.append(row);
    }
  }
  if(mobile.matches)document.querySelector('.lesson-menu').open=false;
}
function updateProgress(){
  const completed=lessons.filter(lesson=>Object.hasOwn(progress.best,lesson.id)).length;
  byId('header-count').textContent=completed+'/'+lessons.length;
  byId('side-count').textContent=completed+' di '+lessons.length;
  byId('progress').value=completed;
  const count=progress.visits.length;
  byId('visited-note').textContent=count===1?'1 lezione aperta':count+' lezioni aperte';
  byId('progress-note').textContent=account?'I progressi si salvano nel tuo profilo.':'Come ospite, i progressi si salvano in questo browser.';
  const resume=lessons[progress.last-1],next=lessons.find(item=>!Object.hasOwn(progress.best,item.id));
  const destination=Object.hasOwn(progress.best,resume.id)&&next?next:resume;
  byId('start-link').href='#lezione-'+number(destination.id);
  byId('start-link').textContent=completed||resume.id!==1?'Riprendi il corso':'Inizia il corso';
  byId('final-best').textContent=Object.hasOwn(progress.best,'finale')?progress.best.finale+'/'+finalAssessment.questions.length:'';
  document.querySelector('.final-link').setAttribute('aria-current',String(view==='final'));
  for(const row of document.querySelectorAll('.lesson-link')){
    const lesson=lessons[Number(row.dataset.lesson)-1];
    const current=view!=='final'&&activeLesson.id===lesson.id;
    row.setAttribute('aria-current',String(current));
    const score=progress.best[lesson.id],visited=progress.visits.includes(lesson.id);
    row.lastElementChild.textContent=score!==undefined?score+'/'+lesson.questions.length:visited?'✓':'';
    row.setAttribute('aria-label','Lezione '+lesson.id+' · '+lesson.title+(score===undefined?(visited?', già aperta':''):', miglior risultato '+score+' su '+lesson.questions.length));
  }
}
function renderTabs(){
  const target=byId('view-switch');
  if(view==='final'){target.replaceChildren();return;}
  const nav=element('div',{class:'tabs',role:'group','aria-label':'Contenuti della lezione'});
  for(const [label,tab,href] of [['Lezione','lesson','#lezione-'+number(activeLesson.id)],['Verifica','quiz','#verifica-'+number(activeLesson.id)]]){
    const item=button(label,'');
    item.setAttribute('aria-pressed',String(tab===view));
    item.setAttribute('aria-controls',tab==='lesson'?'lesson-panel':'quiz-panel');
    item.addEventListener('click',()=>{window.location.hash=href;});
    nav.append(item);
  }
  target.replaceChildren(nav);
}
function renderLesson(){
  const concepts=activeLesson.sections.map(({title,body,visual},index)=>element('section',{class:'concept'},[
    element('div',{class:'concept-copy'},[element('h4',{},[title]),element('p',{},[body])]),
    element('figure',{class:'concept-visual'},[
      element('img',{src:visual.src,alt:visual.alt,width:152,height:126,decoding:'async',loading:index===0?'eager':'lazy'}),
    ]),
  ]));
  const back=activeLesson.id>1?link('Lezione precedente','#lezione-'+number(activeLesson.id-1)):null;
  const quiz=link('Inizia la verifica','#verifica-'+number(activeLesson.id),'btn primary');
  byId('lesson-panel').replaceChildren(...concepts,element('div',{class:'actions lesson-actions'},back?[back,quiz]:[quiz]));
}
function stateFor(assessment){
  const quiz=String(assessment.id);
  if(!attempts.has(quiz))attempts.set(quiz,{id:crypto.randomUUID(),quiz,revision:0,answers:Array(assessment.questions.length).fill(null),step:0,done:false,epoch:0});
  return attempts.get(quiz);
}
function saveAttempt(assessment,state){
  if(!account){saveGuest();return;}
  const snapshot={id:state.id,quiz:state.quiz,answers:[...state.answers],step:state.step,done:state.done};
  const epoch=state.epoch||0;
  enqueue('attempt-'+state.id,async()=>{
    if((state.epoch||0)!==epoch)return;
    try{
      const data=await api('/api/progress/attempt',{...snapshot,revision:state.revision});
      state.revision=data.attempt.revision;
      if(data.attempt.done){
        state.submittedAt=data.attempt.submittedAt;
        state.score=data.attempt.score;
      }
    } catch (error){
      if(error.status===409&&error.body.attempt){
        Object.assign(state,error.body.attempt,{epoch:epoch+1});
        if(state.done)progress.best[assessment.id]=Math.max(progress.best[assessment.id]??0,state.score);
        if(view==='final'&&assessment.id==='finale'||view==='quiz'&&assessment.id===activeLesson.id)renderQuestion(assessment);
        updateProgress();
        return;
      }
      throw error;
    }
  });
}
function renderQuestion(assessment,{focus=false}={}){
  const state=stateFor(assessment);
  if(state.done){renderResult(assessment,state,focus);return;}
  const current=assessment.questions[state.step],total=assessment.questions.length;
  const legend=element('legend',{tabindex:'-1'},[current.text]);
  const fieldset=element('fieldset',{},[legend]);
  for(const [index,option] of current.options.entries()){
    const radio=element('input',{type:'radio',name:'answer',value:index,required:''});
    radio.checked=state.answers[state.step]===index;
    radio.addEventListener('change',()=>{state.answers[state.step]=index;saveAttempt(assessment,state);});
    fieldset.append(element('label',{class:'answer'},[radio,element('span',{},[option])]));
  }
  const controls=element('div',{class:'actions quiz-controls'});
  if(state.step>0){
    const back=button('Indietro','btn secondary');
    back.addEventListener('click',()=>{state.step--;saveAttempt(assessment,state);renderQuestion(assessment,{focus:true});});
    controls.append(back);
  }
  const last=state.step===total-1;
  controls.append(element('button',{type:'submit',class:'btn primary'},[last?'Concludi il test':'Continua']));
  const form=element('form',{class:'quiz-form'},[fieldset,controls]);
  const indicator=element('div',{class:'quiz-progress'},[
    element('span',{},['Domanda '+(state.step+1)+' di '+total]),
    element('progress',{max:total,value:state.answers.filter(Number.isInteger).length,'aria-label':'Risposte date'}),
  ]);
  fieldset.addEventListener('change',()=>{indicator.lastElementChild.value=state.answers.filter(Number.isInteger).length;});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const chosen=new FormData(form).get('answer');
    if(chosen===null)return;
    state.answers[state.step]=Number(chosen);
    if(!last){state.step++;saveAttempt(assessment,state);renderQuestion(assessment,{focus:true});return;}
    const missing=state.answers.findIndex(i=>i===null);
    if(missing!==-1){state.step=missing;renderQuestion(assessment,{focus:true});return;}
    state.done=true;
    const score=countCorrect(assessment,state.answers);
    progress.best[assessment.id]=Math.max(progress.best[assessment.id]??0,score);
    saveAttempt(assessment,state);
    updateProgress();
    renderResult(assessment,state,true);
  });
  const panels=[indicator,form];
  if(account)panels.push(history(assessment));
  byId('quiz-panel').replaceChildren(...panels);
  if(focus)legend.focus();
}
const countCorrect=(assessment,answers)=>assessment.questions.filter(({correct},index)=>answers[index]===correct).length;
function history(assessment){
  const content=element('div',{});
  const details=element('details',{class:'history-panel'},[element('summary',{},['Risposte delle verifiche precedenti']),content]);
  let loaded=false;
  async function load(before=null){
    if(before===null)content.replaceChildren(element('p',{},['Caricamento…']));
    try{
      const items=await api('/api/progress/history?quiz='+encodeURIComponent(assessment.id)+(before?'&before='+before:''));
      if(before===null)content.replaceChildren();
      if(!items.items.length){content.append(element('p',{},['Non ci sono ancora verifiche salvate.']));return;}
      const rows=element('ul',{class:'history-list'});
      for(const row of items.items){
        const open=button(dateLabel(row.submittedAt)+' · '+row.score+'/'+assessment.questions.length,'btn secondary');
        open.addEventListener('click',()=>renderResult(assessment,row,true,true));
        rows.append(element('li',{},[open]));
      }
      content.append(rows);
      if(items.next){
        const more=button('Carica altre verifiche','btn secondary');
        more.addEventListener('click',()=>{more.remove();void load(items.next);});
        content.append(more);
      }
    } catch {
      loaded=false;
      content.replaceChildren(element('p',{},['Storico non disponibile. Riapri il riquadro per riprovare.']));
    }
  }
  details.addEventListener('toggle',()=>{if(details.open&&!loaded){loaded=true;void load();}});
  return details;
}
function renderResult(assessment,state,focus,historical=false){
  const score=state.score??countCorrect(assessment,state.answers);
  const title=element('h4',{tabindex:'-1'},[historical?'Verifica del '+dateLabel(state.submittedAt):assessment.id==='finale'?'Risultato del test finale':'Risultato della verifica']);
  const heading=element('div',{class:'result-heading'},[
    element('strong',{class:'score'},[score+'/'+assessment.questions.length]),
    element('div',{},[title,element('p',{},['Miglior risultato '+(account?'nel profilo':'in questo browser')+' · '+(progress.best[assessment.id]??score)+'/'+assessment.questions.length])]),
  ]);
  const review=element('ol',{class:'review','aria-label':'Correzione delle risposte'});
  assessment.questions.forEach((question,index)=>{
    const choice=state.answers[index],correct=choice===question.correct;
    const row=element('li',{},[element('h5',{},[question.text]),element('p',{class:correct?'is-right':'is-wrong'},[(correct?'Corretta · ':'Da rivedere · ')+question.options[choice]])]);
    if(!correct)row.append(element('p',{},['Risposta corretta · '+question.options[question.correct]]));
    row.append(element('p',{},[question.feedback]));
    review.append(row);
  });
  const retry=button(historical?'Torna alla verifica':'Ripeti il test','btn secondary');
  retry.addEventListener('click',()=>{
    if(!historical){attempts.delete(String(assessment.id));saveGuest();}
    renderQuestion(assessment,{focus:true});
  });
  const next=assessment.id==='finale'?link('Torna al programma','#programma','btn primary'):
    assessment.id===lessons.length?link('Vai al test finale','#test-finale','btn primary'):
    link('Lezione successiva','#lezione-'+number(assessment.id+1),'btn primary');
  const panels=[heading,review,element('div',{class:'actions quiz-controls'},historical?[retry]:[retry,next])];
  if(account&&!historical)panels.push(history(assessment));
  byId('quiz-panel').replaceChildren(...panels);
  if(focus)title.focus();
}
function render(){
  const final=view==='final';
  byId('lesson-meta').textContent=final?'Verifica conclusiva':'Lezione '+number(activeLesson.id)+' / '+lessons.length;
  byId('lesson-title').textContent=final?finalAssessment.title:activeLesson.title;
  byId('lesson-objective').textContent=final?'Rispondi a una domanda per ogni lezione. Alla fine trovi il punteggio e le spiegazioni.':activeLesson.objective;
  byId('lesson-panel').hidden=view!=='lesson';
  byId('quiz-panel').hidden=view==='lesson';
  renderTabs();
  if(view==='lesson')renderLesson();else renderQuestion(final?finalAssessment:activeLesson);
  updateProgress();
}
function syncRoute(initial=false){
  const hash=window.location.hash;
  const route=/^#(lezione|verifica)-(\d{1,2})$/.exec(hash);
  const target=route?lessons[Number(route[2])-1]:null;
  if(target){activeLesson=target;view=route[1]==='verifica'?'quiz':'lesson';visitLesson(target.id);}
  else if(hash==='#test-finale')view='final';
  else if(hash==='#programma'&&view==='final')view='lesson';
  render();
  if(target||hash==='#test-finale'){
    if(mobile.matches)document.querySelector('.lesson-menu').open=false;
    if(!initial)byId('lesson-title').focus({preventScroll:true});
    byId('area-studio').scrollIntoView({block:'start'});
  }
}

renderIndex();
syncRoute(true);
window.addEventListener('hashchange',()=>syncRoute());
document.querySelector('.header-progress').addEventListener('click',()=>byId('progressi').focus({preventScroll:true}));
setupAccount(applyAccount,()=>{window.location.hash='progressi';byId('progressi').scrollIntoView();},async()=>{
  await syncTail;
  if(failed.size)throw new Error('Chiudi la finestra e riprova il salvataggio dei progressi prima di uscire.');
});
