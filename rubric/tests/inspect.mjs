import { oracle,PNG,same } from './support.mjs';
import { observe } from './pixels.mjs';

export function expectedRange(start,end){
  const dates=Array.from({length:end-start+1},(_,i)=>i+start);
  const rows=oracle.calendar.filter(row=>row.some(day=>dates.includes(day))).length;
  return {start,end,x:dates.length,rows,dates};
}
export async function inspect(ctx,code,op,start,end,options={}){
  const {page,log,board}=ctx;
  const id=board+'-'+code;
  const {studio='A',focus,preview=false,invalid=false,draft,explicitRows}=options;
  const target=expectedRange(start,end);
  if(explicitRows!==undefined&&target.rows!==explicitRows)throw Error('期望表自检错误');
  await page.evaluate(()=>document.fonts.ready);
  const bytes=await page.screenshot({fullPage:true,caret:'hide'});
  const shot=log.shot(id,bytes);
  const state=await page.evaluate(studio=>{
    const slot=document.querySelector('[data-studio="'+studio+'"]');
    const $=s=>slot.querySelector(s);
    const all=s=>Array.from(slot.querySelectorAll(s));
    const rect=el=>{
      const r=el.getBoundingClientRect();
      return [r.x+scrollX,r.y+scrollY,r.width,r.height];
    };
    const overlaps=(a,b)=>{
      const l=$(a).getBoundingClientRect(),r=$(b).getBoundingClientRect();
      return l.right>r.left&&r.right>l.left&&l.bottom>r.top&&r.bottom>l.top;
    };
    const raw=window.planner.read()[studio==='A'?0:1];
    const active=document.activeElement;
    return {
      raw, days:all('.face').map(rect),bars:all('.bars span').map(rect),
      selected:all('[aria-selected=true]').map(n=>+n.textContent),
      edges:all('.edge').map(n=>+n.textContent),
      value:$('input').value,feedback:$('.error').textContent,
      invalid:$('input').getAttribute('aria-invalid')==='true',
      duration:+$('.duration b').textContent,rows:+$('.metric b').textContent,
      period:all('time').map(el=>el.dateTime),dateText:all('time').map(el=>el.textContent),
      focus:slot.contains(active)?Number(active.dataset.day)||active.tagName:null,
      tabs:all('[data-day][tabindex="0"]').map(n=>+n.textContent),
      live:$('.live').textContent, label:$('.cover h3').textContent,
      types:all('[aria-selected=true]').every(n=>n.getAttribute('aria-label').includes(raw.preview?'预览':'已选')),
      clipped:document.documentElement.scrollWidth>innerWidth||
        [['.toolbar h2','.reset'],['.cal-title h3','.legend'],['.duration','.cover h3'],['.period','.duration'],['.stepper','.controls .primary'],['.metric .name','.metric b']].some(([a,b])=>overlaps(a,b))
    };
  },studio);
  const {raw}=state;
  const check=(k,want,got,ok=same(want,got))=>log.check(id,op+' · '+k,want,got,shot,ok);
  check('原始高亮覆盖周行数',target.rows,raw.rows,Number.isFinite(raw.rows)&&Math.abs(raw.rows-target.rows)<1e-6);
  check('原始起止、天数与预览',[start,end,target.x,preview],[raw.start,raw.end,raw.x,raw.preview]);
  const pixels=observe(PNG.sync.read(bytes),state);
  check('画面高亮行数',target.rows,pixels.rows);
  check('逐日填色',target.dates,pixels.dates);
  check('逐条排期线',target.dates,pixels.bars);
  check('日期选中、端点',[target.dates,[...new Set([start,end])]],[state.selected,state.edges]);
  check('可见行数',target.rows,state.rows);
  check('摘要、日期、草稿',[target.x,[start,end].map(d=>'2026-05-'+String(d).padStart(2,'0')),String(draft??target.x)],[state.duration,state.period,state.value]);
  check('可见日期和星期',[start,end].map(d=>'05.'+String(d).padStart(2,'0')+'周'+'一二三四五六日'[oracle.calendar.flat().indexOf(d)%7]),state.dateText);
  check('错误状态与字段',invalid,state.invalid,invalid===state.invalid&&(invalid?state.feedback.startsWith('x '):state.feedback===''));
  check('无溢出或重叠 / 播报 / 唯一 Tab 入口',[false,true,true,1],[state.clipped,state.types,state.live.includes(preview?'预览':'棚')&&state.label===(preview?'预览中':'排期摘要'),state.tabs.length]);
  if(focus!==undefined)check('实际键盘焦点',focus,state.focus);
  return {bytes,shot,state};
}
export async function point(page,day,studio='A'){
  const cell=page.locator('[data-studio="'+studio+'"] [data-day="'+day+'"]');
  const r=await cell.boundingBox();
  return {x:r.x+r.width/2,y:r.y+r.height/2};
}
export async function move(page,day){
  const {x,y}=await point(page,day);
  await page.mouse.move(x,y);
}
export async function apply(page,x,viaKey=false,studio='A'){
  const slot=page.locator('[data-studio="'+studio+'"]');
  await slot.locator('input').fill(String(x));
  if(viaKey)await page.keyboard.press('Enter');
  else await slot.locator('[type=submit]').click();
  await page.mouse.move(0,0);
}
export async function enter(page){
  for(let i=0;i<12;i++){
    await page.keyboard.press('Tab');
    if(await page.evaluate(()=>document.activeElement.hasAttribute('data-day')))return;
  }
  throw Error('Tab 未进入网格');
}
