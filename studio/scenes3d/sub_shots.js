// ---------- tomas: submarino bajo el hielo (64 s; 19–32 y 44–56 son mapas del video original) ----------
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function proj(p,cam){const v=p.clone().project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z<1];}
const MAPS=[5,9];
const SHOTS=[
 t=>{UI.go(t,'ancho');return [[UI.s,UI.cam]];},        // 0 se acerca bajo el hielo
 t=>{UI.go(t+5,'escotillas');return [[UI.s,UI.cam]];},  // 1 dieciséis escotillas
 t=>{UI.go(t+10,'lado');return [[UI.s,UI.cam]];},       // 2 Borei ruso, de lado
 t=>{UI.go(t+13.5,'arriba');return [[UI.s,UI.cam]];},   // 3 el hielo lo tapa
 t=>{SA.go(t);EVS.set(-22+t*.05,-2,700,20,-38,34);return [[EVS.s,EVS.cam],[SA.s,SA.cam]];}, // 4 satélites
 t=>[],                                                 // 5 MAPA 1 (video original)
 t=>{UI.go(t,'lanza');return [[UI.s,UI.cam]];},         // 6 lanzamiento en frío
 t=>{IB.go(t);return [[IB.s,IB.cam]];},                 // 7 rompe el hielo y enciende
 t=>{MV.go(t);EVS.set(-23+t*.04,-3,420,60,-14,34);return [[EVS.s,EVS.cam],[MV.s,MV.cam]];}, // 8 ojivas
 t=>[],                                                 // 9 MAPA 2 (video original)
 t=>{UI.go(t,'fin');return [[UI.s,UI.cam]];},           // 10 se aleja
];
const CAPS=[[0,'¿SABÍAS QUE HAY UN SUBMARINO'],[2.2,'ESCONDIDO BAJO EL HIELO'],[4.6,'QUE PUEDE LANZAR|DIECISÉIS MISILES'],[7.6,'SIN SALIR A LA SUPERFICIE?'],
 [10,'ES UN BOREI RUSO'],[11.6,'Y NAVEGA POR EL ÁRTICO'],[13.4,'DONDE EL HIELO LO TAPA'],[15.4,'DE LOS SATÉLITES'],[17,'DESDE AHÍ, SUS MISILES BULAVA'],
 [19.8,'PUEDEN VOLAR UNOS|OCHO MIL KILÓMETROS'],[22.6,'SEGÚN LAS ESTIMACIONES'],[24.6,'Y CADA UNO PUEDE|SOLTAR VARIAS CABEZAS'],[27.6,'QUE CAEN SOBRE|BLANCOS DISTINTOS'],
 [30.4,'EL PROBLEMA PARA ESTADOS|UNIDOS ES EL CAMINO'],[33.6,'NO VIENEN DEL OTRO|LADO DEL PLANETA'],[36.6,'VIENEN DESDE EL NORTE'],[38.6,'POR ENCIMA DE CANADÁ'],[40.6,'Y EL TIEMPO PARA|REACCIONAR SE ACORTA'],
 [43.8,'SUS RADARES MIRAN|HACIA EL ÁRTICO'],[46.6,'Y SUS INTERCEPTORES ESPERAN'],[48.6,'EN ALASKA Y CALIFORNIA'],[50.8,'PERO PRIMERO TIENEN|QUE ENCONTRAR'],[53.4,'UN SUBMARINO QUE NO|QUIERE SER ENCONTRADO'],
 [56.6,'¿CREES QUE EL HIELO ES'],[58.6,'EL MEJOR ESCONDITE|DEL MUNDO?']];
const CY=1610;
function cap(txt,e){if(e<=0)return '';const o=clamp(e/.1,0,1),k=1+.06*(1-eo(clamp(e/.18,0,1)));const L=txt.split('|');return `<g transform="translate(540,${CY}) scale(${k})" opacity="${o}">`+L.map((l,i)=>`<text y="${i*74}" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="64" fill="#fff" filter="url(#sh)">${l}</text>`).join('')+'</g>';}
function topL(a,b,e){if(e<=0)return '';const o=clamp(e/.2,0,1),k=1+.1*(1-eo(clamp(e/.3,0,1)));return `<g opacity="${o}" transform="translate(540,330) scale(${k})"><text text-anchor="middle" font-family="Oswald" font-weight="700" font-size="96" fill="#ffd21a" stroke="#000" stroke-width="2" filter="url(#sh)">${a}</text>`+(b?`<text y="70" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="54" fill="#fff" filter="url(#sh)">${b}</text>`:'')+'</g>';}
const TOPS={0:['16 MISILES','BAJO EL HIELO',.4],1:['16 ESCOTILLAS','',.5],2:['CLASE BOREI','RUSIA',.3],4:['INVISIBLE','PARA LOS SATÉLITES',.4],7:['BULAVA','LANZAMIENTO EN FRÍO',.9],10:['¿EL MEJOR','ESCONDITE?',.6]};
function flagRU(x,y,r,e){if(e<=0)return '';const o=clamp(e/.3,0,1);return `<g opacity="${o}"><clipPath id="fc"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#fc)"><rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r/3}" fill="#fff"/><rect x="${x-r}" y="${y-r/3}" width="${2*r}" height="${2*r/3}" fill="#1c3f94"/><rect x="${x-r}" y="${y+r/3}" width="${2*r}" height="${2*r/3}" fill="#d52b1e"/></g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="5"/></g>`;}
function labels(i,lt){let o='';if(TOPS[i])o+=topL(TOPS[i][0],TOPS[i][1],lt-TOPS[i][2]);
 if(i==2)o+=flagRU(540,560,58,lt-.6);
 return o;}
const DEFS=`<defs><filter id="sh" x="-20%" y="-50%" width="140%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".9"/></filter></defs>`;
const ov=document.getElementById('ov');
function shotAt(t){const i=Math.min(SHOTS.length-1,CUTS.filter(c=>t>=c).length-1);return [i,t-CUTS[i]];}
// OVL=true: solo rótulos sobre fondo transparente (para ponerlos encima de los mapas del video original)
function render(t){const [i,lt]=shotAt(t);const NS=3;
 if(window.OVL||MAPS.includes(i)){AX.clearRect(0,0,W,H);}
 else for(let k=0;k<NS;k++){const tt=Math.max(0,lt-k*(1/60)/NS);const passes=SHOTS[i](tt);R.setClearColor(0x000000,1);R.clear();passes.forEach((p,j)=>{if(j>0)R.clearDepth();R.render(p[0],p[1]);});AX.globalAlpha=1/(k+1);AX.drawImage(R.domElement,0,0);}
 AX.globalAlpha=1;
 let o=DEFS;o+=labels(i,lt);const cc=CAPS.filter(c=>t>=c[0]).pop();o+=cap(cc[1],t-cc[0]);
 if(!window.OVL)[4,6,7,8,10].forEach(j=>{const d=t-CUTS[j];if(d>=0&&d<.18)o+=`<rect width="1080" height="1920" fill="#fff" opacity="${.45*(1-d/.18)}"/>`;});
 ov.innerHTML=o;}
window.render=render;
(function wait(){if(pend>0||!document.fonts){setTimeout(wait,50);return;}document.fonts.load('600 64px Oswald').then(()=>document.fonts.ready).then(()=>{render(0);window.READY=true;});})();
