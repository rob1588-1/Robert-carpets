# Voz del largo del cerco: alterna «Chaina» y «China» (pedido del usuario). uso: python3 voces/cerco/graba.py [e 1 2 3 4 5]
import re,sys,subprocess
from concurrent.futures import ThreadPoolExecutor
s=open('narracion/china_5maneras.txt').read().split('\n---')[0]
P=dict(zip('e12345',[x.split('\n',1)[1].strip() for x in s.split('\n## ')[1:]]))
n=0;T={}
for k in 'e12345':
    def f(m):
        global n;n+=1;return 'Chaina' if n%2 else 'China'
    T[k]=re.sub(r'\bChina\b',f,P[k])
if __name__=='__main__':
    q=sys.argv[1:] or []
    if not q:
        for k in T:print(k,len(T[k]),re.findall(r'\b(?:Chaina|China)\b',T[k]))
        print(sum(map(len,T.values())))
    else:
        with ThreadPoolExecutor(2) as e:list(e.map(lambda k:subprocess.run(['python3','voz_x.py','voces/cerco/v'+k,T[k]],check=True),q))
