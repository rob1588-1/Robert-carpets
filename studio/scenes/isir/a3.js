// ISRAEL-IRAN PARTE 3 - Hoy: Medio Oriente partido en dos. Eje de la Resistencia (Hezbola, hutíes, milicias de Irak, Hamas) /
// Israel + EE.UU. (bases y portaaviones) / en medio: Jordania, Arabia Saudita, Emiratos. Abril 2024: +300 drones y misiles, casi todos derribados
regMap('me2','assets/me2_day.jpg',[15,50],[75,0]);
const D=29;
const IL=CP('Israel'),IR=CP('Iran');
const JC='#3d8bff',PC='#2fd46a',RED='#ff3b4a',ORG='#ff8a00';
const K=[[0,46.6,29,.74],[2.4,46.6,29,.77],[9.0,46.6,27,.74],[9.6,46.0,29.5,.8],[15.0,46.0,29.5,.82],[19.3,44.5,26.5,.8],[20.2,43.2,32.0,1.05],[26.2,43.2,32.0,1.12],[29,43.2,32.0,1.2]];
const GAZA=subPath('Palestine',b=>b[0][0]<34.65);
const EJE=[['HEZBOLÁ','LÍBANO',CP('Lebanon'),[31.2,34.9],3.2],['HUTÍES','YEMEN',CP('Yemen'),[47.6,16.0],4.4],['MILICIAS','IRAK',CP('Iraq'),[43.6,33.4],5.6],['HAMÁS','GAZA',GAZA,[30.6,31.0],6.7]];
const MID=[['Jordan','jo','JORDANIA',[36.8,30.6]],['Saudi Arabia','sa','ARABIA SAUDITA',[45.0,23.6]],['United Arab Emirates','ae','EMIRATOS',[54.2,23.2]]];
const BASES=[[[51.31,25.12],'AL UDEID'],[[54.55,24.25],'AL DHAFRA'],[[50.6,26.2],'BARÉIN'],[[48.1,28.9],'KUWAIT'],[[42.44,33.79],'AL ASAD'],[[36.78,31.83],'JORDANIA'],[[35.43,37.0],'INCIRLIK']];
const CVS=[[[58.9,23.4],[58.2,24.2],'#'],[[33.4,34.2],[32.4,34.4],'#']];
// ataque abril 2024: drones (lentos) y misiles (rapidos) de Iran a Israel, interceptados
const R=rng(21);const SRC=[[47.0,34.3],[48.5,33.4],[50.0,34.6],[46.4,33.0],[51.5,32.6]],TGT=[[35.0,31.3],[34.9,30.6],[35.2,32.0],[34.8,31.8],[35.05,31.0]];
const ATK=[];for(let i=0;i<34;i++){const ms=i%3==0;ATK.push({s:SRC[i%5],g:TGT[Math.floor(R()*5)],t0:21.0+i*.11+R()*.15,dur:ms?1.3+R()*.3:3.0+R()*.6,ms,iu:.55+R()*.38,bend:(R()-.5)*(ms?60:220)});}
function hatch(id,col,z){return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="${14/z}" height="${14/z}" patternTransform="rotate(45)"><rect width="${14/z}" height="${14/z}" fill="${col}" fill-opacity=".16"/><rect width="${5/z}" height="${14/z}" fill="${col}" fill-opacity=".72"/></pattern></defs>`;}
const lab=(q,txt,col,fs=40,o=1)=>o<=0?'':`<text x="${q[0]}" y="${q[1]}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="${fs}" letter-spacing="4" fill="${col}" stroke="#000" stroke-width="8" paint-order="stroke" opacity="${o}">${txt}</text>`;
const band=(y,h,o)=>`<rect y="${y}" width="${Wd}" height="${h}" fill="#000" opacity="${.5*o}"/>`;
const ilq=S=>{const q=S([34.0,33.6]);return [Math.max(q[0],130),q[1]];};
setScene(t=>{const c=cam(K,t),z=c.z;const S=ll=>scr(c,ll);let M='',ZP='',OV='';
 M+=styledMap('me2',1)+hatch('hR',ORG,z);
 // Israel e Iran con sus banderas
 const fz=1;M+=flagFill('Israel','il',.82)+traceV(IL,JC,1,1,0)+flagFill('Iran','ir',.68)+traceV(IR,PC,1,1,0);
 // bando de Iran (rayado naranja)
 const eO=winE(t,2.8,9.8,.2,.5);
 if(eO>0)EJE.forEach(([n,s,d,lp,t0],i)=>{const e=t-t0;if(e<=0)return;const u=ease(clamp(e/.6,0,1));M+=`<path d="${d}" fill="url(#hR)" opacity="${eO*u}"/>`+traceV(d,ORG,u,eO,0);if(e<1.3)ZP+=zapV(d,'#ffd0a0',t,eO*winE(e,0,1.3,.1,.4),4,.06,.12,20+i,z);});
 // en medio (bandera tenue)
 const mO=winE(t,15.2,19.6,.2,.5);
 if(mO>0)MID.forEach(([n,f],i)=>{const e=t-15.6-i*.55;if(e<=0)return;const u=ease(clamp(e/.5,0,1));M+=flagFill(n,f,.55*mO*u)+traceV(CP(n),'#ffffff',u,mO*.8,0);if(e<1.2)ZP+=zapV(CP(n),'#ffffff',t,mO*winE(e,0,1.2,.1,.4),5,.05,.1,30+i,z);});
 // relampagos cortos
 if(t>.3&&t<1.7){const o=winE(t,.3,1.7,.15,.4);ZP+=zapV(IR,'#ff8a8a',t,o,8,.035,.06,1,z)+zapV(IL,'#9fd0ff',t,o,5,.05,.08,2,z);}
 if(t>26.4&&t<28.2){const o=winE(t,26.4,28.2,.15,.4);ZP+=zapV(IR,'#ff6b6b',t,o,8,.035,.06,3,z)+zapV(IL,'#ff6b6b',t,o,5,.05,.08,4,z);}
 let g=`<g transform="${camT(c)}">${M}</g><rect width="${Wd}" height="${Hd}" fill="#0b2550" style="mix-blend-mode:multiply" opacity=".35"/><g transform="${camT(c)}">${ZP}</g>`;
 // ===== 1. PARTIDO EN DOS (0-2.8)
 const o1=winE(t,0,2.9,.01,.35);
 if(o1>0){OV+=`<g opacity="${o1}">`+lab(ilq(S),'ISRAEL',JC,44,1)+lab(S([55.0,31.2]),'IRÁN',PC,48,1)+band(230,300,1)+stampV(540,330,'HOY',t-.1,'#ffd60a',0,84)+bigT(540,470,['PARTIDO EN DOS'],t-.4,[86],['#fff'])+`</g>`;}
 // ===== 2. EJE DE LA RESISTENCIA (2.8-9.3)
 const o2=winE(t,2.8,9.4,.2,.4);
 if(o2>0){const e=t-2.8;OV+=`<g opacity="${o2}">`+flagCirc(...S([53.6,32.4]),62,'ir',e-.1)+band(230,300,clamp(e/.3,0,1))+tagV(540,330,['CON IRÁN'],e-.1,50,'#fff')+bigT(540,450,['EJE DE LA RESISTENCIA'],e-.3,[70],[ORG]);
  EJE.forEach(([n,s,d,lp,t0])=>{const q=S(lp),ei=t-t0-.3;const x=clamp(q[0],130,950);OV+=tagV(x,q[1],[n],ei,42,'#ffd60a')+tagV(x,q[1]+40,[s],ei-.1,28,'#fff');});OV+=`</g>`;}
 // ===== 3. EE.UU.: BASES Y PORTAAVIONES (9.3-15.3)
 const o3=winE(t,9.3,15.4,.25,.4);
 if(o3>0){const e=t-9.3;OV+=`<g opacity="${o3}">`;
  BASES.forEach(([ll,n],i)=>{const q=S(ll),ei=e-1.6-i*.22;if(ei<=0)return;const k=back(clamp(ei/.3,0,1));OV+=`<g transform="translate(${q[0]},${q[1]}) scale(${k})"><circle r="17" fill="#0a2a6b" stroke="#fff" stroke-width="3"/>${starP(0,0,11,'#fff')}</g>`;});
  CVS.forEach(([a,b],i)=>{const ei=e-.8-i*.4;if(ei<=0)return;const A=S(a),B=S(b);const u=clamp(ei/6,0,1);const xx=lerp(A[0],B[0],u),yy=lerp(A[1],B[1],u);OV+=`<g opacity="${clamp(ei/.3,0,1)}">`+carrierTop(xx,yy,190,Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI,{flag:'us'})+`</g>`;});
  OV+=flagCirc(...S([37.2,29.4]),56,'il',e-.1)+band(230,300,clamp(e/.3,0,1))+tagV(540,330,['CON ISRAEL'],e-.1,50,'#fff')+bigT(540,450,['ESTADOS UNIDOS'],e-.3,[84],[JC]);
  OV+=flagCirc(540,1450,64,'us',e-.6)+stickerV(540,1600,'BASES Y PORTAAVIONES',e-1.2,58,0)+`</g>`;}
 // ===== 4. EN MEDIO: JORDANIA, ARABIA SAUDITA, EMIRATOS (15.3-19.6)
 const o4=winE(t,15.3,19.7,.25,.4);
 if(o4>0){const e=t-15.3;OV+=`<g opacity="${o4}">`+band(230,300,clamp(e/.3,0,1))+bigT(540,370,['EN MEDIO'],e-.1,[96],['#fff'])+tagV(540,465,['TAMBIÉN TEMEN A IRÁN'],e-.5,48,'#ffd60a');
  MID.forEach(([n,f,nm,lp],i)=>{const q=S(lp),ei=e-.4-i*.55;OV+=tagV(clamp(q[0],130,950),q[1],[nm],ei,38,'#fff');});
  OV+=lab(ilq(S),'ISRAEL',JC,40,1)+lab(S([55.0,31.2]),'IRÁN',PC,44,1)+`</g>`;}
 // ===== 5. ABRIL 2024: +300 DRONES Y MISILES (19.6-26.6)
 const o5=winE(t,19.6,26.7,.25,.4);
 if(o5>0){const e=t-19.6;OV+=`<g opacity="${o5}">`;
  ATK.forEach(d=>{const ee=t-d.t0;if(ee<0)return;const u=ee/d.dur;const A=S(d.s),B=S(d.g);const pts=bez(A,[(A[0]+B[0])/2+d.bend,(A[1]+B[1])/2-(d.ms?160:50)],B,50);const ui=d.iu;
   if(u<ui){OV+=trailV(pts,u,d.ms?'#ffd0a0':'#ff5a5a',d.ms?4:3,d.ms?'':'10 8',1);const [h,a]=headOf(pts,Math.max(u,.02));OV+=d.ms?missileTop(h[0],h[1],70,a,t):shahedTop(h[0],h[1],46,a,t,{color:'#e8e8e8',shadow:8});}
   else{const M2=headOf(pts,ui)[0],k=clamp((u-ui)/(d.ms?.25:.12),0,1);if(k<1){OV+=trailV(pts,ui,d.ms?'#ffd0a0':'#ff5a5a',3,'',0).replace(/opacity/,'opacity')+burstV(M2[0],M2[1],k,'#ffb347',d.ms?60:42);}
    // interceptor (azul) que sube desde Israel/Jordania
   }
   const ui0=ui-.18;if(u>ui0&&u<ui){const M2=headOf(pts,ui)[0];const C0=S([35.6+((d.t0*7)%2),31.4]);const v=clamp((u-ui0)/.18,0,1);const cp=bez(C0,[(C0[0]+M2[0])/2,(C0[1]+M2[1])/2-40],M2,20);OV+=trailV(cp,v,'#3de0ff',3,'',1);}
  });
  const n=Math.round(300*ease(clamp((e-1.2)/4.2,0,1)));
  OV+=band(230,300,clamp(e/.3,0,1))+stampV(540,330,'13 DE ABRIL DE 2024',e-.1,'#ffd60a',0,56)+tagV(540,450,['IRÁN DISPARA DE FRENTE'],e-.5,50,'#fff');
  OV+=`<rect y="1380" width="${Wd}" height="380" fill="#000" opacity="${.5*clamp((e-1)/.3,0,1)}"/>`+(e>1?`<text x="540" y="1540" text-anchor="middle" ${FF} font-size="140" fill="#fff" stroke="#000" stroke-width="16" paint-order="stroke">+${n}</text>`:'')+tagV(540,1620,['DRONES Y MISILES'],e-1.4,50,'#ffd60a');
  OV+=stickerV(540,1720,'CASI TODOS DERRIBADOS',e-4.8,54,0,'#3de0ff','#000')+`</g>`;}
 // ===== 6. LAS SOMBRAS SE ACABARON (26.6-29)
 const o6=winE(t,26.6,30,.25,.3);
 if(o6>0){const e=t-26.6;OV+=`<rect width="${Wd}" height="${Hd}" fill="#fff" opacity="${.5*(1-clamp(e/.35,0,1))}"/><g opacity="${o6}">`+flagCirc(...S([35.0,31.4]),58,'il',e)+flagCirc(...S([50.5,33.5]),62,'ir',e-.1)+band(230,320,clamp(e/.3,0,1))+tagV(540,340,['LAS SOMBRAS'],e-.1,60,'#fff')+bigT(540,470,['SE ACABARON'],e-.3,[100],[RED])+`</g>`;}
 return g+OV+vignette();});
whenReady(['assets/me2_day.jpg']);
