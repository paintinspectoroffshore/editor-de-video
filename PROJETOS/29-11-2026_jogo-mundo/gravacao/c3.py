hold="__avatarDbg.face(%s);"
cena('fogo',12,"__hora(1225);__her(664,1512,62,0,-0.03,5.2)",[(.5,"__key('f')"),(1.1,"__key('f')"),(1.9,"__key('f')"),(2.7,"__key('f')"),(3.6,"__key('f')")]+[(4+i/30,f"__avatarDbg.look(0,{-0.03+0.02*min(1,i/60)},{5.2+min(1,i/60)*4})") for i in range(0,60)],antes=60)
print(j.js("JSON.stringify([!!__mundo.state.buildings[978],__avatar.root.position.toArray()])"))
cena('plasma',6,"__hora(690);__her(1080,1290,120,0.25,-0.22,5.2);__avatar.mode='beam'",[(.8,"__key('l')"),(2.4,"__avatarDbg.look(0.45,-0.2,5.2);__key('l')"),(4,"__avatarDbg.look(0.1,-0.22,5.2);__key('l')")],antes=40)
cena('destruir',7,"__hora(960);__her(900,1640,75,0.02,-0.4,5.2);__key('6','Digit6')",[(t,"__key('6','Digit6');const c=document.querySelector('#app canvas');for(const n of ['pointerdown','pointerup','click'])c.dispatchEvent(new (n=='click'?MouseEvent:PointerEvent)(n,{clientX:540,clientY:960,button:0,bubbles:true}))") for t in (.6,1.5,2.4,3.3,4.2)],antes=40)
cena('explosao',5,"__hora(1080);__her(860,1180,60,0.6,-0.35,5.2)",[(.7,"__key('e')"),(2.6,"__key('e')")],antes=40)
