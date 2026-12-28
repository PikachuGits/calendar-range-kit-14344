import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PNG,root,oracle,viewport,fmt } from './support.mjs';

const rgb=(image,x,y)=>{
  const at=4*(Math.round(y)*image.width+Math.round(x));
  return [...image.data.subarray(at,at+3)];
};
const delta=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));
const blue=[64,79,238],band=[230,234,255],ring=[23,35,82];

// 仅观察图片。按像素颜色判定每个日期及排期线，不读组件的选中 class。
export function observe(png,boxes){
  const dates=[],bars=[],lines=new Set();
  for(const [i,[x,y,w,h]] of boxes.days.entries()){
    const color=rgb(png,x+w/2-Math.floor(w*.34),y+h/2+Math.floor(h*.21));
    if(Math.min(delta(color,blue),delta(color,band))<=2){
      dates.push(i+1); lines.add(Math.round(y+h/2));
    }
  }
  boxes.bars.forEach(([x,y,w,h],i)=>{
    if(delta(rgb(png,x+w/2,y+h/2),blue)<=2) bars.push(i+1);
  });
  return {dates,bars,rows:lines.size};
}

function compare(ref,actual,labels,board,state){
  const {width:w,height:h,cell,bar}=oracle[board];
  if([actual,ref].some(p=>p.width!==w||p.height!==h))throw Error('画板尺寸不匹配');
  const ink=new Uint8Array(w*h);
  for(const [l,t,r,b] of labels){
    for(let y=Math.max(0,Math.floor(t));y<Math.min(h,Math.ceil(b));y++)
      ink.fill(1,y*w+Math.max(0,Math.floor(l)),y*w+Math.min(w,Math.ceil(r)));
  }
  const heat=new PNG({width:w,height:h});
  let changed=0,textAA=0,textOther=0,other=0,total=0,peak=0;
  const edge=(data,k)=>{
    for(const n of [-4,4,4*w,-4*w]){
      for(let j=0;j<3;j++)if(Math.abs(data[k+j]-data[k+j+n])>8)return true;
    }
    return false;
  };
  for(let i=0;i<w*h;i++){
    const k=i*4;
    const d=Math.max(...[0,1,2].map(j=>Math.abs(ref.data[k+j]-actual.data[k+j])));
    total+=d;peak=Math.max(peak,d);
    let color=[244,246,250];
    if(d>2){
      changed++;
      if(ink[i]&&(edge(ref.data,k)||edge(actual.data,k))){
        textAA++;color=[39,113,226];
      }else if(ink[i]){
        textOther++;color=[231,136,17];
      }else{
        other++;color=[215,36,72];
      }
    }else if(d>0)color=[214,220,231];
    heat.data.set([...color,255],k);
  }
  const flat=[];
  function block(x,y,width,height){
    for(let r=y;r<y+height;r++)for(let c=x;c<x+width;c++){
      flat.push(delta(rgb(ref,c,r),rgb(actual,c,r)));
    }
  }
  const [gx,gy,dx,dy,size]=cell;
  for(let j=0;j<35;j++){
    block(gx+(j%7)*dx-Math.floor(size*.4),gy+Math.floor(j/7)*dy+5,3,4);
  }
  for(let i=0;i<31;i++)block(bar[0]+10*i+1,bar[1]+4,4,bar[3]-8);
  const compact=board==='compact';
  for(const region of compact?
    [[10,122,5,13],[35,194,100,6],[168,538,60,10],[257,728,12,20],[222,794,30,10]]:
    [[30,240,36,80],[130,279,145,12],[852,227,125,10],[1056,632,17,16],[1030,713,40,20]]
  )block(...region);
  const ringPixel=rgb(actual,gx+4*dx,gy-size/2-2);
  const focusOK=(delta(ringPixel,ring)<=2)===(state==='focus');
  const metrics={pixels:w*h,changed,textAA,textOther,other,meanMaxChannel:+(total/(w*h)).toFixed(5),peak,flatCount:flat.length,flatMax:Math.max(...flat),focusOK};
  return {metrics,heat:PNG.sync.write(heat)};
}
export async function visual({page,browser,log,board,state,url,bytes,shot}){
  const name=board+'-'+state;
  const guide=await browser.newPage({viewport:viewport(board),deviceScaleFactor:1});
  const response=await guide.goto(url+'design/'+name+'.svg');
  if(response.status()!==200)throw Error('缺少设计稿 '+name);
  await guide.evaluate(()=>document.fonts.ready);
  const labels=await guide.evaluate(()=>[...document.querySelectorAll('text')].filter(el=>!el.closest('#measure')).map(el=>{
    const r=el.getBoundingClientRect();return [r.left-1,r.top-1,r.right+1,r.bottom+1];
  }));
  const exported=PNG.sync.read(await guide.screenshot());
  await guide.close();
  const ref=PNG.sync.read(readFileSync(join(root,'inputs/design',name+'.png')));
  const {metrics,heat}=compare(ref,PNG.sync.read(bytes),labels,board,state);
  const svg=compare(ref,exported,labels,board,state).metrics;
  const heatPath=log.save('heat/'+name+'.png',heat);
  const spec=oracle[board];
  const bbox={...spec.boxes};
  const [cx,cy,dx,dy,s]=spec.cell;
  oracle.calendar.flat().forEach((day,i)=>{
    if(day)bbox['[data-day="'+day+'"] .face']=[cx+(i%7)*dx-s/2,cy+Math.floor(i/7)*dy-s/2,s,s];
  });
  for(let i=0;i<31;i++)bbox['.bars span:nth-child('+(i+1)+')']=[spec.bar[0]+10*i,...spec.bar.slice(1)];
  const boxes=await page.evaluate(keys=>keys.map(k=>{
    const {x,y,width,height}=document.querySelector(k).getBoundingClientRect();
    return [x,y,width,height];
  }),Object.keys(bbox));
  const anchors=Object.keys(bbox).map((key,i)=>{
    const expected=bbox[key], actual=boxes[i];
    return {key,expected,actual,delta:Math.max(...actual.map((n,j)=>Math.abs(n-expected[j])))};
  });
  const max=Math.max(...anchors.map(a=>a.delta));
  log.save('visual/'+name+'.json',fmt({shot,heatPath,metrics,svg,anchors}));
  log.check(name+'-V1','组件外框、31 日面、31 条排期线共 '+anchors.length+' 个锚点最大偏差','≤ 1 CSS px',max,shot,max<=1);
  log.check(name+'-V2','纯色最大通道差与焦点环','≤ 2 且焦点正确',[metrics.flatMax,metrics.focusOK],shot,metrics.flatMax<=2&&metrics.focusOK);
  const pass=m=>m.changed/m.pixels<=.035&&m.other/m.pixels<=.01&&m.meanMaxChannel<=2&&m.flatMax<=2;
  log.check(name+'-V3','逐像素与 SVG 复导 · '+heatPath,'差异≤3.5% 且非文字≤1% 且平均最大通道差≤2',metrics,shot,pass(metrics)&&pass(svg));
}
