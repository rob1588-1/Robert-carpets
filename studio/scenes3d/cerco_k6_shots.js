//CUTS=[0,6.3,16.2]
//PARTS=cerco_comun,cerco_comun3,corea_misil,corea_geo,corea_comun,corea_puertas
// ===== CIERRE NUEVO · 0 el muro y las tres puertas · 1 los tres vecinos: dos son aliados y abren · 2 el misil dentro del muro y la pregunta =====
function sm(x){x=clamp(x,0,1);return x*x*(3-2*x);}
const C0=KM.xy(40.15,127.35);
const TL2=(()=>{const m=mkTEL(ENV);m.truck.scale.setScalar(.36);m.truck.traverse(o=>{if(o.isMesh)o.castShadow=false;});KM.s.add(m.truck);return m;})();
const SD2=(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:glowT,color:0x02060c,transparent:true,opacity:.6,depthWrite:false,fog:false}));m.rotation.x=-Math.PI/2;m.renderOrder=3;KM.s.add(m);return m;})();
const PL2=new THREE.PointLight(0xfff0dc,0,40,1.2);KM.s.add(PL2);
const DM=puffs(KM.s,26);
const polvo=(i,e,y)=>{const g=PU.DT()[i];DM.forEach((m,j)=>{if((j%3)!=i)return;const r=rng(j*31+7);r();const a=(r()-.5)*2,b=r(),c=r();m.visible=!!g&&e>0&&e<1.3;if(!m.visible)return;const p=g.d.m,n=g.d.n;m.position.set(p.x+a*2.1*Math.abs(n.z)+a*1.2*n.x+(b-.5)*1.5*e,g.y+.25+c*.7*e,p.z+.5+e*(.4+b*.8));m.scale.setScalar(.7+e*1.6);m.material.color.set(0xd9d2c6);m.material.opacity=.45*(1-e/1.3);});};
const cam0=(a,b,u,f)=>KM.at(V3(C0.x+lerp(a[0],b[0],u),lerp(a[1],b[1],u),C0.z+lerp(a[2],b[2],u)),V3(C0.x+lerp(a[3],b[3],u),.6,C0.z+lerp(a[4],b[4],u)),f||40);
const SHOTS=[
 t=>{kmGo(t,{pa:1});TL2.truck.visible=false;PL2.intensity=0;SD2.visible=false;const c=[4.25,4.75,5.25].map(a=>clamp((t-a)/.45,0,1)),q=c.map(x=>1-x*x);PU.go(t,{muro:sm((t-.9)/1.9),sur:q[0]*.999,cn:q[1]*.999,ru:q[2]*.999,lk:c.map(x=>x>=1?1:0)});[4.7,5.2,5.7].forEach((a,i)=>polvo(i,t-a));const u=sm(t/6.3);cam0([-.4,41,35,.3,3.0],[.3,40,34,.5,3.0],u);return [[KM.s,KM.cam]];},
 t=>{kmGo(t,{pa:1});TL2.truck.visible=false;PL2.intensity=0;SD2.visible=false;DM.forEach(m=>m.visible=false);const a=ease(clamp((t-5.8)/1.2,0,1)),b=ease(clamp((t-6.5)/1.2,0,1));PU.go(t,{muro:1,sur:0,cn:a,ru:b,trafico:t,tg:[6.5,7.2]});const u=sm(t/9.9);cam0([.3,41.5,35.4,.5,2.8],[.4,40,34,.6,2.8],u);return [[KM.s,KM.cam]];},
 t=>{kmGo(t,{pa:1});DM.forEach(m=>m.visible=false);PU.go(t,{muro:1,sur:0,cn:1,ru:1,trafico:t,tg:[-4.5,-3.5]});const p=KM.xy(39.95,127.2);const y=hTerr(p)+.35;TL2.truck.visible=true;TL2.truck.position.set(p.x-1.1,y,p.z+.5);TL2.truck.rotation.y=Math.PI+.16;TL2.erect(ease(clamp((t-.5)/4.0,0,1))*Math.PI/2*.995);PL2.intensity=120;PL2.position.set(p.x+1,y+9,p.z+13);SD2.visible=true;SD2.position.set(p.x-.9,y+.02,p.z+.3);SD2.scale.set(15,6,1);const u=sm(t/12);cam0([.2,35,34,.4,2.4],[.3,34,33,.5,2.2],u);return [[KM.s,KM.cam]];},
];
const VEC=e=>{const P=(a,b)=>proj(KM.xy(a,b,.4),KM.cam),c=P(42.3,123.9),s=proj(PU.top(0,2.6),KM.cam),r=proj(PU.top(2,7.4),KM.cam),f=fade(e);return e<=0?'':txt('CHINA',c[0],c[1],70,'#fff',f)+txt('RUSIA',r[0]+224,r[1]+86,46,'#fff',f,'start')+txt('COREA DEL SUR',s[0]+175,s[1]+14,46,'#fff',f,'start');};
function labels(i,t){let o=DEFK;const Y=985,pr=(k,y)=>proj(PU.top(k,y),KM.cam);if(!PU.DT().length)return o;
 if(i==0)o+=VEC(t-.2)+big('¿CÓMO SE SALTA LOS CASTIGOS?',960,Y,t<3.1?t-.25:0,96)+big('SOLO FUNCIONAN SI TODOS CIERRAN LA PUERTA',960,Y,t-3.3,80,'#ffd21a');
 if(i==1){const a=pr(0,2.6),b=pr(1,7.4),c=pr(2,7.4);  o+=flag('kr',a[0]+215,a[1]-2,t-1.3,t>2.9&&t<4.6?1.15:.95)+flag('cn',b[0],b[1],t-1.65,t>5.7?1.15:.95)+flag('ru',c[0]+150,c[1]+70,t-2.0,t>6.2?1.15:.95);
  o+=txt('COREA DEL SUR',a[0]+288,a[1]+14,46,'#fff',fade(t-1.4),'start')+txt('CHINA',b[0],b[1]-74,46,'#fff',fade(t-1.75))+txt('RUSIA',c[0]+224,c[1]+86,46,'#fff',fade(t-2.1),'start');
  o+=big('TIENE TRES VECINOS',960,Y,t>1.0&&t<2.75?t-1.0:0,100)+big('EL DEL SUR ES SU ENEMIGO',960,Y,t>=2.9&&t<4.5?t-2.9:0,96)+big('CHINA Y RUSIA SON SUS ALIADOS',960,Y,t>=5.7&&t<7.8?t-5.7:0,92)+big('POR AHÍ LA PUERTA SIGUE ABIERTA',960,Y,t-8.0,92,'#ffd21a');}
 if(i==2){const b=pr(1,7),c=pr(2,7);o+=flag('cn',b[0],b[1],9,.8)+txt('CHINA',b[0],b[1]-62,42)+txt('RUSIA',c[0]+208,c[1]+85,42,'#fff',1,'start')+flag('ru',c[0]+150,c[1]+70,9,.8)+big('¿LOS CASTIGOS VAN A FRENAR A KIM?',960,t<4.1?Y:Y-84,t-1.2,t<4.1?92:76)+big('¿O YA LES GANÓ LA PARTIDA?',960,Y+22,t-4.2,100,'#ffd21a');}
 return o;}
