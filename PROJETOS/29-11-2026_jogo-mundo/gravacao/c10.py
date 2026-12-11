j.js("__mundo.sim.send({c:'sculpt',mode:'island',pos:{x:840,z:2160},radius:140,height:9});1"); j.passo(10)
j.js("__mundo.sim.send({c:'sculpt',mode:'plateau',pos:{x:840,z:2160},radius:120,height:9});1"); j.passo(30)
acts=[(.1,"window.__rs=[];window.__p0={x:840,z:2160};__avatar.mode='build'"),(.5,fx+"void __mundo.sim.send({c:'road',kind:'avenue',creative:true,from:{pos:{x:__p0.x-75,z:__p0.z+20}},to:{pos:{x:__p0.x+75,z:__p0.z+20}}}).then(r=>__rs.push(['rua',r]))")]
k=1.2
for (t,dx,dz) in [('house',-60,48),('house',-38,48),('shop',-14,48),('house',12,48),('apartment',42,50),('apartment',-55,-8),('office',-25,-10),('tower',10,-12),('office',45,-10),('tower',-40,-50),('office',0,-52),('tower',38,-52)]:
    acts.append((k,fx+pl(t,dx,dz))); k+=.45
cena('construir',8,"__hora(600);__her(850,2335,85,0.06,-0.40,6)",acts,antes=30)
print(j.js("JSON.stringify(window.__rs)"))
cena('navio',6,"__hora(840)",foco=(1700,1560,300),antes=75,camf="return [1480+t*10,38,1750-t*9,1650,12,1580,50]")
cena('rua',6,"__hora(1000)",foco=(1238,1500,60),antes=75,camf="return [1238+9,7+t*.4,1640-t*6,1236,9,1480,55]")
