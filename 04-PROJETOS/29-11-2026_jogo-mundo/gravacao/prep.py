J = r"""
IDBObjectStore.prototype.put=function(){throw new Error('sem salvar')};
document.getElementById('ui').style.opacity=0;
window.__key=(k,code,up)=>{window.dispatchEvent(new KeyboardEvent(up?'keyup':'keydown',{key:k,code:code||('Key'+k.toUpperCase()),bubbles:true,cancelable:true}))};
window.__solta=()=>{for(const [k,c] of [['w','KeyW'],['a','KeyA'],['s','KeyS'],['d','KeyD'],['shift','ShiftLeft'],['q','KeyQ'],[' ','Space'],['c','KeyC']])__key(k,c,true);__key('escape','Escape')};
window.__hora=m=>{void __mundo.sim.send({c:'setTime',minute:m})};
window.__ct=0; window.__camf=null; window.__modo=null; window.__upd=null;
const rig=__mundo.camera, old=rig.update.bind(rig), R=__mundo.renderer, rr=R.render.bind(R);
const poe=()=>{ if(!window.__camf) return; const [x,y,z,a,b,c,f]=window.__camf(window.__ct); const k=rig.camera; k.position.set(x,y,z); k.lookAt(a,b,c); if(f&&k.fov!==f){k.fov=f;k.updateProjectionMatrix();} k.updateMatrixWorld(); };
rig.update=function(dt){ old(dt); if(window.__upd) window.__upd(window.__ct); poe(); };
R.render=function(c){ poe(); rr(c); };
window.__pos=()=>{ window.__ct+=1/30; };
window.__aviao=__mundo.renderer.scene;
window.__her=(x,z,y,lx,ly,d)=>{ if(!__avatar.active) __key('p'); __solta(); __avatar.teleport(x,z); if(y) __avatar.debugFly(y); __avatarDbg.face(lx); __avatarDbg.look(lx,ly,d); };
window.__mapa=()=>{ if(__avatar.active){__solta();__key('p');} };
1
"""
def prep():
    j.js("(()=>{"+J+"})()"); j.congela(); j.js("void __mundo.sim.send({c:'speed',speed:1})")
