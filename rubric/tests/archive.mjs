// 保留关键 PNG。其余截图与同尺寸底图逐像素比较，保存透明 PNG 差分。
// HTML 仅叠放两张本地图片，无脚本。校验时按 RGBA 复原全部像素。
import { join,basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync,writeFileSync,mkdirSync,existsSync } from 'node:fs';
import { root,project,PNG,digest,fmt,validateReport,json } from './support.mjs';
const evidence=join(root,'rubric/evidence');
const full=/-(default|focus|done|preview|invalid-0|lab|pair|pair-a|pair-key|missing|touch-multi|minimum|guide|key-done|limit-4|limit-10|json-0|drag|next|copy)\.png$/;
function encode(dir,file,bases,hashes){
  const bytes=readFileSync(join(dir,file));
  const png=PNG.sync.read(bytes);
  const key=png.width+'x'+png.height+'-'+(file.match(/-(json|lab|pair)-?/)?.[1]||'main');
  const hash=digest(png.data);
  const base=bases.get(key);
  const rgb=png.data;
  if(!base||full.test(file)){
    if(!base||file.endsWith('-default.png'))bases.set(key,{file,rgb});
  }else{
    const mask=new PNG({width:png.width,height:png.height});
    for(let k=0;k<rgb.length;k+=4){
      if(rgb[k+3]!==255)throw Error('只处理不透明截图');
      if(rgb.readUInt32LE(k)!==base.rgb.readUInt32LE(k))mask.data.writeUInt32LE(rgb.readUInt32LE(k),k);
    }
    const patch=PNG.sync.write(mask,{filterType:0});
    if(patch.length*1.4<bytes.length){
      const path=file.replace(/\.png$/,'.html');
      hashes[path]=hash;
      const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>'+basename(file)+'</title><style>body{margin:0}img{display:block;position:absolute;top:0;left:0}</style><img alt="底图" src="'+basename(base.file)+'"><img alt="差分" src="data:image/png;base64,'+patch.toString('base64')+'"></html>\n';
      return [path,html];
    }
  }
  hashes[file]=hash;
  return [file,bytes];
}
function pack(mode){
  const from=join(project,'.checks',mode);
  const to=join(evidence,mode);
  if(existsSync(to))throw Error('归档目录已存在，请先移走旧版 '+mode);
  const report=validateReport(from,mode.endsWith('fault'));
  const files={},images={},bases=new Map();
  const save=(path,bytes)=>{
    const dst=join(to,path);
    mkdirSync(join(dst,'..'),{recursive:true});
    writeFileSync(dst,bytes);
    files[path]=digest(bytes);
  };
  let index=readFileSync(join(from,'index.md'),'utf8');
  for(const file of Object.keys(report.files)){
    if(file==='index.md')continue;
    if(!file.startsWith('shots/')){save(file,readFileSync(join(from,file)));continue;}
    const [name,data]=encode(from,file,bases,images);
    save(name,data);
    for(const r of report.rows)if(r.shot===file)r.shot=name;
    if(name!==file)index=index.replaceAll('[PNG]('+file+')','[无损图]('+name+')');
  }
  save('index.md',index);
  save('pixels.json',fmt(images));
  writeFileSync(join(to,'report.json'),fmt({...report,files}));
  verifyPixels(to);
}
export function verifyPixels(dir){
  const hashes=json(join(dir,'pixels.json'));
  let patches=0;
  const cache=new Map();
  function read(file){
    if(!cache.has(file))cache.set(file,PNG.sync.read(readFileSync(join(dir,file))));
    return cache.get(file);
  }
  for(const [file,hash] of Object.entries(hashes)){
    let pixels;
    if(file.endsWith('.html')){
      const html=readFileSync(join(dir,file),'utf8');
      const [base,delta]=[...html.matchAll(/src="([^"]+)"/g)].map(m=>m[1]);
      const raw=read('shots/'+base);
      const mask=PNG.sync.read(Buffer.from(delta.split(',')[1],'base64'));
      if(mask.width!==raw.width||mask.height!==raw.height)throw Error('差分尺寸错误 '+file);
      pixels=Buffer.from(raw.data);
      for(let i=0;i<pixels.length;i+=4){
        if(mask.data[i+3])pixels.writeUInt32LE(mask.data.readUInt32LE(i),i);
      }
      patches++;
    }else pixels=read(file).data;
    if(digest(pixels)!==hash)throw Error('像素还原不一致 '+file);
  }
  const count=Object.keys(hashes).length;
  if(validateReport(dir,dir.endsWith('fault')).rows.some(r=>!hashes[r.shot]))throw Error('未校验的截图');
  console.log(basename(dir)+' 逐像素还原通过 '+count+' 张，含 '+patches+' 张差分');
}
if(process.argv[1]===fileURLToPath(import.meta.url))for(const mode of ['test','fault','paint-fault'])pack(mode);
