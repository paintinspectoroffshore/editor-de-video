pl=lambda k,dx,dz,a=0:f"void __mundo.sim.send({{c:'place',kind:'{k}',pos:{{x:__p0.x+({dx}),z:__p0.z+({dz})}},angle:{a},creative:true}}).then(r=>{{(window.__rs=window.__rs||[]).push(['{k}',r])}});"
fx="__avatar.playCast();"
E="for(const c of document.querySelectorAll('#hero-catalog'))if(c.style.display=='block')__key('b');"
acts=[(.1,"window.__rs=[];window.__p0={x:1208.97,z:2080.97};__avatar.mode='build'"),(.5,fx+"void __mundo.sim.send({c:'road',kind:'street',creative:true,from:{pos:{x:__p0.x-85,z:__p0.z+32}},to:{pos:{x:__p0.x+80,z:__p0.z+32}}}).then(r=>__rs.push(['rua',r]))")]
k=1.0
for (t,dx,dz) in [('house',-62,50),('house',-38,50),('apartment',-12,52),('tower',20,52),('office',48,50),('shop',-50,10),('park',-15,8),('apartment',22,10)]:
    acts.append((k,fx+pl(t,dx,dz))); k+=.65
cena('construir',8,"__hora(600);__her(1216,2215,62,0.06,-0.38,6)",acts,antes=20)
print(j.js("JSON.stringify(window.__rs)"))
