print(j.js("""(()=>{const b=Object.values(__mundo.state.buildings).filter(b=>b.floors>=12&&b.floors<=20&&b.construction>=1&&b.pos.x>820&&b.pos.x<1000).sort((a,c)=>Math.hypot(a.pos.x-900,a.pos.z-1180)-Math.hypot(c.pos.x-900,c.pos.z-1180))[0];window.AL=b;return JSON.stringify([b.id,b.kind,b.floors,b.pos,b.w,b.d,b.angle])})()"""))
b="const b=AL,B=__mundo.world.heightAt(b.pos.x,b.pos.z),H=b.floors*3.2,c=Math.cos(b.angle),s=Math.sin(b.angle);"
imp="".join(f"for(const u of [-.25,.25])__heroPower.impactAt(b.pos.x+s*(b.d/2+.1)+c*b.w*u,B+H*({f}),b.pos.z+c*(b.d/2+.1)-s*b.w*u);" for f in (.35,.5,.65))
j.js("__hora(1000)")
cena('desaba',8,"__mapa();setTimeout(()=>0,0);"+b+imp,antes=325,
  camf=b+"const r=100+t*1.5,a=b.angle+.5+t*.02;return [b.pos.x+Math.sin(a)*r,B+H*.8+t*1.5,b.pos.z+Math.cos(a)*r,b.pos.x,B+H*.42,b.pos.z,52]",foco=(900,1180,150))
cena('armadura',5,"__hora(700);__her(1130,1300,0,2.6,-0.03,3)",[(i/30,f"__avatarDbg.look({2.6+i/30*.28},-0.04,3)") for i in range(150)]+[(1+k*.9,f"document.querySelectorAll('.hero-armor button')[{k}].click()") for k in range(4)]+[(4.6,"document.querySelectorAll('.hero-armor button')[3].click()")],antes=30)
print(j.js("JSON.stringify([...document.querySelectorAll('.hero-armor button')].map(b=>b.title))"), j.js("Object.keys(window.__dragon||{}).join()"))
