import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
export const root=fileURLToPath(new URL('../../',import.meta.url));
export const project=join(root,'reference');
const require=createRequire(join(project,'package.json'));
export const { chromium }=require('playwright');
export const { PNG }=require('pngjs');
export const json=file=>JSON.parse(readFileSync(file,'utf8'));
export const oracle=json(join(root,'rubric/expected.json'));
export const raw=json(join(root,'inputs/case.json'));
export const digest=data=>createHash('sha256').update(data).digest('hex');
export const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export const pathFor=mode=>join(project,'.checks',mode);
export const boards=['wide','compact'];
export const fmt=data=>JSON.stringify(data,null,2)+'\n';
export const viewport=name=>({width:oracle[name].width,height:oracle[name].height});
export const normal=s=>s.replaceAll(root,'').replaceAll(process.env.HOME??'/__none__','~');

export class Log {
  constructor(mode){
    this.mode=mode;
    this.dir=pathFor(mode);
    this.rows=[];
    this.files={};
    this.seen=new Map();
    rmSync(this.dir,{recursive:true,force:true});
    mkdirSync(this.dir,{recursive:true});
  }
  save(name,bytes){
    const full=join(this.dir,name);
    mkdirSync(join(full,'..'),{recursive:true});
    writeFileSync(full,bytes);
    this.files[name]=digest(bytes);
    return name;
  }
  shot(id,bytes){
    const key=digest(bytes);
    if(!this.seen.has(key)) this.seen.set(key,this.save('shots/'+id+'.png',bytes));
    return this.seen.get(key);
  }
  check(id,op,expected,actual,shot,ok=same(expected,actual)){
    const result=ok?'是':'否';
    if(!shot||!existsSync(join(this.dir,shot)))throw Error(id+' 缺少截图');
    this.rows.push({id,op,expected,actual,result,shot});
    if(!ok) throw Error(id+' '+op+' 期望 '+JSON.stringify(expected)+' 实测 '+JSON.stringify(actual)+' → 否');
  }
  finish(error){
    const table=['# 浏览器实测 · '+this.mode,'','运行环境 '+this.engine,'','|编号|操作 / 检查|预期|实测|通过|截图|','|---|---|---|---|---|---|'];
    const render=v=>JSON.stringify(v).replaceAll('|','&#124;').replaceAll('<','&lt;');
    for(const r of this.rows)table.push('|'+[r.id,r.op,render(r.expected),render(r.actual),r.result,'[PNG]('+r.shot+')'].join('|')+'|');
    this.save('index.md',table.join('\n')+'\n');
    const log={mode:this.mode,engine:this.engine,error:error||null,rows:this.rows,files:this.files};
    writeFileSync(join(this.dir,'report.json'),fmt(log));
    validateReport(this.dir,Boolean(error));
  }
}
export function validateReport(dir,failed=false){
  const result=json(join(dir,'report.json'));
  if(!result.rows.length||Boolean(result.error)!==failed)throw Error('报告状态错误');
  for(const [file,hash] of Object.entries(result.files)){
    const path=join(dir,file);
    if(!existsSync(path)||digest(readFileSync(path))!==hash)throw Error('缺失或损坏证据 '+file);
  }
  for(const row of result.rows)if(!result.files[row.shot]||(!failed&&row.result!=='是'))throw Error('未通过 '+row.id);
  return result;
}
