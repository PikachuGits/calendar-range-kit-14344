import { readFile, writeFile, mkdir, cp, rm, mkdtemp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
const project = fileURLToPath(new URL('../', import.meta.url));
export const inputs = resolve(project, '../inputs');
export const dist = resolve(project,'dist');

export async function build(caseFile = join(inputs,'case.json'), out = dist) {
  const data = await readFile(caseFile);
  if (out === dist) await rm(out, { recursive:true, force:true });
  await mkdir(out, { recursive:true });
  await cp(join(project,'src'), out, { recursive:true });
  await cp(join(inputs,'assets'), join(out,'assets'), { recursive:true });
  await writeFile(join(out,'case.json'), data);
  const tokens = JSON.parse(await readFile(join(inputs,'tokens.json')));
  const vars = Object.entries(tokens.color).map(([k,v]) => '  --'+k+': '+v+';').join('\n');
  await writeFile(join(out,'palette.css'), ':root {\n'+vars+'\n}\n');
  return out;
}
export function scratch() { return mkdtemp(join(tmpdir(),'frameplan-')); }
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await build();
  console.log('已构建 dist/ · 静态相对路径 · 仅含组件源码、输入和本地资源');
}
