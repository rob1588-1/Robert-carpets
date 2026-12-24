// ---------- CRINK capítulo 6: cómo funciona de verdad y cierre ----------
const LL=(a,b,z)=>WM.xy(a,b,z);
const C6={kursk:[51.7,36.2],sha:[31.2,121.5],la:[34,-118.2],rot:[51.9,4.5],tpe:[25.03,121.56]};
const CV6={mp:WM.arc(CI.mos,CI.pyo,22),pk:WM.arc(CI.pyo,C6.kursk,30),
 toIr:[[CI.mos,0x4da3ff],[CI.pek,0xff3b30]].map(([a,c])=>[WM.arc(a,CI.teh,a==CI.mos?10:16),c]),
 trade:[WM.arc(C6.sha,C6.la,40),WM.arc(C6.sha,C6.rot,36),WM.arc(C6.sha,[-23.5,-46.6],40),WM.arc(C6.sha,[25.2,55.3],20),WM.arc(C6.sha,[-33.9,151.2],22)],
 fleet:Array.from({length:14},(_,i)=>{const r=rng(70+i);const a=[lerp(23.5,26.5,r()),lerp(118.2,119.8,r())];return WM.pathC([a,[a[0]+lerp(-.5,.5,r()),a[1]+lerp(.8,1.3,r())]],.3);})};
function dark(lt,o){return `<rect width="1920" height="1080" fill="#04060b" opacity="${(o==null?.86:o)*clamp(lt/.25,0,1)}"/>`;}
function wide(t,d0,d1,T,lon0,lon1){const u=ease(clamp(t/T,0,1));const c=LL(40,lerp(lon0||150,lon1||160,u));WM.look(V3(c.x,c.y-lerp(d0,d1,u),lerp(d0,d1,u)*1.05),V3(c.x,c.y+25,0),46);}
const SHOTS=[
 // 0 la clave para entender al CRINK
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=.6;WM.pulse(X(ci),t+i*.3,i==3?4:7,col,.7);});const u=ease(clamp(t/2.6,0,1));const c=LL(44,88);WM.look(V3(c.x+lerp(-20,10,u),c.y-lerp(200,170,u),lerp(190,160,u)),V3(c.x,c.y+15,0),42);return [[WM.s,WM.cam]];},
 // 1 no funciona como la OTAN (gráfico)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('west').opacity=.4;const c=LL(50,10);WM.look(V3(c.x,c.y-70,60),V3(c.x,c.y,0),44);return [[WM.s,WM.cam]];},
 // 2 funciona por capas (gráfico)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k])=>LO(k).opacity=.4);const c=LL(44,88);WM.look(V3(c.x,c.y-170,160),V3(c.x,c.y+15,0),42);return [[WM.s,WM.cam]];},
 // 3 Rusia y Corea del Norte: tratado de defensa mutua, junio 2024
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.55;LO('kp').opacity=.7;const p=eo(clamp((t-.3)/1.4,0,1));WM.beam('mp',CV6.mp,p,.5,0xffd21a);WM.pulse(X('mos'),t,7,0x4da3ff);if(p>=1)WM.pulse(X('pyo'),t-1.7,6,0xffd21a);
  const u=ease(clamp(t/3.8,0,1));const c=LL(50,lerp(70,95,u));WM.look(V3(c.x,c.y-lerp(150,130,u),lerp(130,115,u)),V3(c.x,c.y+10,0),44);return [[WM.s,WM.cam]];},
 // 4 si atacan a uno, el otro debe ayudarlo
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.55;LO('kp').opacity=.7;WM.beam('mp',CV6.mp,1,.5,0xffd21a);const a=t-.4;if(a>0){WM.fire(0,X('pyo',.4),a,2.2);}const b=eo(clamp((t-1)/1,0,1));if(b>0){WM.beam('bk',CV6.mp,b,.9,0x4da3ff,0,.9);}
  const u=ease(clamp(t/2.8,0,1));const c=LL(48,lerp(100,108,u));WM.look(V3(c.x,c.y-lerp(120,110,u),lerp(105,95,u)),V3(c.x,c.y+10,0),44);return [[WM.s,WM.cam]];},
 // 5 por eso hay soldados norcoreanos peleando por Rusia
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ru').opacity=.45;LO('kp').opacity=.7;LO('ua').opacity=.5;WM.O.occ25=.8;const p=eo(clamp((t-.2)/1.6,0,1));WM.beam('pk',CV6.pk,p,.4,0xffd21a);for(let j=0;j<10;j++){const ph=((t*.3)+j/10)%1;if(ph<p)WM.dot(CV6.pk.getPoint(ph),2.4,0xffe08a);}if(p>=1)WM.pulse(LL(...C6.kursk),t-1.8,8,0xffd21a);
  const u=ease(clamp(t/2.8,0,1));const c=LL(48,lerp(85,60,u));WM.look(V3(c.x,c.y-lerp(170,150,u),lerp(150,130,u)),V3(c.x,c.y+12,0),44);return [[WM.s,WM.cam]];},
 // 6 con Irán: armas, inteligencia, petróleo y dinero… sin soldados
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.6;LO('ru').opacity=.45;LO('cn').opacity=.45;CV6.toIr.forEach(([a,c],i)=>{const p=eo(clamp((t-.2-i*.3)/1.3,0,1));WM.beam('ti'+i,a,p,.35,c);for(let j=0;j<6;j++){const ph=((t*.3)+j/6)%1;if(ph<p)WM.dot(a.getPoint(ph),2,0xffffff,.8);}});WM.pulse(X('teh'),t,6,0x2ecc71);
  const u=ease(clamp(t/4.4,0,1));const c=LL(lerp(42,38,u),lerp(58,64,u));WM.look(V3(c.x+lerp(-6,4,u),c.y-lerp(95,85,u),lerp(85,76,u)),V3(c.x,c.y+8,0),44);return [[WM.s,WM.cam]];},
 // 7 China mide cada paso: es la que más tiene que perder
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.65;LO('us').opacity=.35;LO('west').opacity=.3;CV6.trade.forEach((a,i)=>{const p=eo(clamp((t-.3-i*.2)/1.4,0,1));WM.beam('tr'+i,a,p,.6,0xffd21a);for(let j=0;j<5;j++){const ph=((t*.2)+j/5)%1;if(ph<p)WM.dot(a.getPoint(ph),3,0xffffff,.8);}});WM.pulse(LL(...C6.sha),t,10,0xffd21a);
  wide(t,300,330,4.2,120,135);return [[WM.s,WM.cam]];},
 // 8 un mismo sueño: un mundo donde EE. UU. ya no ponga las reglas
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=.7;WM.pulse(X(ci),t+i*.3,i==3?5:9,col,.8);});LO('us').opacity=lerp(.7,.12,eo(clamp((t-1)/1.6,0,1)));wide(t,290,310,4,150,155);return [[WM.s,WM.cam]];},
 // 9 lo que nadie sabe… acuerdos en secreto (gráfico)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k])=>LO(k).opacity=.4);const c=LL(44,88);WM.look(V3(c.x,c.y-170,160),V3(c.x,c.y+15,0),42);return [[WM.s,WM.cam]];},
 // 10 la verdadera prueba: el día que China se mueva sobre Taiwán
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=.1;LO('cn').opacity=.6;LO('west').opacity=.45;CV6.fleet.forEach((a,i)=>{const p=eo(clamp((t-.3-i*.05)/2.8,0,1));const P=a.getPoint(p);WM.dot(P,.55,0xffd0a0);WM.dot(a.getPoint(Math.max(0,p-.08)),.35,0xff6a4a,.5);});WM.pulse(LL(...C6.tpe),t,2.6,0xff2a1a,.8);
  const u=ease(clamp(t/3.8,0,1));const c=LL(24.4,lerp(119.4,120.4,u));WM.look(V3(c.x+lerp(-3,2,u),c.y-lerp(14,10,u),lerp(12,8.5,u)),V3(c.x,c.y+.6,0),44);return [[WM.s,WM.cam]];},
 // 11 ¿alianza de verdad o amistad de conveniencia? (gráfico)
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k])=>LO(k).opacity=.5);const c=LL(44,88);WM.look(V3(c.x,c.y-170,160),V3(c.x,c.y+15,0),42);return [[WM.s,WM.cam]];},
 // 12 ¿tú qué crees?
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=.7;WM.pulse(X(ci),t+i*.3,i==3?4:7,col,.7);});const u=ease(clamp(t/3.6,0,1));const c=LL(44,88);WM.look(V3(c.x,c.y-lerp(170,215,u),lerp(160,205,u)),V3(c.x,c.y+15,0),42);return [[WM.s,WM.cam]];},
];
function nato(lt){let o=dark(lt,.82);const N=[[960,430],[700,560],[1220,560],[800,820],[1120,820],[560,780],[1360,780]];const hit=lt>.9;const rip=clamp((lt-1.1)/1,0,1);
 N.forEach((a,i)=>N.forEach((b,j)=>{if(j>i)o+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#4f8dff" stroke-opacity="${.25+.5*rip}" stroke-width="${3+3*rip}"/>`;}));
 N.forEach(([x,y],i)=>{const d=Math.hypot(x-N[3][0],y-N[3][1])/700;const on=rip>d;const e=clamp(lt*3-i*.3,0,1);o+=`<circle cx="${x}" cy="${y}" r="${44*eo(e)}" fill="${i==3&&hit?'#ff3a2a':on?'#4f8dff':'#1a2a4a'}" stroke="#fff" stroke-width="4" filter="url(#sh)"/>`;if(on&&i!=3)o+=`<circle cx="${x}" cy="${y}" r="${60+30*((lt*2+i*.2)%1)}" fill="none" stroke="#4f8dff" stroke-width="3" opacity="${1-((lt*2+i*.2)%1)}"/>`;});
 if(hit)o+=`<text x="${N[3][0]}" y="${N[3][1]+16}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="46" fill="#fff">!</text>`;
 o+=topL('ASÍ FUNCIONA LA OTAN','SI ATACAN A UNO, RESPONDEN TODOS',lt-.2);o+=stamp('EL CRINK NO ES ASÍ',1480,980,lt-2.4,'#ffd21a',-6,48);return o;}
function layers(lt){let o=dark(lt,.8);o+=topL('FUNCIONA','POR CAPAS',lt-.2);[['ru','kp','RUSIA + COREA DEL NORTE','DEFENSA MUTUA','#ffd21a'],['ir',null,'IRÁN','AYUDA SIN SOLDADOS','#2ecc71'],['cn',null,'CHINA','MIDE CADA PASO','#ff5a3a']].forEach(([a,b,n,d,c],j)=>{const q=lt-.4-j*.4;if(q<=0)return;const y=430+j*170,w=1100-j*120;const dy=40*(1-eo(clamp(q/.35,0,1)));
  o+=`<g opacity="${clamp(q/.2,0,1)}" transform="translate(0,${dy})"><rect x="${960-w/2}" y="${y-62}" width="${w}" height="124" rx="16" fill="#0b1220" fill-opacity=".9" stroke="${c}" stroke-width="5"/>${flagC(a,960-w/2+80,y,40,q)}${b?flagC(b,960-w/2+170,y,40,q):''}<text x="${960-w/2+(b?240:150)}" y="${y-8}" font-family="Oswald" font-weight="700" font-size="44" fill="#fff">${n}</text><text x="${960-w/2+(b?240:150)}" y="${y+42}" font-family="Oswald" font-weight="700" font-size="36" fill="${c}">${d}</text></g>`;});return o;}
function secret(lt){let o=dark(lt,.84);[[-380,560,-8],[0,600,4],[380,560,10]].forEach(([dx,y,r],i)=>{const q=clamp((lt-.2-i*.25)/.4,0,1);if(q<=0)return;o+=`<g transform="translate(${960+dx},${y+60*(1-eo(q))}) rotate(${r})" opacity="${q}"><rect x="-200" y="-260" width="400" height="520" rx="8" fill="#e9e2cf" filter="url(#sh)"/>`;for(let k=0;k<8;k++)o+=`<rect x="-150" y="${-170+k*46}" width="${300-(k%3)*50}" height="16" fill="${k%2?'#111':'#c9bfa6'}"/>`;o+=`<text y="-200" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#c0392b">CLASIFICADO</text><text y="200" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="130" fill="#c0392b" opacity=".85">?</text></g>`;});
 o+=topL('LO QUE NADIE SABE','¿QUÉ ACUERDOS SE FIRMAN EN SECRETO?',lt-.3);return o;}
function verdict(lt){let o=dark(lt,.78);const p=[['ALIANZA','DE VERDAD','#2ecc71',560],['AMISTAD','DE CONVENIENCIA','#ff5a3a',1360]];p.forEach(([a,b,c,x],j)=>{const q=lt-.3-j*.7;if(q<=0)return;const k=.7+.3*eo(clamp(q/.35,0,1));o+=`<g transform="translate(${x},560) scale(${k})" opacity="${clamp(q/.2,0,1)}"><rect x="-340" y="-170" width="680" height="340" rx="20" fill="#0b1220" fill-opacity=".9" stroke="${c}" stroke-width="7"/><text y="-10" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="100" fill="${c}">${a}</text><text y="90" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="56" fill="#fff">${b}</text></g>`;});
 if(lt>1.1)o+=`<text x="960" y="590" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="72" fill="#ffd21a" filter="url(#sh)" opacity="${clamp((lt-1.1)/.2,0,1)}">¿O…?</text>`;
 ['cn','ru','ir','kp'].forEach((c,i)=>o+=flagC(c,780+i*120,880,44,lt-1.6-i*.12));o+=topL('ESE DÍA SABREMOS…','',lt-.1);return o;}
function labels(i,lt){let o='';
 if(i==0){o+=topL('LA CLAVE','PARA ENTENDER AL CRINK',lt-.3);[['RUSIA',[61,95],52],['CHINA',[33,103],46],['IRÁN',[32.5,54],36],['COREA DEL NORTE',[41,127],26]].forEach(([n,ll,s],j)=>o+=tag(LL(...ll),n,lt-.3-j*.2,s));}
 if(i==1)o+=nato(lt);
 if(i==2)o+=layers(lt);
 if(i==3){o+=topL('TRATADO DE DEFENSA MUTUA','RUSIA Y COREA DEL NORTE · JUNIO 2024',lt-.3);o+=flagC('ru',110,150,40,lt-.2);o+=flagC('kp',205,150,40,lt-.3);o+=tag(X('mos'),'MOSCÚ',lt-.3,38,'#cfe3ff',-36);o+=tag(X('pyo'),'PIONYANG',lt-1.7,36,'#ffe08a',-36);}
 if(i==4){o+=topL('SI ATACAN A UNO…','…EL OTRO DEBE AYUDARLO',lt-.2);o+=tag(X('pyo'),'COREA DEL NORTE',lt-.2,34,'#fff',50);o+=tag(LL(60,60),'RUSIA',lt-.2,52);}
 if(i==5){o+=topL('POR ESO','HAY SOLDADOS NORCOREANOS PELEANDO POR RUSIA',lt-.2);o+=tag(LL(...C6.kursk),'KURSK',lt-1.8,36,'#ffd21a',-36);o+=tag(LL(49,31),'UCRANIA',lt-.4,32);}
 if(i==6){o+=topL('CON IRÁN, ES DISTINTO','',lt-.2);o+=flagC('ir',250,150,48,lt-.2);[['ARMAS',.8],['INTELIGENCIA',1.3],['PETRÓLEO',1.8],['DINERO',2.3]].forEach(([n,d],j)=>{const q=lt-d;if(q<=0)return;const dx=-60*(1-eo(clamp(q/.3,0,1)));o+=`<g transform="translate(${1420+dx},${430+j*86})" opacity="${clamp(q/.2,0,1)}"><rect x="0" y="-40" width="420" height="72" rx="10" fill="#000" fill-opacity=".72"/><rect x="0" y="-40" width="12" height="72" fill="#2ecc71"/><text x="34" y="12" font-family="Oswald" font-weight="700" font-size="44" fill="#fff">✓ ${n}</text></g>`;});o+=stamp('0 SOLDADOS',1620,880,lt-3,'#ff3a2a',-8,70);o+=tag(X('teh'),'IRÁN',lt-.2,38,'#fff',50);}
 if(i==7){o+=topL('CHINA','LA QUE MÁS TIENE QUE PERDER',lt-.3);o+=flagC('cn',250,150,48,lt-.2);o+=stamp('MIDE CADA PASO',960,960,lt-2.6,'#ffd21a',-4,56);o+=tag(LL(36,-100),'EE. UU.',lt-1,40);o+=tag(LL(50,10),'EUROPA',lt-1.2,36);}
 if(i==8){o+=topL('UN MISMO SUEÑO','UN MUNDO DONDE EE. UU. YA NO PONGA LAS REGLAS',lt-.3);o+=tag(LL(40,-100),'EE. UU.',lt-.2,44);}
 if(i==9)o+=secret(lt);
 if(i==10){o+=topL('LA VERDADERA PRUEBA','EL DÍA QUE CHINA SE MUEVA SOBRE TAIWÁN',lt-.3);o+=flagC('cn',250,150,48,lt-.2);o+=tag(LL(23.6,121.1),'TAIWÁN',lt-.3,48);o+=tag(LL(25.8,117.6),'CHINA',lt-.3,48);}
 if(i==11)o+=verdict(lt);
 if(i==12){o+=topL('¿TÚ QUÉ CREES?','DÉJAMELO EN LOS COMENTARIOS',lt-.2);[['ru',[61,95]],['cn',[33,103]],['ir',[32.5,54]],['kp',[41,127]]].forEach(([c,ll],j)=>{const [x,y,ok]=proj(LL(...ll),WM.cam);if(ok)o+=flagC(c,x,y,j==3?34:48,lt-.4-j*.2);});
  const q=lt-1.4;if(q>0){const k=eo(clamp(q/.4,0,1));o+=`<g transform="translate(1560,880) scale(${k})" filter="url(#sh)"><path d="M-170,-90 h340 a30,30 0 0 1 30,30 v120 a30,30 0 0 1 -30,30 h-230 l-60,50 l10,-50 h-60 a30,30 0 0 1 -30,-30 v-120 a30,30 0 0 1 30,-30 Z" fill="#fff"/><circle cx="-80" cy="0" r="16" fill="#333"/><circle cx="0" cy="0" r="16" fill="#333"/><circle cx="80" cy="0" r="16" fill="#333"/></g>`;}}
 return o;}
