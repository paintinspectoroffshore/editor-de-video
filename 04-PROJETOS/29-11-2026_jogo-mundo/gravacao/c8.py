S="const P=window.__p0;const s=(mode,dx,dz,radius,height,plant)=>void __mundo.sim.send({c:'sculpt',mode,pos:{x:P.x+dx,z:P.z+dz},radius,height:height||0});"
fx="__avatar.playCast();__usa();"
j.js("__key('escape','Escape');1")
cena('terra',9,"__hora(640);__her(1230,2260,95,0.12,-0.42,6);window.__p0=null;__key('5','Digit5')",[(.1,"window.__p0=__avatar.aimPoint().clone();__pick('g','Terreno','Suavizar')"),
 (.6,S+fx+"s('island',0,0,95,8)"),(2.0,S+fx+"s('mountain',-10,-30,62,22)"),(2.4,S+"s('mountain',-10,-30,62,38)"),(2.8,S+fx+"s('mountain',-10,-30,62,56)"),
 (4.3,S+fx+"s('palm',45,40,32)"),(4.8,S+"s('palm',-55,38,30)"),(5.3,S+fx+"s('pine',-45,-15,34)"),(5.8,S+"s('pine',35,-25,34)"),(6.3,S+fx+"s('cherry',0,42,26)"),(6.8,S+"s('meadow',15,60,30)")],antes=60)
print(j.js("JSON.stringify([__p0,document.querySelector('#hero-catalog .foot').innerText])"))
for k in range(3):
    j.js("__pick('b','Construções','')"); j.passo(2); print(j.js("document.querySelector('#hero-catalog .foot').innerText"))
print(j.js("JSON.stringify([...document.querySelectorAll('#hero-catalog .slot')].map(s=>s.title))"))
