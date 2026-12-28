import { oracle,raw,viewport } from './support.mjs';
import { inspect,apply,enter,move,point } from './inspect.mjs';

export async function exercise({open,url,rebuilt,board}){
  const ctx=await open(board);
  const {page:p,log}=ctx;
  const key=s=>p.keyboard.press(s);
  const at=(...params)=>inspect(ctx,...params);
  const reset=async()=>{await p.click('.reset');await p.mouse.move(0,0);};
  const check=(code,op,expected,actual,shot)=>log.check(board+'-'+code,op,expected,actual,shot);

  for(const [x,rows] of oracle.bounds){
    await apply(p,x,true);
    await at('limit-'+x,'回车应用 '+x+' 天',1,x,{explicitRows:rows,focus:'INPUT'});
  }
  await reset();
  await p.click('[data-step="1"]');
  await at('plus','增加一天越过周界',1,4);
  await p.click('[data-step="-1"]');
  await at('minus','减少一天回到原周',1,3);
  await apply(p,' 0011 ',true);
  await at('trim','首尾空格和前置零',1,11);
  const bad=['','   ','-1','+4','0','1.2','1e1','五月','32','9'.repeat(24)];
  for(const [i,str] of bad.entries()){
    await apply(p,str,i%2===0);
    await at('invalid-'+i,'拒绝 '+JSON.stringify(str),1,11,{invalid:true,draft:str,focus:'INPUT'});
  }
  await key('Escape');
  await at('revert','撤销非法草稿',1,11);
  await p.locator('[data-day="31"]').click();
  await apply(p,'2');
  await at('overflow','月末不许跨月',31,31,{invalid:true,draft:2});
  await key('Escape');
  await p.click('[data-step="1"]');
  await at('overflow-step','月末步进越界',31,31,{invalid:true,draft:1});
  await p.click('[data-step="-1"]');
  await at('underflow-step','单日不能再减',31,31,{invalid:true,draft:1});
  await reset();

  const pointer=async (start,end)=>{
    await move(p,start);await p.mouse.down();await move(p,end);
  };
  const calendar=await at('grid','月历结构和日期顺序',1,3);
  check('grid','真实星期、补位禁用、ARIA 名称和列数',
    ['2026 年 5 月','一二三四五六日',4,true,true,oracle.calendar],await p.evaluate(()=>{
      const grid=document.querySelector('[role=grid]');
      return [document.getElementById(grid.getAttribute('aria-labelledby')).innerText,
        [...grid.querySelectorAll('[role=columnheader]')].map(n=>n.innerText).join(''),
        grid.querySelectorAll('[aria-disabled=true]:not([tabindex])').length,
        [...grid.querySelectorAll('[data-day]')].every(n=>n.getAttribute('aria-label').includes('5 月 '+n.dataset.day+' 日 周'+'日一二三四五六'[new Date(Date.UTC(2026,4,+n.dataset.day)).getUTCDay()])),
        Boolean(document.querySelector('label[for="A-x"]')&&document.querySelector('.live[role=status]')&&document.querySelector('input').getAttribute('aria-describedby').includes('A-error')),
        [...grid.querySelectorAll('.week')].map(row=>[...row.children].map(c=>Number(c.dataset.day)||null))];
    }),calendar.shot);
  await p.evaluate(()=>{
    window.captures=0;
    document.addEventListener('gotpointercapture',e=>{
      if(e.target.classList.contains('dates')&&e.target.hasPointerCapture(e.pointerId)){
        window.captures++;window.capturedId=e.pointerId;
      }
    });
  });
  await pointer(1,11);
  let a=await at('preview','按住 1 拖至 11 未松手',1,11,{preview:true,focus:1});
  check('capture','真实捕获事件及预览前已提交天数',[1,3],[await p.evaluate(()=>window.captures),a.state.raw.committed.x],a.shot);
  await p.mouse.up();
  await at('drag','跨周松手提交',1,11,{focus:11});
  await pointer(11,1);await p.mouse.up();
  await at('reverse','反向从 11 拖回 1',1,11,{focus:1});
  await pointer(22,8);await p.mouse.up();
  await at('next','再次按下从 22 拖回 8',8,22,{focus:8});
  await pointer(3,24);await p.mouse.move(2,2);await move(p,5);await p.mouse.up();
  await at('back','出界返回再释放',3,5,{focus:5});
  await pointer(9,13);await p.mouse.move(2,2);await p.mouse.up();
  await at('outside','网格外松手取消',3,5,{focus:5});
  await pointer(10,17);await key('Escape');await p.mouse.up();
  await at('cancel','Escape 后旧释放无效',3,5,{focus:5});
  await pointer(8,11);
  await p.evaluate(()=>document.querySelector('.dates').releasePointerCapture(window.capturedId));
  await move(p,14);await p.mouse.up();
  await at('lost','失去捕获后取消',3,5,{focus:5});
  await pointer(10,14);
  await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
  await p.mouse.up();
  await at('blur','模拟窗口失焦后释放',3,5);
  await move(p,17);await p.mouse.click(...Object.values(await point(p,17)),{button:'right'});
  await at('right','忽略副键',3,5);
  const off=await p.locator('.off').first().boundingBox();await p.mouse.click(off.x+12,off.y+12);
  await at('disabled','上月补位不可选',3,5);
  await pointer(17,25);
  await p.evaluate(()=>document.querySelector('.reset').click());
  await p.mouse.up();
  await at('stale','捕获中重置再松手',1,3);
  await pointer(4,10);
  await p.evaluate(()=>{
    const input=document.querySelector('input');
    input.value='11';
    input.dispatchEvent(new Event('input',{bubbles:true}));
    input.form.requestSubmit();
  });
  await p.mouse.up();
  await at('race','拖动中提交 11，旧释放不得覆盖',1,11);
  await reset();
  await p.reload();await p.waitForSelector('.dates');
  await enter(p);
  for(const k of ['ArrowLeft','ArrowUp','Home','PageUp'])await key(k);
  await at('lower','月初夹取',1,3,{focus:1});
  await key('End');await key('ArrowRight');await key('ArrowDown');
  await at('move','周末、右移和下移只移焦点',1,3,{focus:11});
  await key('Home');await key('Shift+ArrowRight');await key('Shift+ArrowUp');
  await at('extend','Shift 持续扩展并越过锚点',5,11,{focus:5});
  await key('ArrowLeft');await key('Shift+End');
  await at('reanchor','普通移动后以 4 为新锚',4,10,{focus:10});
  await key('Control+End');await key('ArrowDown');await key('ArrowRight');
  await at('upper','月末夹取',4,10,{focus:31});
  await key('Control+Home');await key('Enter');await key('PageDown');
  await at('key-preview','回车开始至月末预览',1,31,{preview:true,focus:31});
  await key('Escape');
  await at('key-escape','键盘撤销并回起点',4,10,{focus:1});
  await key('Space');await key('End');await key('ArrowDown');await key('ArrowRight');await key('Space');
  await at('key-done','空格开始并确认',1,11,{focus:11});
  await p.setViewportSize(viewport(board==='wide'?'compact':'wide'));
  await at('resize','切换断点保留键盘焦点',1,11,{focus:11});
  await key('Enter');await key('ArrowRight');await key('Tab');
  await at('leave','Tab 出网格取消预览',1,11,{focus:'BUTTON'});
  await key('Tab');
  await p.keyboard.press('ControlOrMeta+a');await p.keyboard.type('19');
  await p.setViewportSize(viewport(board));
  await at('resize-draft','切回并保留输入焦点和草稿',1,11,{draft:'19',focus:'INPUT'});
  await key('Escape');
  await p.click('.guide');await p.waitForSelector('dialog[open]');
  const guide=log.shot(board+'-guide',await p.screenshot());
  check('guide','指南标题、关键内容和关闭焦点',['操作指南',true,'关闭指南'],await p.evaluate(()=>{
    const dialog=document.querySelector('dialog[open]');
    return [dialog.querySelector('h2')?.textContent,dialog.innerText.includes('Shift'),document.activeElement.getAttribute('aria-label')];
  }),guide);
  await key('Escape');
  check('guide','Esc 关闭指南并返回触发按钮',true,await p.evaluate(()=>document.activeElement.matches('.guide')&&!document.querySelector('dialog[open]')),guide);
  await p.context().grantPermissions(['clipboard-read','clipboard-write']);
  await p.click('.copy');
  const copy=log.shot(board+'-copy',await p.screenshot());
  check('copy','本地剪贴板内容','A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行',await p.evaluate(()=>navigator.clipboard.readText()),copy);
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}));
  await p.click('.copy');
  await p.waitForSelector('dialog[open] textarea');
  const fallback=log.shot(board+'-fallback',await p.screenshot());
  check('fallback','拒绝剪贴板后可手动复制正文','A 棚 · 2026 年 05.01 周五 至 05.11 周一，共 11 天，覆盖 3 行',await p.inputValue('dialog[open] textarea'),fallback);
  await key('Escape');
  await ctx.close();

  // JSON 类型和重复载入。在失败后核对原画面，另用真正重建的损坏输入检查初装反馈。
  const source=await open(board);
  const variants=[
    ['x',{...raw,x:null}],['x',{...raw,x:'11'}],['x',{...raw,x:1.5}],['x',{...raw,x:undefined}],
    ['x',{...raw,x:0}],['x',{...raw,x:32}],['start',{...raw,start:-2}],['start',{...raw,start:true}],
    ['weekStart',{...raw,weekStart:0}],['month',{...raw,month:'2026-04'}],
    ['comparison',{...raw,comparison:null}],['comparison.start',{...raw,comparison:{x:7}}],
    ['comparison.x',{...raw,comparison:{start:30,x:3}}],['case.json',null]
  ];
  for(const [i,[path,data]] of variants.entries()){
    const observed=await source.page.evaluate(value=>{
      const ok=window.planner.load(value);
      return [ok,document.querySelector('#failure').innerText.split(' ')[0]];
    },data);
    const shot=await inspect(source,'json-'+i,'重复载入校验 '+path+' #'+i,1,3);
    check('json-'+i,'错误路径',[false,path],observed,shot.shot);
  }
  await source.page.evaluate(data=>window.planner.load(data),{...raw,start:9,x:9});
  await inspect(source,'reload','有效配置替换全部初值',9,17);
  await source.close();
  const broken=await open(board,await rebuilt({month:raw.month,weekStart:1,start:1,comparison:raw.comparison}),false);
  await broken.page.waitForSelector('#failure:not([hidden])');
  const invalidShot=log.shot(board+'-missing',await broken.page.screenshot());
  check('missing','缺少 x 初装拒绝且命名字段',[0,true],[await broken.page.locator('.slot').count(),(await broken.page.innerText('#failure')).startsWith('x ')],invalidShot);
  await broken.close();

  const lab=await open(board,url+'?view=lab');
  await enter(lab.page);
  await lab.page.keyboard.press('Shift+ArrowDown');
  const one=await inspect(lab,'lab','隔离实例 Shift 下移',1,8,{focus:8});
  check('lab','只有一个实例',1,await lab.page.locator('.slot').count(),one.shot);
  await apply(lab.page,'');
  await inspect(lab,'lab-error','隔离实例拒绝空串',1,8,{invalid:true,draft:''});
  await lab.page.click('.reset');
  await inspect(lab,'lab-reset','隔离实例恢复',1,3);
  await lab.close();

  const pair=await open(board,url+'?view=pair');
  const q=pair.page;
  const B={studio:'B'};
  await inspect(pair,'pair','双棚初值',14,20,B);
  await apply(q,'',true,'B');
  await apply(q,11,false,'A');
  await inspect(pair,'pair-a','A 棚变更成功',1,11);
  await inspect(pair,'pair-b','B 棚错误独立',14,20,{...B,invalid:true,draft:''});
  await q.locator('[data-studio="B"] .reset').click();
  await q.locator('[data-studio="B"] .copy').focus();
  await q.keyboard.press('Tab');await q.keyboard.press('Shift+ArrowDown');
  await inspect(pair,'pair-key','B 棚按键只影响自身',14,21,{...B,focus:21});
  await q.locator('[data-studio="A"] .reset').click();
  await inspect(pair,'pair-reset','A 棚重置，不重置 B 棚',14,21,B);
  await q.locator('[data-studio="B"] .reset').click();
  await inspect(pair,'pair-b-reset','B 棚回独立初值',14,20,B);
  await inspect(pair,'pair-a-reset','A 棚仍为自身初值',1,3);
  await pair.close();

  if(board==='compact')await touch(open,board);
}
async function touch(open,board){
  const ctx=await open(board);
  const {page}=ctx;
  const cdp=await page.context().newCDPSession(page);
  const dispatch=async(type,days=[])=>cdp.send('Input.dispatchTouchEvent',{
    type,touchPoints:await Promise.all(days.map(async(d,i)=>({...await point(page,d),id:i+1})))
  });
  await dispatch('touchStart',[1]);await dispatch('touchMove',[11]);
  await inspect(ctx,'touch-preview','触摸按住跨周',1,11,{preview:true});
  await dispatch('touchEnd');
  await inspect(ctx,'touch-end','触摸松手并聚焦',1,11,{focus:11});
  await dispatch('touchStart',[24]);await dispatch('touchMove',[6]);
  await dispatch('touchCancel');
  await inspect(ctx,'touch-cancel','原生 touchCancel 回滚',1,11,{focus:11});
  await dispatch('touchStart',[16]);await dispatch('touchStart',[16,2]);
  await dispatch('touchMove',[7,2]);await dispatch('touchEnd');
  await inspect(ctx,'touch-multi','第二触点不能接管反向选择',7,16,{focus:7});
  await page.setViewportSize({width:320,height:690});
  await inspect(ctx,'minimum','320 宽无横溢，焦点仍在 7 日',7,16,{focus:7});
  await ctx.close();
}
