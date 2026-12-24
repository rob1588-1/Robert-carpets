# Montaje CRINK (16:9, sin audio). Uso desde studio/: python3 scenes/crink/montaje.py NOMBRE
import subprocess,sys,os,json
from concurrent.futures import ThreadPoolExecutor
CH=sys.argv[1] if len(sys.argv)>1 else 'intro';NAME=sys.argv[2] if len(sys.argv)>2 else 'CRINK_'+CH+'_mudo'
O='scenes/crink/ovl/';TMP='out/seg_crink';os.makedirs(TMP,exist_ok=True)
# (tipo, fuente, inicio, duracion, rotulos, opciones)
SHS={'intro':[
 ('map','real/crink/m3d/m0.mp4',0,3.0,[],{}),
 ('clip','real/crink/d01_tiananmen_aerea.mp4',2,2.2,[],{'flash':1}),
 ('clip','real/crink/p03_xi_putin_kim_caminan.mp4',0,3.6,['st_nombres'],{}),
 ('clip','real/crink/p06_entran_por_la_puerta.mp4',0,3.2,[],{}),
 ('map','real/crink/m3d/m1.mp4',0,2.8,[],{'flash':1}),
 ('clip','real/crink/fz_z01_pezeshkian_putin_china2025.mp4',0,3.2,['lt_presi','cr'],{'nodrift':1}),
 ('clip','real/crink/d08_camiones_misiles_FK.mp4',1,2.0,['lt_desfile'],{'flash':1}),
 ('clip','real/crink/s06_rampa_cargada.mp4',0,1.3,[],{}),
 ('clip','real/crink/d11_columna_vehiculos.mp4',0,1.4,[],{}),
 ('map','real/crink/m3d/m2.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/d21_xi_limusina.mp4',.5,2.2,['st_mensaje'],{}),
 ('map','real/crink/m3d/m3.mp4',0,5.0,[],{'flash':1}),
 ('map','real/crink/m3d/m4.mp4',0,2.6,[],{}),
 ('map','real/crink/m3d/m5.mp4',0,3.0,[],{'flash':1}),
 ('clip','real/crink/d06_tropas_marchan.mp4',.5,2.6,['st_5m'],{}),
 ('map','real/crink/m3d/m6.mp4',0,3.0,[],{'flash':1}),
 ('clip','real/crink/s01_shahed_despega_arriba.mp4',0,3.0,['lt_iran'],{}),
 ('map','real/crink/m3d/m7.mp4',0,2.8,[],{}),
 ('clip','real/crink/fz_k01_jamenei_putin.mp4',0,3.0,['lt_jamenei','cr'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/m8.mp4',0,4.6,[],{'flash':1}),
 ('map','real/crink/m3d/m9.mp4',0,3.0,[],{}),
],
'c1':[
 ('map','real/crink/m3d/c1_0.mp4',0,3.0,[],{}),
 ('clip','real/crink/r05_tanque_avanza.mp4',.5,3.0,['lt_ucr'],{'flash':1}),
 ('map','real/crink/m3d/c1_1.mp4',0,4.4,[],{'flash':1}),
 ('clip','real/crink/r09_tanque_dispara_torreta.mp4',0,1.8,[],{}),
 ('map','real/crink/m3d/c1_2.mp4',0,3.8,[],{'flash':1}),
 ('map','real/crink/m3d/c1_3.mp4',0,3.8,[],{}),
 ('map','real/crink/m3d/c1_4.mp4',0,3.2,[],{'flash':1}),
 ('clip','real/crink/fz_f01_kim_dispara.mp4',0,2.8,['lt_kim'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c1_5.mp4',0,3.6,[],{}),
 ('map','real/crink/m3d/c1_6.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/fz_f02_kim_proyectiles.mp4',0,3.2,[],{'nodrift':1}),
 ('clip','real/crink/kr_kim_vostochny.mp4',0,3.4,['cr'],{'nodrift':1}),
 ('map','real/crink/m3d/c1_7.mp4',0,3.6,[],{'flash':1}),
 ('map','real/crink/m3d/c1_8.mp4',0,3.6,[],{}),
 ('clip','real/crink/d23_xi_discurso.mp4',0,2.4,['lt_xi'],{'flash':1}),
 ('map','real/crink/m3d/c1_9.mp4',0,3.6,[],{}),
 ('map','real/crink/m3d/c1_10.mp4',0,3.0,[],{'flash':1}),
 ('map','real/crink/m3d/c1_11.mp4',0,3.0,[],{}),
 ('clip','real/crink/d15_avion_cisterna_cazas.mp4',0,2.4,['st_rival'],{'flash':1}),
 ('map','real/crink/m3d/c1_12.mp4',0,4.4,[],{}),
 ('clip','real/crink/fz_f06_putin_kim_brindis.mp4',0,3.2,['st_necesita'],{'nodrift':1,'flash':1}),
],
'intro_v1':[
 ('clip','real/crink/p03_xi_putin_kim_caminan.mp4',0,3.6,['lt_pekin'],{}),
 ('clip','real/crink/p06_entran_por_la_puerta.mp4',0,3.5,['st_juntos'],{}),
 ('clip','real/crink/p01_grupo_lideres.mp4',0,1.0,[],{}),
 ('clip','real/crink/p02_lideres_alfombra.mp4',1,3,[],{}),
 ('clip','real/crink/d01_tiananmen_aerea.mp4',2,2.5,[],{'flash':1}),
 ('clip','real/crink/d08_camiones_misiles_FK.mp4',1,3,['lt_desfile'],{}),
 ('clip','real/crink/d07_lanzadores_arriba.mp4',0,1.4,[],{}),
 ('clip','real/crink/d02_tropas_diagonal.mp4',1,2.5,[],{}),
 ('clip','real/crink/d21_xi_limusina.mp4',.5,3,['st_mensaje'],{}),
 ('map','out/CR_c0.mp4',0,14,[],{'flash':1}),
 ('clip','real/crink/i01_iran_misil_lanzamiento.mp4',2.2,4.2,['lt_iran'],{'flash':1}),
 ('clip','real/crink/s05_explosion_cielo.mp4',0,2.2,[],{}),
 ('clip','real/crink/p08_xi_saluda.mp4',0,3.6,['st_q'],{}),
],
'c2_v1':[
 ('map','real/crink/m3d/c2_0.mp4',0,3.2,[],{}),
 ('clip','real/crink/s02_shahed_sale_rampa.mp4',0,2.2,['lt_shahed'],{'flash':1}),
 ('map','real/crink/m3d/c2_1.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/s13_lanza_vista_amplia.mp4',0,1.8,['st_cientos'],{}),
 ('clip','real/crink/s03_shahed_impacto_edificio.mp4',0,1.6,[],{}),
 ('map','real/crink/m3d/c2_2.mp4',0,3.2,[],{'flash':1}),
 ('clip','real/crink/s06_rampa_cargada.mp4',0,1.6,[],{}),
 ('clip','real/crink/fz_f04_fabrica_lanzacohetes.mp4',0,2.4,['lt_fabrica'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c2_3.mp4',0,3.6,[],{}),
 ('clip','real/crink/r11_tanque_dispara_lejos.mp4',0,1.8,[],{}),
 ('map','real/crink/m3d/c2_4.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/fz_f07_soldados_nk_plaza_roja.mp4',0,3.0,['lt_plaza'],{'nodrift':1}),
 ('map','real/crink/m3d/c2_5.mp4',0,3.0,[],{'flash':1}),
 ('map','real/crink/m3d/c2_6.mp4',0,3.6,[],{'flash':1}),
 ('map','real/crink/m3d/c2_7.mp4',0,3.2,[],{}),
 ('clip','real/crink/r02_drones_cielo.mp4',0,1.8,[],{}),
 ('map','real/crink/m3d/c2_8.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/fz_f05_putin_kim_banderas.mp4',0,2.6,['st_ycorea'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c2_9.mp4',0,3.6,[],{}),
 ('map','real/crink/m3d/c2_10.mp4',0,4.0,[],{'flash':1}),
],
'c3':[
 ('map','real/crink/m3d/c3_0.mp4',0,3.0,[],{}),
 ('clip','real/sar_cam5.mp4',4,2.4,['lt_sarmat','crm'],{'flash':1}),
 ('map','real/crink/m3d/c3_1.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/yars_silo.mp4',1.5,1.8,['crm'],{}),
 ('map','real/crink/m3d/c3_2.mp4',0,3.4,[],{'flash':1}),
 ('clip','real/crink/d07_lanzadores_arriba.mp4',0,2.2,['lt_cnmis'],{}),
 ('map','real/crink/m3d/c3_3.mp4',0,2.4,[],{'flash':1}),
 ('clip','real/kn_desfile2.mp4',0,2.0,['lt_kn08'],{}),
 ('map','real/crink/m3d/c3_4.mp4',0,2.4,[],{'flash':1}),
 ('map','real/crink/m3d/c3_5.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/d02_tropas_diagonal.mp4',0,2.4,['lt_cnejer'],{'flash':1}),
 ('map','real/crink/m3d/c3_6.mp4',0,3.6,[],{}),
 ('map','real/crink/m3d/c3_7.mp4',0,3.4,[],{'flash':1}),
 ('clip','real/crink/r04_tanque_bosque.mp4',0,1.8,[],{}),
 ('map','real/crink/m3d/c3_8.mp4',0,3.4,[],{'flash':1}),
 ('map','real/crink/m3d/c3_9.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/fz_f09_portaaviones_fujian.mp4',0,2.6,['lt_fujian'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c3_10.mp4',0,3.6,[],{}),
 ('clip','real/sub_escolta.mp4',2,2.4,['lt_subru','crm'],{'flash':1}),
 ('clip','real/bulava_noche.mp4',3,3.0,['crm'],{}),
 ('clip','real/crink/kr_submarino_desfile.mp4',0,3.4,['cr'],{'nodrift':1}),
 ('map','real/crink/m3d/c3_11.mp4',0,3.4,[],{'flash':1}),
 ('map','real/crink/m3d/c3_12.mp4',0,4.0,[],{'flash':1}),
],
'c4':[
 ('map','real/crink/m3d/c4_0.mp4',0,3.4,[],{}),
 ('map','real/crink/m3d/c4_1.mp4',0,3.4,[],{'flash':1}),
 ('map','real/crink/m3d/c4_2.mp4',0,3.4,[],{'flash':1}),
 ('clip','real/crink/r03_control_dron.mp4',0,3.2,[],{}),
 ('map','real/crink/m3d/c4_3.mp4',0,3.2,[],{'flash':1}),
 ('map','real/crink/m3d/c4_4.mp4',0,3.4,[],{}),
 ('map','real/crink/m3d/c4_5.mp4',0,3.2,[],{'flash':1}),
 ('clip','real/crink/fz_f03_kim_lanzacohetes.mp4',0,3.4,['lt_kim2'],{'nodrift':1}),
 ('map','real/crink/m3d/c4_6.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/b1_corea.mp4',40,2.4,['lt_b1'],{'flash':1}),
 ('map','real/crink/m3d/c4_7.mp4',0,3.8,[],{'flash':1}),
 ('clip','real/crink/fz_f08_portaaviones_liaoning.mp4',0,2.4,['lt_portaav'],{'nodrift':1}),
 ('map','real/crink/m3d/c4_8.mp4',0,2.8,[],{'flash':1}),
 ('clip','real/b2_vuelo.mp4',7,2.0,[],{}),
 ('clip','real/crink/g4_cuatro_frentes.mp4',0,4.4,[],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c4_10.mp4',0,3.0,[],{'flash':1}),
 ('map','real/crink/m3d/c4_11.mp4',0,2.6,['a_tw'],{'flash':1}),
 ('clip','real/crink/r11_tanque_dispara_lejos.mp4',0,3.2,['a_eu'],{}),
 ('map','real/crink/m3d/c4_13.mp4',0,1.6,[],{'flash':1}),
 ('clip','real/crink/s13_lanza_vista_amplia.mp4',0,3.0,['a_ho'],{}),
 ('map','real/crink/m3d/c4_14.mp4',0,3.2,['a_ko'],{'flash':1}),
],
'c5':[
 ('map','real/crink/m3d/c5_0.mp4',0,2.8,[],{}),
 ('clip','real/b2_vision.mp4',2,1.8,[],{'flash':1}),
 ('clip','real/b2_rampa.mp4',2,2.0,['lt_b2'],{}),
 ('map','real/crink/m3d/c5_1.mp4',0,3.6,[],{'flash':1}),
 ('clip','real/crink/s05_explosion_cielo.mp4',0,1.6,[],{}),
 ('clip','real/crink/j01_jamenei_memorial.mp4',0,3.4,['lt_jamenei_m','cr'],{'nodrift':1,'flash':1}),
 ('clip','real/crink/i01_iran_misil_lanzamiento.mp4',0,2.0,['lt_misir'],{'flash':1}),
 ('map','real/crink/m3d/c5_2.mp4',0,3.6,[],{'flash':1}),
 ('map','real/crink/m3d/c5_3.mp4',0,2.4,[],{'flash':1}),
 ('map','real/crink/m3d/c5_4.mp4',0,3.2,[],{'flash':1}),
 ('map','real/crink/m3d/c5_5.mp4',0,3.0,[],{'flash':1}),
 ('clip','real/crink/fz_z03_putin_pezeshkian_caminan.mp4',0,2.6,['st_moscu','cr'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c5_6.mp4',0,4.2,[],{'flash':1}),
 ('clip','real/crink/p08_xi_saluda.mp4',0,2.4,['st_pekin'],{'flash':1}),
 ('map','real/crink/m3d/c5_7.mp4',0,3.6,[],{'flash':1}),
 ('map','real/crink/m3d/c5_8.mp4',0,4.2,[],{'flash':1}),
 ('map','real/crink/m3d/c5_9.mp4',0,2.4,[],{'flash':1}),
 ('map','real/crink/m3d/c5_10.mp4',0,3.6,[],{'flash':1}),
 ('map','real/crink/m3d/c5_11.mp4',0,3.4,[],{'flash':1}),
 ('map','real/crink/m3d/c5_12.mp4',0,3.6,[],{'flash':1}),
 ('map','real/crink/m3d/c5_13.mp4',0,3.2,[],{'flash':1}),
],
'c6':[
 ('map','real/crink/m3d/c6_0.mp4',0,2.6,[],{}),
 ('clip','real/crink/p02_lideres_alfombra.mp4',1,3.4,[],{}),
 ('map','real/crink/m3d/c6_1.mp4',0,3.4,[],{'flash':1}),
 ('map','real/crink/m3d/c6_2.mp4',0,2.4,[],{'flash':1}),
 ('map','real/crink/m3d/c6_3.mp4',0,3.8,[],{'flash':1}),
 ('clip','real/crink/kr_putin_kim_tratado_2024.mp4',0,3.6,['lt_tratado','cr'],{'nodrift':1}),
 ('map','real/crink/m3d/c6_4.mp4',0,2.8,[],{'flash':1}),
 ('map','real/crink/m3d/c6_5.mp4',0,2.8,[],{'flash':1}),
 ('clip','real/crink/r08_tripulacion_tanque.mp4',0,1.8,[],{}),
 ('map','real/crink/m3d/c6_6.mp4',0,4.4,[],{'flash':1}),
 ('map','real/crink/m3d/c6_7.mp4',0,4.2,[],{'flash':1}),
 ('map','real/crink/m3d/c6_8.mp4',0,4.0,[],{'flash':1}),
 ('clip','real/crink/d19_multitud_banderas.mp4',0,3.4,[],{}),
 ('map','real/crink/m3d/c6_9.mp4',0,4.2,[],{'flash':1}),
 ('map','real/crink/m3d/c6_10.mp4',0,3.8,[],{'flash':1}),
 ('clip','real/crink/d14_aviones_gris.mp4',1,3.4,[],{}),
 ('map','real/crink/m3d/c6_11.mp4',0,4.0,[],{'flash':1}),
 ('map','real/crink/m3d/c6_12.mp4',0,3.6,[],{'flash':1}),
],
'c2':[
 ('clip','real/crink/r13_canon_torreta.mp4',0,2.0,[],{}),
 ('map','real/crink/m3d/c2b_0.mp4',0,3.0,[],{'zin':1}),
 ('clip','real/crink/r10_interior_tanque.mp4',0,1.8,['st_armas'],{'blk':1}),
 ('clip','real/crink/sh3d_shahed.mp4',.6,6.6,[],{'nodrift':1,'flash':1}),
 ('clip','real/crink/s12_rampas_desierto.mp4',0,1.6,[],{}),
 ('clip','real/crink/s14_lanza_desde_arriba.mp4',0,1.6,[],{}),
 ('map','real/crink/m3d/c2b_9.mp4',0,3.0,[],{'zin':1}),
 ('clip','real/crink/sat_alabuga.mp4',0,4.2,[],{'nodrift':1,'blk':1}),
 ('clip','real/crink/fz_f04_fabrica_lanzacohetes.mp4',0,2.4,['lt_fabrica'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c2b_1.mp4',0,4.0,[],{'blk':1}),
 ('clip','real/crink/sat_khasan.mp4',0,4.0,[],{'nodrift':1,'zin':1}),
 ('clip','real/crink/fz_f07_soldados_nk_plaza_roja.mp4',0,2.6,['lt_plaza'],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c2b_2.mp4',0,3.4,[],{'zin':1}),
 ('map','real/crink/m3d/c2b_3.mp4',0,2.8,[],{}),
 ('map','real/crink/m3d/c2b_4.mp4',0,4.0,[],{'blk':1}),
 ('map','real/crink/m3d/c2b_5.mp4',0,3.6,[],{}),
 ('clip','real/isk_lanza.mp4',2,1.8,['crm'],{'flash':1}),
 ('map','real/crink/m3d/c2b_6.mp4',0,3.4,[],{'blk':1}),
 ('map','real/crink/m3d/c2b_7.mp4',0,3.8,[],{'zin':1}),
 ('clip','real/crink/fz_f05_putin_kim_banderas.mp4',0,2.2,[],{'nodrift':1,'flash':1}),
 ('map','real/crink/m3d/c2b_8.mp4',0,4.0,[],{'zin':1}),
],
'c1_v1':[
 ('clip','real/crink/r05_tanque_avanza.mp4',.5,3.2,['lt_ucr'],{}),
 ('map','out/CR_c1.mp4',0,10.1,[],{'flash':1}),
 ('clip','real/crink/r09_tanque_dispara_torreta.mp4',0,2.9,[],{}),
 ('map','out/CR_c1.mp4',10.3,6.9,[],{'flash':1}),
 ('clip','real/crink/fz_f01_kim_dispara.mp4',0,3,['lt_kim'],{'nodrift':1}),
 ('map','out/CR_c1.mp4',17.3,7,[],{'flash':1}),
 ('map','out/CR_c1.mp4',24.3,9.3,[],{}),
 ('clip','real/crink/d06_tropas_marchan.mp4',.5,2.6,[],{}),
 ('map','out/CR_c1.mp4',33.4,5.6,[],{'flash':1}),
]}
SH=SHS[CH]
ENC=['-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30','-an']
def seg(i):
 kind,src,st,d,ovs,op=SH[i];out=f'{TMP}/{i:02d}.mp4'
 cmd=['ffmpeg','-v','error','-y','-ss',str(st),'-t',str(d),'-i',src]
 for o in ovs:cmd+=['-loop','1','-t',str(d),'-framerate','30','-i',O+o+'.png']
 f=[]
 if kind=='map' or op.get('nodrift'):f.append('[0]fps=30,scale=1920:1080,setsar=1[v0]')
 elif op.get('frame'):
  f.append('[0]fps=30,scale=1920:1080,setsar=1,split[a][b];[a]boxblur=24:2,eq=brightness=-0.12:saturation=.8[bg];[b]scale=1400:788,pad=1416:804:8:8:white[fg];[bg][fg]overlay=252:118[v0]')
 else:
  dr=1 if i%2 else -1;f.append(f"[0]fps=30,scale=2016:1134,setsar=1,crop=1920:1080:x='48+{dr}*44*(2*t/{d}-1)':y='27'[v0]")
 cur='v0'
 for j,o in enumerate(ovs):
  k=j+1
  if o=='title':f.append(f'[{k}]format=rgba,fade=in:st=1.1:d=.7:alpha=1[o{k}]');x='0'
  elif o.startswith('a_'):f.append(f'[{k}]format=rgba,fade=in:st=0:d=.15:alpha=1[o{k}]');x='0'
  elif o.startswith('cr'):f.append(f'[{k}]format=rgba,fade=in:st=.3:d=.4:alpha=1,fade=out:st={d-.4}:d=.3:alpha=1[o{k}]');x='0'
  elif o.startswith('lt'):f.append(f'[{k}]format=rgba,fade=in:st=.45:d=.25:alpha=1,fade=out:st={d-.55}:d=.4:alpha=1[o{k}]');x="'if(lt(t,.45),-500,-500*pow(max(0,1-(t-.45)/.5),3))'"
  else:f.append(f'[{k}]format=rgba,fade=in:st=.6:d=.2:alpha=1,fade=out:st={d-.5}:d=.35:alpha=1[o{k}]');x="'if(lt(t,.6),300,300*pow(max(0,1-(t-.6)/.35),3))'"
  f.append(f'[{cur}][o{k}]overlay=x={x}:y=0:shortest=1[w{k}]');cur=f'w{k}'
 post=[]
 if op.get('flash'):post.append('fade=in:st=0:d=.22:color=white')
 if op.get('blk'):post.append('fade=in:st=0:d=.18:color=black')
 if op.get('zin'):post.append("scale=w='2*trunc(960*(1+0.2*max(0,1-t/0.35)))':h='2*trunc(540*(1+0.2*max(0,1-t/0.35)))':eval=frame,crop=1920:1080,setsar=1")
 if i==0:post.append('fade=in:st=0:d=.5')
 if i==len(SH)-1:pass
 f.append(f'[{cur}]'+(','.join(post) if post else 'null')+f',trim=duration={d}[out]')
 import re
 fc=re.sub(r'(st|d)=\.(\d)',r'\1=0.\2',';'.join(f))
 subprocess.run(cmd+['-filter_complex',fc,'-map','[out]']+ENC+[out],check=True)
 return out
with ThreadPoolExecutor(4) as ex:outs=list(ex.map(seg,range(len(SH))))
open(f'{TMP}/list.txt','w').write(''.join(f"file '{os.path.basename(o)}'\n" for o in outs))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{TMP}/list.txt','-c','copy','-movflags','+faststart',f'out/{NAME}.mp4'],check=True)
t=0;marks=[]
for s in SH:marks.append((round(t,2),s[1].split('/')[-1]));t+=s[3]
json.dump(marks,open(f'{TMP}/marcas.json','w'));print('FIN',NAME,round(t,2),'s')
