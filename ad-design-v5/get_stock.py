#!/usr/bin/env python3
"""
Version B (avec vidéos d'ambiance) : télécharge cinq clips verticaux libres de droits (licence Pexels : usage commercial, sans attribution)
et en extrait les images dans stock/<nom>/f_0001.jpg… (dossier non versionné : les médias Pexels ne doivent pas être redistribués seuls).
Écrit aussi stock_manifest.js (nombre d'images par clip). Usage : python3 get_stock.py [dossier_cache_des_clips]
"""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CACHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'stock', '_clips')
os.makedirs(CACHE, exist_ok=True)
# nom : (identifiant Pexels, début dans le clip en s, durée à extraire en s) — uniquement des personnes noires / africaines
CLIPS = {'hook': (13801276, .3, 3.6), 'probleme': (8992783, 0, 7.3), 'solution': (8688096, .5, 5.8), 'surmesure': (13736516, 1.0, 6.9), 'cta': (6612205, .5, 8.4)}
def fetch(pid):
    p = os.path.join(CACHE, f'clip_{pid}.mp4')
    if os.path.exists(p) and os.path.getsize(p) > 0: return p
    for r in ('hd_1080_1920', 'hd_720_1280'):
        for f in (24, 25, 30):
            u = f'https://videos.pexels.com/video-files/{pid}/{pid}-{r}_{f}fps.mp4'
            if subprocess.run(['curl', '-s', '-o', '/dev/null', '-m', '15', '-I', '-f', u]).returncode == 0:
                subprocess.run(['curl', '-s', '-L', '-m', '180', '-o', p, u], check=True); return p
    sys.exit(f'clip {pid} introuvable')
man = {}
for name, (pid, ss, dur) in CLIPS.items():
    out = os.path.join(HERE, 'stock', name); os.makedirs(out, exist_ok=True)
    for f in os.listdir(out): os.remove(os.path.join(out, f))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-t', str(dur), '-i', fetch(pid), '-vf', 'fps=30,scale=720:1280:flags=lanczos', '-q:v', '4', os.path.join(out, 'f_%04d.jpg')], check=True)
    man[name] = {'n': len(os.listdir(out)), 'pexels': pid}; print(name, man[name])
open(os.path.join(HERE, 'stock_manifest.js'), 'w').write('window.STK = ' + json.dumps(man) + ';\n')
