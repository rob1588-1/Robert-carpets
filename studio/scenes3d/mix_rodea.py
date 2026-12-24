# EE. UU. rodea a China: ancla la voz (voces/rodea/v1..v3) a las tomas, re-cronometra los cuadros ya renderizados,
# mezcla voz + pasitos (más bajitos) y une las 3 partes. Uso (desde studio/): python3 scenes3d/mix_rodea.py NOMBRE
import json, os, sys, subprocess, numpy as np
name = sys.argv[1]; SFXV = 0.07
A = {'c1': (27, [('china',0,0),('más',0,2.6),('los',0,5.8),('que',8,8.8),('empieza',0,12.4),('sigue',0,15.6),('la',22,19.6)], [[2.75,5.4],[9.0,10.0]]),
     'c2': (26, [('más',0,0),('bombarderos',0,3.4),('en',4,7),('cuatro',0,10.4),('al',0,13.8),('submarinos',0,17.4),('pero',0,21)], [[0.2,1.6],[3.5,6.8],[10.7,12.2],[22.0,23.6]]),
     'c3': (28, [('el',0,0),('por',3,3.4),('si',0,6.8),('islas',0,10.4),('armó',0,13.6),('fabricó',0,17),('estados',0,20.4),('¿quién',0,24)], [[3.4,5.4],[17.2,19.6]])}
cfg = {}
for k, (D, anc, tr) in A.items():
    W = json.load(open(f'voces/rodea/v{k[1]}.json'))
    def ws(word, after):
        for w in W:
            if w[1] >= after and w[0].strip('¿?,.:…').lower() == word.strip('¿'): return w[1]
        raise SystemExit(f'{k} {word}')
    P = [(0.0 if i == 0 else round(max(0, ws(w, a) - .08), 3), v) for i, (w, a, v) in enumerate(anc)]
    end = round(W[-1][2] + .15, 3)
    last = D - .4 if k != 'c1' else 23.9     # parte 1: deja ver el inicio de la última toma
    m = P + [[end, last]]
    r = np.diff(np.array(m)[:, 1]) / np.diff(np.array(m)[:, 0]); print(k, 'dur', end, 'ritmos', np.round(r, 2))
    cfg[k] = {'dur': end, 'map': [list(x) for x in m], 'trace': tr}
json.dump(cfg, open('sync/rodea.json', 'w'))
dst = 'out/fr_RODEA_v'; os.makedirs(dst, exist_ok=True)
for f in os.listdir(dst): os.remove(os.path.join(dst, f))
n = 0
for k in cfg:
    c = cfg[k]; M = np.array(c['map']); src = f'out/fr_RODEA{k[1]}'; ns = len(os.listdir(src))
    for j in range(int(round(c['dur'] * 30))):
        s = min(ns - 1, int(round(np.interp(j / 30, M[:, 0], M[:, 1]) * 30)))
        os.symlink(os.path.realpath(f'{src}/{s:04d}.jpg'), f'{dst}/{n:04d}.jpg'); n += 1
# voz unida: cada parte recortada a su 'dur' (sin pausas largas entre partes)
fl = ''.join(f"[{i+1}:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{cfg[k]['dur']},asetpts=PTS-STARTPTS[v{i}];" for i, k in enumerate(cfg))
fc = fl + '[v0][v1][v2]concat=n=3:v=0:a=1[vz];' + f'[4:a]aresample=48000,aformat=channel_layouts=stereo,volume={SFXV}[s];[vz][s]amix=inputs=2:duration=first:normalize=0[a]'
subprocess.run(['python3', 'sfx.py', 'sync/rodea.json', 'c1,c2,c3', 'out/sfx_rodea.wav'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{dst}/%04d.jpg'] + sum([['-i', f'voces/rodea/v{i}.mp3'] for i in (1, 2, 3)], []) + ['-i', 'out/sfx_rodea.wav',
                '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'out/{name}.mp4'], check=True)
print('ok', f'out/{name}.mp4', n / 30)
