# Voz de «¿Quién le paga los misiles a Corea del Norte?»: alterna «Chaina» y «China». uso: python3 voces/coreadin/graba.py [e 1 2 3 4 5]
import re,sys,os,subprocess
from concurrent.futures import ThreadPoolExecutor
P=dict(zip('e12345',open('narracion/corea_dinero_v2.txt').read().strip().split('\n\n')))
n=0;T={}
for k in 'e12345':
    def f(m):
        global n;n+=1;return 'Chaina' if n%2 else 'China'
    T[k]=re.sub(r'\bChina\b',f,P[k])
if __name__=='__main__':
    q=sys.argv[1:]
    print(len(P),sum(map(len,T.values())))
    with ThreadPoolExecutor(2) as e:list(e.map(lambda k:os.path.exists(f'voces/coreadin/v{k}.mp3') or subprocess.run(['python3','voz_x.py','voces/coreadin/v'+k,T[k]],check=True),q))
