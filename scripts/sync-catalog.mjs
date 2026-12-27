// The studio owns public release state. A local snapshot keeps offline builds usable.
import { readFile, writeFile } from 'node:fs/promises';
import { argv } from 'node:process';
const file = new URL('../src/data/catalog.json',import.meta.url);
const previous = JSON.parse(await readFile(file,'utf8'));
const published = 'https://elsersy-dev.ahmedelsersy101.workers.dev/assets/catalog.json';
async function loadCatalog() {
  if (argv[2]) return JSON.parse(await readFile(argv[2],'utf8'));
  try {
    const response = await fetch(published,{signal:AbortSignal.timeout(4000)});
    if (!response.ok) throw Error(String(response.status));
    return await response.json();
  } catch {
    console.warn('Studio catalog unavailable. Using the checked-in snapshot.');
    return previous;
  }
}
const next = await loadCatalog();
if (!Array.isArray(next) || next.length !== previous.length ||
    previous.some(app => next.filter(row=>row.id===app.id).length!==1)) {
  throw Error('Update the portfolio case studies to match the studio catalog before publishing.');
}
for (const entry of next) {
  const {status,url,id} = entry;
  const old = previous.find(row=>row.id===id);
  if (old.status==='client' ? status!=='client' : !['testing','github','play'].includes(status)) throw Error('Invalid project status: '+id);
  const releases = {play:'https://play.google.com/store/apps/details?id=',github:'https://ahmedelsersyx10.github.io/snapsave-releases/'};
  if (status in releases ? !url?.startsWith(releases[status]) : Boolean(url)) throw Error('Invalid release URL: '+id);
}
if (JSON.stringify(next)!==JSON.stringify(previous)) await writeFile(file,JSON.stringify(next,null,2)+'\n');
