# Ancla la voz v2 a las tomas (letras 3D y subtítulos originales del tramo 19–56) y mete pausas cortas
# donde el video original tendría que ir demasiado rápido. Escribe voces/submarino/v2p.wav y sync/submarino.json.
import json, subprocess, numpy as np
W = json.load(open('voces/submarino/v2.json'))
def ws(word, after=0):
    for w in W:
        if w[1] >= after and w[0].strip('¿?,.:').lower() == word.strip('¿'): return w[1]
    raise SystemExit(word)
A = [('¿sabías',0,0),('escondido',0,1.8),('que',2.2,3.4),('sin',0,5.2),('es',5,6.6),('mide',0,7.8),('más',8.5,9.2),('y',10.5,10.8),
     ('dentro',0,12.6),('meses',0,14.2),('navega',0,15.4),('donde',18,16.6),('desde',20,19.02),
     ('pueden',0,19.73),('según',0,22.87),('y',25,24.87),('que',27,28.0),('el',29,30.73),('no',31.5,34.37),('vienen',33.5,37.33),
     ('por',34.5,39.27),('y',36,41.13),('sus',38,44.23),('y',40,47.0),('en',41.5,49.3),('pero',0,51.3),('un',44,54.03),
     ('rusia',46,56),('y',48,57.8),('y',49.9,59.2),('¿crees',0,61.2)]
P = [(ws(w, a) if w != '¿sabías' else 0.0, v) for w, a, v in A]
# pausas: en el tramo del video original, hasta 0.4 s en cada cambio de subtítulo
pause = {}
for (v0, s0), (v1, s1) in zip(P, P[1:]):
    if 19 <= s0 < 56 and (s1 - s0) / (v1 - v0) > 1.3:
        pause[v1] = round(min(.4, (s1 - s0) / 1.3 - (v1 - v0)), 3)
end = W[-1][2] + .15
shift = lambda t: t + sum(p for k, p in pause.items() if k <= t + 1e-6)
# audio con silencios insertados justo antes de cada palabra ancla
subprocess.run(['ffmpeg','-v','error','-y','-i','voces/submarino/v2.mp3','-ar','48000','-ac','2','/tmp/claude-0/s/725034975639/scratchpad/v2.wav'],check=True)
import wave
r = wave.open('/tmp/claude-0/s/725034975639/scratchpad/v2.wav'); sr = r.getframerate()
x = np.frombuffer(r.readframes(r.getnframes()), '<i2').reshape(-1, 2)
out = []; last = 0
for k in sorted(pause):
    i = int((k - .06) * sr); out += [x[last:i], np.zeros((int(pause[k] * sr), 2), '<i2')]; last = i
out.append(x[last:]); y = np.concatenate(out)
w = wave.open('voces/submarino/v2p.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(y.tobytes()); w.close()
dur = round(shift(end), 3)
m = [[0, 0]] + [[round(max(0, shift(v) - .08), 3), s] for v, s in P[1:]] + [[dur, 64.0]]
json.dump({'c1': {'dur': dur, 'voz': 'voces/submarino/v2p.wav', 'map': m, 'trace': [[20.0, 27.5]], 'words': [[w[0], round(shift(w[1]), 3)] for w in W]}}, open('sync/submarino.json', 'w'))
r = np.diff(np.array(m)[:, 1]) / np.diff(np.array(m)[:, 0])
print('pausas', len(pause), round(sum(pause.values()), 2), 's  dur', dur); print(np.round(r, 2))
