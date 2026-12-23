"""Génère sfx_v5.wav : effets sonores sobres, synchronisés sur la timeline (120 BPM, temps 1 à t=0)."""
import numpy as np, wave
import json, os
TL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'timeline.json')))
sr = 44100; DUR = float(int(TL['end'] + 1)); rng = np.random.default_rng(42)
n = int(sr * DUR); L = np.zeros(n); R = np.zeros(n)
def lp(x, k):
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[k:] - c[:-k]) / k; return np.concatenate([np.zeros(k - 1), y])
def noise(l): return rng.standard_normal(int(sr * l))
def whoosh(l=.6, rise=True, k1=8, k2=150):
    x = noise(l); y = lp(x, k1) - lp(x, k2); t = np.linspace(0, 1, len(y))
    env = np.sin(np.pi * t) ** 2 * ((.35 + .65 * t) if rise else (1 - .65 * t)); return y / np.max(np.abs(y)) * env
def thump(l=.9, f0=72, f1=38, dec=4.5):
    t = np.arange(int(sr * l)) / sr; f = f0 * np.exp(-t * 7) + f1; return np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * dec)
def boom(l=1.8):
    t = np.arange(int(sr * l)) / sr; f = 80 * np.exp(-t * 3) + 34; b = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 2.2)
    x = noise(l); n1 = (lp(x, 6) - lp(x, 60)) * np.exp(-t * 4) * .6; return b + n1
def tick(f=2300, l=.045):
    t = np.arange(int(sr * l)) / sr; return np.sin(2 * np.pi * f * t) * np.exp(-t * 90)
def pop(f=520, l=.14):
    t = np.arange(int(sr * l)) / sr; ff = f * (1 + 1.4 * np.exp(-t * 45)); return np.sin(2 * np.pi * np.cumsum(ff) / sr) * np.exp(-t * 26)
def ding(f=1318.5, l=1.1):
    t = np.arange(int(sr * l)) / sr; return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.005 * t) + .15 * np.sin(2 * np.pi * f * 3.98 * t)) * np.exp(-t * 3.6)
def riser(l):
    x = noise(l); y = (x - lp(x, 5)) ; t = np.linspace(0, 1, len(y)); return y / np.max(np.abs(y)) * t ** 2.4
def glitch(l=.16):
    x = noise(l); y = np.round(x * 2) / 2; t = np.linspace(0, 1, len(y)); return y * np.exp(-t * 6) * (np.sin(t * 90) > 0)
t = TL['t']; S = [0] + TL['S']; END = TL['end']
def add(sig, t0, g, pan=0.0):
    i = int(t0 * sr); j = min(n, i + len(sig))
    if i < 0 or i >= n: return
    L[i:j] += sig[:j - i] * g * (1 - max(0, pan)); R[i:j] += sig[:j - i] * g * (1 + min(0, pan))
def nxt(k): return t[k]
# ---- hook : « Votre projet mérite un site professionnel. »
h = t['hook']
add(thump(1.0, 80, 40, 3.5), h, .55); add(whoosh(.35, True), h, .14)
add(glitch(.16), h + .72, .16); add(tick(1800), h + .74, .12); add(pop(420), h + 1.12, .16); add(thump(.5, 70, 40, 6), h + 1.5, .22)
add(tick(2600), h + 1.55, .1); add(ding(1568, .8), h + 2.0, .1); add(whoosh(.5, True), t['probleme'] - .45, .17)
# ---- problème
p = t['probleme']; r2 = S[2] - p; r3 = S[3] - p; ln = t['solution'] - p
add(thump(.6, 70, 40, 5), p, .3); add(whoosh(.4, False), p, .12)
for k in range(9): add(tick(2000 + k * 90), p + r2 + 1.15 + k * .1, .10)
for k in range(3): add(pop(480 + k * 90), p + r2 + 1.7 + k * .1, .16)
add(whoosh(.5, True), p + r3 - .2, .12)
for k, o in enumerate((-.1, .95, 1.6)): add(tick(2600 + k * 300), p + r3 + o, .12)
add(whoosh(.5, False), p + ln - .95, .13, -.2); add(pop(700), p + ln - .35, .2); add(whoosh(.45, True), p + ln - .3, .12)
# ---- solution
q = t['solution']; r4 = S[4] - q
add(thump(.7, 70, 40, 5), q, .32)
for k in range(11): add(tick(1700 + k * 70), q + .05 + k * .04, .08)
add(whoosh(.5, True), q + .2, .13); add(ding(1568, .9), q + 1.2, .17); add(pop(520), q + 1.2, .18)
for k in range(3): add(whoosh(.35, True), q + 1.95 + k * .14, .1, (-.4, .4, 0)[k])
add(whoosh(.7, True), q + 2.5, .15)
# ---- réalisations (4 scènes) + confiance
for k_, id_ in enumerate(('siteA', 'siteD', 'siteB', 'siteC')):
    a = t[id_]; add(thump(.6, 70, 40, 5), a, .26); add(whoosh(.45, True), a - .05, .14); add(tick(3000), a + .75, .12); add(pop(560 + k_ * 90), a + .5, .16)
    for k in range(6): add(tick(1900 + k * 120), a + .1 + k * .05, .05)
c = t['confiance']; e = t['essentiel']
add(whoosh(.5, True), c - .1, .16); add(thump(.8, 66, 38, 4), c + .55, .26)
for k in range(4): add(tick(2200 + k * 220), c + .6 + k * .13, .13)
add(riser(c + (e - c) - c + 0.0 if False else min(2.2, e - c + .4)), e - min(2.2, e - c + .4), .26)
# ---- formules : DROP à l'arrivée d'Essentiel
add(boom(2.2), e, .72); add(thump(1.0, 70, 36, 3), e, .5)
for k, o in enumerate((-.1, .9, 2.5, 2.9)): add(pop(540 + k * 70), e + (S[9] - e) + o, .14)
add(whoosh(.5, True), e + (S[9] - e) + 3.1, .14, .2); pr = t['pro']
add(riser(.6), pr - .6, .22); add(boom(1.4), pr, .55); add(thump(.8, 70, 38, 4), pr, .35)
for k, o in enumerate((0, 1.43, 1.9, 2.77, 3.17, 3.52)): add(pop(560 + k * 60), pr + (S[11] - pr) + o, .14)
sm = t['surmesure']
add(whoosh(.55, True), sm - .5, .12); add(riser(.7), sm - .7, .2); add(thump(.8, 70, 38, 4), sm, .4)
add(pop(520), sm + 1.1, .16); add(ding(1318, .8), sm + 1.9, .12)
for k, o in enumerate((.3, .8, 2.2, 2.8)): add(pop(520 + k * 80), sm + (S[13] - sm) + o, .14)
add(whoosh(.55, True), t['cta'] - .8, .12); add(riser(.9), t['cta'] - .9, .22)
# ---- CTA : impact sur le logo, bouton WhatsApp, validation
a = t['cta']
add(boom(2.4), a, .8); add(thump(1.2, 72, 36, 3), a, .55); add(ding(1568, 1.2), a + .55, .16)
add(whoosh(.4, True), a + .95, .1); add(tick(2400), a + 1.5, .1); add(pop(600), a + 2.0, .14)
add(pop(380, .2), a + 3.0, .24); add(whoosh(.3, True), a + 2.8, .1)
add(ding(1318.5, .9), a + 3.55, .16); add(ding(1760, 1.0), a + 3.68, .13)
add(tick(2600), a + 4.0, .1); add(whoosh(.5, True), a + 6.0, .1)
mx = max(np.max(np.abs(L)), np.max(np.abs(R))); L /= mx * 1.05; R /= mx * 1.05
with wave.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx_v5.wav'), 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.stack([L, R], 1) * 32767).astype('<i2').tobytes())
print('sfx_v5.wav généré,', DUR, 's')
