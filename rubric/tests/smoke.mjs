// 通过 npm 入口实际起服。只结束由本探针新建的独立进程组。
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium,project,boards,viewport } from './support.mjs';
const dir=join(project,'.checks/clean');
await mkdir(dir,{recursive:true});
const browser=await chromium.launch();
console.log('Chromium '+browser.version()+' · 100% · DPR 1');
async function run(mode){
  const win=process.platform==='win32';
  const proc=spawn('npm',['run',mode],{
    cwd:project,detached:!win,shell:win,stdio:['ignore','pipe','pipe'],env:{...process.env,PORT:'0'}
  });
  let buffer='',timer;
  const exit=once(proc,'exit');
  try{
    const address=await new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error('等待服务超时')),15000);
      proc.once('error',reject);
      exit.then(()=>reject(Error('服务提前退出')));
      proc.stdout.on('data',data=>{
        buffer+=data;
        const match=buffer.match(/http:\/\/127\.0\.0\.1:\d+\//);
        if(match)resolve(match[0]);
      });
      proc.stderr.on('data',data=>process.stderr.write(data));
    });
    clearTimeout(timer);
    console.log('PORT=0 npm run '+mode+' → '+address);
    for(const board of boards){
      const vp=viewport(board);
      const page=await browser.newPage({viewport:vp,locale:'zh-CN',deviceScaleFactor:1});
      const failures=[];
      page.on('response',r=>{if(r.status()!==200)failures.push(r.status());});
      page.on('pageerror',e=>failures.push(e.message));
      const res=await page.goto(address);
      await page.waitForSelector('.metric b',{timeout:5000});
      await page.evaluate(()=>document.fonts.ready);
      const before=await page.locator('.metric b').innerText();
      await page.fill('input','11');await page.click('[type=submit]');
      await page.mouse.move(0,0);
      const after=await page.locator('.metric b').innerText();
      const name=mode+'-'+board+'.png';
      await page.screenshot({path:join(dir,name)});
      await page.click('.reset');
      const restored=await page.locator('.metric b').innerText();
      const states=[before,after,restored].join('→');
      if(res.status()!==200||failures.length||states!=='1→3→1')throw Error('入口检查失败 '+failures.join(','));
      console.log(mode+' '+vp.width+'×'+vp.height+' HTTP '+res.status()+' · 行数 '+states+' · 本地资源错误 0 · '+name);
      await page.close();
    }
  } finally{
    clearTimeout(timer);
    if(proc.exitCode===null&&proc.signalCode===null){
      if(win)await once(spawn('taskkill',['/pid',String(proc.pid),'/T','/F']),'exit');
      else process.kill(-proc.pid,'SIGTERM');
    }
    await exit;
  }
}
try{for(const mode of ['preview','dev'])await run(mode);}
finally{await browser.close();}
