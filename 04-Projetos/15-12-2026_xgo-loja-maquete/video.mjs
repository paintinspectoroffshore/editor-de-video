// node video.mjs 1 7 13   → quadros de teste | node video.mjs video → previa/mudo.mp4
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';import {spawn} from 'node:child_process';
const raiz=path.resolve(import.meta.dirname,'../..'),aqui=import.meta.dirname,pasta=path.basename(aqui);
const puppeteer=createRequire(path.join(raiz,'01-Ferramentas/19-Motor3D/package.json'))('puppeteer-core');
const sv=http.createServer((q,s)=>{const f=path.join(raiz,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':{'.html':'text/html','.js':'text/javascript','.png':'image/png','.json':'application/json'}[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)});
await new Promise(r=>sv.listen(0,'127.0.0.1',r));
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--force_high_performance_gpu','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.setViewport({width:1080,height:1920});
await p.goto(`http://127.0.0.1:${sv.address().port}/04-Projetos/${pasta}/video.html`);await p.waitForFunction('window.pronto',{timeout:60000});
const a=process.argv.slice(2);const tela=async t=>{await p.evaluate(t=>window.renderAt(t),t);return p.screenshot({type:'jpeg',quality:90,optimizeForSpeed:true})};
if(a[0]==='video'){const dur=await p.evaluate(()=>window.DURATION),n=Math.round(dur*30);const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','19','-pix_fmt','yuv420p',path.join(aqui,'previa/mudo.mp4')],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<n;i++){if(!ff.stdin.write(await tela(i/30)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
else for(const [i,t] of a.entries())fs.writeFileSync(path.join(aqui,`previa/t${i}.jpg`),await tela(+t));
await b.close();sv.close();console.log('ok');
