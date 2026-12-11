cena('fogo',6,"__hora(1072);__her(708,1535,60,0,0.0,4.6)",[(.4,"__key('f')"),(1.0,"__key('f')"),(1.6,"__key('f')"),(2.4,"__key('f')"),(3.2,"__key('f')"),(4,"__key('f')")],antes=60)
# desabamento visto de perto
print(j.js("""(()=>{const b=Object.values(__mundo.state.buildings).filter(b=>b.floors>=14&&b.floors<=22&&b.construction>=1&&b.kind!='tower').sort((a,c)=>Math.hypot(a.pos.x-1160,a.pos.z-1200)-Math.hypot(c.pos.x-1160,c.pos.z-1200))[0];window.AL=b;return JSON.stringify([b.id,b.kind,b.floors,b.pos,b.w,b.d,b.angle])})()"""))
b="const b=AL,B=__mundo.world.heightAt(b.pos.x,b.pos.z),H=b.floors*3.2,c=Math.cos(b.angle),s=Math.sin(b.angle);"
cena('desaba',13,"__hora(1100);__mapa()",[(.3+.5*i,b+f"for(const u of [-.25,.25])__heroPower.impactAt(b.pos.x+s*(b.d/2+.1)+c*b.w*u,B+H*({.35+.12*i}),b.pos.z+c*(b.d/2+.1)-s*b.w*u)") for i in range(5)],antes=60,
  camf=b+"const r=95+t*1.2,a=b.angle+.45+t*.02;return [b.pos.x+Math.sin(a)*r,B+H*.75+t*1.5,b.pos.z+Math.cos(a)*r,b.pos.x,B+H*.5,b.pos.z,55]",foco=(1160,1200,150))
