# segmentos del montaje: (página, cuadro inicial, cuadro final, segundo en el montaje)
import re,sys,json
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src=open('scenes3d/cerco_montaje.py').read();P=eval(src[src.index("P={")+2:src.index("\nq,N")])
PG={'CERCO':'intro','CERCO2':'intro2','P2v2a':'p2a','P2v2b':'p2b','P2v2c':'p2c','FOTO':'foto'}
G=[];n=0;INI={}
for k in 'e12345':
    INI[k]=n/30
    for d,a,b in P[k]:G.append([f"cerco_{PG.get(d,d.lower())}.html",a,b,round(n/30,3),k]);n+=b-a
if __name__=='__main__':json.dump(G,open(sys.argv[1],'w'));print(len(G),n,INI)
