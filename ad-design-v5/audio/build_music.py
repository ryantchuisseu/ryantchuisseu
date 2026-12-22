#!/usr/bin/env python3
"""
Reconstruit audio/music_v5.wav à partir de la piste Pixabay « Afro House x Afro Beat | Sport x Travel x Vlog (Tall girl) »
https://pixabay.com/music/afrobeat-afro-house-x-afro-beat-sport-x-travel-x-vlog-tall-girl-525176/  (licence Pixabay : gratuit, usage commercial)
Montage : tempo 124 → 120 BPM (les temps tombent toutes les 0,5 s), puis
  0 → 18 s  : section à pleine énergie (juste après le drop d'origine)
  18 → 45 s : montée + creux + DROP exactement à 22 s (arrivée des 3 formules), puis énergie constante jusqu'au final.
La piste source n'est PAS versionnée (redistribution autonome non autorisée) : le script la télécharge.
"""
import os, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sr = 44100
URL = "https://cdn.pixabay.com/download/audio/2026/04/27/audio_54f5b03da6.mp3?filename=47643651-afro-house-x-afro-beat-sport-x-travel-x-vlog-tall-girl-525176.mp3"
SRC = os.path.join(HERE, 'source_pixabay.mp3'); STR = os.path.join(HERE, 'source_120bpm.wav')
DROP = 48.4027                  # instant du drop dans la piste d'origine (calé sur la grille de temps)
FACT = 120 / 124.0              # tempo 124 BPM mesuré → 120 BPM
if not os.path.exists(SRC): subprocess.run(['curl', '-sS', '-L', '-m', '120', '-o', SRC, URL], check=True)      # curl : le CDN refuse le user-agent par défaut de Python
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-af', f'atempo={FACT:.7f}', '-ac', '2', '-ar', str(sr), STR], check=True)
w = wave.open(STR); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float).reshape(-1, 2) / 32768
D = DROP / FACT
A = x[int((D + 8.0) * sr):int((D + 26.0) * sr)]
B = x[int((D - 4.0) * sr):int((D + 23.0) * sr)]
cf = int(.030 * sr); t = np.linspace(0, np.pi / 2, cf)[:, None]
headB = x[int((D - 4.0) * sr) - cf:int((D - 4.0) * sr)]
A2 = A.copy(); A2[-cf:] = A[-cf:] * np.cos(t) + headB * np.sin(t)          # fondu enchaîné équi-puissance de 30 ms, sur le temps
out = np.concatenate([A2, B]); out[:int(.01 * sr)] *= np.linspace(0, 1, int(.01 * sr))[:, None]
with wave.open(os.path.join(HERE, 'music_v5.wav'), 'w') as o:
    o.setnchannels(2); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes())
print('music_v5.wav :', len(out) / sr, 's')
