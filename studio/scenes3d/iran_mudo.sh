#!/bin/bash
# dibuja una página vertical sin voz: bash scenes3d/iran_mudo.sh m8 28.4  ->  out/fr_I_m8 (30 cuadros/s)
n=$1;d=$2;python3 - $n $d <<'P'
import sys,json,re
n,d=sys.argv[1],float(sys.argv[2]);C=json.loads(re.search(r'//CUTS=(\[[^\]]*\])',open(f'scenes3d/cerco_{n}_shots.js').read()).group(1));P=[]
for f in range(round(d*30)):
    t=f/30;i=max(k for k in range(len(C)-1) if t>=C[k]-1e-6);P.append([f,f'vert_{n}.html',round(t+.0005,4),f'{n}{i}',round(t-C[i],4)])
json.dump({'plan':P},open(f'out/plan_I_{n}.json','w'));print(len(P))
P
for i in 1 2;do VERT=1 bash lotesync.sh out/plan_I_$n.json out/fr_I_$n;done;echo LISTO $n
