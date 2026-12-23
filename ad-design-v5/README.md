# AD Design — Publicité vidéo V5 (48 s, 1080×1920, Meta Ads)

Concept : **« Quand on cherche votre entreprise, que trouve-t-on ? »**
Problème → constat → solution AD Design → réalisations réelles → confiance → 3 formules → appel à l'action WhatsApp.

## Contenu du dossier
| Fichier | Rôle |
|---|---|
| `ad-design-v5-final.mp4` | **Vidéo finale actuelle (48 s)** : image + voix off (19 phrases) + musique A + effets sonores + numéro WhatsApp |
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
| 22–28 s | Formule ESSENTIEL (fond clair) — **drop musical à 22 s** | masque diagonal |
| 28–34 s | Formule PRO (grille bento) | explosion de formes |
| 34–40 s | Formule SUR MESURE (modules autour d'un noyau) | masque circulaire (morphing) |
| 40–48 s | CTA : logo, slogan, prix, bouton WhatsApp | flash de lumière |

## Commandes
```bash
node render5.js frames                         # rend les 1440 images (~80 s)
ffmpeg -framerate 30 -i frames/f_%04d.jpg -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -an video_v5_silent.mp4
python3 audio/build_music.py                   # reconstruit la musique (télécharge la piste Pixabay)
python3 audio/build_sfx.py                     # reconstruit les effets sonores
python3 mix_voice.py                           # sans voix  → ad-design-v5-final.mp4 (voix absente)
python3 mix_voice.py --vo-dir voix/            # avec voix  (13 fichiers 01…13)
node render5.js frames "+237XXXXXXXXX"         # re-rend avec le numéro WhatsApp réel (affiche « WHATSAPP : numéro »)
```
Après `render5.js` avec numéro : réencoder `video_v5_silent.mp4` puis relancer `mix_voice.py`.

## Musique (révision V5b : moins « dansante »)
Deux versions plus posées, **même image, même montage, même durée** — à toi de choisir :
| Version | Piste (Pixabay, licence gratuite usage commercial) | Caractère |
|---|---|---|
| `ad-design-v5b-A_corporate.mp4` | Sonican — *Afrobeat Corporate · Lifestyle Drive*, ralentie de 136 à 120 BPM | chaleureuse, rythme afro discret, énergie constante ; la « montée » de 22 s est un filtre qui se ferme puis s'ouvre |
| `ad-design-v5b-B_elegant.mp4` | BerryDeep — *Fashion Beauty Abstract*, 120 BPM natif | électro lisse et élégante ; sa montée naturelle tombe pile à 22 s (arrivée des formules) |
Effets sonores adoucis (×0,45). Les fichiers audio ne sont pas versionnés : `python3 audio/build_music_variants.py` les recrée (télécharge les pistes).
Remplacée : *Afro House x Afro Beat (Tall girl)* (jugée trop dansante). Écartée : « Afro House » d'ArtIssizm (usage commercial sous licence payante, selon l'auteur).

## Révision V5b — lisibilité
Plusieurs textes passaient trop vite (phrase d'accroche, étiquettes « vos services / offres / coordonnées », titre « AD DESIGN », phrase « une vitrine pour votre activité »). Ils sont maintenant **entièrement formés et immobiles ≈ 0,8 à 1 s** avant de sortir ; les entrées sont un peu plus lentes là où le texte porte le message.

## Mixage final (avec ta voix)
```bash
python3 mix_voice.py --vo-dir voix/                                        # musique A par défaut
python3 mix_voice.py --vo-dir voix/ --music audio/music_B_elegant.wav --out ad-design-v5-final.mp4
```

## Révision 48 s
Les 3 formules passent de 5 s à 6 s chacune (animations ralenties de 20 %, plus lisibles) et la fin dure 8 s, pour que la voix du fondateur tienne dans chaque plan. Musique et effets recalés (`audio/build_music_variants.py`, `audio/build_sfx.py`).

## Révision ElevenLabs — 2 versions (≈ 50 s, voix synthétique, ouverture « Votre projet mérite un site professionnel. »)
| Fichier | Contenu |
|---|---|
| `ad-design-v5-A-motion-design.mp4` | Version A : motion design pur (captures réelles des 4 sites) |
| `ad-design-v5-B-avec-videos.mp4` | Version B : idem + 5 vidéos d'ambiance verticales de personnes noires / africaines (Pexels, licence libre usage commercial) derrière 5 scènes |

Chaîne de fabrication (tout est recalé automatiquement sur la voix) :
```bash
python3 audio/build_timeline.py PRISE_ELEVENLABS.mp3   # découpe 15 phrases (coupe les numéros lus), calcule timeline.json/js
python3 audio/build_sfx.py && python3 audio/build_music_variants.py
node render5.js frames "+237 6 42 06 63 59" && ffmpeg … video_motion_silent.mp4       # version A
python3 get_stock.py && STOCK=1 node render5.js frames_b "+237 6 42 06 63 59" && ffmpeg … video_stock_silent.mp4   # version B
python3 mix_voice.py --video video_motion_silent.mp4 --out ad-design-v5-A-motion-design.mp4
python3 mix_voice.py --video video_stock_silent.mp4  --out ad-design-v5-B-avec-videos.mp4
```
Clips Pexels utilisés (non versionnés, téléchargés par `get_stock.py`) : 13801276 (hook), 8992783 (problème), 8688096 (solution), 13736516 (sur mesure), 6612205 (CTA).
