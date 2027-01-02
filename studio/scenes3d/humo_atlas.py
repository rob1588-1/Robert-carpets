# convierte la simulación en hojas de cuadros para three.js, con el MOVIMIENTO entre cuadros (así la cámara lenta sale fluida)
# python3 scenes3d/humo_atlas.py columna|estallido -> assets/humo/<k>_l.jpg (R sol, G cielo, B fuego) · _a.jpg (opacidad) · _m.png (movimiento)
import sys,numpy as np,cv2
K=sys.argv[1];O=np.load(f'/tmp/humo_{K}.npy',mmap_mode='r');C=16 if K=='columna' else 8;n=len(O);R=n//C;h,w=O.shape[2:]
L=np.zeros((R*h,C*w,3),'u1');A=np.zeros((R*h,C*w),'u1');M=np.full((R*h//4,C*w//4,3),128,'u1');MAX=12.
px=(np.minimum(np.arange(w),np.arange(w)[::-1])/14).clip(0,1);py=(np.arange(h)/26).clip(0,1)
E=(px[None]*py[:,None]) if K=='columna' else px[None]*py[:,None]*((np.arange(h)[::-1]/14).clip(0,1))[:,None]
E=E*E*(3-2*E)
def im(i):return [np.clip(np.array(O[i,c]),0,None) for c in range(4)]
g8=lambda q:((q[0]*.6+q[1]*.4+np.minimum(q[2],2)*.3)*np.clip(q[3],0,1)*190).clip(0,255).astype('u1')
ant=None
for i in range(n):
    q=im(i);a=np.clip(q[3],0,1)*E;y,x=(i//C)*h,(i%C)*w
    for c,z in ((0,1.15),(1,1.15),(2,5.)):
        v=q[c].copy();m=(a>.02).astype('f4');b=cv2.GaussianBlur(v*m,(0,0),5)/(cv2.GaussianBlur(m,(0,0),5)+1e-3);v=np.where(m>0,v,b) # rellena el borde
        L[y:y+h,x:x+w,c]=(np.sqrt(np.clip(v/z,0,1))*255).astype('u1')
    A[y:y+h,x:x+w]=(a*255).astype('u1')
    s=im(min(i+1,n-1));f=cv2.calcOpticalFlowFarneback(g8(q),g8(s),None,.5,4,25,4,7,1.5,cv2.OPTFLOW_FARNEBACK_GAUSSIAN)
    f=cv2.GaussianBlur(f,(0,0),3);f=cv2.resize(f,(w//4,h//4),interpolation=cv2.INTER_AREA)
    M[y//4:y//4+h//4,x//4:x//4+w//4,0]=(f[...,0]/MAX*127+128).clip(0,255);M[y//4:y//4+h//4,x//4:x//4+w//4,1]=(f[...,1]/MAX*127+128).clip(0,255)
    if i==n//2:print('movimiento máx',np.abs(f).max().round(1),'px')
B=f'assets/humo/{K}'
cv2.imwrite(B+'_l.jpg',L[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,90]);cv2.imwrite(B+'_a.jpg',A,[cv2.IMWRITE_JPEG_QUALITY,90]);cv2.imwrite(B+'_m.png',M[...,::-1]);print(K,L.shape)
