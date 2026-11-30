import {createTools} from './actions.mjs';
import {draftContext,registrationContext,registerTools,invoke,loadPolyfill} from './registration.mjs?v=1.1.0';
import {createReviewer} from './review.mjs';
const $=selector=>document.querySelector(selector);
const query=new URLSearchParams(location.search);
const examples={catalog:0,docs:1,availability:2,request:3};
const kind=query.get('example')||'catalog',index=examples[kind]??0;
let context=draftContext(),registrar=registrationContext();
let mode=context?'Invocation API detected':registrar?'Registration detected; invocation unavailable':'Manual controls available';
let registration,execution,registering=false;
const tools=createTools({review:createReviewer($('#review')),render:(_,result)=>$('#result').textContent=JSON.stringify(result,null,2)});
const tool=tools[index];
const defaults=[{query:'lamp',maxPrice:50},{query:'abort'},{region:'north'},{message:'Please explain registration cleanup.'}];
const searchSamples={valid:defaults[0],invalid:{query:'lamp',maxPrice:'50'},empty:{query:'missing'}};
$('#input').value=JSON.stringify(index===0&&query.has('sample')?(searchSamples[query.get('sample')]||defaults[0]):defaults[index],null,2);
$('#description').textContent=tool.description;
function status(){
  const active=!!registration&&!registration.signal.aborted;
  $('#compatibility').textContent=mode+' · '+(active?'tool registered':'tool not registered');
  $('#invoke').disabled=!context||!active||!!execution;
  $('#register').disabled=!registrar||active||registering||!!execution;
  $('#cleanup').disabled=!active;
  $('#polyfill').hidden=!!registrar;
  $('#polyfill').disabled=registering||!!execution;
}
async function setup(){
  if(!registrar||registering||registration&&!registration.signal.aborted)return;
  registering=true;status();
  try{registration=await registerTools(registrar,[tool]);}finally{registering=false;status();}
}
async function run(path){
  if(execution){$('#status').textContent='An action is already running';return;}
  execution=new AbortController();status();$('#status').textContent='Running';$('#result').textContent='Running…';
  try{
    const input=JSON.parse($('#input').value);
    $('#path').textContent=path==='manual'?'Manual handler invocation':mode+' via getTools → executeTool';
    if(path==='manual')await tool.execute(input,{signal:execution.signal});
    else{const result=await invoke(context,tool.name,input,{signal:execution.signal});let shown=result.raw;try{shown=JSON.stringify(JSON.parse(result.raw),null,2);}catch{}$('#result').textContent=shown;}
    $('#status').textContent='Completed';
  }catch(error){$('#status').textContent='Failed or canceled: '+error.message;$('#result').textContent='No result: '+error.message;}
  finally{execution=null;status();}
}
$('#input-form').addEventListener('submit',event=>{event.preventDefault();run('manual');});
$('#invoke').addEventListener('click',()=>run('tool'));
$('#cancel').addEventListener('click',()=>execution?.abort());
$('#cleanup').addEventListener('click',()=>{execution?.abort();registration?.abort();status();});
$('#register').addEventListener('click',()=>setup().catch(error=>$('#status').textContent=error.message));
$('#polyfill').addEventListener('click',async()=>{
  $('#polyfill').disabled=true;
  try{await loadPolyfill();context=draftContext();registrar=registrationContext();mode=context?'Polyfill 0.2.0 experiment':'Invocation unavailable';await setup();}
  catch(error){$('#status').textContent=error.message;}finally{status();}
});
addEventListener('pagehide',()=>{execution?.abort();registration?.abort();});
status();setup().catch(error=>{$('#status').textContent='Registration failed: '+error.message;status();});
