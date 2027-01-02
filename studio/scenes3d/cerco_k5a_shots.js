//CUTS=[0,7.1,11.9]
//PARTS=cerco_comun,cerco_comun3,corea_misil,corea_geo,corea_comun,corea_emblemas,corea_cuerdas
// ===== CIERRE (1) · 0 el misil y la cuerda de los piratas · 1 la de Rusia · 2 la de China: el país se apaga =====
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const TC=[4.0,1.3,1.1];
const apag=t=>ease(clamp((t-1.9)/1.5,0,1));
const SHOTS=[
 t=>{const u=sm(t/7.1);rpMapa(t,0,u);RP.go(t,{cut:0,tc:TC[0],brillo:[t<TC[0]?1+.8*clamp((t-2.9)/.5,0,1):.35,1,1]});look(RP.cam,V3(lerp(-1.2,.6,u),lerp(3.2,2.6,u),lerp(38.5,37.5,u)),V3(0,.9,0),36);return [[KM.s,KM.cam],[RP.s,RP.cam]];},
 t=>{const u=sm(t/4.8);rpMapa(t+9,0,1-u);const g=clamp((t-2.9)/.6,0,1);RP.go(t+7,{cut:2,tc:7+TC[1],brillo:[1,1+g,t<TC[1]?1.8:.35]});look(RP.cam,V3(lerp(7,5.6,u),lerp(1.4,1.8,u),lerp(37.2,37.6,u)),V3(.3,.9,0),36);return [[KM.s,KM.cam],[RP.s,RP.cam]];},
 t=>{const u=sm(t/5.9),n=apag(t);rpMapa(t+3,n,u);RP.go(t+14,{cut:1,tc:14+TC[2],luz:1-n,oj:ease(clamp((t-3.3)/.9,0,1)),brillo:[lerp(1,.5,n),t<TC[2]?1.8:.35,lerp(1,.5,n)]});look(RP.cam,V3(lerp(-1,1.4,u),lerp(2.6,2.0,u),lerp(37.6,36.6,u)),V3(lerp(0,.4,u),.9,0),36);return [[KM.s,KM.cam],[RP.s,RP.cam]];},
];
function sm(x){x=clamp(x,0,1);return x*x*(3-2*x);}
function labels(i,t){let o=DEFK;const Y=985;
 if(i==0)o+=rpNom(t,.9,t>2.8?0:null)+big('UN MISIL COLGADO DE TRES CUERDAS',960,Y,t<2.75?t-.2:0,88)+big('SIN LOS PIRATAS: PIERDE EL DINERO RÁPIDO',960,Y,t>=2.85&&t<5.5?t-2.85:0,80)+big('PERO LE QUEDAN DOS',960,Y,t-5.6,100,'#ffd21a');
 if(i==1)o+=rpNom(9,0,t>2.8?1:2)+big('SIN RUSIA: PIERDE A SU MEJOR CLIENTE',960,Y,t<2.7?t-.15:0,84)+big('Y KIM VUELVE CORRIENDO A PEKÍN',960,Y,t-2.8,92,'#ffd21a');
 if(i==2)o+=rpNom(9,0,t<3?1:null)+big('SIN CHINA: EL PAÍS ENTERO SE APAGA',960,Y,t<3.0?t-.15:0,88)+big('¿EN QUÉ MANOS TERMINARÍAN LAS BOMBAS?',960,Y,t-3.1,84,'#ffd21a');
 return o;}
