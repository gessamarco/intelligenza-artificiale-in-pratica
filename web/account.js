export class ApiProblem extends Error {
  constructor(status,body) {super(body.error||'Il servizio non è disponibile.');this.status=status;this.body=body;}
}
export async function api(path,body) {
  const options=body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)};
  const response=await fetch(path,{...options,cache:'no-store',credentials:'same-origin'});
  const result=await response.json().catch(()=>({error:'Il servizio non è disponibile. Riprova tra poco.'}));
  if(!response.ok) throw new ApiProblem(response.status,result);
  return result;
}

export function setupAccount(onChange,showProgress,beforeLogout) {
  const node=id=>document.getElementById(id);
  const dialog=node('account-dialog'), message=node('account-message');
  const login=node('login-form'),register=node('register-form');
  let learner=null, code='';

  function note(text,success=false) {
    message.textContent=text;
    message.classList.toggle('success',success);
  }
  function toggleTab(registration) {
    login.hidden=registration;
    register.hidden=!registration;
    node('show-register').setAttribute('aria-pressed',String(registration));
    node('show-login').setAttribute('aria-pressed',String(!registration));
    note('');
  }
  function update() {
    node('open-account').textContent=learner?'Il mio profilo':'Accedi';
    node('close-account').hidden=Boolean(code);
    node('account-forms').hidden=Boolean(learner||code);
    node('code-panel').hidden=!code;
    node('signed-in-panel').hidden=!learner||Boolean(code);
    node('access-code').value=code;
    if(learner) node('signed-in-name').textContent=learner.firstName+' '+learner.lastName;
  }
  async function change(next,course) {
    learner=next;
    update();
    await onChange(next,course);
  }
  function open(registration) {
    toggleTab(registration);
    update();
    if(!dialog.open) dialog.showModal();
  }
  node('open-account').addEventListener('click',()=>open(false));
  node('show-login').addEventListener('click',()=>toggleTab(false));
  node('show-register').addEventListener('click',()=>toggleTab(true));
  node('close-account').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('cancel',event=>{if(code)event.preventDefault();});
  node('account-progress').addEventListener('click',()=>{dialog.close();showProgress();});
  node('finish-register').addEventListener('click',()=>{code='';update();dialog.close();});
  node('copy-code').addEventListener('click',async ()=>{
    try{await navigator.clipboard.writeText(code);note('Codice copiato.',true);}
    catch{note('Seleziona il codice qui sopra e copialo.');}
  });
  node('sign-out').addEventListener('click',async event=>{
    const button=event.currentTarget;
    button.disabled=true;
    try{await beforeLogout();await api('/api/account/logout',{});await change(null);dialog.close();}
    catch(error){note(error.message);}
    finally{button.disabled=false;}
  });
  for (const [form,action] of [[login,'login'],[register,'register']]) {
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      const button=form.querySelector('button[type="submit"]');
      if(button.disabled)return;
      button.disabled=true;
      note('');
      try {
        const input=Object.fromEntries(new FormData(form));
        const result=await api('/api/account/'+action,input);
        code=result.code||'';
        form.reset();
        await change(result.learner);
        if(code) {if(!dialog.open)dialog.showModal();node('copy-code').focus();}
        else dialog.close();
      } catch(error) {
        note(error.message);
      } finally {button.disabled=false;}
    });
  }
  void api('/api/account').then(async result=>{if (result.learner&&!learner) await change(result.learner);}).catch(()=>{});
  return {open};
}
