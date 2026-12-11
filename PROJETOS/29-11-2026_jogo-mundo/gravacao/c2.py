print(j.js("""JSON.stringify(Object.values(__mundo.state.roads.edges).map(e=>{const N=__mundo.state.roads.nodes,a=N[e.a??e.from],b=N[e.b??e.to];return a&&b?[e.kind,Math.round(a.pos.x),Math.round(a.pos.z),Math.round(b.pos.x),Math.round(b.pos.z),Math.round(Math.hypot(a.pos.x-b.pos.x,a.pos.z-b.pos.z))]:Object.keys(e)}).filter(e=>e[5]>130&&e[1]>800&&e[1]<1400&&e[2]>900&&e[2]<1450).sort((a,b)=>b[5]-a[5]).slice(0,14))"""))
# 1 heroi voando sobre a cidade
cena('voo',7,"__hora(1000);__her(1230,1560,150,0.35,-0.22,5.5)",[(0,"__key('w')"),(.8,"__key('shift','ShiftLeft')")],antes=40)
# luz
cena('luz',5,"__hora(1035);__her(700,1500,190,-0.75,-0.12,5.5);",[(0,"__key('w')"),(.7,"__key('q')"),(4.2,"__key('q','KeyQ',true)")],antes=40)
# salto/corrida na rua
cena('corre',5,"__hora(720);__her(1080,1290,0,0.0,-0.1,4.2)",[(0,"__key('w')"),(1,"__key('shift','ShiftLeft')"),(2.2,"__key(' ','Space')"),(2.5,"__key(' ','Space',true)")],antes=30)
