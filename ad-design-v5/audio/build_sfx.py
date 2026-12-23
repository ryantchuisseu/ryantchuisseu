"""Génère sfx_v5.wav : effets sonores sobres, synchronisés sur la timeline (120 BPM, temps 1 à t=0)."""
import numpy as np, wave
sr = 44100; DUR = 48.0; rng = np.random.default_rng(42)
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
def T(t):                                   # timeline 48 s : formules étirées de 20 % (22→37 devient 22→40), fin décalée de 3 s
    return t if t < 22 else (22 + (t - 22) * 1.2 if t < 37 else t + 3)
def add(sig, t0, g, pan=0.0):
    t0 = T(t0); i = int(t0 * sr); j = min(n, i + len(sig))
    if i < 0 or i >= n: return
    L[i:j] += sig[:j - i] * g * (1 - max(0, pan)); R[i:j] += sig[:j - i] * g * (1 + min(0, pan))
# ---- séquence 1 : hook ----
add(thump(1.0, 80, 40, 3.5), 0.0, .55); add(whoosh(.35, True), 0.0, .14)                 # impact visuel immédiat
add(glitch(.16), 1.5, .16); add(tick(1800), 2.0, .12); add(pop(420), 2.5, .14)           # fragmentation, « ? » qui se dessine
add(whoosh(.55, True), 2.62, .17)                                                          # travelling avant + masque circulaire
# ---- séquence 2 : problème ----
add(thump(.6, 70, 40, 5), 3.0, .3); add(whoosh(.4, False), 3.0, .12)
for k in range(10): add(tick(2000 + k * 90), 3.82 + k * .05, .10)                           # saisie de la recherche
for k in range(3): add(pop(480 + k * 90), 4.0 + k * .08, .16)                               # cartes qui sortent
add(whoosh(.5, True), 4.95, .12); add(tick(2600), 5.5, .12); add(tick(2900), 5.68, .12); add(tick(3200), 5.86, .12)
add(whoosh(.5, False), 6.0, .13, -.2); add(pop(700), 6.5, .2); add(whoosh(.45, True), 6.55, .12)
# ---- séquence 3 : solution ----
add(thump(.7, 70, 40, 5), 7.0, .32)
for k in range(11): add(tick(1700 + k * 70), 7.45 + k * .04, .08)                           # blocs qui s'assemblent
add(whoosh(.5, True), 7.9, .13); add(ding(1568, .9), 8.55, .17); add(pop(520), 8.5, .18)    # titre puis logo
for k in range(3): add(whoosh(.35, True), 9.0 + k * .14, .1, (-.4, .4, 0)[k])               # trois écrans
add(whoosh(.7, True), 10.35, .17)                                                          # travelling rapide
# ---- séquence 4 : réalisations ----
add(thump(.6, 70, 40, 5), 11.0, .3); add(tick(3000), 12.0, .16); add(pop(900), 12.0, .1)
add(whoosh(.45, True), 12.7, .16); add(thump(.5, 70, 40, 6), 13.0, .24)
for k in range(8): add(tick(1900 + k * 120), 13.02 + k * .05, .06)
add(whoosh(.4, True), 14.7, .15); add(pop(560), 15.05, .2); add(pop(760), 16.5, .2); add(ding(1760, .6), 16.55, .1)
add(whoosh(.5, True), 16.75, .17); add(thump(.5, 70, 40, 6), 17.0, .26); add(whoosh(.7, False), 18.5, .13)
# ---- séquence 5 : confiance ----
add(whoosh(.5, True), 18.8, .16); add(thump(.8, 66, 38, 4), 19.5, .3)
for k in range(4): add(tick(2200 + k * 220), 20.1 + k * .17, .13)                           # compteur 0 → 4
add(whoosh(.35, True), 20.9, .11); add(whoosh(.5, False), 21.5, .13)
# ---- séquence 6 : formules (DROP à 22 s) ----
add(riser(2.0), 20.0, .26); add(boom(2.2), 22.0, .72); add(thump(1.0, 70, 36, 3), 22.0, .5)
for k in range(4): add(pop(540 + k * 70), 23.0 + k * .375, .14)
add(whoosh(.5, True), 25.0, .14, .2); add(riser(.5), 26.5, .2); add(boom(1.4), 27.0, .55)
for k in range(5): add(pop(560 + k * 60), 28.5 + k * .375, .14)
add(whoosh(.5, True), 31.5, .13); add(thump(.8, 70, 38, 4), 32.0, .4)
for k in range(4): add(pop(520 + k * 80), 33.4 + k * .375, .14)
add(whoosh(.55, True), 35.0, .12); add(riser(1.0), 36.0, .22)
# ---- séquence 7 : CTA final (impact puissant sur le logo) ----
add(boom(2.4), 37.0, .8); add(thump(1.2, 72, 36, 3), 37.0, .55); add(ding(1568, 1.2), 37.55, .16)
add(whoosh(.4, True), 37.95, .1); add(tick(2400), 38.5, .1); add(pop(600), 39.0, .14)
add(pop(380, .2), 40.0, .24); add(whoosh(.3, True), 39.8, .1)                                # bouton WhatsApp
add(ding(1318.5, .9), 40.55, .16); add(ding(1760, 1.0), 40.68, .13)                          # validation
add(tick(2600), 41.0, .1); add(whoosh(.5, True), 43.0, .1)                                  # lumière sur le bouton
mx = max(np.max(np.abs(L)), np.max(np.abs(R))); L /= mx * 1.05; R /= mx * 1.05
with wave.open('sfx_v5.wav', 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.stack([L, R], 1) * 32767).astype('<i2').tobytes())
print('sfx_v5.wav généré')
