# Rapport de validation technique — V5

| # | Contrôle | Résultat |
|---|---|---|
| 1 | Durée 45 s | ✅ `ffprobe` : 45,000 s |
| 2 | 1350 images | ✅ 1350 images, 30 fps, 1080×1920, H.264 yuv420p, AAC |
| 3 | Textes et orthographe | ✅ relus à l'écran (planche de contact) ; « Domaine et hébergement pendant 1 an », « Accompagnement », « Jusqu'à 12 pages sur mesure » conformes au cahier des charges |
| 4 | Prix | ✅ Essentiel **dès 150 000 FCFA** · Pro **200 000 FCFA** · Sur Mesure **sur devis** |
| 5 | Mentions | ✅ « Timaini Courses — projet de démonstration » · « Portfolio Ryan — projet personnel » · Cameroun 360 : site vitrine · Formation Claude : plateforme de formation |
| 6 | Synchronisation de la voix | ⚠️ **non vérifiable : aucune voix fournie**. Outil testé avec 13 voix factices : placement, rattrapage, ducking OK. Les phrases 01–02 (fenêtres de 1,5 s) sont les plus serrées |
| 7 | Mixage | ✅ sans voix −15,2 LUFS, crête vraie −2,9 dBTP · avec voix (test) −14,9 LUFS, −1,7 dBTP · musique mesurée ≈ 9 à 15 dB sous la voix dans la bande de parole (300–4000 Hz) |
| 8 | Lisibilité mobile | ✅ contenu clé dans la zone sûre (≈ y 230–1450 sur 1920) ; plus petit texte : 28 px (pastilles « Formule x/3 ») |
| 9 | Aucune scène immobile | ✅ analyse du mouvement (écart d'images toutes les 0,2 s, médiane 6,4) ; deux creux de 0,3 s détectés puis corrigés ; seul le CTA final reste volontairement stable (fond, bouton et lumière animés) |
| 10 | Formules différenciées | ✅ clair + lignes qui entrent (Essentiel) · grille bento (Pro) · modules autour d'un noyau en 3D (Sur Mesure) |
| 11 | CTA jusqu'à la dernière image | ✅ bouton visible jusqu'à 45,0 s |
| 12 | Logo non déformé | ✅ fichier d'origine, échelle uniforme, jamais étiré |

## Écarts et points ouverts
- **Numéro WhatsApp** : intégré à l'écran final, « WHATSAPP : +237 6 42 06 63 59 » (numéro fourni par le fondateur ; indicatif +237 ajouté pour le Cameroun). Rendu : `node render5.js frames "+237 6 42 06 63 59"`.
- **Avis client** : aucun fourni → séquence « Confiance » avec la seule phrase générique et le compteur « 4 réalisations ».
- **Voix off** : à enregistrer par le fondateur (voir `fiche_enregistrement_voix.md`).
- **Droits musicaux** : licence Pixabay vérifiée ; publier d'abord en privé avant promotion.

## Révision V5b
- **Lisibilité** : phrase d'accroche formée dès 0,8 s et tenue jusqu'à 1,6 s ; « QUE TROUVE-T-ON ? » formée à 2,45 s ; étiquettes du plan 2 visibles de ≈ 2,5 à 3,5 s ; titre « AD DESIGN » formé 1,4 s → 1,95 s ; phrase « UNE VITRINE POUR VOTRE ACTIVITÉ » tenue ≈ 0,8 s ; phrase de confiance tenue ≈ 1 s.
- **Musique** : 2 variantes plus posées (A corporate −15,2 LUFS / −1,3 dBTP ; B élégante −15,5 LUFS / −3,7 dBTP), effets ×0,45.
