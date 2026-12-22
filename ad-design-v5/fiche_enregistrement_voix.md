# Fiche d'enregistrement de la voix off — AD Design V5

## Comment enregistrer
- **13 fichiers séparés**, un par phrase, nommés `01`, `02` … `13` (mp3 ou wav), **dans l'ordre du tableau**.
- Phrase dite **d'un seul souffle, sans silence** avant ni après (l'outil coupe les silences).
- **Rythme : environ 3 mots par seconde**, ton énergique et chaleureux, comme une pub (pas comme un livre audio). Ne ralentis pas la fin des phrases.
- Micro près de la bouche, pièce calme, pas de musique derrière. Ne mets **aucun effet** (l'outil gère le niveau et la compression).
- **Ne dis rien d'autre** que le texte : pas d'ajout, pas de reformulation.

## Les 13 phrases (texte exact) et leur fenêtre dans la vidéo
| # | Fenêtre | Phrase à dire | Mots | Durée visée |
|---|---|---|---|---|
| 01 | 0,0 – 1,5 s | Vos clients vous cherchent en ligne. | 6 | ≈ 1,8 s (la plus serrée) |
| 02 | 1,5 – 3,0 s | Que trouvent-ils sur vous ? | 5 | ≈ 1,6 s |
| 03 | 3,0 – 5,0 s | Ils veulent comprendre votre activité. | 5 | ≈ 1,9 s |
| 04 | 5,0 – 7,0 s | Vos services, vos offres, vos coordonnées. | 6 | ≈ 2,0 s |
| 05 | 7,0 – 9,0 s | AD Design crée votre site web. | 6 | ≈ 1,9 s |
| 06 | 9,0 – 11,0 s | Une vitrine pour votre activité. | 5 | ≈ 1,8 s |
| 07 | 11,0 – 14,0 s | Découvrez quelques-uns de nos projets. | 5 | ≈ 2,2 s |
| 08 | 14,0 – 16,0 s | Des sites adaptés à différents besoins. | 6 | ≈ 2,0 s |
| 09 | 16,0 – 19,0 s | Formation, présentation, commerce en ligne. | 5 | ≈ 2,2 s |
| 10 | 19,0 – 22,0 s | Leur confiance compte pour nous. | 5 | ≈ 2,0 s |
| — | 22,0 – 37,0 s | *(aucune voix : les 3 formules passent en musique et en texte)* | | |
| 11 | 37,0 – 40,0 s | Votre projet mérite un site professionnel. | 6 | ≈ 2,4 s |
| 12 | 40,0 – 42,0 s | Écrivez-nous sur WhatsApp. | 4 | ≈ 1,7 s |
| 13 | 42,0 – 45,0 s | AD Design. Parlons de votre projet. | 6 | ≈ 2,4 s |

**Prononciation de « AD Design »** : dis-le comme dans la marque (« A D Design »). Réécoute-toi avant d'envoyer.

## Après l'enregistrement
Les 13 fichiers sont donnés à Claude, qui lance `python3 mix_voice.py --vo-dir <dossier>`. L'outil :
1. coupe les silences, égalise le niveau, comprime légèrement ;
2. accélère au maximum de ×1,12 une phrase trop longue pour sa fenêtre ;
3. repousse la phrase suivante si besoin (rattrapage au premier silence) ;
4. baisse la musique (surtout les médiums) pendant la voix ;
5. affiche un **rapport phrase par phrase** : si une phrase est « TROP EN RETARD », on la raccourcit ou on la redit plus vite.
