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
cena('aerea',8,"__hora(930)",foco=(1080,1130,400),antes=90,camf="const a=.6+t*.09;return [1080+Math.sin(a)*430,190+t*6,1130+Math.cos(a)*430,1080,45,1130,50]")
cena('costa',7,"__hora(1020)",foco=(1000,1500,500),antes=60,camf="return [700+t*25,70+t*12,2250-t*75,1000,40,1300,50]")
