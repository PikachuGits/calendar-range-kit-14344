import { createServer } from 'node:http';
import { readFile, rm, access } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { watch } from 'node:fs';
import { build, dist, inputs, scratch } from './build.mjs';
const mime = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.png':'image/png', '.woff2':'font/woff2', '.json':'application/json', '.txt':'text/plain' };
export async function serve(root, port=0, base='/') {
  const server = createServer(async (req,res) => {
    try {
      const path = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
      if (!path.startsWith(base)) throw Error();
      const file = resolve(root, path.slice(base.length) || 'index.html');
      if (!file.startsWith(resolve(root)+sep) || !mime[extname(file)]) throw Error();
      const data = await readFile(file);
      res.writeHead(200, { 'Content-Type': mime[extname(file)], 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' });
      res.end(data);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok));
  const url='http://127.0.0.1:'+server.address().port+base;
  return { url, close:()=>new Promise(ok=>{server.close(ok);server.closeAllConnections();}) };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dev = process.argv.includes('--dev');
  const root = dev ? await build(undefined,await scratch()) : dist;
  await access(resolve(root,'index.html'));
  const http=await serve(root,Number(process.env.PORT ?? (dev ? 5173 : 4173)));
  console.log((dev?'开发':'预览')+' '+http.url);
  const watchers=[];
  let queue=Promise.resolve();
  if(dev) for (const dir of [resolve(dist,'../src'),inputs]) {
    watchers.push(watch(dir,{recursive:true},()=>{
      queue=queue.then(()=>build(undefined,root)).then(()=>console.log('更新完成，请刷新')).catch(console.error);
    }));
  }
  async function stop() {
    for(const w of watchers) w.close();
    await http.close();
    if(dev){await queue;await rm(root,{recursive:true,force:true});}
  }
  for(const sig of ['SIGTERM','SIGINT']) process.once(sig,stop);
}
