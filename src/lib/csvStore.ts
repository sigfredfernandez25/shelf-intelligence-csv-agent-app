import fs from 'fs'; import path from 'path';
const DATA_DIR=path.join(process.cwd(),'data'); export type Row=Record<string,string>;
function parseLine(line:string){const out:string[]=[];let cur='';let q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){cur+='"';i++;}else q=!q;}else if(c===','&&!q){out.push(cur);cur='';}else cur+=c;}out.push(cur);return out;}
function esc(v:string){v=String(v??'');return /[",\n]/.test(v)?`"${v.replace(/"/g,'""')}"`:v;}
export function readCsv(fileName:string):Row[]{const p=path.join(DATA_DIR,fileName);const raw=fs.readFileSync(p,'utf-8').trim();if(!raw)return[];const lines=raw.split(/\r?\n/);const h=parseLine(lines[0]);return lines.slice(1).filter(Boolean).map(l=>{const v=parseLine(l);const row:Row={};h.forEach((x,i)=>row[x]=v[i]??'');return row;});}
export function writeCsv(fileName:string, rows:Row[]){if(!rows.length)return;const h=Object.keys(rows[0]);const body=rows.map(r=>h.map(x=>esc(r[x])).join(',')).join('\n');fs.writeFileSync(path.join(DATA_DIR,fileName),`${h.join(',')}\n${body}\n`,'utf-8');}
export function appendCsv(fileName:string,row:Row){const rows=readCsv(fileName);rows.push(row);writeCsv(fileName,rows)} export function nowIso(){return new Date().toISOString()}
