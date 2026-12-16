const W=1080,H=1920,ctx=document.getElementById('tela').getContext('2d');
const {cenas:C,total}=window.T;
const INK='#2a211d',PAPEL='#f4ead8',CORAL='#e0785a',VERDE='#3f8f7a',AZUL='#5b7fb8',AMAR='#f2c14e',VERM='#c2452f';
const cl=v=>Math.min(1,Math.max(0,v)),out=v=>1-(1-cl(v))**3,back=v=>{v=cl(v);return 1+2.7*(v-1)**3+1.7*(v-1)**2},mix=(a,b,k)=>a+(b-a)*k;
const rnd=s=>{let x=(s*9301+49297)%233280;return()=>(x=(x*9301+49297)%233280)/233280};
// aguada: forma cheia + manchas deslocadas + nanquim tremido
function forma(pts,cor,seed=1,traco=8){const r=rnd(seed);const path=(j)=>{ctx.beginPath();const n=pts.length;const P=pts.map(([x,y])=>[x+(r()-.5)*j,y+(r()-.5)*j]);ctx.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];ctx.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}ctx.closePath()};
 ctx.save();ctx.fillStyle=cor;path(2);ctx.fill();ctx.globalAlpha=.09;for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#fff':INK;path(26);ctx.fill()}ctx.globalAlpha=1;
 if(traco){ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.lineWidth=traco;path(3);ctx.stroke();ctx.globalAlpha=.45;ctx.lineWidth=traco*.4;path(10);ctx.stroke()}ctx.restore()}
// retângulo com cantos (3 pontos por canto para a curva ficar reta nos lados)
function ret(x,y,w,h,cor,s=1,t=7,c=26){c=Math.min(c,w/2,h/2);forma([[x,y+c],[x,y],[x+c,y],[x+w/2,y],[x+w-c,y],[x+w,y],[x+w,y+c],[x+w,y+h/2],[x+w,y+h-c],[x+w,y+h],[x+w-c,y+h],[x+w/2,y+h],[x+c,y+h],[x,y+h],[x,y+h-c],[x,y+h/2]],cor,s,t)}
function elip(x,y,a,b,cor,s=1,t=7){const p=[];for(let i=0;i<12;i++){const g=i/12*6.283;p.push([x+Math.cos(g)*a,y+Math.sin(g)*b])}forma(p,cor,s,t)}
function txt(s,x,y,px,cor=INK,max=900){ctx.save();ctx.font=`${px}px 'Permanent Marker', 'Segoe Print', cursive`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=cor;const L=[];for(const bloco of s.split('\n')){let l='';for(const p of bloco.split(' ')){const t=l?l+' '+p:p;if(ctx.measureText(t).width>max&&l){L.push(l);l=p}else l=t}L.push(l)}L.forEach((l,i)=>ctx.fillText(l,x,y+(i-(L.length-1)/2)*px*1.22));ctx.restore()}
function pop(x,y,k,fn,rot=0){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);const s=back(k);ctx.scale(s,s);fn();ctx.restore()}
function nota(x,y,w,h,s,cor,k,px=52,rot=-.03,tc=INK){pop(x,y,k,()=>{ret(-w/2,-h/2,w,h,cor,7,6);txt(s,0,4,px,tc,w-50)},rot)}
// o agente: bloco com olhos de nanquim
function agente(x,y,esc,o={}){const t=o.t||0,resp=Math.sin(t*3)*5;ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.scale(esc*(1+(o.amassa||0)*.2),esc*(1-(o.amassa||0)*.3));
 const braco=(l,a)=>{ctx.save();ctx.translate(l*150,-130);ctx.rotate(l*a);ret(-28,-10,56,150,'#c9603f',3+l,7,28);ctx.restore()};braco(-1,o.a1??.5);braco(1,o.a2??.5);
 ret(-90,-50,62,70,'#c9603f',11,7,20);ret(28,-50,62,70,'#c9603f',12,7,20);
 ret(-165,-330-resp,330,300+resp,CORAL,5,10,100);
 ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(0,-330-resp);ctx.quadraticCurveTo(8,-370,34,-385-resp);ctx.stroke();elip(40,-392-resp,22,22,AMAR,9,6);
 const pisca=(t%3.1)<.12,m=o.humor||'ok';ctx.fillStyle=INK;ctx.lineCap='round';
 for(const l of[-1,1]){const ex=l*68+(o.olha||0),ey=-215-resp;
  if(m==='x'){ctx.beginPath();ctx.moveTo(ex-22,ey-22);ctx.lineTo(ex+22,ey+22);ctx.moveTo(ex+22,ey-22);ctx.lineTo(ex-22,ey+22);ctx.stroke()}
  else if(m==='feliz'){ctx.beginPath();ctx.arc(ex,ey+10,28,Math.PI*1.1,Math.PI*1.9);ctx.stroke()}
  else if(pisca){ctx.beginPath();ctx.moveTo(ex-24,ey);ctx.lineTo(ex+24,ey);ctx.stroke()}
  else{ctx.beginPath();ctx.ellipse(ex,ey,m==='susto'?30:22,m==='susto'?38:30,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex+7,ey-10,8,0,7);ctx.fill();ctx.fillStyle=INK}}
 ctx.beginPath();if(m==='x')ctx.arc(0,-105,24,Math.PI*1.1,Math.PI*1.9);else if(m==='susto')ctx.ellipse(0,-125,20,26,0,0,7);else ctx.arc(0,-148,m==='feliz'?40:26,.15*Math.PI,.85*Math.PI);ctx.stroke();
 if(o.bone){ret(-120,-372-resp,240,44,INK,20,6,10);ret(-70,-410-resp,140,50,INK,21,6,14);ctx.strokeStyle=AMAR;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,-392);ctx.lineTo(130,-350);ctx.lineTo(132,-290);ctx.stroke()}
 if(o.cracha){ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-60,-110);ctx.lineTo(0,-80);ctx.lineTo(60,-110);ctx.stroke();ret(-52,-85,104,66,PAPEL,30,5,10);txt('NINO',0,-50,30)}
 ctx.restore()}
function mesa(y){ret(60,y,960,60,'#a9714a',41,8,20);ret(100,y+55,880,330,'#8f5c3a',42,8,30)}
const CEU=[['#2d3360','#3a2f55'],['#f6dcc4','#c98d68'],['#d9e8dc','#b88a62'],['#ecd9d6','#a87a5c'],['#d7e2ee','#b88a62'],['#fbe8bd','#c3875c'],['#2b3457','#54406a'],['#f4ead8','#c98d68']];
const TIT=['VIAGEM NO TEMPO','O NASCIMENTO','A ESCOLA','A PRIMEIRA PROVA','O TREINO','A FORMATURA','PRIMEIRO EMPREGO',''];
const CHAO=1420;
const CENAS=[
(u,d,t)=>{for(let i=9;i>0;i--){const r=((i*.11+u*.35)%1)*620;ctx.strokeStyle=['#7a86c9','#f2c14e','#e0785a'][i%3];ctx.lineWidth=14;ctx.globalAlpha=.7;ctx.beginPath();ctx.ellipse(540,920,r,r*1.05,u+i,0,5.4);ctx.stroke();ctx.globalAlpha=1}
 ['2026','ONTEM','DIA 1','MANUAL','OI?'].forEach((s,i)=>{const g=u*2.2+i*1.26,r=430-u*20;nota(540+Math.cos(g)*r*.9,920+Math.sin(g)*r,200,110,s,PAPEL,u*3-i*.2,42,Math.sin(g)*.5)});
 agente(540,1150,mix(.6,1.1,out(u/1.2)),{t,rot:Math.sin(u*5)*.25*(1-cl(u/3)),humor:u<2.4?'susto':'ok',a1:2.2,a2:2.2})},
(u,d,t)=>{const s=out((u-.5)/.6);if(s<1){const tr=Math.sin(u*38)*.06*cl(u/.5);ctx.save();ctx.translate(540,CHAO);ctx.rotate(tr);elip(0,-230,220,280,PAPEL,50,10);ctx.restore()}
 if(u>.55){agente(540,CHAO,.62*back((u-.55)/.5)+.08*cl(u/d),{t,humor:u<1.6?'susto':'ok',amassa:Math.max(0,.6-(u-.55))});
  for(let i=0;i<7;i++){const a=-2.9+i*.42,k=out((u-.55)/.7);forma([[540+Math.cos(a)*(90+420*k),1180+Math.sin(a)*(90+420*k)+k*k*250],[600+Math.cos(a)*(90+420*k),1150+Math.sin(a)*(90+420*k)+k*k*250],[560+Math.cos(a)*(90+420*k),1230+Math.sin(a)*(90+420*k)+k*k*250]],PAPEL,60+i,6)}}
 nota(540,620,620,230,'NOME: NINO\nFUNÇÃO: ATENDER',PAPEL,(u-1.3)*2.5,54);
 nota(800,900,330,110,'trabalhar? não sei',AMAR,(u-d*.68)*3,38,.08)},
(u,d,t)=>{ret(130,430,820,520,'#2f5d50',70,12,20);txt('AULA 1 · O MANUAL',540,510,50,PAPEL);
 ['O QUE FAZER','COMO FALAR','NUNCA INVENTAR'].forEach((s,i)=>{const k=(u-d*(.38+i*.17))*3;if(k>0){txt(s,570,625+i*105,56,i===2?AMAR:PAPEL);pop(230,625+i*105,k,()=>txt('✓',0,0,70,AMAR))}});
 agente(540,CHAO,.85,{t,olha:Math.sin(u*2)*14,a1:1.1,a2:1.1});mesa(1340);ret(330,1270,420,80,VERDE,80,7,14);txt('MANUAL',540,1312,46,PAPEL)},
(u,d,t)=>{const bate=d*.74,rep=u>bate;nota(330,520,480,190,'TÁ CARO!','#fff',(u-d*.28)*3,80,-.05);
 nota(730,760,500,170,'TÁ MESMO.','#c9f7c4',(u-d*.55)*3,72,.04);
 const tr=rep?Math.sin(u*60)*18*Math.max(0,1-(u-bate)*2.5):0;ctx.save();ctx.translate(tr,0);agente(540,CHAO,.95,{t,humor:rep?'x':u>d*.3?'susto':'ok',amassa:rep?.5*Math.max(.3,1-(u-bate)):0});mesa(1340);ctx.restore();
 nota(540,1000,640,200,'REPROVADO',PAPEL,(u-bate)*5,104,-.13,VERM)},
(u,d,t)=>{for(let i=0;i<6;i++){const k=cl((u-i*.45)/.9);if(k<=0||k>=1)continue;const x=mix(i%2?1200:-120,540,out(k)),y=mix(380+i*60,1180,k*k);forma([[x-70,y],[x+70,y-34],[x+20,y+40],[x+4,y+8]],'#fff',90+i,6)}
 agente(540,CHAO,.95,{t,humor:u>d*.65?'feliz':'ok',a1:.5+Math.abs(Math.sin(u*9))*.5,a2:.5+Math.abs(Math.cos(u*9))*.5});mesa(1340);
 ['errei','corrigido','de novo'].forEach((s,i)=>nota(230+i*310,480+(i%2)*60,270,110,s,[PAPEL,AMAR,'#c9f7c4'][i],(u-.3-i*.5)*3,46,(i-1)*.07));
 nota(540,780,760,200,'É pelo preço\nou pelo prazo?','#c9f7c4',(u-d*.58)*3,62,-.02)},
(u,d,t)=>{const r=rnd(5);for(let i=0;i<70;i++){const x=r()*W,v=250+r()*300,y=(r()*1500+u*v)%1500+200;ctx.save();ctx.translate(x,y);ctx.rotate(u*3+i);ctx.fillStyle=[CORAL,VERDE,AZUL,AMAR][i%4];ctx.fillRect(-12,-7,24,14);ctx.restore()}
 nota(540,470,760,150,'FORMATURA!',PAPEL,u*3,90);
 agente(540,CHAO-Math.abs(Math.sin(u*5))*50*Math.max(0,1-u/2),1.05,{t,humor:'feliz',bone:u>.3,cracha:u>d*.2,a1:2.3,a2:2.3});
 nota(540,1590-90,780,160,'REGRA: o dono confere ✓',AMAR,(u-d*.62)*3,56,.02)},
(u,d,t)=>{elip(850,500,90,90,'#f6eeb8',95,7);elip(885,475,70,70,'#2b3457',96,0);const r=rnd(8);ctx.fillStyle='#fff';for(let i=0;i<40;i++){ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));ctx.fillRect(r()*W,250+r()*700,6,6)}ctx.globalAlpha=1;
 nota(250,480,260,120,'23:00',PAPEL,u*3,70);
 nota(360,760,520,150,'Quanto fica?','#fff',(u-d*.2)*3,58,-.04);
 nota(690,960,600,170,'resposta pronta ✓','#c9f7c4',(u-d*.55)*3,58,.03);
 agente(540,CHAO,.85,{t,humor:u>d*.55?'feliz':'ok',cracha:true,a1:.6+Math.abs(Math.sin(u*10))*.3});mesa(1340);
 pop(850,1290,1,()=>{ret(-55,-60,110,120,PAPEL,97,6,14);txt('não\nbebo',0,0,28)});},
(u,d,t)=>{nota(540,560,880,330,'Quer um colega\nassim no seu negócio?',PAPEL,u*3,76,-.02);
 nota(540,900,780,170,'LINK NA BIO ↑',AMAR,(u-.9)*3,76,.03);
 agente(540,CHAO+40,1.05,{t,humor:'feliz',cracha:true,a2:2.4+Math.sin(u*9)*.35});mesa(1460)}];
const grao=document.createElement('canvas');grao.width=W;grao.height=H;{const g=grao.getContext('2d'),r=rnd(3);for(let i=0;i<26000;i++){g.fillStyle=r()<.5?'rgba(60,40,20,.07)':'rgba(255,255,255,.09)';g.fillRect(r()*W,r()*H,2+r()*3,2+r()*3)}}
export function render(time){
 let i=0;while(i<C.length-1&&time>=C[i+1].ini-.2)i++;
 const ini=i?C[i].ini-.2:0,fim=i<C.length-1?C[i+1].ini-.2:total,u=time-ini,d=fim-ini;
 ctx.fillStyle=CEU[i][0];ctx.fillRect(0,0,W,H);
 if(i>0){ctx.globalAlpha=1;forma([[-60,CHAO-40],[540,CHAO-55],[1140,CHAO-40],[1140,2000],[540,2000],[-60,2000]],CEU[i][1],2,8)}
 CENAS[i](u,d,time);
 if(TIT[i]){ret(90,150,900,150,PAPEL,100+i,8,24);txt(TIT[i],540,230,66,INK,860)}
 if(i<7){ret(70,1600,940,200,'#fffaf0',110+i,6,30);const f=C[i].fala;txt(f.slice(0,Math.ceil(f.length*cl((time-C[i].ini)/((C[i].fim-C[i].ini)*.85)))),540,1700,40,INK,860)}
 txt('história contada por um agente',540,340,28,i===0||i===6?'#e8e2f0':'#6a5a50');
 ctx.drawImage(grao,0,0);
 const iris=i===0?cl(u/.6):1;if(iris<1){ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(540,1000,1200*iris,0,7,true);ctx.fill()}
 if(i>0&&u<.28){ctx.fillStyle=PAPEL;ctx.globalAlpha=1-u/.28;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
}
