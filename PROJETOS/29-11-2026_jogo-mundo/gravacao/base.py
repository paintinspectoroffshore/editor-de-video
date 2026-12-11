exec(open('prep.py',encoding='utf8').read()); prep()
C="clipes/"
def cena(nome,seg,pre,acoes=(),antes=45,camf=None,foco=None,depois=''):
    j.js("window.__camf=null;window.__upd=null;1")
    if foco: j.js(f"__mapa();__mundo.camera.focus({{x:{foco[0]},z:{foco[1]}}},{foco[2]})")
    j.js(f"(()=>{{{pre}}})()")
    j.js("window.__ct=-%f;1"%(antes/30))
    if camf: j.js("window.__camf=t=>{t=Math.max(0,t);"+camf+"};1")
    j.clipe(C+nome+'.mp4',seg,acoes,antes=antes)
    if depois: j.js(f"(()=>{{{depois}}})()")

j.js("""(()=>{window.__pick=(g,tab,lab)=>{const el=()=>document.getElementById('hero-catalog');if(el().style.display!='block'||window.__g!=g)__key(g);window.__g=g;[...el().querySelectorAll('.tab')].find(b=>b.textContent==tab).click();const s=[...el().querySelectorAll('.slot')].find(b=>b.title.startsWith(lab));if(!s)throw new Error('sem '+lab);s.click();__key(g);window.__g='';};
window.__usa=(x,y)=>{const c=document.querySelector('#app canvas');c.dispatchEvent(new MouseEvent('dblclick',{clientX:x||540,clientY:y||960,button:0,bubbles:true}))};})()""")
