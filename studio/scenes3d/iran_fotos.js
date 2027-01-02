// ===== foto real a pantalla completa con cámara lenta · teléfono con VIDEO 3D dentro · sello =====
// mkFoto(clave, ancho/alto): plano de alto 10; at(x,y,z) encuadra (z = alto visible)
function mkFoto(key,asp,col){const s=new THREE.Scene(),m=new THREE.Mesh(new THREE.PlaneGeometry(10*asp,10),new THREE.MeshBasicMaterial({toneMapped:false,color:col||0xffffff}));s.add(m);const cam=new THREE.PerspectiveCamera(20,W/H,.1,300);
 return {s,cam,m,at(x,y,alto,gx_,gy_){if(!m.material.map&&TX[key]){m.material.map=TX[key];m.material.needsUpdate=true;}const d=alto*(1080/2489)/2/Math.tan(Math.PI/18);look(cam,V3(x+(gx_||0)*d,y+(gy_||0)*d,d),V3(x,y,0),20);}};}
// pantalla de video: dibuja una escena 3D dentro del teléfono
function mkVid(w,h){const rt=new THREE.WebGLRenderTarget(w||720,h||1560,{type:THREE.HalfFloatType,samples:4});rt.texture.anisotropy=8;rt.texture.generateMipmaps=true;rt.texture.minFilter=THREE.LinearMipmapLinearFilter;const mat=new THREE.MeshBasicMaterial({map:rt.texture});
 return {rt,mat,cam:new THREE.PerspectiveCamera(40,(w||720)/(h||1560),1,90000),draw(sc){const a=R.autoClear;R.setRenderTarget(rt);R.setClearColor(0x000000,1);R.clear();R.render(sc,this.cam);R.setRenderTarget(null);R.autoClear=a;}};}
function vidPhone(P,V){const c=P.G.children[2];c.material.transparent=true;const m=new THREE.Mesh(c.geometry,V.mat);m.position.z=PHD/2+.008;P.G.add(m);return P;}
// sello recto con marco (sin girar), centrado
function sello(s,y,e,px,col,f){if(e<=0||f&&e>=f)return '';const z=px*1.2963,k=1+.22*(1-eo(clamp(e/.22,0,1)));C0.font='700 '+z+'px Oswald';const w=C0.measureText(s).width+s.length*z*.05+z*.7;const a=fade(e,.08)*(f?clamp((f-e)/.18,0,1):1);
 return `<g transform="translate(960,${VY(y)}) scale(${k})" opacity="${a}"><rect x="${-w/2}" y="${-z*1.06}" width="${w}" height="${z*1.42}" rx="${z*.1}" fill="${col}" fill-opacity=".93" stroke="#fff" stroke-width="${z*.05}"/>${txt(s,0,0,z,'#fff')}</g>`;}
const chico=(s,y,e,f)=>T1(s,y,e,40,'#dfe6ee',f);
