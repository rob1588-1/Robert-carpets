# voz en inglés (Adam): python3 voces/cerco_en/graba.py e 1 2 3 4 5
import sys,subprocess
from concurrent.futures import ThreadPoolExecutor
s=open('narracion/china_5ways_EN.txt').read().split('\n---')[0];P=dict(zip('e12345',[x.split('\n',1)[1].strip() for x in s.split('\n## ')[1:]]))
if len(sys.argv)==1:print({k:len(v) for k,v in P.items()},sum(map(len,P.values())))
with ThreadPoolExecutor(3) as e:list(e.map(lambda k:subprocess.run(['python3','voz_x.py','voces/cerco_en/v'+k,P[k],'pNInz6obpgDQGcFmaJgB'],check=True),sys.argv[1:]))
