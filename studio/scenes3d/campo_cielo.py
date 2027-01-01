# prepara el cielo (Poly Haven CC0 «belfast_sunset_puresky») y las fotos de barro: python3 scenes3d/campo_cielo.py CARPETA
import sys,cv2,numpy as np
S=sys.argv[1]
im=cv2.imread(S+'/sky_belfast_sunset_puresky.png')[:2250]
cv2.imwrite('assets/campo/cielo.jpg',im,[1,92])
for m,o in (('brown_mud_03','hondo'),('brown_mud_dry','seco'),('rocks_ground_08','rocoso')):
    for k in ('diff','nor_gl','rough'):cv2.imwrite(f'assets/campo/{o}_{k[:3]}.jpg',cv2.imread(f'{S}/{m}_{k}_1k.jpg'),[1,93])
    d=cv2.imread(f'{S}/{m}_disp_1k.png',-1);print(m,d.dtype,d.shape,d.min(),d.max())
    if d.ndim==3:d=d[...,0]
    d=d.astype('f4');d=(d-d.min())/(d.max()-d.min());cv2.imwrite(f'assets/campo/{o}_alt.png',(d*65535).astype('u2'))
