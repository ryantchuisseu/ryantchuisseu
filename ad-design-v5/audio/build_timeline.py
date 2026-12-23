#!/usr/bin/env python3
"""
Découpe une prise ElevenLabs unique (phrases lues à la suite, éventuellement précédées de numéros lus à voix haute
« Zéro un… Quinze ») en 15 fichiers voix_el/NN.wav propres, puis calcule la chronologie de la vidéo (timeline.json + timeline.js)
à partir de la durée réelle de chaque phrase.   Usage : python3 audio/build_timeline.py prise.mp3
"""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sr = 44100
OUT = os.path.join(ROOT, 'voix_el'); os.makedirs(OUT, exist_ok=True)
TEXTS = ["Votre projet mérite un site professionnel.", "Vos clients vous cherchent en ligne. Que trouvent-ils sur vous ?", "Vos services, vos offres, vos coordonnées.",
 "AD Design crée votre site web. Une vitrine pour votre activité.", "Découvrez quelques-uns de nos projets.", "Des sites adaptés à différents besoins : formation, présentation, commerce en ligne.",
 "Leur confiance compte pour nous.", "Essentiel, dès cent cinquante mille francs CFA.", "Un site pro, adapté à votre activité, compatible mobile.", "Pro : deux cent mille francs CFA.",
 "Jusqu'à douze pages, logo, domaine et hébergement un an.", "Sur mesure, sur devis.", "Boutique en ligne, plateforme de formation, espace membres.",
 "À partir de cent cinquante mille francs CFA.", "Écrivez-nous sur WhatsApp. AD Design, parlons de votre projet."]
GAP = {2: .30, 3: .25, 4: .65, 5: .35, 6: .25, 7: .40, 8: .50, 9: .25, 10: .60, 11: .25, 12: .60, 13: .25, 14: .50, 15: .30}   # silence avant chaque phrase (s)
NUM = {'zéro', 'zero'}; UNITS = {'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'}
SINGLE = {'dix', 'onze', 'douze', 'thirteen', 'treize', 'quatorze', 'quinze', 'fourteen', 'fifteen'}
TEMPO = float(os.environ.get('TEMPO', '1.05'))
norm = lambda w: w.lower().strip(' ,.;:!?-')
src = sys.argv[1]; WORK = tempfile.mkdtemp(); tmp = os.path.join(WORK, 'full.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', str(sr), tmp], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-ar', '16000', os.path.join(WORK, '16k.wav')], check=True)
def rd(p):
    w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768
x = rd(tmp); a16 = rd(os.path.join(WORK, '16k.wav'))
segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(a16, language='fr', word_timestamps=True,
    initial_prompt="AD Design. Votre projet mérite un site professionnel. Essentiel, dès cent cinquante mille francs CFA. Pro, deux cent mille francs CFA. Sur mesure, sur devis. WhatsApp.")
ws = [(w.start, w.end, w.word.strip()) for s in segs for w in s.words]
lines, cur, skip, markers = [], None, False, []
prev_e = 0.0
for s, e, t in ws:
    n = norm(t); gap_before = s - prev_e; prev_e = e
    if n in NUM: markers.append(s); cur = []; lines.append(cur); skip = True; continue
    if skip and n in UNITS: skip = False; continue
    if n in SINGLE and gap_before >= .3 and t.endswith(('.', ',')): markers.append(s); cur = []; lines.append(cur); skip = False; continue
    skip = False
    if cur is None: cur = []; lines.append(cur); markers.append(0.0)
    cur.append((s, e, t))
lines = [l for l in lines if l]
if len(lines) != 15: sys.exit(f'ERREUR : {len(lines)} phrases détectées au lieu de 15 : {[" ".join(w[2] for w in l) for l in lines]}')
dur = []; total = len(x) / sr
for i, l in enumerate(lines):
    t0 = l[0][0] - .06; t1 = l[-1][1] + .13
    prev_end = lines[i - 1][-1][1] if i else 0.0; nxt = lines[i + 1][0][0] if i + 1 < len(lines) else total
    nxt_marker = min([m for m in markers if m > l[-1][1]] or [total])
    t0 = max(t0, prev_end + .05) if i else max(0, t0); t1 = min(t1, nxt_marker - .05, total)
    seg = x[int(t0 * sr):int(t1 * sr)].copy(); f = int(.012 * sr); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    raw = os.path.join(WORK, f'raw{i + 1:02d}.wav')
    with wave.open(raw, 'w') as o: o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(seg, -1, 1) * 32767).astype('<i2').tobytes())
    fin = os.path.join(OUT, f'{i + 1:02d}.wav')                                   # voix un peu plus dynamique (hauteur conservée) : TEMPO=1.0 pour la désactiver
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'atempo={TEMPO}', fin], check=True); os.remove(raw)
    w_ = wave.open(fin); d_ = w_.getnframes() / w_.getframerate()
    dur.append(d_); print(f'{i + 1:02d}  {d_:5.2f}s  « {" ".join(w[2] for w in l)} »')
# chronologie : début de chaque phrase, puis début de chaque scène (calé sur la voix)
S, E = [], []; c = .12
for i, d in enumerate(dur, 1):
    c += GAP.get(i, 0); S.append(round(c, 3)); E.append(round(c + d, 3)); c += d
end = round(E[-1] + .55, 3)
L = lambda n: S[n - 1]
t = {'hook': 0.0, 'probleme': L(2) - .15, 'solution': L(4) - .15, 'siteA': L(5) - .15}
span = (L(7) - .35) - t['siteA']; k = span / 4
t['siteD'] = t['siteA'] + k; t['siteB'] = t['siteA'] + 2 * k; t['siteC'] = t['siteA'] + 3 * k
t.update({'confiance': L(7) - .35, 'essentiel': L(8) - .2, 'pro': L(10) - .25, 'surmesure': L(12) - .25, 'cta': L(14) - .2})
t = {k_: round(v, 3) for k_, v in t.items()}
tl = {'S': S, 'E': E, 't': t, 'end': end, 'texts': TEXTS}
json.dump(tl, open(os.path.join(ROOT, 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(ROOT, 'timeline.js'), 'w').write('window.TL = ' + json.dumps({'L': [0] + S, 'LE': [0] + E, 't': t, 'end': end}) + ';\n')
print('durée vidéo', end, 's  | scènes', t)
