# Lector mínimo de TopoJSON (world-atlas): arcos, fronteras entre países y anillos de un país.
def arcs(t):
    sc,tr=t['transform']['scale'],t['transform']['translate'];out=[]
    for a in t['arcs']:
        x=y=0;pts=[]
        for dx,dy in a:x+=dx;y+=dy;pts.append((x*sc[0]+tr[0],y*sc[1]+tr[1]))
        out.append(pts)
    return out
def _arc(A,i):return A[i] if i>=0 else A[~i][::-1]
def _ring(A,idx):
    r=[]
    for i in idx:
        p=_arc(A,i);r+= p if not r else p[1:]
    return r
def _geoms(t):return t['objects']['countries']['geometries']
def mesh_borders(t):
    A=arcs(t);use={}
    for gi,g in enumerate(_geoms(t)):
        polys=g['arcs'] if g['type']=='MultiPolygon' else ([g['arcs']] if g['type']=='Polygon' else [])
        for poly in polys:
            for ring in poly:
                for i in ring:use.setdefault(i if i>=0 else ~i,set()).add(gi)
    return [A[i] for i,s in use.items() if len(s)>1]
def country_rings(t,name):
    A=arcs(t);out=[]
    for g in _geoms(t):
        if g.get('properties',{}).get('name')!=name:continue
        polys=g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]
        for poly in polys:out.append(_ring(A,poly[0]))
    return out
