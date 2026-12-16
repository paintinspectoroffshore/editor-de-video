import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
const raiz=path.resolve(import.meta.dirname,'../..'),pasta=path.basename(import.meta.dirname);
const puppeteer=createRequire(path.join(raiz,'01-Ferramentas/19-Motor3D/package.json'))('puppeteer-core');
const sv=http.createServer((q,s)=>{const f=path.join(raiz,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.png':'image/png'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)});
await new Promise(r=>sv.listen(0,'127.0.0.1',r));
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--force_high_performance_gpu','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.setViewport({width:1080,height:1920});
await p.goto(`http://127.0.0.1:${sv.address().port}/04-Projetos/${pasta}/quadro.html`);await p.waitForFunction('window.pronto',{timeout:60000});
await p.screenshot({path:path.join(import.meta.dirname,'previa/quadro.jpg'),type:'jpeg',quality:92});await b.close();sv.close();console.log('ok');
