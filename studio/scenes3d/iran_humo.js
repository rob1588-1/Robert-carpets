// ===== HUMO REAL (simulación de fluido, scenes3d/humo_sim.py). Sustituye las manchas antiguas: mkHit usa esto en todas partes =====
// mkHumo(s,'col'|'est') -> f(P, cuadro, ancho, {sol,cielo,fuego,tinte,a,rot}) ; 'col' = columna con fuego que sube · 'est' = estallido que rueda y se vuelve humo
for(const k of ['columna','estallido']){ld('h_'+k+'_l','humo/'+k+'_l.jpg',1);ld('h_'+k+'_a','humo/'+k+'_a.jpg',1);ld('h_'+k+'_m','humo/'+k+'_m.png',1);}
const HU={col:['columna',16,8,1.5,[.24,.022]],est:['estallido',8,8,1.125,[.5,.27]]};
function mkHumo(s,tipo){const [k,C,RR,asp,piv]=HU[tipo],N=C*RR;const U={L:{value:null},A:{value:null},M:{value:null},f:{value:0},f2:{value:0},mz:{value:0},sol:{value:new THREE.Color(1.5,1.38,1.2)},cie:{value:new THREE.Color(.42,.48,.58)},tin:{value:new THREE.Color(.34,.31,.29)},fu:{value:1},a:{value:1}};
 const ge=new THREE.PlaneGeometry(1,asp);ge.translate(.5-piv[0],asp*(.5-piv[1]),0);
 const m=new THREE.Mesh(ge,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D L,A,M;uniform float f,f2,mz,fu,a;uniform vec3 sol,cie,tin;varying vec2 u;const vec2 G=vec2(${C}.,${RR}.);const vec2 PX=vec2(1./${(C*256).toFixed(1)},1./${(RR*(tipo=='col'?384:288)).toFixed(1)});
  vec2 cel(float i,vec2 p){p=clamp(p,.006,.994);return vec2((mod(i,G.x)+p.x)/G.x,1.-(floor(i/G.x)+1.-p.y)/G.y);}
  vec4 uno(float i,vec2 p){vec2 c=cel(i,p);vec3 q=texture2D(L,c).rgb;return vec4(q*q*vec3(1.15,1.15,5.),texture2D(A,c).r);}
  vec2 mv(float i,vec2 p){vec2 q=(texture2D(M,cel(i,p)).rg*255.-128.)/127.*12.;return vec2(q.x,-q.y)*PX*G;}
  vec4 dos(float t){t=clamp(t,0.,${N-1}.);float i=floor(t),k=t-i,j=min(i+1.,${N-1}.);vec2 v=mv(i,u);v=mv(i,u-v*k);vec4 x=uno(i,u-v*k),y=uno(j,u+v*(1.-k));return mix(x,y,k);}
  void main(){vec4 q=dos(f);if(mz>.001)q=mix(q,dos(f2),mz);float al=clamp(q.a,0.,1.)*a;if(al<.004)discard;
   float h=q.b*fu;h=h*h/(h+.35);vec3 c=tin*(q.r*sol+q.g*cie)*(1.-.75*clamp(h*1.5,0.,1.))+h*vec3(1.55,.30+.16*min(h,2.),.025+.09*min(h*h,2.));c=1.-exp(-c*1.55);gl_FragColor=vec4(c,al);
   #include <colorspace_fragment>
  }`}));m.visible=false;s.add(m);const q=new THREE.Vector3();
 m.onBeforeRender=(r,sc,cam)=>{q.setFromMatrixPosition(cam.matrixWorld);if(tipo=='col'&&Math.abs(q.y-m.position.y)<Math.hypot(q.x-m.position.x,q.z-m.position.z)*1.1)q.y=m.position.y;m.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(q,m.position,V3(0,1,0)));if(m.userData.r)m.rotateZ(m.userData.r);m.updateMatrixWorld();m.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,m.matrixWorld);};
 const go=(P,fr,an,o={})=>{m.visible=fr>=0&&!!TX['h_'+k+'_l']&&(o.a===undefined||o.a>.004);if(!m.visible)return m;if(!U.L.value){U.L.value=TX['h_'+k+'_l'];U.A.value=TX['h_'+k+'_a'];U.M.value=TX['h_'+k+'_m'];}
  if(tipo=='col'){const fin=124,lz=62,bl=14;let g=fr;if(g>fin)g=fin-lz+((g-fin)%lz);U.f.value=g;U.mz.value=clamp((g-(fin-bl))/bl,0,1);U.f2.value=g-lz;}else U.f.value=Math.min(fr,N-1);
  m.position.copy(P);m.scale.setScalar(an);m.userData.r=o.rot||0;U.a.value=o.a===undefined?1:o.a;U.fu.value=o.fuego===undefined?1:o.fuego;if(o.sol)U.sol.value.setRGB(...o.sol);if(o.cielo)U.cie.value.setRGB(...o.cielo);if(o.tinte)U.tin.value.setRGB(...o.tinte);m.renderOrder=o.ro||2;return m;};go.m=m;return go;}
window.LUZH={}; // luz del humo en esta página: {sol,cielo,tinte}
mkHit=function(s,seed,enc){ // enc=1: el humo nunca queda tapado (tomas desde arriba)
 const r=rng(seed*37+5),a=mkHumo(s,'est'),b=mkHumo(s,'col'),_=enc&&[a,b].forEach(x=>{x.m.material.depthTest=false;}),g=[glowQ(0xffe9c0,1),glowQ(0xff7a22,1)],d=r()*26,vz=.9+r()*.25,rt=(r()-.5)*.16;g.forEach(x=>{x.visible=false;s.add(x);});
 return (P,e,z0)=>{const on=e>0;a(P,on&&e<9?3+46*(1-Math.exp(-e*.62)):-1,z0*7.4,{...window.LUZH,a:clamp(1.25-e/6,0,1)*sm(e/.22),rot:rt*2,ro:3});b(P,on?4+d*clamp(e/6,0,1)+e*5.6*vz:-1,z0*(window.LUZH.alto||5.6),{...window.LUZH,a:sm(e/1.2)});g.forEach(x=>x.visible=on);if(!on)return;
  g[0].position.set(P.x,P.y+z0*.5,P.z);g[0].scale.setScalar(z0*8*Math.exp(-e*4.5)+.001);g[1].position.copy(g[0].position);g[1].scale.setScalar(z0*(2.6+.10*Math.sin(e*4.1+seed)));g[1].material.opacity=.42;};};
