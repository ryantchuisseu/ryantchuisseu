#!/usr/bin/env python3
"""
AD Design V5 — mixage audio final.
  Sans voix :  python3 mix_voice.py [--music audio/music_B_elegant.wav]
  Avec voix :  python3 mix_voice.py --vo-dir MES_VOIX        (13 fichiers : 01…13, mp3/wav/m4a, dans l'ordre du script)
Entrées : video_v5_silent.mp4, audio/music_v5.wav, audio/sfx_v5.wav   Sortie : ad-design-v5-final.mp4
"""
import argparse, glob, os, re, subprocess, sys, tempfile, wave
import numpy as np
sr = 44100; DUR = 48.0; HERE = os.path.dirname(os.path.abspath(__file__))
# fenêtres de voix (début, fin) en secondes — timeline du cahier des charges
LINES = [
 (0.0, 1.5,  "Vos clients vous cherchent en ligne."), (1.5, 3.0,  "Que trouvent-ils sur vous ?"),
 (3.0, 5.0,  "Ils veulent comprendre votre activité."), (5.0, 7.0,  "Vos services, vos offres, vos coordonnées."),
 (7.0, 9.0,  "AD Design crée votre site web."), (9.0, 11.0, "Une vitrine pour votre activité."),
 (11.0, 13.3, "Découvrez quelques-uns de nos projets."), (13.3, 16.0, "Des sites adaptés à différents besoins."),
 (16.0, 19.0, "Formation, présentation, commerce en ligne."), (19.0, 22.0, "Leur confiance compte pour nous."),
 (22.1, 24.8, "Essentiel, dès cent cinquante mille francs CFA."), (24.8, 28.0, "Un site pro, adapté à votre activité, compatible mobile."),
 (28.1, 30.4, "Pro : deux cent mille francs CFA."), (30.4, 34.0, "Jusqu'à douze pages, logo, domaine et hébergement un an."),
 (34.1, 36.3, "Sur mesure, sur devis."), (36.3, 40.0, "Boutique en ligne, plateforme de formation, espace membres."),
 (40.0, 42.4, "Votre projet mérite un site professionnel."), (42.4, 45.0, "À partir de cent cinquante mille francs CFA."),
 (45.0, 48.0, "Écrivez-nous sur WhatsApp. AD Design, parlons de votre projet.")]

def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    return x.reshape(-1, w.getnchannels()), w.getframerate()
def decode(path, tempo=1.0):
    tmp = tempfile.mktemp(suffix='.wav'); af = 'highpass=f=90,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3000:t=q:w=1:g=2.5' + (f',atempo={tempo:.4f}' if abs(tempo - 1) > 1e-3 else '')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(sr), '-af', af, tmp], check=True)
    x = rd(tmp)[0][:, 0]; os.remove(tmp); return x
def trim(x, thr_db=-45, pad=.04):
    a = np.abs(x); th = 10 ** (thr_db / 20); idx = np.where(a > th)[0]
    if len(idx) == 0: return x
    return x[max(0, idx[0] - int(pad * sr)): idx[-1] + int(pad * sr)]
def band(x, lo, hi):
    X = np.fft.rfft(x, axis=0); fr = np.fft.rfftfreq(len(x), 1 / sr); k = ((fr >= lo) & (fr < hi))[:, None]; return np.fft.irfft(X * k, len(x), axis=0)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--vo-dir'); ap.add_argument('--out', default=os.path.join(HERE, 'ad-design-v5-final.mp4'))
    ap.add_argument('--music-gain', type=float, default=-10.0, help='dB, réglage fin du niveau de la musique')
    ap.add_argument('--music', default=os.path.join(HERE, 'audio/music_A_corporate.wav'), help='piste musicale de 45 s calée sur 120 BPM (A_corporate ou B_elegant)')
    ap.add_argument('--sfx-gain', type=float, default=0.3, help='niveau des effets sonores (0,45 pour une version plus posée)'); a = ap.parse_args()
    n = int(sr * DUR); mu = rd(a.music)[0][:n]; sf = rd(os.path.join(HERE, 'audio/sfx_v5.wav'))[0][:n]
    vo = np.zeros(n); wins = []
    if a.vo_dir:
        files = sorted([f for f in glob.glob(os.path.join(a.vo_dir, '*')) if re.search(r'\.(mp3|wav|m4a|aac|ogg|flac)$', f, re.I)], key=lambda f: [int(s) if s.isdigit() else s.lower() for s in re.split(r'(\d+)', os.path.basename(f))])
        nums = [re.match(r'(\d{1,2})', os.path.basename(f)) for f in files]
        if all(nums):                                           # fichiers numérotés 01…13 : on accepte un sous-ensemble (aperçu avec les phrases déjà enregistrées)
            byn = {int(m.group(1)): f for m, f in zip(nums, files)}
        elif len(files) == len(LINES): byn = {i + 1: f for i, f in enumerate(files)}
        else: sys.exit(f'ERREUR : {len(files)} fichiers non numérotés, {len(LINES)} attendus (nomme-les 01…13).')
        missing = [i for i in range(1, len(LINES) + 1) if i not in byn]
        if missing: print('⚠ phrases sans fichier (aperçu partiel) :', ', '.join(f'{i:02d}' for i in missing))
        print(f"{'#':>2} {'fenêtre':>13} {'durée voix':>10} {'démarre à':>10}  verdict"); cursor = 0.0
        for i, (s, e, txt) in [(k, LINES[k - 1]) for k in sorted(byn)]:
            f = byn[i]
            x = trim(decode(f)); d = len(x) / sr; room = e - s + .45; tempo = 1.0       # la voix n'est accélérée que si la phrase dépasse sa fenêtre de plus de 0,45 s
            if d > room: tempo = min(1.08, d / room); x = trim(decode(f, tempo)); d = len(x) / sr
            x = x * (10 ** (-17 / 20) / (np.sqrt(np.mean(x ** 2)) + 1e-9)); fd = int(.008 * sr); x[:fd] *= np.linspace(0, 1, fd); x[-fd:] *= np.linspace(1, 0, fd)
            t0 = max(s + .06, cursor); late = t0 - (s + .06); i0 = int(t0 * sr); vo[i0:i0 + len(x)] += x[:n - i0]; cursor = t0 + d + .06   # une phrase trop longue repousse la suivante (rattrapage au premier silence)
            ok = 'OK' if late < .08 and d <= e - t0 + .01 else (f'en retard de {late:.2f}s sur le plan (acceptable < 0,5 s)' if late < .5 else f'TROP EN RETARD ({late:.2f}s) → raccourcis ou redis plus vite')
            print(f"{i:>2} {s:5.1f}-{e:4.1f}s {d:8.2f}s {t0:9.2f}s  {ok}{'  (accélérée ×%.2f)' % tempo if tempo > 1 else ''}  « {txt} »")
            wins.append((t0 - .12, t0 + d + .25))
        tmpv = tempfile.mktemp(suffix='.wav')
        with wave.open(tmpv, 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(vo, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmpv, '-af', 'acompressor=threshold=-24dB:ratio=3.5:attack=5:release=90', tmpv + '.c.wav'], check=True)
        vo = rd(tmpv + '.c.wav')[0][:n, 0]; vo = np.pad(vo, (0, n - len(vo)))
        if os.environ.get('KEEP_VO'): os.replace(tmpv + '.c.wav', os.environ['KEEP_VO'])
        else: os.remove(tmpv + '.c.wav')
        os.remove(tmpv)
    # ducking de la musique par bandes (médiums fortement, basses/aigus légèrement) pendant la voix
    t = np.arange(n) / sr; w_ = np.zeros(n); merged = []
    for s, e in wins:
        if merged and s - merged[-1][1] < .8: merged[-1][1] = e
        else: merged.append([s, e])
    for s, e in merged:
        r = np.clip((t - s) / .15, 0, 1); f = np.clip((e - t) / .4, 0, 1); x = np.minimum(r, f); w_ = np.maximum(w_, x * x * (3 - 2 * x))
    g = lambda db: 1 - (1 - 10 ** (-db / 20)) * w_
    low, mid, high = band(mu, 0, 300), band(mu, 300, 4000), band(mu, 4000, 30000)
    env = np.clip((DUR - t) / 1.5, 0, 1) * np.clip(t / .01, 0, 1) * 10 ** (a.music_gain / 20)
    mu2 = (low * g(9)[:, None] + mid * g(27)[:, None] + high * g(15)[:, None]) * env[:, None]
    sl, sm, sh = band(sf, 0, 300), band(sf, 300, 4000), band(sf, 4000, 30000); sf = sl + sm * g(20)[:, None] + sh * g(12)[:, None]      # les effets s'effacent aussi sous la voix
    mix = mu2 + sf * a.sfx_gain + np.stack([vo, vo], 1) * 1.0
    raw = tempfile.mktemp(suffix='.wav')
    with wave.open(raw, 'w') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(mix * 0.5, -1, 1) * 32767).astype('<i2').tobytes())      # marge avant normalisation
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(HERE, 'video_v5_silent.mp4'), '-i', raw, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-af', 'loudnorm=I=-15:TP=-3:LRA=9,aresample=44100,alimiter=limit=0.7:level=disabled', '-c:a', 'aac', '-b:a', '320k', '-t', str(DUR), '-movflags', '+faststart', a.out], check=True)
    if os.environ.get('KEEP_RAW'): os.replace(raw, os.environ['KEEP_RAW'])
    else: os.remove(raw)
    print('→', a.out)
main()
