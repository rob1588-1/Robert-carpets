# Arma scenes3d/ven1.html: base 3D de cue1 (mapa inclinado, helicopteros) + barcos de csg1 + tomas de ven1_shots.js
import re
cue=open('scenes3d/cue1.html').read().split('\n');csg=open('scenes3d/csg1.html').read().split('\n')
head=cue[:58]   # hasta materiales del helicoptero (linea 58 incluida = blk)
out=[]
for l in head:
  l=l.replace('rgba(255,150,80,.10)','rgba(60,90,160,.10)')
  if 'three.min.js' in l:l+='\n<script src="ccs_data.js"></script>'
  if l.startswith('const L0=-90'):l="const L0=-69.5,L1=-64.0,A0=13.0,A1=9.8,Wm=200,Hm=200*2431/4096,myf=l=>Math.log(Math.tan((90+l)*Math.PI/360)),M0=myf(A0),M1=myf(A1);"
  if l.startswith("ld('day'"):l="ld('day','ve_day.jpg');ld('night','ve_night.jpg');ld('bord','ve_bord.png');ld('cu','ve_ve.png');ld('us','ve_ve.png');ld('hab','ve_night.jpg');"
  if l.startswith(' fragmentShader:\'uniform sampler2D d,n;'):l=" fragmentShader:'uniform sampler2D d,n;uniform float dm;varying vec2 vU;void main(){vec3 a=texture2D(d,vU).rgb;vec3 b=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)b+=texture2D(n,vU+vec2(float(i),float(j))*vec2(1./4096.,1./2431.)*1.2).rgb;b/=25.;b=mix(b,texture2D(n,vU).rgb,.35);float wat=1.-smoothstep(.05,.12,dot(a,vec3(.3,.59,.11)));vec3 c=a*vec3(.30,.36,.52)*.95+pow(b,vec3(1.15))*vec3(1.7,1.3,.85)*1.5;vec2 q=vU*vec2(4096.,2431.);float gl=pow(max(sin(q.x*.9+sin(q.y*.37)*3.)*sin(q.y*1.3),0.),8.)*.08;c=mix(c,vec3(.035,.07,.13)+vec3(.05,.07,.1)*gl+c*.4,wat);gl_FragColor=vec4(c*dm,1.);}'});"
  if l.startswith('const olive='):l='const olive=new THREE.MeshStandardMaterial({color:0x2c3036,roughness:.55,metalness:.35});'
  if l.startswith('const oliveD='):l='const oliveD=new THREE.MeshStandardMaterial({color:0x1d2024,roughness:.65,metalness:.3});'
  if '// ===== Espías en Cuba' in l:l='// ===== Tablero contra China · captura de Maduro (3D, noche, costa de Caracas, helicopteros desde el USS Iwo Jima) ====='
  out.append(l)
heli='\n'.join(cue[58:99])
# helicoptero mas real: pintura gris oscura MH-60 (160.o SOAR), sonda de reabastecimiento, torreta FLIR
heli=heli.replace(" G.userData={rotor,tr,bc,bt,cone};return G;}"," const prb=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.5,8),blk);prb.rotation.z=Math.PI/2+.08;prb.position.set(1.55,.42,.3);G.add(prb);\n const flir=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),glass);flir.position.set(1.08,.02,0);G.add(flir);\n G.userData={rotor,tr,bc,bt,cone};return G;}")
out.append(heli)
out.append('\n'.join(l for l in cue[98:144] if not l.startswith('const P=')))
# barcos (de csg1): SUN, ENV, materiales, destructor, portaaviones
def grab(a,b):return '\n'.join(csg[a-1:b-1])
out.append(grab(26,29))
out.append(grab(59,197))
out.append(open('scenes3d/ven1_shots.js').read().replace('//@CITY',open('scenes3d/ccs_city.js').read()))
_H='\n'.join(out).replace('Oswald-700.ttf','Montserrat-800.ttf').replace('font-family:Oswald;font-weight:700','font-family:Montserrat;font-weight:800').replace('700 64px Oswald','800 64px Montserrat').replace('font-family="Oswald" font-weight="700"','font-family="Montserrat" font-weight="800"')
open('scenes3d/ven1.html','w').write(_H+'\n</script></body></html>')
print('ok')
