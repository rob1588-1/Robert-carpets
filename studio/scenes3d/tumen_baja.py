import numpy as np,rasterio,io,math,urllib.request,json
from rasterio.warp import reproject,Resampling,transform_bounds
from rasterio.transform import from_bounds
from rasterio.windows import from_bounds as wb
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as T
B='https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/52/T/'
E=(130.24,42.10,131.14,42.72);NX,NY=5600,5220;tr=from_bounds(*E,NX,NY)
def hay(u):
    try:urllib.request.urlopen(urllib.request.Request(u,method='HEAD',headers={'User-Agent':'MapResearchBot/1.0'}),timeout=20);return True
    except Exception:return False
S=[]
for d,y in(('20260912','2026/9'),('20260602','2026/6'),('20261003','2026/10')):
    for s in 'ABC':
        for k in('FN','FM'):
            u=f'{B}{k}/{y}/S2{s}_52T{k}_{d}_0_L2A/'
            if hay(u+'TCI.tif'):S.append(u)
print([x[-26:] for x in S])
day='20260912' if sum('20260912' in x for x in S)==2 else '20260602'
def rd(u,f,n,hr=None):
    o=np.zeros((n,NY,NX),'f4')
    with rasterio.open(u+f) as r:
        b=transform_bounds('EPSG:4326',r.crs,*E);w=wb(*b,r.transform).intersection(rasterio.windows.Window(0,0,r.width,r.height));a=r.read(window=w).astype('f4');t=r.window_transform(w)
        for i in range(n):reproject(a[i],o[i],src_transform=t,src_crs=r.crs,dst_transform=tr,dst_crs='EPSG:4326',src_nodata=0,dst_nodata=0,resampling=Resampling.bilinear)
    return o
U=[x for x in S if day in x];print(day,len(U))
with T(4) as e:
    C=list(e.map(lambda u:rd(u,'TCI.tif',3),U));N=list(e.map(lambda u:rd(u,'B08.tif',1),U))
a=C[0]
n=N[0]
for c,m in zip(C[1:],N[1:]):a=np.where(a.sum(0)>0,a,c);n=np.where(n>0,n,m)
Image.fromarray(np.clip(a,0,255).astype('u1').transpose(1,2,0)).save('tumen/sat.png');np.save('tumen/nir.npy',n[0].astype('f4'))
Z=12
def tx(lo,la):return (lo+180)/360*2**Z,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*2**Z
x0,y0=tx(E[0],E[3]);x1,y1=tx(E[2],E[1]);X=range(int(x0),int(x1)+1);Y=range(int(y0),int(y1)+1)
def tl(q):
    b=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{q[0]}/{q[1]}.png',timeout=30).read())).convert('RGB')).astype('f4');return q,b[...,0]*256+b[...,1]+b[...,2]/256-32768
D=np.zeros((len(Y)*256,len(X)*256),'f4')
with T(8) as e:
    for (x,y),b in e.map(tl,[(x,y) for x in X for y in Y]):D[(y-Y[0])*256:(y-Y[0]+1)*256,(x-X[0])*256:(x-X[0]+1)*256]=b
lo=E[0]+(np.arange(NX)+.5)/NX*(E[2]-E[0]);la=E[3]-(np.arange(NY)+.5)/NY*(E[3]-E[1])
px=((lo+180)/360*2**Z-X[0])*256;py=((1-np.arcsinh(np.tan(np.radians(la)))/math.pi)/2*2**Z-Y[0])*256
from scipy.ndimage import map_coordinates
gx,gy=np.meshgrid(px,py);H=map_coordinates(D,[gy-.5,gx-.5],order=1,mode='nearest');np.save('tumen/alt.npy',H.astype('f4'));print('alt',H.min(),H.max())
Image.open('tumen/sat.png').resize((1400,1287)).save('tumen/v.jpg')
