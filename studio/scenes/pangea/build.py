# Datos del Short de Pangea. Modelo de placas: Müller et al. 2019 v2.0 (EarthByte, CC BY 4.0), vía pygplates.
# Uso: python3 scenes/pangea/build.py <carpeta_datos_muller> <bluemarble_8192.jpg>
# Salida: assets/pg_bm.jpg (textura), assets/pg_id.png (índice de placa por píxel), scenes/pangea/pg_data.js (rotaciones, costas, fronteras, países)
import sys,json,math,pygplates
import numpy as np
from PIL import Image,ImageDraw
D,BM=sys.argv[1],sys.argv[2]
rot=pygplates.RotationModel([f'{D}/Global_250-0Ma_Rotations_2019_v2.rot',f'{D}/Global_410-250Ma_Rotations_2019_v2.rot'])
coast=pygplates.FeatureCollection(f'{D}/StaticGeometries/Coastlines/Global_coastlines_2019_v1_low_res.shp')
static=pygplates.FeatureCollection(f'{D}/StaticGeometries/StaticPolygons/Global_EarthByte_GPlates_PresentDay_StaticPlatePolygons_2019_v1.shp')
W,H=8192,4096
# ---- polígonos de costa con su placa ----
polys=[]
for f in coast:
    pid=f.get_reconstruction_plate_id()
    for g in f.get_geometries():
        if not isinstance(g,pygplates.PolygonOnSphere):continue
        ll=[(p[1],p[0]) for p in g.to_lat_lon_list()]  # (lon,lat)
        if len(ll)<4:continue
        if g.get_area()*6371**2<60:continue          # fuera islitas minúsculas
        polys.append((pid,ll))
pids=sorted(set(p for p,_ in polys));IDX={p:i+1 for i,p in enumerate(pids)}
print('placas',len(pids),'poligonos',len(polys))
# ---- raster de índices (R=idx%256, G=idx//256) ----
img=Image.new('RGB',(W,H),(0,0,0));dr=ImageDraw.Draw(img)
def px(lon,lat):return ((lon+180)/360*W,(90-lat)/180*H)
for pid,ll in polys:
    i=IDX[pid];col=(i%256,i//256,255)
    lons=[a for a,b in ll]
    # desenvolver longitudes
    un=[ll[0][0]];
    for a,b in ll[1:]:
        d=a-un[-1];d-=360*round(d/360);un.append(un[-1]+d)
    if abs(un[-1]-un[0])>180:   # rodea el polo (Antártida)
        pol=-90 if np.mean([b for a,b in ll])<0 else 90
        pts=[px(u,b) for u,(a,b) in zip(un,ll)]
        pts+= [px(un[-1],pol),px(un[0],pol)]
    else:pts=[px(u,b) for u,(a,b) in zip(un,ll)]
    for off in (-W,0,W):dr.polygon([(x+off,y) for x,y in pts],fill=col)
img.save('assets/pg_id.png')
Image.open(BM).convert('RGB').save('assets/pg_bm.jpg',quality=90)
# ---- rotaciones absolutas (marco paleomagnético, placa ancla 0) cada 2 Ma ----
T=list(range(0,252,2))
Q={}
for p in pids:
    arr=[]
    for t in T:
        r=rot.get_rotation(t,p)
        q=r.get_euler_pole_and_angle();(lat,lon),ang=q[0].to_lat_lon(),q[1]
        la,lo=math.radians(lat),math.radians(lon);ax=(math.cos(la)*math.cos(lo),math.cos(la)*math.sin(lo),math.sin(la));s=math.sin(ang/2)
        arr.append([round(math.cos(ang/2),6),round(ax[0]*s,6),round(ax[1]*s,6),round(ax[2]*s,6)])
    Q[p]=arr
# ---- partición de puntos por placa (para fronteras y países) ----
part=pygplates.PlatePartitioner(static,rot)
def pidOf(lon,lat):
    f=part.partition_point(pygplates.PointOnSphere(lat,lon))
    return f.get_feature().get_reconstruction_plate_id() if f else 0
# ---- costas simplificadas para el borde neón ----
def simp(ll,step):return ll[::step]+[ll[-1]]
CO=[[pid,[[round(a,2),round(b,2)] for a,b in simp(ll,2)]] for pid,ll in polys]
# ---- fronteras y países (world-atlas 50m) ----
import topojson_lite as tj
wa=json.load(open('node_modules/world-atlas/countries-50m.json'))
bord=tj.mesh_borders(wa)
BO=[];USEDP=set(pids)
for line in bord:
    seg=[];last=None
    for lon,lat in line[::2]+[line[-1]]:
        p=pidOf(lon,lat)
        if p!=last and seg:BO.append([last,seg]);seg=[seg[-1]] if False else []
        seg.append([round(lon,2),round(lat,2)]);last=p
    if len(seg)>1:BO.append([last,seg])
NAMES={'United States of America':'us','China':'cn','Brazil':'br','Angola':'ao','India':'in','Russia':'ru','Australia':'au','Canada':'ca','Mexico':'mx','Argentina':'ar','South Africa':'za','Morocco':'ma','Nigeria':'ng','Antarctica':'aq','Madagascar':'mg'}
CT={}
for name,code in NAMES.items():
    rings=tj.country_rings(wa,name)
    out=[]
    for ring in rings:
        if len(ring)<8:continue
        st=max(1,len(ring)//300)
        r=[[round(lon,2),round(lat,2),pidOf(lon,lat)] for lon,lat in ring[::st]]
        out.append(r)
    CT[code]=out
open('scenes/pangea/pg_data.js','w').write('window.PG='+json.dumps({'T':T,'pids':pids,'Q':{str(k):v for k,v in Q.items()},'coast':CO,'bord':BO,'ct':CT},separators=(',',':'))+';')
print('ok',len(CO),len(BO))
# ---- la forma de la tierra sale del satélite; la placa, del polígono más cercano ----
from scipy import ndimage
bm=np.asarray(Image.open(BM).convert('RGB')).astype(int)
r,g,b=bm[...,0],bm[...,1],bm[...,2];L=(r+g+b)/3
water=(b>r+6)&(L<70)
land=ndimage.binary_opening(~water,iterations=1)
idm=np.asarray(Image.open('assets/pg_id.png')).copy()
has=idm[...,2]>0
_,(iy,ix)=ndimage.distance_transform_edt(~has,return_indices=True)
near=idm[iy,ix]
out=np.where(land[...,None],near,0).astype('uint8')
Image.fromarray(out).save('assets/pg_id.png')
Image.fromarray((land*255).astype('uint8')).resize((1024,512)).save(sys.argv[3] if len(sys.argv)>3 else '/dev/null','PNG') if len(sys.argv)>3 else None
print('mascara ok')
# ---- celdas de 1° por placa (para la malla) y etiquetas ancladas a su placa ----
idx=out[...,0].astype(int)+out[...,1].astype(int)*256
cyx=(np.arange(H)*180//H)[:,None]*360+(np.arange(W)*360//W)[None,:]
key=np.unique((cyx.astype(np.int64)*4096+idx)[idx>0])
CELLS={}
for kk in key:CELLS.setdefault(int(kk%4096),[]).append(int(kk//4096))
LAB={'SUDAMÉRICA':(-58,-12),'ÁFRICA':(20,5),'NORTEAMÉRICA':(-100,45),'EUROPA':(15,50),'ASIA':(95,55),'INDIA':(78,21),'AUSTRALIA':(134,-25),'ANTÁRTIDA':(40,-80),'GROENLANDIA':(-41,73),'ARABIA':(46,23),'MADAGASCAR':(46.8,-19.5),
     'BRASIL':(-48,-8),'ANGOLA':(17,-12),'EE. UU.':(-98,39),'CHINA':(104,33),'MARRUECOS':(-7,31.5),'HIMALAYA':(85,29),'NIGERIA':(8,9.5)}
LB={k:[lo,la,pidOf(lo,la)] for k,(lo,la) in LAB.items()}
s=open('scenes/pangea/pg_data.js').read()
s=s[:-1]+';PG.idx='+json.dumps({str(p):IDX[p] for p in pids})+';PG.cells='+json.dumps({str(k):v for k,v in CELLS.items()},separators=(',',':'))+';PG.lab='+json.dumps(LB,ensure_ascii=False)+';'
open('scenes/pangea/pg_data.js','w').write(s)
print('celdas',sum(len(v) for v in CELLS.values()),LB)
