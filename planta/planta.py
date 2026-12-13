# Planta do aeroporto novo (unidades do jogo). Gera planta.png (com nomes) e molde.png (cores puras para a IA)
import cairocffi as cairo, json, math, sys
W,H=2000,800; S=2
L={
 "agua":[[0,0],[2000,0],[2000,58],[1700,72],[1300,62],[900,76],[500,64],[0,70]],
 "pistas":[{"n":"10L/28R","y":122,"x0":170,"x1":1830,"w":36},{"n":"10R/28L","y":262,"x0":270,"x1":1730,"w":36}],
 "taxi":[  # linhas de táxi (centro), largura 18
   [[150,190],[1850,190]],                 # A: paralela à pista de cima
   [[250,330],[1750,330]],                 # B: paralela à pista de baixo
   [[180,370],[1620,370]],                 # C: na frente dos terminais (pátio)
 ],
 "conectores":[[170,122,190],[520,122,190],[1000,122,190],[1480,122,190],[1830,122,190],   # pista de cima ↔ A
               [270,190,330],[600,190,330],[900,190,330],[1200,190,330],[1500,190,330],[1730,190,330], # A ↔ B (cruzam a pista de baixo)
               [250,330,370],[1750,330,370],[700,330,370],[1300,330,370]],
 "t1":{"n":"Terminal 1 · Nacional","x0":400,"x1":1010,"y0":560,"y1":640},
 "t2":{"n":"Terminal 2 · Internacional","x0":1110,"x1":1590,"y0":560,"y1":650},
 "portoes":[{"n":"N1","x":470},{"n":"N2","x":580},{"n":"N3","x":690},{"n":"N4","x":800},{"n":"N5","x":910},
            {"n":"I1","x":1190,"big":1},{"n":"I2","x":1340,"big":1},{"n":"I3","x":1490,"big":1}],
 "remotas":[{"n":"R1","x":250,"y":470},{"n":"R2","x":345,"y":470}],
 "torre":{"x":1060,"y":600,"r":22},
 "hangar":{"x0":30,"x1":185,"y0":395,"y1":560},
 "expansao":{"x0":1620,"x1":1985,"y0":385,"y1":762},
 "garagens":[[470,672,900,738],[1180,676,1520,740]],
 "rua":[[380,655],[1620,655]], "rodovia":[[0,782],[2000,782]],
}

RC,RP=30,16
K=.552
def horiz(x,y):
    for t in L["taxi"]:
        if abs(t[0][1]-y)<2 and min(t[0][0],t[1][0])<=x<=max(t[0][0],t[1][0]):return True
    for p in L["pistas"]:
        if abs(p["y"]-y)<2 and p["x0"]-25<=x<=p["x1"]+25:return True
    return False
def curve(c,x,y,dr,sd,R):   # linha amarela do conector entrando na paralela em curva
    c.move_to(x,y+dr*R);c.curve_to(x,y+dr*R*(1-K),x+sd*R*(1-K),y,x+sd*R,y);c.stroke()
def fillet(c,x,y,dr,sd,hw,hwT,r):  # asfalto arredondado no canto
    Cx,Cy=x+sd*hw,y+dr*hwT;Ax,Ay=Cx+sd*r,Cy;Bx,By=Cx,Cy+dr*r
    c.move_to(Ax,Ay);c.line_to(Cx,Cy);c.line_to(Bx,By);c.curve_to(Bx+(Cx-Bx)*K,By+(Cy-By)*K,Ax+(Cx-Ax)*K,Ay+(Cy-Ay)*K,Ax,Ay);c.close_path()
    c.set_source_rgb(*[int('#3b3d40'[i:i+2],16)/255 for i in (1,3,5)]);c.fill()
def poly(c,P):
    c.move_to(*P[0]);[c.line_to(*p) for p in P[1:]];c.close_path()
def draw(fn,labels):
    sf=cairo.ImageSurface(cairo.FORMAT_RGB24,W*S,H*S);c=cairo.Context(sf);c.scale(S,S)
    col=lambda h:c.set_source_rgb(*[int(h[i:i+2],16)/255 for i in (1,3,5)])
    col('#5f8f3e');c.paint()                                   # grama
    col('#2f6f9f');poly(c,L["agua"]);c.fill()                  # baía
    col('#8a8a86');c.rectangle(170,348,1450,210);c.fill()      # pátio (concreto)
    c.rectangle(20,380,180,190);c.fill()                       # pátio do hangar
    col('#3b3d40')                                             # asfalto
    for t in L["taxi"]:c.set_line_width(20);c.move_to(*t[0]);c.line_to(*t[1]);c.stroke()
    for x,y0,y1 in L["conectores"]:c.set_line_width(20);c.move_to(x,y0);c.line_to(x,y1);c.stroke()
    for x,y0,y1 in L["conectores"]:
        a,b=(y0,y1) if y0<y1 else (y1,y0)
        for yy,dr in((a,1),(b,-1)):
            hwT=18 if any(abs(p["y"]-yy)<2 for p in L["pistas"]) else 10
            for sd in(-1,1):
                if horiz(x+sd*(10+RP),yy):fillet(c,x,yy,dr,sd,10,hwT,RP)
    for p in L["pistas"]:col('#26282b');c.rectangle(p["x0"]-25,p["y"]-p["w"]/2,p["x1"]-p["x0"]+50,p["w"]);c.fill()
    for r in L["garagens"]:col('#b9b6ae');c.rectangle(r[0],r[1],r[2]-r[0],r[3]-r[1]);c.fill();col('#8d8a84');c.rectangle(r[0]+8,r[1]+8,r[2]-r[0]-16,r[3]-r[1]-16);c.fill()   # edifícios-garagem
    col('#45474a');c.set_line_width(14);c.move_to(*L["rua"][0]);c.line_to(*L["rua"][1]);c.stroke()
    c.set_line_width(26);c.move_to(*L["rodovia"][0]);c.line_to(*L["rodovia"][1]);c.stroke()
    col('#e8e2d4')
    for k in("t1","t2"):t=L[k];c.rectangle(t["x0"],t["y0"],t["x1"]-t["x0"],t["y1"]-t["y0"]);c.fill()
    h=L["hangar"];col('#c9ccd0');c.rectangle(h["x0"],h["y0"],h["x1"]-h["x0"],h["y1"]-h["y0"]);c.fill()
    g=L["expansao"];col('#a8916a');c.rectangle(g["x0"],g["y0"],g["x1"]-g["x0"],g["y1"]-g["y0"]);c.fill()   # terreno reservado (terra)
    c.set_source_rgb(1,1,1);c.set_line_width(2);c.set_dash([8,6]);c.rectangle(g["x0"]+4,g["y0"]+4,g["x1"]-g["x0"]-8,g["y1"]-g["y0"]-8);c.stroke();c.set_dash([])
    tw=L["torre"];col('#f2f2f2');c.arc(tw["x"],tw["y"],tw["r"],0,6.3);c.fill()
    # fingers e linhas amarelas das vagas
    for p in L["portoes"]:
        x=p["x"];col('#e8e2d4');c.rectangle(x+16,470,10,92);c.fill();c.rectangle(x+10,470,22,14);c.fill()   # finger
        col('#f2c200');c.set_line_width(2.2);c.move_to(x,370);c.line_to(x,548);c.stroke();c.move_to(x-10,548);c.line_to(x+10,548);c.stroke()
    for r in L["remotas"]:
        col('#f2c200');c.set_line_width(2.2);c.move_to(r["x"],370);c.line_to(r["x"],r["y"]+50);c.stroke()
    # faixas da pista
    c.set_source_rgb(1,1,1)
    for p in L["pistas"]:
        for x in range(p["x0"]+60,p["x1"]-50,40):c.rectangle(x,p["y"]-1,20,2);c.fill()
        for x0 in(p["x0"],p["x1"]-40):
            for k in range(6):c.rectangle(x0+2,p["y"]-15+k*5,38,2.5);c.fill()
    col('#f2c200');c.set_line_width(1.6)
    for t in L["taxi"]:c.move_to(*t[0]);c.line_to(*t[1]);c.stroke()
    for x,y0,y1 in L["conectores"]:
        a,b=(y0,y1) if y0<y1 else (y1,y0)
        c.move_to(x,a+RC);c.line_to(x,b-RC);c.stroke()
        for yy,dr in((a,1),(b,-1)):
            for sd in(-1,1):
                if horiz(x+sd*RC,yy):curve(c,x,yy,dr,sd,RC)
                else:c.move_to(x,yy+dr*RC);c.line_to(x,yy);c.stroke()
    for p in L["portoes"]+L["remotas"]:
        for sd in(-1,1):curve(c,p["x"],370,1,sd,RC)
    if labels:
        c.select_font_face("DejaVu Sans",0,1)
        def tx(s,x,y,sz=14,cl='#111111',ctr=True):
            c.set_font_size(sz);e=c.text_extents(s);col(cl);c.move_to(x-(e[2]/2 if ctr else 0),y);c.show_text(s)
        tx("Baía de Guanabara",1000,38,18,'#d6ecff')
        for p in L["pistas"]:tx("Pista "+p["n"],p["x0"]+250,p["y"]+5,13,'#ffffff')
        tx("A",1880,195,13,'#f2c200');tx("B",1775,335,13,'#f2c200');tx("C (pátio)",1665,374,12,'#f2c200')
        for p in L["portoes"]:tx(p["n"],p["x"],520,15,'#f2c200')
        for r in L["remotas"]:tx(r["n"],r["x"],500,15,'#f2c200')
        tx(L["t1"]["n"],705,605,15);tx(L["t2"]["n"],1350,610,15);tx("Torre",1060,640,12,'#ffffff')
        tx("Hangar",108,480,14);tx("Área de expansão",1800,512,14,'#ffffff');tx("(futuro)",1800,532,12,'#ffffff');tx("Edifício-garagem",685,710,12,'#ffffff');tx("Edifício-garagem",1350,712,12,'#ffffff');tx("Rodovia",1000,784,12,'#ffffff')
    sf.write_to_png(fn)
draw('/home/claude/planta/planta.png',True);draw('/home/claude/planta/molde.png',False)
json.dump(L,open('/home/claude/planta/planta.json','w'),ensure_ascii=False,indent=1)
