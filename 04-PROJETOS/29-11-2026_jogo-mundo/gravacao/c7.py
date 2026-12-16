exec(open('base.py',encoding='utf8').read())
cena('noite',7,"__hora(1020)",[(i/15,f"__hora({1020+i*1.75})") for i in range(105)],foco=(1080,1130,400),antes=90,camf="return [1420-t*12,210,1560-t*8,1080,55,1100,50]")
cena('terra',9,"__hora(640);__her(1500,2130,70,0.35,-0.4,5.5)",[(.3,"__pick('g','Terreno','Ilha')"),(.7,"__usa()"),(2.6,"__pick('g','Terreno','Montanha')"),(3,"__usa()"),(5,"__pick('g','Vegetação','Palmeiras')"),(5.3,"__usa(480,1060)"),(6.2,"__pick('g','Vegetação','Pinheiros')"),(6.5,"__usa(560,900)")],antes=60)
print(j.erros[-3:], j.js("__avatar.root.position.toArray().join()"))
