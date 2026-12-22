# AD Design — Publicité vidéo V5 (45 s, 1080×1920, Meta Ads)

Concept : **« Quand on cherche votre entreprise, que trouve-t-on ? »**
Problème → constat → solution AD Design → réalisations réelles → confiance → 3 formules → appel à l'action WhatsApp.

## Contenu du dossier
| Fichier | Rôle |
|---|---|
| `ad-design-v5.mp4` | **Vidéo finale actuelle** : image + musique + effets sonores + numéro WhatsApp à l'écran, **sans voix off** |
| `video_v5_silent.mp4` | Image seule (sert au mixage de la voix) |
| `planche_contact_v5.jpg` | 40 images clés de toutes les séquences |
| `fiche_enregistrement_voix.md` | Comment enregistrer la voix (13 phrases, fenêtres, rythme) |
| `rapport_validation.md` | Contrôle qualité technique et éditorial |
| `index.html`, `core.js`, `shared.js`, `scenes1-3.js` | Animation HTML/CSS/JS **déterministe** : tout l'état visuel est une fonction de `render(t)` |
| `render5.js` | Rendu image par image (Playwright, 4 processus) |
| `mix_voice.py` | Mixage final : musique + effets + voix (avec ou sans) |
| `audio/` | `build_music.py` (montage de la musique), `build_sfx.py` (effets sonores), `sfx_v5.wav` |
| `assets/` | Logo AD Design (non modifié) et captures réelles des 4 sites |

## Architecture du code
`core.js` : easings, `BackgroundAnimator` (fond vivant), `KineticText` (typographie cinétique : punch, mask, slice, split, track, vmask, expand…), `BrowserMockup`, moteur de scènes + transitions.
`shared.js` : icônes SVG, tuile de logo, `wireframe`, `bands` (cascade avec les vrais pixels des sites), `spotlight`.
`scenes1.js` : Hook · Problème · Solution. `scenes2.js` : 4 réalisations · Confiance. `scenes3.js` : 3 formules · CTA.

## Timeline
| Temps | Séquence | Transition d'entrée |
|---|---|---|
| 0–3 s | Hook « QUAND ON CHERCHE VOTRE ENTREPRISE EN LIGNE / QUE TROUVE-T-ON ? » | impact direct |
| 3–7 s | Le problème : recherche, 3 cartes (services, offres, coordonnées) | masque circulaire |
| 7–11 s | AD Design : interface qui s'assemble, titre, logo, 3 écrans | coupe sur l'action |
| 11–13 s | Cameroun 360 — site vitrine | travelling (zoom) |
| 13–15 s | Formation Claude — plateforme de formation | glissement diagonal |
| 15–17 s | Timaini Courses — projet de démonstration | balayage vertical |
| 17–19 s | Portfolio Ryan — projet personnel | rotation rapide |
| 19–22 s | Confiance (4 réalisations, **sans faux avis**) | masque circulaire |
| 22–27 s | Formule ESSENTIEL (fond clair) — **drop musical à 22 s** | masque diagonal |
| 27–32 s | Formule PRO (grille bento) | explosion de formes |
| 32–37 s | Formule SUR MESURE (modules autour d'un noyau) | masque circulaire (morphing) |
| 37–45 s | CTA : logo, slogan, prix, bouton WhatsApp | flash de lumière |

## Commandes
```bash
node render5.js frames                         # rend les 1350 images (~75 s)
ffmpeg -framerate 30 -i frames/f_%04d.jpg -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -an video_v5_silent.mp4
python3 audio/build_music.py                   # reconstruit la musique (télécharge la piste Pixabay)
python3 audio/build_sfx.py                     # reconstruit les effets sonores
python3 mix_voice.py                           # sans voix  → ad-design-v5.mp4
python3 mix_voice.py --vo-dir voix/            # avec voix  (13 fichiers 01…13)
node render5.js frames "+237XXXXXXXXX"         # re-rend avec le numéro WhatsApp réel (affiche « WHATSAPP : numéro »)
```
Après `render5.js` avec numéro : réencoder `video_v5_silent.mp4` puis relancer `mix_voice.py`.

## Musique
« Afro House x Afro Beat | Sport x Travel x Vlog (Tall girl) » — Pixabay (licence Pixabay : gratuit, usage commercial, sans attribution).
Retouchée : tempo 124 → 120 BPM, énergie dès la 1ʳᵉ seconde, creux puis **drop à 22 s** pour l'arrivée des formules.
`audio/music_v5.wav` n'est pas versionné (redistribution autonome non autorisée) : `build_music.py` le recrée.
**Écartée** : « Afro House » d'ArtIssizm, dont l'auteur indique qu'un usage commercial nécessite une licence payante.
