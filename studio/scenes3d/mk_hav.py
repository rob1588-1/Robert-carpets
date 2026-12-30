# Arma scenes3d/hav1.html reutilizando la base de Caracas (mk_ven.py): mismas utilidades y shaders, con datos hav_* y tomas de hav_shots.js
import re,runpy
runpy.run_path('scenes3d/mk_ven.py')
s=open('scenes3d/ven1.html').read()
city=open('scenes3d/ccs_city.js').read();city=city[:city.index('// ---------- barcos mar adentro')]
def rp(a,b,n=1):
    global city
    assert city.count(a)>=1,a
    city=city.replace(a,b)
rp("'ccs_sat.jpg'","'hav_sat.png'");rp("'ccs_luces.png'","'hav_luces.png'");rp("'ccs_calles.png'","'hav_calles.png'")
rp("KX=Math.cos(10.5*Math.PI/180)*1113.2,KZ=1106,X0=-.14*KX,Z0=-.16*KZ,WX=.28*KX,WZ=.28*KZ","KX=Math.cos(23.14*Math.PI/180)*1113.2,KZ=1107.5,X0=-.08*KX,Z0=-.06*KZ,WX=.14*KX,WZ=.12*KZ")
rp("if(wp.y<.02)discard;","if(texture2D(s,vU).a<.5)discard;")
rp("(a*1.2+.10)*pool()*vec3(1.,.97,.9)","(a*1.6+.10)*pool()*vec3(1.,.50,.18)")
rp("(wall*1.3+.1)*pool()*vec3(1.,.97,.9)","(wall*1.5+.1)*pool()*vec3(1.,.50,.18)")
rp("sea2.position.set(0,-.02,-1500-95)","sea2.position.set(0,0,0)")
head=s[:s.index('// ---------- buque de asalto anfibio')]
head=head.replace('ccs_data.js','hav_data.js')
# el mapa de Venezuela no se usa aqui: se ocultan los helicopteros, submarino y arreglo de la base
out=head+"\nHELI.forEach(h=>h.visible=false);SUB.visible=ARR.visible=false;\n"+city+"\n"+open('scenes3d/hav_shots.js').read()+'\n</script></body></html>'
open('scenes3d/hav1.html','w').write(out);print('hav ok',len(out))
