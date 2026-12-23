#!/usr/bin/env python3
"""
Deux alternatives plus posées à la musique afro-house (jugée « trop dansante ») — toutes deux calées sur 120 BPM (un temps = 0,5 s) :
  A  « corporate »  : Sonican — Afrobeat Corporate · Lifestyle Drive (136 BPM ralenti à 120 BPM). Pas de drop : la montée est un filtre qui se ferme puis s'ouvre à 22 s.
  B  « élégant »    : BerryDeep — Fashion Beauty Abstract (120 BPM natif). Sa montée naturelle tombe à 22 s (arrivée des formules).
Licence Pixabay (gratuit, usage commercial). Les pistes sources ne sont pas versionnées : le script les télécharge avec curl.
"""
import os, subprocess, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sr = 44100
SRCS = {
 'A': ("https://cdn.pixabay.com/download/audio/2026/07/14/audio_772029efde.mp3?filename=sonican-afrobeat-corporate-lifestyle-drive-567117.mp3", 136.0),
 'B': ("https://cdn.pixabay.com/download/audio/2026/12/10/audio_fb3a0714bc.mp3?filename=berrydeep-fashion-beauty-abstract-649784.mp3", 120.0)}
def fetch(k):
    p = os.path.join(HERE, f'source_{k}.mp3')
    if not os.path.exists(p): subprocess.run(['curl', '-sS', '-L', '-m', '120', '-o', p, SRCS[k][0]], check=True)
    return p
def rd(p):
    w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float).reshape(-1, w.getnchannels()) / 32768
def decode(p, factor=1.0, ch=2):
    t = os.path.join(HERE, '_tmp.wav'); af = [] if abs(factor - 1) < 1e-6 else ['-af', f'atempo={factor:.7f}']
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, *af, '-ac', str(ch), '-ar', str(sr), t], check=True); x = rd(t); os.remove(t); return x
def grid_phase(x, bpm):                                   # instant du premier temps (modulo un temps) mesuré sur 20-100 s
    m = x.mean(1); hop = 128; win = np.hanning(1024); n = (len(m) - 1024) // hop
    fr = np.stack([m[i * hop:i * hop + 1024] * win for i in range(n)]); mag = np.abs(np.fft.rfft(fr, axis=1))
    low = np.log1p(mag[:, :12] * 30).sum(1); allb = np.log1p(mag * 20).sum(1)
    fl = np.maximum(0, np.diff(low)) + .5 * np.maximum(0, np.diff(allb)); fl = (fl - fl.mean()) / (fl.std() + 1e-9); fps = sr / hop
    P = 60 / bpm * fps; a = int(20 * fps); best = (-1, 0)
    for off in np.arange(0, P, .25):
        idx = (a + off + np.arange(0, 80 * fps, P)).astype(int); idx = idx[idx < len(fl)]; s = fl[idx].sum()
        if s > best[0]: best = (s, (a + off) / fps)
    return best[1] % (60 / bpm)
def write(name, y):
    y = y / max(1.0, np.abs(y).max() * 1.02)
    with wave.open(os.path.join(HERE, name), 'w') as o: o.setnchannels(2); o.setsampwidth(2); o.setframerate(sr); o.writeframes((y * 32767).astype('<i2').tobytes())
    print(name, len(y) / sr, 's')
def lowpass(y, fc):
    X = np.fft.rfft(y, axis=0); fr = np.fft.rfftfreq(len(y), 1 / sr); g = 1 / (1 + (fr / fc) ** 6); return np.fft.irfft(X * g[:, None], len(y), axis=0)
import json
TL = json.load(open(os.path.join(HERE, '..', 'timeline.json'))); LIFT = TL['t']['essentiel']; N = int(TL['end'] + 1) * sr
# ---------- A : corporate, 136 → 120 BPM, filtre qui se ferme puis s'ouvre à 22 s ----------
src = fetch('A'); orig = decode(src); phi = grid_phase(orig, SRCS['A'][1]); f = 120 / SRCS['A'][1]
st = decode(src, f); s0 = phi / f + 8.0                                  # un temps à t=0, après 16 temps d'introduction
y = st[int(s0 * sr): int(s0 * sr) + N].copy(); t = np.arange(len(y)) / sr; lp = lowpass(y, 650)
w = np.clip((t - (LIFT - 2.4)) / 2.1, 0, 1) ** 1.5; w[t >= LIFT] = 0       # le filtre se ferme sur les 2,4 s qui précèdent la montée…
dip = np.where((t >= LIFT - .3) & (t < LIFT), .35, 1.0)                      # …court silence relatif…
y = (lp * w[:, None] + y * (1 - w[:, None])) * dip[:, None]                  # …puis ouverture franche à l'arrivée des formules
y[:int(.01 * sr)] *= np.linspace(0, 1, int(.01 * sr))[:, None]; write('music_A_corporate.wav', y)
# ---------- B : élégant, 120 BPM natif, montée naturelle de 40 s → 22 s ----------
src = fetch('B'); x = decode(src); phi = grid_phase(x, 120.0); m = x.mean(1); h = int(.02 * sr)
r = np.array([20 * np.log10(np.sqrt(np.mean(m[i * h:(i + 1) * h] ** 2)) + 1e-9) for i in range(len(m) // h)])
lo, hi = int(38.5 / .02), int(41.5 / .02); jump = np.array([r[i:i + 10].mean() - r[i - 10:i].mean() for i in range(lo, hi)]); D = (lo + int(np.argmax(jump))) * .02
D = phi + round((D - phi) / 2.0) * 2.0                                       # calé sur la grille des mesures (2 s)
print('montée détectée et calée à', round(D, 3), 's'); s0 = D - LIFT
y = x[int(s0 * sr): int(s0 * sr) + N].copy(); y[:int(.01 * sr)] *= np.linspace(0, 1, int(.01 * sr))[:, None]; write('music_B_elegant.wav', y)
