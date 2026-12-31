// tomas: 0 Hiroshima/Nagasaki · 1 si dispara · 2 pista rota y caza en tierra · 3 flota que se defiende · 4 Pentágono · 5 bomba en el mar
// Fotos del Archivo Nacional de EE. UU. (dominio público): ver assets/FOTOS_CREDITOS.md
const F=[0,66,162,411,570,720,978],CUTS=F.map(x=>x/30);
const g=document.getElementById('c').getContext('2d'),ov=document.getElementById('ov');g.imageSmoothingQuality='high';
const IM={};let pend=0;['hiro','naga','dis1','dis2','cra','f22','flota','sea2','pen1','bik','bik2'].forEach(k=>{pend++;const i=new Image();i.onload=()=>{pend--;};i.src='assets/crc_ft_'+k+'.jpg';IM[k]=i;});
const SH='<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000" flood-opacity=".95"/></filter></defs>';
// foto a pantalla (o en un recuadro) con cámara lenta: a,b=[centro x, centro y, ancho visible] en fracción de la foto
function ft(k,a,b,u,al,box){const m=IM[k],[X,Y,w,h]=box||[0,0,W,H];const cx=lerp(a[0],b[0],u)*m.width,cy=lerp(a[1],b[1],u)*m.height;let sw=lerp(a[2],b[2],u)*m.width,sh=sw*h/w;const x=clamp(cx-sw/2,0,m.width-sw),y=clamp(cy-sh/2,0,m.height-sh),z=w/sw;
 g.save();g.globalAlpha=al==null?1:al;g.beginPath();g.rect(X,Y,w,h);g.clip();g.setTransform(z,0,0,z,X-x*z,Y-y*z);g.drawImage(m,0,0);g.restore();}
function base(){let q=g.createLinearGradient(0,700,0,1080);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.62)');g.fillStyle=q;g.fillRect(0,700,W,380);q=g.createRadialGradient(960,520,620,960,540,1180);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=q;g.fillRect(0,0,W,H);}
const flash=(t,a,d)=>{const e=(t-a)/d;if(e>=0&&e<1){g.fillStyle=`rgba(255,255,255,${.9*(1-e)*(1-e)})`;g.fillRect(0,0,W,H);}};
const D=[
t=>{const u=t/2.2,e=io(clamp((t-.85)/.45,0,1));g.fillStyle='#000';g.fillRect(0,0,W,H);const w=lerp(1920,957,e);
 const hz=lerp(.98,.93,u)*w/1920;ft('hiro',[lerp(.5,.52,e),.4,hz],[lerp(.5,.52,e),.4,hz],0,1,[0,0,w,1080]);
 if(e>0){const X=1920-957*e;ft('naga',[.33,.44,.69],[.33,.42,.65],u,1,[X,0,957,1080]);}base();flash(t,0,.4);
 return num(3,9)+big('HIROSHIMA',lerp(960,480,e),985,t-.15,104)+big('NAGASAKI',1441,985,t-1.15,104);},
t=>{ft('dis1',[.5,.4,1],[.52,.4,.96],t/3.2);ft('dis2',[.5,.4,1],[.52,.4,.96],t/3.2,io(clamp((t-1.1)/.5,0,1)));base();return big('SI DISPARA',960,862,t-.05,84)+big('EMPEZÓ LA GUERRA',960,1000,t-.6,112);},
t=>{ft('cra',[.5,.5,1],[.55,.58,.88],t/3.2);const e=io(clamp((t-2.5)/.6,0,1));if(e>0)ft('f22',[.5,.5,1],[.5,.44,.8],(t-2.5)/5.8,e);base();
 let o=icon('pistas',170,150,1,1,1.15);o+=t<2.8?big('SEGUNDA: ROMPER LAS PISTAS',960,985,t-.3,96):t<4.6?big('EL AVIÓN MÁS CARO… UN ADORNO',960,985,t-2.8,92):'';const n=clamp(Math.floor((t-4.9)/.22)+1,1,12);if(t>=4.6)o+=big('SIN VOLAR: '+n+(n>1?' DÍAS':' DÍA'),960,985,n<12?t-4.6:1,112);return o;},
t=>{ft('flota',[.52,.5,1],[.56,.5,.9],t/2.8);const e=io(clamp((t-2.1)/.6,0,1));if(e>0)ft('sea2',[.48,.48,1],[.56,.46,.88],(t-2.1)/3.2,e);base();
 let o=icon('porta',170,150,t-.1,0,1.15);const k=clamp(1-(t-1.2)/3.3,0,1),w=760;if(t>.3)o+=`<g opacity="${fade(t-.3)}" filter="url(#sh)"><rect x="${960-w/2-8}" y="950" width="${w+16}" height="66" rx="12" fill="#0b1420" fill-opacity=".85" stroke="#fff" stroke-width="5"/><rect x="${960-w/2}" y="958" width="${w*k}" height="50" rx="6" fill="${k>.45?'#35c06b':k>.2?'#f0b020':'#e02a20'}"/></g>`+txt(k>0?'MISILES PARA DEFENDERSE':'SIN CON QUÉ DEFENDERSE',960,916,66,'#fff',fade(t-.3));return o;},
t=>{ft('pen1',[.5,.5,1],[.48,.6,.72],io(t/5));base();return num(4,9)+(t<3.4?big('EL PENTÁGONO LO SOSPECHA',960,985,t-.3,104):big('¿Y SI USA UNA SOLA?',960,985,t-3.5,116));},
t=>{ft('bik2',[.5,.5,.94],[.5,.55,.8],t/4.4);const e=io(clamp((t-3.7)/.7,0,1));if(e>0)ft('bik',[.5,.5,1],[.5,.42,.9],(t-3.7)/4.9,e);base();flash(t,0,.9);
 return num(4,9)+(t<3.8?big('LEJOS DE LAS CIUDADES',960,985,t-.5,104):t<6.1?big('PARA QUE SE ASUSTE Y SE VAYA',960,985,t-4,96):big('SUENA RAZONABLE… ESE ES EL PELIGRO',960,985,t-6.3,80));}];
function render(t){let i=0;while(i<D.length-1&&t>=CUTS[i+1]-1e-4)i++;g.setTransform(1,0,0,1,0,0);ov.innerHTML=SH+D[i](t-CUTS[i]);}
(async()=>{await document.fonts.load('700 80px Oswald','Ñ');await document.fonts.ready;while(pend)await new Promise(r=>setTimeout(r,50));render(0);window.READY=1;})();
