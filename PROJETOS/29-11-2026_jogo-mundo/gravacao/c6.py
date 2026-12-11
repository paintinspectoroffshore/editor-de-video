j.js("document.querySelectorAll('.hero-armor button')[0].click()")
cena('vulcao',6,"__hora(1078)",foco=(2390,1440,500),antes=75,camf="const a=-1.9+t*.07;return [2390+Math.sin(a)*520,120+t*8,1440+Math.cos(a)*520,2390,85,1440,48]")
olha="(()=>{const D=__mundo.renderer.scene.getObjectByName('dragao-vulcanico'),p=D.getWorldPosition(D.position.clone()),h=__avatar.root.position;const dx=p.x-h.x,dy=p.y-h.y-1,dz=p.z-h.z,d=Math.hypot(dx,dz);let y=Math.atan2(-dx,-dz),P=Math.atan2(dy,d);window.__ly=window.__ly??y;let e=y-window.__ly;while(e>Math.PI)e-=2*Math.PI;while(e<-Math.PI)e+=2*Math.PI;window.__ly+=e*.12;window.__lp=(window.__lp??0)+(P-(window.__lp??0))*.12;__avatarDbg.face(window.__ly);__avatarDbg.look(window.__ly,Math.max(-.5,Math.min(.7,window.__lp)),5.5)})()"
cena('dragao',12,"__hora(1060);window.__ly=undefined;window.__lp=undefined;__her(2120,1500,95,-1.6,0,5.5);window.__upd=()=>{"+olha+"}",[(t,"__key('f')") for t in (4,5,6,7,8.2,9.4)]+[(6.5,"__key('l')"),(10,"__key('l')")],antes=120)
print(j.js("JSON.stringify([__avatar.root.position.toArray(),document.querySelector('[data-dhp]')?.textContent,document.querySelector('[data-phase]')?.textContent])"))
j.js("window.__upd=null;1")
cena('noite',7,"__hora(1020)",[(i/15,f"__hora({1020+i*2.6})") for i in range(105)],foco=(1080,1130,400),antes=75,camf="return [1420-t*12,210,1560-t*8,1080,55,1100,50]")
