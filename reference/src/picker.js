// 固定月历。以民用日期编号运算，UTC 只用于查询公历星期。
const first = new Date(Date.UTC(2026,4,1));
const offset = (first.getUTCDay()+6)%7;
const days = new Date(Date.UTC(2026,5,0)).getUTCDate();
const weeks = Math.ceil((days+offset)/7);
const weekday = d=>'一二三四五六日'[(d+offset-1)%7];
const weekOf = d=>Math.floor((d+offset-1)/7);
const date = d=>'05.'+String(d).padStart(2,'0');
const bound = d=>Math.max(1,Math.min(days,d));
const icon = name=>'<svg aria-hidden="true" class="icon"><use href="./assets/icons.svg#'+name+'"/></svg>';
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function range(a,b){
  const start=Math.min(a,b),end=Math.max(a,b);
  return {start,end,x:end-start+1,rows:weekOf(end)-weekOf(start)+1};
}

export function validate(data){
  if(!data||typeof data!=='object'||Array.isArray(data)) return 'case.json 应为对象';
  if(data.month!=='2026-05') return 'month 仅允许 2026-05';
  if(data.weekStart!==1) return 'weekStart 必须为 1';
  for(const [prefix,section] of [['',data],['comparison.',data.comparison]]){
    if(!section||typeof section!=='object'||Array.isArray(section)) return 'comparison 应为对象';
    const {start,x}=section;
    if(!Number.isInteger(start)||start<1||start>days) return prefix+'start 必须为 1 – 31 的整数';
    const limit=days-start+1;
    if(!Number.isInteger(x)||x<1||x>limit) return prefix+'x 必须为 1 – '+limit+' 的整数';
  }
  return '';
}

function calendar(id) {
  const rows=list(weeks,r=>'<div role="row" class="week">'+list(7,c=>{
    const d=r*7+c-offset+1;
    if(d<1) return `<span role="gridcell" aria-disabled="true" aria-label="4 月 ${30+d} 日，不可选" class="off">${30+d}</span>`;
    return `<div role="gridcell" tabindex="-1" data-day="${d}"><span class="face">${d}</span></div>`;
  })+'</div>');
  return `<section class="calendar panel" aria-label="日期选择">
    <div class="cal-title">${icon('calendar')}<h3 id="${id}-month">2026 年 5 月</h3>
      <div class="legend"><span>起止日</span><span>区间内</span></div>
    </div>
    <div class="grid" role="grid" aria-multiselectable="true" aria-labelledby="${id}-month" aria-describedby="${id}-tip">
      <div class="weekdays" role="row">${[...'一二三四五六日'].map(w=>'<span role="columnheader" aria-label="周'+w+'">'+w+'</span>').join('')}</div>
      <div class="dates" role="rowgroup">${rows}</div>
    </div>
    <div class="foot">${icon('mouse')}拖动日期可跨周连选
      <span class="keys"><kbd>Shift</kbd>+<kbd>方向键</kbd>扩展</span><span class="inclusive">首尾均计入</span>
    </div>
    <p id="${id}-tip" class="sr">方向键移动，按住 Shift 连选。回车或空格开始和确认，Escape 取消。</p>
  </section>`;
}

function summary(id) {
  const stamps=list(days,i=>`<span aria-hidden="true">${[0,7,14,21,30].includes(i)?'<small>'+String(i+1).padStart(2,'0')+'</small>':''}</span>`);
  return `<section class="summary panel" aria-label="排期摘要">
    <div class="cover">
      <img alt="" src="./assets/slate.svg">
      <h3>排期摘要</h3>
      <div class="duration"><b></b>天</div>
      <div class="period"><time></time>${icon('arrow')}<time></time></div>
    </div>
    <div class="timeline"><div>五月排期线<span>已选</span></div>
      <div class="bars" role="img">${stamps}</div>
    </div>
    <form novalidate>
      <div class="label"><label for="${id}-x">选区天数</label><span id="${id}-limit"></span></div>
      <div class="controls">
        <div class="stepper">
          <button type="button" data-step="-1" aria-label="减少一天">${icon('minus')}</button>
          <input id="${id}-x" name="x" type="text" inputmode="numeric" autocomplete="off" aria-describedby="${id}-limit ${id}-error">
          <button type="button" data-step="1" aria-label="增加一天">${icon('plus')}</button>
        </div>
        <button type="submit" class="primary">应用</button>
      </div>
      <div class="error" id="${id}-error" role="alert"></div>
    </form>
    <div class="metric">${icon('rows')}<span class="name">高亮覆盖周行数</span><b></b>行</div>
    <div class="sr live" role="status" aria-atomic="true"></div>
  </section>`;
}

export function createPicker(root,id,config,mode='main'){
  const initial=range(config.start,config.start+config.x-1);
  const title=mode==='pair'?'双棚对照':mode==='lab'?'组件示例':'棚拍排期';
  const intro=mode==='lab'?'独立实例，可单独测试预览、输入与重置。':'为拍摄计划选择一段连续日期，起止日均计入。';
  root.setAttribute('aria-labelledby',id+'-title');
  root.dataset.studio=id;
  root.innerHTML=`<div class="toolbar">
      <h2 id="${id}-title">${title}<span>${id} 棚</span></h2>
      <p>${intro}</p>
      <button class="reset">${icon('reset')}<span>重置</span></button>
      <button class="copy primary">${icon('copy')}<span>复制排期</span></button>
    </div>
    <div class="layout">${calendar(id)}${summary(id)}</div>
    <div class="toast" role="status" hidden></div>
    <dialog aria-label="手动复制"><form method="dialog">
      <label>请手动复制排期<textarea readonly></textarea></label><button class="primary">关闭</button>
    </form></dialog>`;
  const $=s=>root.querySelector(s);
  const all=s=>[...root.querySelectorAll(s)];
  const cells=all('[data-day]'), bars=all('.bars span'), dates=$('.dates'), input=$('input');
  const events=new AbortController();
  function listen(el,type,fn){el.addEventListener(type,fn,{signal:events.signal});}
  let saved=initial, focus=initial.start, gesture=null, shiftAnchor=null, notice, revision=0;
  const read=()=>({...current(),preview:Boolean(gesture),committed:{...saved}});
  const current=()=>gesture?range(gesture.from,gesture.to):saved;
  const maximum=()=>days-saved.start+1;
  const description=r=>id+' 棚 · 2026 年 '+date(r.start)+' 周'+weekday(r.start)+' 至 '+date(r.end)+' 周'+weekday(r.end)+'，共 '+r.x+' 天，覆盖 '+r.rows+' 行';
  function point(day,move=false){
    focus=day;
    cells.forEach((el,i)=>el.tabIndex=i+1===day?0:-1);
    if(move) cells[day-1].focus();
  }
  function paint(){
    const r=current();
    root.classList.toggle('preview',Boolean(gesture));
    root.querySelector('.cover h3').textContent=gesture?'预览中':'排期摘要';
    cells.forEach((cell,i)=>{
      const d=i+1;
      const selected=d>=r.start&&d<=r.end;
      const edge=d===r.start||d===r.end;
      cell.classList.toggle('edge',edge);
      cell.classList.toggle('prev',selected&&d>r.start);
      cell.classList.toggle('next',selected&&d<r.end);
      cell.setAttribute('aria-selected',String(selected));
      const tag=r.x===1&&edge?'起止日':d===r.start?'起点':d===r.end?'终点':'';
      cell.setAttribute('aria-label','5 月 '+d+' 日 周'+weekday(d)+(selected?' '+(gesture?'预览':'已选')+' '+tag:''));
      bars[i].classList.toggle('lit',selected);
    });
    $('.bars').setAttribute('aria-label','五月排期线，'+description(r));
    $('.duration b').textContent=r.x;
    $('.metric b').textContent=r.rows;
    all('time').forEach((el,i)=>{
      const d=i===0?r.start:r.end;
      el.dateTime='2026-05-'+String(d).padStart(2,'0');
      el.innerHTML=date(d)+'<span>周'+weekday(d)+'</span>';
    });
    $('.label span').textContent='1 – '+(days-r.start+1)+' 天';
    input.value=r.x;
    $('.live').textContent=(gesture?'预览 ':'已选 ')+description(r);
  }
  function validation(msg=''){
    input.setAttribute('aria-invalid',String(Boolean(msg)));
    $('.error').textContent=msg;
  }
  function release(){
    const old=gesture;
    gesture=null;
    if(old?.pointer!=null&&dates.hasPointerCapture(old.pointer)) dates.releasePointerCapture(old.pointer);
    return old;
  }
  function cancel(restoreFocus=false){
    shiftAnchor=null;
    if(!gesture)return;
    const before=release();
    point(before.origin,restoreFocus);
    paint();
    input.value=before.draft;
    validation(before.problem);
  }
  function commit(r,day,move=false,anchor=null){
    revision++;
    $('.toast').hidden=true;
    release();
    saved=r;
    shiftAnchor=anchor;
    validation();
    point(day,move);
    paint();
  }
  function begin(day,pointer){
    shiftAnchor=null;
    gesture={from:day,to:day,pointer,origin:focus,draft:input.value,problem:$('.error').textContent};
    validation();
    point(day,true);
    paint();
  }
  function apply(step){
    cancel();
    const str=input.value.trim(), n=Number(str);
    if(!/^[0-9]+$/.test(str)||!Number.isSafeInteger(n)||n<1||n>maximum()||n+step<1||n+step>maximum()){
      validation('x 请输入 1 – '+maximum()+' 的整数');
      input.focus();
      return;
    }
    commit(range(saved.start,saved.start+n+step-1),saved.start);
  }
  listen($('form'),'submit',e=>{e.preventDefault();apply(0);});
  for(const b of all('[data-step]')) listen(b,'click',()=>apply(Number(b.dataset.step)));
  listen(input,'input',()=>{
    const draft=input.value;
    cancel();
    input.value=draft;
    validation();
  });
  listen(input,'keydown',e=>{if(e.key==='Escape'){cancel();input.value=saved.x;validation();}});
  listen($('.reset'),'click',()=>{commit(initial,initial.start);$('.live').textContent='已重置 '+description(initial);});
  listen($('.copy'),'click',async ()=>{
    const ticket=++revision;
    clearTimeout(notice);
    $('.toast').hidden=true;
    const text=description(saved);
    try {
      await navigator.clipboard.writeText(text);
      if(ticket!==revision)return;
      const toast=$('.toast');
      clearTimeout(notice);
      toast.textContent='已复制 '+id+' 棚排期';
      toast.hidden=false;
      notice=setTimeout(()=>toast.hidden=true,1800);
    } catch {
      if(ticket!==revision)return;
      $('textarea').value=text;
      $('dialog').showModal();
      $('textarea').select();
    }
  });

  // 捕获后 event.target 不再是当前落点，必须按视口坐标命中真实日期。
  function hit(e){
    const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-day]');
    return el&&dates.contains(el)?Number(el.dataset.day):null;
  }
  listen(dates,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||gesture?.pointer!=null)return;
    const d=hit(e);
    if(!d)return;
    e.preventDefault();
    cancel();
    dates.setPointerCapture(e.pointerId);
    begin(d,e.pointerId);
  });
  listen(dates,'pointermove',e=>{
    if(gesture?.pointer!==e.pointerId)return;
    const d=hit(e);
    if(d&&d!==gesture.to){gesture.to=d;paint();}
  });
  listen(dates,'pointerup',e=>{
    if(gesture?.pointer!==e.pointerId)return;
    const d=hit(e);
    if(!d)cancel(true);
    else commit(range(gesture.from,d),d,true);
  });
  for(const kind of ['pointercancel','lostpointercapture'])listen(dates,kind,e=>{
    if(gesture?.pointer===e.pointerId)cancel(true);
  });
  listen(window,'blur',()=>cancel());
  listen(dates,'focusout',e=>{
    if(!dates.contains(e.relatedTarget)) cancel();
  });
  listen(dates,'keydown',e=>{
    if(e.isComposing)return;
    if(e.key==='Escape'){e.preventDefault();cancel(true);return;}
    if(gesture?.pointer!=null)return;
    if(e.key===' '||e.key==='Enter'){
      e.preventDefault();
      if(e.repeat)return;
      if(gesture)commit(current(),focus,true);
      else begin(focus,null);
      return;
    }
    const target={
      ArrowLeft:focus-1,ArrowRight:focus+1,
      ArrowUp:focus-7,ArrowDown:focus+7,
      Home:e.ctrlKey?1:weekOf(focus)*7-offset+1,
      End:e.ctrlKey?days:weekOf(focus)*7-offset+7,
      PageUp:1,PageDown:days
    }[e.key];
    if(!Number.isInteger(target))return;
    e.preventDefault();
    const d=bound(target);
    if(gesture){gesture.to=d;point(d,true);paint();}
    else if(e.shiftKey){
      const a=shiftAnchor??focus;
      commit(range(a,d),d,true,a);
    } else {shiftAnchor=null;point(d,true);}
  });
  commit(initial,initial.start);
  return {read,destroy(){release();revision++;events.abort();clearTimeout(notice);root.replaceChildren();}};
}
