# Convierte una página 16:9 del cerco en VERTICAL a pantalla completa (1080x1920) sin tocar las escenas: la cámara ve lo mismo a lo ancho (Wc de 1920) y más arriba y abajo.
# uso: python3 scenes3d/mk_vert.py p3a p3b foto …  ->  vert_p3a.html …   (Wc por página en WC)
import sys,re
# ancho visible y desplazamiento por toma: página -> {toma:(Wc,dx)}
WC={'p3a':{1:(1760,150)},'p3b':{4:(1640,-60)},'p5a':{0:(1660,0),2:(1800,0),3:(1780,0),4:(1780,0)},'p5b':{4:(1840,20)},'p2b':{2:(1800,0),4:(1500,0)},'p2c':{4:(1800,0)}}
for n in sys.argv[1:]:
    s=open(f'cerco_{n}.html').read();Wc=1400;TW='const VT_=%s;let vW=1400,vH=2489,vX=260,vY=-704;function vset(i){const q=VT_[i]||[1400,0];vW=q[0];vH=vW*1920/1080;vX=(1920-vW)/2+q[1];vY=(1080-vH)/2;const e=document.getElementById("ov");e.setAttribute("viewBox",[vX,vY,vW,vH].join(" "));}\n'%str({k:list(v) for k,v in WC.get(n,{}).items()});Hc=round(Wc*1920/1080);ox=(1920-Wc)//2;oy=(1080-Hc)//2
    def r(a,b,c=1):
        global s
        assert s.count(a)>=1 and (c==0 or s.count(a)==c),(n,a[:70],s.count(a));s=s.replace(a,b)
    BIG='''
{const c0=document.createElement('canvas').getContext('2d'),K=()=>vW/1400,LIM=()=>vW-110;const _b=big;
big=function(s,x,y,e,sz,col,a){if(e<=0)return '';if(a&&a!='middle')return _b(s,x,y,e,sz,col,a);const Z=Math.abs(x-960)>20&&vW>1500?sz*1.05:sz*1.12*K();c0.font='700 '+Z+'px Oswald';const w=q=>c0.measureText(q).width+q.length*Z*.05;
 if(y==870)y=840;if(w(s)<=LIM())return _b(s,960+(x-960)*(vW<1500?.75:1),y,e,Z,col);const P=s.split(' ');let m=1e9,k=1;for(let i=1;i<P.length;i++){const q=Math.max(w(P.slice(0,i).join(' ')),w(P.slice(i).join(' ')));if(q<m){m=q;k=i;}}
 const f=Math.min(1,LIM()/m);if(y==840&&s[0]!="D"&&s[0]!="E"||s=="ESCRÍBELO EN LOS COMENTARIOS")y=875;else if(y>400&&y<900)y-=Z*f*1.2+34;return _b(P.slice(0,k).join(' '),960,y,e,Z*f,col)+_b(P.slice(k).join(' '),960,y+Z*f*1.2,e,Z*f,col);};
num=function(){return '';};if(typeof flag!='undefined'){const _f=flag;flag=function(id,x,y,e,k){return x==150&&y==140?_f(id,vX+vW/2,vY+vH*.262,e,1.5*vW/1400):_f(id,x,y,e,k);};}if(typeof icon!='undefined'){const _i=icon;icon=function(k,x,y,e,st,z){return x<300&&y<300?%s:_i(k,x,y,e,st,z);};}}
'''%("''" if n=='foto' else '_i(k,vX+vW/2,vY+vH*.262,e,st,(z||1)*1.15*vW/1400)')
    if n=='foto':
        s=s.replace('const D=[',TW.replace('setAttribute','getAttribute')+'const D=[',1)
        r('<canvas id="c" width="1920" height="1080"></canvas><svg id="ov" width="1920" height="1080"></svg>',f'<canvas id="c" width="1080" height="1920"></canvas><svg id="ov" width="1080" height="1920" viewBox="{ox} {oy} {Wc} {Hc}"></svg>')
        r('const W=1920,H=1080,','const W=1080,H=1920,')
        r('let sw=lerp(a[2],b[2],u)*m.width,sh=sw*h/w;','let sh=Math.min(m.height,lerp(a[2],b[2],u)*m.width*9/16*1.12),sw=sh*w/h;')
        i=s.index('function base()');j=s.index('const flash',i);s=s[:i]+"function base(){let q=g.createLinearGradient(0,1000,0,1920);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.5,'rgba(0,0,0,.5)');q.addColorStop(1,'rgba(0,0,0,.75)');g.fillStyle=q;g.fillRect(0,1000,W,920);q=g.createLinearGradient(0,0,0,600);q.addColorStop(0,'rgba(0,0,0,.7)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,600);}\n"+s[j:]
        r('const D=[',BIG+'const D=[')
    else:
        r('width:1920px;height:1080px','width:1080px;height:1920px');r('<svg id="ov" width="1920" height="1080">',f'<svg id="ov" width="1080" height="1920" viewBox="{ox} {oy} {Wc} {Hc}">')
        s=s.replace("btn('VOY',620,960","btn('VOY',620,1170").replace("btn('ME QUEDO',1240,960","btn('ME QUEDO',1240,1170")
        r('R.setSize(W,H)','R.setSize(1080,1920)');r('R.setPixelRatio(1)','R.setPixelRatio(window.SS||1)');r('AX.drawImage(R.domElement,0,0)','AX.imageSmoothingQuality="high",AX.drawImage(R.domElement,0,0,1080,1920)');r('ACC.width=W;ACC.height=H;','ACC.width=1080;ACC.height=1920;')
        r('R.render(p[0],p[1]);});AX',f'const V=p[1];if(V.isPerspectiveCamera)V.setViewOffset(1920,1080,vX,vY,vW,vH);R.render(p[0],V);if(V.isPerspectiveCamera)V.clearViewOffset();}});AX')
        r('q=Math.min(x-w-26,W-26-w-x,y-sz-(o.y0||18),(Math.abs(x-960)<620+w?(o.y1||885):1050)-y)/36',f'q=Math.min(x-w-vX-26,vX+vW-26-w-x,y-sz-(vY+vH*.2),(y>800&&y<1130?-9:vY+vH*.83-y))/36')
        r('const sz=z*(o.k||1)','const sz=z*(o.k||1)*vW/1400*.95')
        r('const ov=document.getElementById',TW+BIG+'const ov=document.getElementById')
        r('function render(t){const [i,lt]=shotAt(t);','function render(t){const [i,lt]=shotAt(t);vset(i);')
        r('radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 58%,rgba(0,0,0,.5) 100%)','linear-gradient(180deg,rgba(4,12,28,.86) 0%,rgba(4,12,28,.72) 17%,rgba(4,12,28,0) 33%,rgba(0,0,0,0) 74%,rgba(2,8,20,.6) 100%)')
    if re.fullmatch(r'm\d+',n):s=s.replace('</style>','#ov{z-index:3}/*MOABZ*/</style>',1).replace('(y>800&&y<1130?-9:vY+vH*.83-y)','(vY+vH*.83-y)')
    open(f'vert_{n}.html','w').write(s);print('ok',n,Wc,Hc)
