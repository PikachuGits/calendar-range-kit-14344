// 根入口只依赖 Node 内置模块。所有安装和故障注入都在独立临时副本中进行。
import { cp,mkdtemp,rm,rename,readFile } from 'node:fs/promises';
import { join,relative,sep } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root=fileURLToPath(new URL('./',import.meta.url));
const tmp=await mkdtemp(join(tmpdir(),'frameplan-check-'));
const cwd=join(tmp,'reference');
const npm=process.platform==='win32'?'npm.cmd':'npm';
function run(command,want=0,pattern){
  console.log('$ '+command);
  const [cmd,...args]=command.split(' ');
  const r=spawnSync(cmd==='npm'?npm:cmd,args,{cwd,encoding:'utf8',timeout:360000,shell:process.platform==='win32',maxBuffer:8*1024*1024});
  const output=(r.stdout||'')+(r.stderr||'');
  console.log(output.trim().replaceAll(tmp,'<clean>'));
  if(r.error||r.status!==want||(pattern&&!pattern.test(output)))throw Error('命令结果不符 '+command);
  console.log('退出 '+r.status+' · 符合预期');
}
try {
  console.log('空目录重建 · Node '+process.versions.node+' · '+process.platform+' '+process.arch);
  await cp(root,tmp,{recursive:true,filter:path=>{
    const rel=relative(root,path).split(sep).join('/');
    return !['reference/node_modules','reference/dist','reference/.checks'].includes(rel);
  }});
  run('npm --version');
  run('npm ci');
  run('npx playwright install chromium');
  run('npm run build');
  run('npm test');
  run('npm run replay');
  run('npm run fault',1,/第 2 步.*原始高亮覆盖周行数 期望 3 实测 1/);
  run('node ../rubric/tests/run.mjs paint-fault',1,/第 2 步.*画面高亮行数 期望 3 实测 1/);
  run('node ../rubric/tests/smoke.mjs');
  const heat=join(tmp,'rubric/evidence/test/heat/compact-done.png');
  await rename(heat,heat+'.held');
  try {run('npm test',1,/缺失或损坏证据 heat\/compact-done.png/);}
  finally {await rename(heat+'.held',heat);}
  run('npm run audit:files');
  const report=JSON.parse(await readFile(join(cwd,'.checks/test/report.json')));
  console.log('复验通过 · '+report.rows.length+' 项正向断言 · 两种故障及缺证均在预期位置拒绝');
} finally {
  await rm(tmp,{force:true,recursive:true});
}
