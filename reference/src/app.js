import { validate, createPicker } from './picker.js';

const view = new URL(location.href).searchParams.get('view');
const mode = ['pair','lab'].includes(view) ? view : 'main';
document.querySelector('[data-view="'+mode+'"]').setAttribute('aria-current','page');
document.querySelector('.guide').onclick=()=>document.querySelector('dialog[aria-labelledby="help-title"]').showModal();
const boards = document.querySelector('#boards');
boards.className=mode;
const failure = document.querySelector('#failure');
let widgets=[];
function error(message) {
  failure.hidden=false;
  failure.textContent=message+'。请修正 case.json 后刷新。';
  return false;
}
function load(data) {
  const problem=validate(data);
  if(problem) return error(problem);
  failure.hidden=true;
  failure.textContent='';
  for (const widget of widgets) widget.destroy();
  boards.replaceChildren();
  widgets = (mode==='pair' ? ['A','B'] : ['A']).map(name=>{
    const slot=document.createElement('section');
    slot.className='slot';
    boards.append(slot);
    return createPicker(slot,name,name==='A'?data:data.comparison,mode);
  });
  return true;
}
window.planner={load, read:()=>widgets.map(w=>w.read())};
try {
  const response=await fetch('./case.json',{cache:'no-store'});
  if(!response.ok) throw Error();
  load(await response.json());
} catch { error('case.json 加载失败或 JSON 格式错误'); }
