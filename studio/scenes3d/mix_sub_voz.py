# Une el Short del submarino (out/fr_SUB_all, 64 s visuales) con la voz: re-cronometra y mezcla voz + pasitos.
# Uso (desde studio/): python3 scenes3d/mix_sub_voz.py NOMBRE
import json, os, sys, subprocess, numpy as np
name = sys.argv[1]
c = json.load(open('sync/submarino.json'))['c1']
M = np.array(c['map']); vo, vi = M[:, 0], M[:, 1]
src = 'out/fr_SUB_all'; dst = 'out/fr_SUB_v'
os.makedirs(dst, exist_ok=True)
for f in os.listdir(dst): os.remove(os.path.join(dst, f))
nsrc = len(os.listdir(src)); n = int(c['dur'] * 30)
for k in range(n):
    s = min(nsrc - 1, int(round(np.interp(k / 30, vo, vi) * 30)))
    os.symlink(os.path.realpath(f'{src}/{s:04d}.jpg'), f'{dst}/{k:04d}.jpg')
subprocess.run(['python3', 'sfx.py', 'sync/submarino.json', 'c1', 'out/sfx_sub.wav'], check=True)
fc = (f"[1:a]apad,atrim=0:{c['dur']},asetpts=PTS-STARTPTS[v];[2:a]volume=0.10[s];[v][s]amix=inputs=2:duration=first:normalize=0,"
      "aresample=48000,aformat=channel_layouts=stereo[a]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{dst}/%04d.jpg',
                '-i', 'voces/submarino/v1.mp3', '-i', 'out/sfx_sub.wav',
                '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                '-crf', '17', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', f'out/{name}.mp4'], check=True)
print('ok', f'out/{name}.mp4', n / 30)
