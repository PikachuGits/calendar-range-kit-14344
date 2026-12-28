// 只读审计。以归档的逐文件表为基准，检查授权副本、测试报告和每张还原图。
import { readFileSync,readdirSync,existsSync } from 'node:fs';
import { join,resolve,dirname } from 'node:path';
import { root,project,json,digest,validateReport,same,oracle,raw,PNG } from './support.mjs';
import { verifyPixels } from './archive.mjs';
const assert=(v,m)=>{if(!v)throw Error(m);};
const text=file=>readFileSync(join(root,file),'utf8');
const hex=file=>digest(readFileSync(join(root,file)));
function files(base,dir=''){
  const out=[];
  for(const f of readdirSync(join(base,dir),{withFileTypes:true})){
    const name=join(dir,f.name);
    if(['node_modules','.checks','.git','.DS_Store','__MACOSX'].includes(f.name))continue;
    assert(!f.isSymbolicLink(),'禁止符号链接 '+name);
    if(f.isDirectory())out.push(...files(base,name));
    else out.push(name);
  }
  return out;
}
const all=files(root);
const provenance=new Map([...text('SOURCES.md').matchAll(/^\| `([^`]+)` \| [^|]+ \| [^|]+ \| ([a-f0-9]{64}|SELF) \|$/gm)].map(m=>[m[1],m[2]]));
for(const [file,hash] of provenance){
  assert(existsSync(join(root,file)),'缺少文件 '+file);
  if(file!=='SOURCES.md')assert(hex(file)===hash,'文件指纹不符 '+file);
}
for(const file of all){
  assert(provenance.has(file),'来源未登记 '+file);
  if(file.endsWith('.md')){
    for(const hit of text(file).matchAll(/\]\(([^)]+)\)/g)){
      const target=hit[1].split('#')[0];
      if(!target||/^https?:/.test(target))continue;
      assert(existsSync(resolve(root,dirname(file),target)),'链接失效 '+file+' → '+target);
    }
  }
  if(/\.(js|mjs|json|md|log|css|svg|html|txt)$/.test(file)&&!file.startsWith('rubric/licenses/')){
    assert(!/(?:\/Users|\/home)\/[A-Za-z0-9._-]+\/|-{5}BEGIN [A-Z ]*PRIVATE KEY-{5}/.test(text(file)),'检测到私有信息 '+file);
  }
  if(file.startsWith('inputs/')||file.startsWith('brief/')){
    if(/\.(md|json|svg)$/.test(file))assert(!/\.\.\/(reference|rubric)\//.test(text(file)),'题面反向依赖 '+file);
  }
}
console.log('逐文件来源、文件指纹及文档相对链接通过 '+all.length+' 项');
const lock=json(join(project,'package-lock.json')).packages;
const versions={'playwright':'1.66.0','playwright-core':'1.66.0','pngjs':'7.0.0'};
assert(Object.keys(lock).length===4,'依赖集合改变');
for(const [name,version] of Object.entries(versions)){
  const info=lock['node_modules/'+name];
  assert(info.version===version&&info.integrity.startsWith('sha512-')&&info.resolved.startsWith('https://registry.npmjs.org/'),'锁定失败 '+name);
  const path='reference/node_modules/'+name;
  assert(json(join(root,path,'package.json')).version===version,'安装版本 '+name);
  for(const f of files(join(root,path)).filter(f=>/(^|\/)(LICENSE|NOTICE|ThirdPartyNotices.txt)$|\.LICENSE$/.test(f))){
    assert(hex(path+'/'+f)===hex('rubric/licenses/'+name+'/'+f),'缺少上游原文 '+name+'/'+f);
  }
}
const fontFiles=all.filter(s=>s.startsWith('inputs/assets/files/'));
for(const part of fontFiles)assert(text('inputs/assets/fonts.css').includes(part.slice(14)),'未引用字体 '+part);
for(const file of all.filter(s=>s.startsWith('inputs/assets/')||s==='inputs/case.json'||s.startsWith('reference/src/'))){
  const dest=file.replace(/^(inputs|reference\/src)\//,'reference/dist/');
  assert(hex(file)===hex(dest),'构建物不符 '+dest);
}
for(const part of all.filter(f=>f.startsWith('reference/dist/')&&/\.(html|css|js)$/.test(f)))assert(!/https?:\/\//.test(text(part)),'运行时外部地址 '+part);
assert(!all.some(f=>/^reference\/dist\/.*\.(png|jpe?g|webp)$/.test(f)),'不应在成品分发画板位图');
console.log('依赖版本和 integrity 通过 · 上游原文 '+all.filter(f=>f.startsWith('rubric/licenses/')).length+' 份 · 本地字体 '+fontFiles.length+' 份');
const evidence=join(root,'rubric/evidence');
for(const mode of ['test','fault','paint-fault']){
  const dir=join(evidence,mode);
  const report=validateReport(dir,mode!=='test');
  assert(report.rows.every(r=>r.id&&r.op&&r.shot&&r.expected!==undefined&&r.actual!==undefined),'日志字段缺失');
  if(mode==='test'){
    assert(report.rows.length===2079,'断言覆盖数不足');
    for(const board of ['wide','compact']){
      const per=name=>report.rows.find(r=>r.id===board+'-'+name&&r.op.endsWith('画面高亮行数'));
      for(const [x,n] of oracle.bounds)assert(per('limit-'+x).actual===n,'临界值不符');
      for(const state of ['default','focus','done']){
        const name=board+'-'+state;
        const v=json(join(dir,'visual',name+'.json'));
        assert(v.anchors.length===77&&v.anchors.every(a=>a.delta<=1)&&v.metrics.flatMax<=2&&v.metrics.focusOK,'视觉记录 '+name);
        const png=PNG.sync.read(readFileSync(join(dir,v.heatPath)));
        assert(png.width===oracle[board].width&&png.height===oracle[board].height,'热图尺寸 '+name);
        let red=0,blue=0,amber=0;
        for(let k=0;k<png.data.length;k+=4){
          const r=png.data[k];if(r===215)red++;if(r===39)blue++;if(r===231)amber++;
        }
        assert(red===v.metrics.other&&blue===v.metrics.textAA&&amber===v.metrics.textOther,'热图计数 '+name);
      }
    }
    for(let i=0;i<3;i++)assert(same(json(join(dir,'cold',String(i+1),'case.json')),{...raw,x:oracle.sequence[i].x}),'冷启动输入不符');
  }else{
    const last=report.rows.at(-1);
    assert(last.result==='否'&&last.expected===3&&last.actual===1&&last.op.includes('第 2 步')&&last.op.includes(mode==='fault'?'原始高亮':'画面高亮')&&report.rows.slice(0,-1).every(r=>r.result==='是'),'反例定位错误');
  }
  verifyPixels(dir);
}
const clean=text('rubric/evidence/clean/session.log');
assert(clean.includes('2079 项')&&clean.includes('缺失或损坏证据 heat/compact-done.png')&&(clean.match(/HTTP 200/g)||[]).length===4,'空目录证据不完整');
console.log('6 组热图、3 次独立输入、2 种预期失败、缺证拒绝与 4 次 HTTP 200 均通过');
