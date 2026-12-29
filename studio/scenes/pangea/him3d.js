// Himalaya en 3D con relieve real: elevación AWS Terrain Tiles (Mapzen/Terrarium, SRTM) + imagen NASA Blue Marble.
// HIM.draw(lt,k) dibuja el relieve sobre el lienzo 2D X; HIM.pr(lon,lat,m) proyecta un punto a la pantalla.
const HIM=(()=>{
 const B={lon0:64.6875,lon1:104.0625,lat0:16.636191878397657,lat1:40.97989806962013};
 const mY=la=>Math.log(Math.tan(Math.PI/4+la*D2R/2));const my0=mY(B.lat0),my1=mY(B.lat1);
 const WX=14,WZ=WX*(my1-my0)/((B.lon1-B.lon0)*D2R);         // tamaño del terreno en unidades (Mercator)
 const KM=WX/((B.lon1-B.lon0)*D2R*6371*Math.cos(28*D2R));  // unidades por km (a 28°N, aprox.)
 const EX=12;                                                     // exageración vertical
 const gx=lon=>((lon-B.lon0)/(B.lon1-B.lon0)-.5)*WX, gz=lat=>(.5-(mY(lat)-my0)/(my1-my0))*WZ;
 const R3=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R3.setSize(W,H);R3.setPixelRatio(1);
 R3.outputColorSpace=THREE.SRGBColorSpace;R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=1.25;
 const SC=new THREE.Scene();const CM=new THREE.PerspectiveCamera(38,W/H,.05,200);
 SC.fog=new THREE.Fog(0xcfe4f7,9,26);
 SC.add(new THREE.HemisphereLight(0xe6f0ff,0x6a5a48,1.05));const SUN=new THREE.DirectionalLight(0xfff1dc,2.6);SUN.position.set(-7,2.6,4);SC.add(SUN);
 let mesh=null,mat=null,ready=false;let elevArr=null,EW=0,EH=0;
 const tc=document.createElement('canvas');                     // textura: satélite + banderas suaves + fronteras
 function rings(code,g,fn){const rs=PG.ct[code];if(!rs)return;g.beginPath();for(const r of rs){r.forEach((p,i)=>{const x=(p[0]-B.lon0)/(B.lon1-B.lon0)*tc.width,y=(my1-mY(p[1]))/(my1-my0)*tc.height;i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();}fn();}
 function build(img,dem){tc.width=img.width;tc.height=img.height;const g=tc.getContext('2d');g.drawImage(img,0,0);
  // océano más claro, como el resto del video
  const id=g.getImageData(0,0,tc.width,tc.height),d=id.data;
  const dc=document.createElement('canvas');dc.width=dem.width;dc.height=dem.height;const dg=dc.getContext('2d');dg.drawImage(dem,0,0);const dd=dg.getImageData(0,0,dem.width,dem.height).data;
  EW=dem.width;EH=dem.height;elevArr=new Float32Array(EW*EH);for(let i=0;i<EW*EH;i++)elevArr[i]=dd[i*4]*256+dd[i*4+1]-500;
  for(let y=0;y<tc.height;y++)for(let x=0;x<tc.width;x++){const e=elevArr[Math.min(EH-1,Math.floor(y*EH/tc.height))*EW+Math.min(EW-1,Math.floor(x*EW/tc.width))];const k=(y*tc.width+x)*4;
   if(e<=1&&d[k+2]>d[k]){d[k]=lr(d[k],47,.85);d[k+1]=lr(d[k+1],120,.85);d[k+2]=lr(d[k+2],196,.85);}}
  g.putImageData(id,0,0);
  for(const [c,col,a] of [['in','#ff9933',.16],['cn','#de2910',.12]])rings(c,g,()=>{g.save();g.clip();g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,tc.width,tc.height);g.restore();});
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;for(const c of ['in','cn'])rings(c,g,()=>g.stroke());
  const tex=new THREE.CanvasTexture(tc);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const geo=new THREE.PlaneGeometry(WX,WZ,EW-1,EH-1);geo.rotateX(-Math.PI/2);const P=geo.attributes.position,EL=new Float32Array(P.count);
  for(let i=0;i<P.count;i++){const e=Math.max(0,elevArr[i]);EL[i]=e;P.setY(i,e/1000*KM*EX);}geo.setAttribute('elev',new THREE.BufferAttribute(EL,1));geo.computeVertexNormals();
  mat=new THREE.MeshStandardMaterial({map:tex,roughness:.92,metalness:0});
  mat.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float elev;varying float vE;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE=elev;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vE;').replace('#include <map_fragment>','#include <map_fragment>\nfloat sn=smoothstep(5600.,6800.,vE);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.97,1.),sn*.8);diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,.92)*1.08;');};
  mesh=new THREE.Mesh(geo,mat);SC.add(mesh);
  // borde del terreno: placa lateral para que no se vea el vacío
  ready=true;}
 let pend=2,IM={};const L=(k,f)=>{const i=new Image();i.onload=()=>{IM[k]=i;if(--pend==0)build(IM.bm,IM.dem);};i.src=f;};
 L('bm','../../assets/him_bm.jpg');L('dem','../../assets/him_dem.png');
 function elev(lon,lat){if(!elevArr)return 0;const x=Math.round((lon-B.lon0)/(B.lon1-B.lon0)*(EW-1)),y=Math.round((my1-mY(lat))/(my1-my0)*(EH-1));return Math.max(0,elevArr[clamp(y,0,EH-1)*EW+clamp(x,0,EW-1)]);}
 let RISE=1;
 function pr(lon,lat,m){const v=new THREE.Vector3(gx(lon),(m??elev(lon,lat))/1000*KM*EX*RISE,gz(lat));v.project(CM);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z];}
 // cámara: mira a (lon,lat), distancia d, inclinación el (90 = desde arriba), giro az
 function camAt(lon,lat,d,el,az){const tx=gx(lon),tz=gz(lat);const e=el*D2R,a=az*D2R;CM.position.set(tx+d*Math.cos(e)*Math.sin(a),d*Math.sin(e),tz+d*Math.cos(e)*Math.cos(a));CM.up.set(0,1,0);if(el>89.5)CM.up.set(0,0,-1);CM.lookAt(tx,0,tz);CM.updateMatrixWorld();}
 function sky(){const g=X.createLinearGradient(0,0,0,H*.6);g.addColorStop(0,'#3d7fd0');g.addColorStop(.7,'#9cc6ee');g.addColorStop(1,'#cfe4f7');X.fillStyle=g;X.fillRect(0,0,W,H);}
 function draw(c,rise,a){RISE=rise;if(!ready)return false;mesh.scale.y=Math.max(.02,rise);camAt(...c);SC.fog.near=c[2]*.8;SC.fog.far=c[2]*2.3+3;R3.setClearColor(0x000000,0);R3.setClearAlpha(0);R3.render(SC,CM);X.save();X.globalAlpha=a??1;sky();X.drawImage(R3.domElement,0,0);X.restore();return true;}
 return {draw,pr,isReady:()=>ready,elev};
})();
const _boot=boot;boot=fn=>_boot(()=>new Promise(res=>{(function w(){if(!HIM.isReady()){setTimeout(w,80);return;}fn();res();})();}));
