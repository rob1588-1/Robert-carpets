// ---------- CRINK intro: tomas del mapa 3D (16:9) ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function proj(p,cam){const v=p.clone().project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z<1];}
const CI={pek:[39.9,116.4],teh:[35.7,51.4],mos:[55.75,37.6],pyo:[39.03,125.75],was:[38.9,-77.04],isr:[31.6,34.9],ars:[20.5,63]};
const X=(k,z)=>WM.xy(CI[k][0],CI[k][1],z);
const CAPS=[['cn','pek',0xff3b30],['ru','mos',0x4da3ff],['ir','teh',0x2ecc71],['kp','pyo',0xffd21a]];
const ARC={tp:WM.arc(CI.teh,CI.pek,26),mt:WM.arc(CI.mos,CI.teh,20),pt:WM.arc(CI.pek,CI.teh,22),
 pw:[0,1,2,3].map(i=>WM.arc([CI.pek[0]+(i-1.5)*.8,CI.pek[1]],CI.was,80+i*9)),
 fw:CAPS.map(([,k],i)=>WM.arc(CI[k],CI.was,70+i*12)),ia:WM.arc(CI.isr,CI.teh,14),aa:WM.arc(CI.ars,CI.teh,12)};
const LO=k=>WM.L[k].material;
const SHOTS=[
 // 0 caida desde el espacio sobre Pekin
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;const e=ease(clamp(t/2.8,0,1));const c=X('pek');
  if(t>1.3){WM.pulse(c,t-1.3,lerp(14,7,eo(clamp((t-1.3)/.8,0,1))),0xff3b30);WM.dot(c,4,0xffd0a0);}
  WM.look(V3(c.x-lerp(40,6,e),c.y-lerp(160,62,e),lerp(620,46,e)),V3(c.x,c.y+lerp(30,4,e),0),40);return [[WM.s,WM.cam]];},
 // 1 Teheran -> Pekin: Iran se enciende y un haz llega a Pekin
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=eo(clamp(t/.6,0,1))*.8;const p=eo(clamp((t-.3)/1.6,0,1));
  WM.beam('tp',ARC.tp,p,.45,0x2ecc71);WM.dot(ARC.tp.getPoint(Math.max(.001,p)),6,0xffffff);WM.pulse(X('teh'),t,6,0x2ecc71);if(p>.98){WM.pulse(X('pek'),t-1.9,8,0xff3b30);WM.dot(X('pek'),5,0xffd0a0);}
  const u=ease(clamp(t/2.8,0,1));const c=WM.xy(37,84);WM.look(V3(c.x+lerp(-20,10,u),c.y-lerp(120,105,u),lerp(110,95,u)),V3(c.x,c.y+8,0),42);return [[WM.s,WM.cam]];},
 // 2 un mensaje para Washington: cuatro haces cruzan el Pacifico
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('cn').opacity=.55;LO('us').opacity=eo(clamp((t-1.6)/.6,0,1))*.55;
  ARC.pw.forEach((a,i)=>{const p=eo(clamp((t-.1-i*.12)/2,0,1));WM.beam('pw'+i,a,p,.6,0xff4a3a);WM.dot(a.getPoint(Math.max(.001,p)),7,0xffe0c0);});
  const w=X('was');if(t>2.1){WM.pulse(w,t-2.1,14,0xff3b30);WM.dot(w,7,0xffffff);}
  const u=ease(clamp(t/3.6,0,1));const c=WM.xy(30,lerp(150,175,u));WM.look(V3(c.x,c.y-lerp(260,300,u),lerp(260,300,u)),V3(c.x,c.y+20,0),44);return [[WM.s,WM.cam]];},
 // 3 CRINK: los cuatro paises se encienden uno a uno
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{const a=t-.25-i*.9;if(a>0){LO(k).opacity=eo(clamp(a/.5,0,1))*(.7+.3*Math.max(0,Math.sin(a*12))*(a<.6?1:0));WM.pulse(X(ci),a,i==3?5:9,col);WM.dot(X(ci),4,0xffffff);}});
  const u=ease(clamp(t/5,0,1));const c=WM.xy(45,lerp(78,92,u));WM.look(V3(c.x+lerp(-30,20,u),c.y-lerp(190,175,u),lerp(195,175,u)),V3(c.x,c.y+4,0),42);return [[WM.s,WM.cam]];},
 // 4 un enemigo en comun: de las cuatro capitales a Washington
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k],i)=>LO(k).opacity=.6);LO('us').opacity=.5+.2*Math.sin(t*8);
  ARC.fw.forEach((a,i)=>{const p=eo(clamp((t-.1-i*.1)/1.6,0,1));WM.beam('fw'+i,a,p,.55,CAPS[i][2]);WM.dot(a.getPoint(Math.max(.001,p)),6,0xffffff);});
  const w=X('was');if(t>1.4){WM.pulse(w,t-1.4,16,0xff3b30);WM.dot(w,8,0xffffff);}
  const u=ease(clamp(t/2.6,0,1));const c=WM.xy(35,150);WM.look(V3(c.x+lerp(-30,0,u),c.y-310,lerp(300,330,u)),V3(c.x,c.y+25,0),46);return [[WM.s,WM.cam]];},
 // 5 +6.000 ojivas: suben desde los cuatro paises
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k])=>LO(k).opacity=.45);WM.warheads(t,eo(clamp(t/.3,0,1)));
  const u=ease(clamp(t/3,0,1));const c=WM.xy(45,95);WM.look(V3(c.x+lerp(-20,20,u),c.y-lerp(175,160,u),lerp(110,125,u)),V3(c.x,c.y+10,8),44);return [[WM.s,WM.cam]];},
 // 6 casi una quinta parte de la tierra firme
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=lerp(0,.6,eo(clamp(t/1.5,0,1)));CAPS.forEach(([k],i)=>LO(k).opacity=eo(clamp((t-.2-i*.12)/.4,0,1))*.85);
  const u=ease(clamp(t/3,0,1));const c=WM.xy(40,lerp(90,85,u));WM.look(V3(c.x,c.y-lerp(140,220,u),lerp(150,240,u)),V3(c.x,c.y+14,0),42);return [[WM.s,WM.cam]];},
 // 7 28-feb-2026: ataques sobre Teheran
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;LO('ir').opacity=.55;const T=X('teh');
  [ARC.ia,ARC.aa].forEach((a,i)=>{for(let j=0;j<3;j++){const p=eo(clamp((t-.1-j*.35-i*.2)/1,0,1));if(p>0&&p<1){WM.beam('at'+i+j,a,p,.25,0xffa040,Math.max(0,p-.25));WM.dot(a.getPoint(p),3.5,0xffffff);}}});
  [0,1,2].forEach(j=>{const e=t-1.1-j*.35;WM.fire(j,T.clone().add(V3((j-1)*1.6,(j%2)*1.2,.3)),e,1.4+j*.4);if(e>0)WM.pulse(T,e,7,0xff5a2a);});
  const u=ease(clamp(t/2.8,0,1));WM.look(V3(T.x+lerp(-14,-8,u),T.y-lerp(46,34,u),lerp(32,24,u)),V3(T.x,T.y+4,0),44);return [[WM.s,WM.cam]];},
 // 8 nadie aparecio... o ayuda en secreto
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;const br=clamp((t-1.2)/.6,0,1),bk=clamp((t-2.5)/.4,0,1);LO('ir').opacity=.7;LO('ru').opacity=lerp(.65,.15,br)+.3*bk;LO('cn').opacity=lerp(.65,.15,br)+.3*bk;
  if(t<1.9){const p=eo(clamp(t/.9,0,1));WM.beam('mt',ARC.mt,p,.5,0x4da3ff,0,1-br);WM.beam('pt',ARC.pt,p,.5,0xff3b30,0,1-br);}
  if(bk>0){[ARC.mt,ARC.pt].forEach((a,i)=>{for(let j=0;j<6;j++){const ph=((t-2.5)*.45+j/6)%1;WM.dot(a.getPoint(ph),3.2,i?0xffb0a0:0x9fd0ff,bk);}});}
  WM.pulse(X('teh'),t,6,0x2ecc71);const u=ease(clamp(t/4.6,0,1));const c=WM.xy(45,lerp(70,78,u));WM.look(V3(c.x-lerp(10,-10,u),c.y-lerp(130,120,u),lerp(110,100,u)),V3(c.x,c.y+10,0),42);return [[WM.s,WM.cam]];},
 // 9 la camara se aleja: los cuatro
 t=>{WM.prep();WM.reset();WM.mat.uniforms.k.value=0;CAPS.forEach(([k,ci,col],i)=>{LO(k).opacity=.7;WM.dot(X(ci),4,0xffffff);WM.pulse(X(ci),t+i*.2,i==3?4:7,col,.7);});
  const u=ease(clamp(t/3,0,1));const c=WM.xy(42,88);WM.look(V3(c.x,c.y-lerp(120,200,u),lerp(110,190,u)),V3(c.x,c.y+16,0),42);return [[WM.s,WM.cam]];},
];
function topL(a,b,e,y){if(e<=0)return '';y=y||150;const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(960,${y}) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)" letter-spacing="2">${a}</text>`+(b?`<text y="66" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="48" fill="#fff" filter="url(#sh)" letter-spacing="3">${b}</text>`:'')+'</g>';}
function flagC(code,x,y,r,e){if(e<=0)return '';const o=clamp(e/.25,0,1),k=.6+.4*eo(clamp(e/.35,0,1));let f='';const R2=2*r;
 if(code=='us'){for(let i=0;i<13;i++)f+=`<rect x="${-r}" y="${-r+i*R2/13}" width="${R2}" height="${R2/13+1}" fill="${i%2?'#fff':'#b22234'}"/>`;f+=`<rect x="${-r}" y="${-r}" width="${r*.95}" height="${r*14/13}" fill="#3c3b6e"/>`;}
 if(code=='cn'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2}" fill="#de2910"/><text x="${-r*.35}" y="${-r*.05}" font-size="${r*.9}" fill="#ffde00" text-anchor="middle">★</text>`;}
 if(code=='ru'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2/3}" fill="#fff"/><rect x="${-r}" y="${-r/3}" width="${R2}" height="${R2/3}" fill="#0039a6"/><rect x="${-r}" y="${r/3}" width="${R2}" height="${R2/3}" fill="#d52b1e"/>`;}
 if(code=='ir'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2/3}" fill="#239f40"/><rect x="${-r}" y="${-r/3}" width="${R2}" height="${R2/3}" fill="#fff"/><rect x="${-r}" y="${r/3}" width="${R2}" height="${R2/3}" fill="#da0000"/><circle r="${r*.18}" fill="none" stroke="#da0000" stroke-width="${r*.06}"/>`;}
 if(code=='kp'){f=`<rect x="${-r}" y="${-r}" width="${R2}" height="${R2}" fill="#024fa2"/><rect x="${-r}" y="${-r*.66}" width="${R2}" height="${r*1.32}" fill="#fff"/><rect x="${-r}" y="${-r*.6}" width="${R2}" height="${r*1.2}" fill="#ed1c27"/><circle cx="${-r*.3}" r="${r*.4}" fill="#fff"/><text x="${-r*.3}" y="${r*.2}" font-size="${r*.6}" fill="#ed1c27" text-anchor="middle">★</text>`;}
 return `<g transform="translate(${x},${y}) scale(${k})" opacity="${o}"><clipPath id="fc${code}${x|0}${y|0}"><circle r="${r}"/></clipPath><g clip-path="url(#fc${code}${x|0}${y|0})">${f}</g><circle r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
function tag(p,txt,e,sz,col,dy){if(e<=0)return '';const [x,y,ok]=proj(p,WM.cam);if(!ok)return '';const o=clamp(e/.25,0,1);return `<text x="${x}" y="${y+(dy||0)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz||46}" fill="${col||'#fff'}" opacity="${o}" stroke="#000" stroke-width="1.5" filter="url(#sh)" letter-spacing="2">${txt}</text>`;}
function counter(n,e,d){return Math.round(n*eo(clamp(e/(d||1.2),0,1))).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');}
function stamp(txt,x,y,e,col,rot,fs){if(e<=0)return '';const k=1+1.2*(1-eo(clamp(e/.25,0,1)));const w=txt.length*fs*.62+60;return `<g transform="translate(${x},${y}) rotate(${rot||-8}) scale(${k})" opacity="${clamp(e/.12,0,1)}"><rect x="${-w/2}" y="${-fs*.8}" width="${w}" height="${fs*1.5}" rx="10" fill="#000" fill-opacity=".45" stroke="${col}" stroke-width="9"/><text y="${fs*.36}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${fs}" fill="${col}" letter-spacing="4">${txt}</text></g>`;}
function letters(lt){const L=['C','R','I','N','K'],cols=['#ff3b30','#4da3ff','#2ecc71','#ffd21a','#ffd21a'],tt=[.25,1.15,2.05,2.95,2.95];let g='';
 L.forEach((l,i)=>{const e=lt-tt[i];const on=e>0;const k=on?1+.5*(1-eo(clamp(e/.3,0,1))):1;g+=`<g transform="translate(${960+(i-2)*150},960) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="170" fill="${on?cols[i]:'#fff'}" fill-opacity="${on?1:.15}" stroke="#000" stroke-width="3" filter="url(#sh)">${l}</text></g>`;});return g;}
function labels(i,lt){let o='';const A=WM.xy;
 if(i==0){o+=topL('PEKÍN','3 · SEPTIEMBRE · 2025',lt-1.4);o+=tag(X('pek'),'PEKÍN',lt-1.5,52,'#fff',-40);}
 if(i==1){o+=tag(A(32.5,54),'IRÁN',lt-.3,58);o+=tag(A(40,104),'CHINA',lt-.3,58,'#ffd0c0');o+=flagC('ir',820,170,56,lt-.2);o+=flagC('cn',1100,170,56,lt-1.8);o+=`<text x="960" y="190" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="64" fill="#fff" opacity="${clamp((lt-.9)/.3,0,1)}" filter="url(#sh)">➜</text>`;}
 if(i==2){o+=topL('UN MENSAJE','PARA WASHINGTON',lt-1.9);o+=tag(X('was'),'WASHINGTON',lt-2.2,46,'#ffd0c0',-40);o+=tag(X('pek'),'PEKÍN',lt-.2,40,'#fff',-30);o+=tag(A(25,190),'OCÉANO PACÍFICO',lt-.6,40,'#9fe8ff');}
 if(i==3){o+=letters(lt);[['CHINA',[34,103],60],['RUSIA',[61,95],70],['IRÁN',[32.5,54],48],['COREA DEL NORTE',[41,127],34]].forEach(([n,ll,s],j)=>o+=tag(A(...ll),n,lt-.4-j*.9,s));}
 if(i==4){o+=topL('UN ENEMIGO','EN COMÚN',lt-.4);o+=tag(X('was'),'EE. UU.',lt-1.4,60,'#fff',-50);['cn','ru','ir','kp'].forEach((c,j)=>o+=flagC(c,680+j*120,300,46,lt-.2-j*.1));o+=flagC('us',1420,300,62,lt-1.3);o+=`<text x="1270" y="318" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="52" fill="#ffd21a" opacity="${clamp((lt-1.1)/.3,0,1)}" filter="url(#sh)">VS</text>`;}
 if(i==5){o+=topL('+'+counter(6000,lt-.2,1.8),'OJIVAS NUCLEARES',lt-.2);o+=tag(A(61,95),'RUSIA ≈ 5.500',lt-.8,40,'#9fd0ff');o+=tag(A(32,103),'CHINA ≈ 600',lt-1.1,40,'#ffb0a0');o+=tag(A(41,127),'COREA DEL NORTE ≈ 50',lt-1.4,30,'#ffe08a',40);}
 if(i==6){o+=topL('1 / 5','DE LA TIERRA FIRME DEL PLANETA',lt-.8);}
 if(i==7){o+=topL('28 · FEB · 2026','EE. UU. E ISRAEL ATACAN IRÁN',lt-.3);o+=tag(X('teh'),'TEHERÁN',lt-.6,48,'#fff',-50);}
 if(i==8){o+=tag(A(60,90),'RUSIA',lt-.2,64);o+=tag(A(33,103),'CHINA',lt-.2,58);o+=tag(A(32.5,54),'IRÁN',lt-.2,52);o+=topL('NINGÚN SOLDADO','RUSO NI CHINO',lt-1.2);
  if(lt>1.3&&lt<2.6)o+=stamp('SOLO',960,560,lt-1.4,'#ff3b30',-6,90);if(lt>2.5)o=o.replace(/NINGÚN SOLDADO/,'¿AYUDA').replace(/RUSO NI CHINO/,'EN SECRETO?');}
 if(i==9){o+=topL('¿QUÉ EMPUJÓ','A CADA UNO?',lt-.5);[['CHINA',[34,103],52],['RUSIA',[61,95],60],['IRÁN',[32.5,54],44],['COREA DEL NORTE',[41,127],30]].forEach(([n,ll,s])=>o+=tag(A(...ll),n,lt,s));}
 return o;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
function render(t){const [i,lt]=shotAt(t);const NS=3;
 for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;let o=DEFS;o+=labels(i,lt);ov.innerHTML=o;}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('600 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
