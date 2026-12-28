import { join } from 'node:path';
import { writeFile,rm } from 'node:fs/promises';
import { build,dist,inputs,scratch } from '../../reference/scripts/build.mjs';
import { serve } from '../../reference/scripts/server.mjs';
import { oracle,chromium,boards,Log,normal,viewport,fmt,raw,validateReport,root } from './support.mjs';
import { inspect,apply,enter } from './inspect.mjs';
import { visual } from './pixels.mjs';
import { exercise } from './scenario.mjs';

const mode=process.argv[2]||'test';
if(!['test','replay','fault','paint-fault'].includes(mode))throw Error('未知模式');
if(mode==='test'){
  try{ validateReport(join(root,'rubric/evidence/test')); }
  catch(e){ console.error(normal(e.message));process.exit(1); }
}
const log=new Log(mode);
const browser=await chromium.launch();
log.engine='Node '+process.versions.node+' · Chromium '+browser.version()+' · DPR 1 · 100% · zh-CN · '+process.platform+' '+process.arch;
console.log(log.engine);
const hosts=[],dirs=[],errors=[];
async function host(path){
  const http=await serve(path,0,'/local/frame/');
  hosts.push(http);
  return http.url;
}
const url=await host(dist);
const assets=await host(inputs);
async function open(board,address=url,ready=true){
  const context=await browser.newContext({viewport:viewport(board),deviceScaleFactor:1,locale:'zh-CN',timezoneId:'Asia/Shanghai',hasTouch:board==='compact'});
  const page=await context.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror',e=>errors.push(normal(e.message)));
  await page.route('**/*',route=>{
    if(new URL(route.request().url()).hostname==='127.0.0.1')return route.continue();
    errors.push('非本地请求');
    return route.abort();
  });
  const res=await page.goto(address);
  if(res.status()!==200)throw Error('入口 HTTP '+res.status());
  if(ready)await page.waitForSelector('.metric b');
  await page.evaluate(()=>document.fonts.ready);
  return {browser,page,log,board,close:()=>context.close()};
}
async function rebuilt(data){
  const temp=await scratch();
  dirs.push(temp);
  const path=join(temp,'case.json');
  await writeFile(path,fmt(data));
  return host(await build(path,join(temp,'dist')));
}
async function sequence(board){
  const ctx=await open(board);
  const {page}=ctx;
  const read=async (n,name,focus)=>{
    const {action,x,rows}=oracle.sequence[n];
    const result=await inspect(ctx,name,'连续第 '+(n+1)+' 步 '+action,1,x,{focus,explicitRows:rows});
    console.log(board+' 连续第 '+(n+1)+' 步 x='+x+' 期望 '+rows+' 实测 '+result.state.raw.rows+' · '+result.shot);
    if(mode==='test'&&n<2)await visual({...ctx,...result,url:assets,state:n?'done':'default'});
  };
  await read(0,'default');
  if(mode==='test'){
    await enter(page);
    const focused=await inspect(ctx,'focus','Tab 首入网格',1,3,{focus:1});
    await visual({...ctx,...focused,url:assets,state:'focus'});
  }
  if(mode==='fault'){
    // 真实冻结旧选区。让输入框变成 11，拦截这一次提交，保留旧画面和原始值。
    await page.evaluate(()=>{
      document.querySelector('.summary form').addEventListener('submit',e=>{
        e.preventDefault();e.stopImmediatePropagation();
      },{capture:true,once:true});
    });
  }
  await apply(page,11);
  if(mode==='paint-fault'){
    // 保留正确的输入、ARIA、文本和计算值，仅破坏日历第二行以后的填色。
    await page.addStyleTag({content:'.week:not(:first-child) [data-day]::before,.week:not(:first-child) .face {background:white!important;color:#192441!important}'});
  }
  await read(1,'done');
  if(mode.endsWith('fault'))throw Error('故障样本未被识别');
  for(let n=1;n<=2;n++){
    await page.click('.reset');
    await page.mouse.move(0,0);
    await read(2,'reset-'+n,'BUTTON');
  }
  await ctx.close();
}
async function cold(){
  for(const [index,sample] of oracle.sequence.entries()){
    const data={...raw,x:sample.x};
    const base=await rebuilt(data);
    const file=log.save('cold/'+(index+1)+'/case.json',fmt(data));
    for(const board of boards){
      const ctx=await open(board,base);
      const result=await inspect(ctx,'cold-'+(index+1),'独立构建 '+file,1,sample.x,{explicitRows:sample.rows});
      console.log(board+' 冷启动 '+(index+1)+' x='+sample.x+' 期望 '+sample.rows+' 实测 '+result.state.raw.rows);
      await ctx.close();
    }
  }
}
const watchdog=setTimeout(()=>{console.error('超时 180 秒');process.exit(1);},180000);
let error='';
try{
  if(browser.version()!=='160.0.8195.19')throw Error('需要 Chromium 1259');
  for(const board of boards)await sequence(board);
  await cold();
  if(mode==='test')for(const board of boards)await exercise({open,url,rebuilt,board});
  if(errors.length)throw Error(errors.join('\n'));
} catch(e){
  error=normal(e.message);
  console.error('首次不一致或执行失败 · '+error);
  process.exitCode=1;
} finally {
  await browser.close();
  for(const http of hosts)await http.close();
  for(const dir of dirs)await rm(dir,{recursive:true,force:true});
  clearTimeout(watchdog);
  log.finish(error);
  console.log(log.rows.length+' 项 · .checks/'+mode+'/report.json · '+(error?'否':'是'));
}
