# AD Design — documents (style « Fiche client »)

Même identité visuelle que la *Fiche client – Projet de site web* : Bricolage Grotesque + DM Sans, couverture sombre à cercles, sections numérotées sur une ligne verticale, cartes arrondies.

## Proposition commerciale / grille tarifaire (6 pages A4)
```bash
node build.js --client "Association X" --ref "AD-2026-014" --date "5 janvier 2027"
```
Produit `AD-Design_Proposition-commerciale_<ref>.pdf`. Sans argument : un modèle à renseigner.

Contenu : 01 formules (Essentiel dès 150 000 · Pro 200 000 · Sur mesure sur devis) · 02 prix · 03 maintenance · 04 community management · 05 packs annuels · 06 à la carte · 07 engagement · 08 modalités · 09 bon pour accord.

Les tarifs sont dans `build.js` (tableaux `rows` / `price`) : les modifier à un seul endroit.
Maintenance, community management et services à la carte reprennent les montants du devis SA-2026-07 (juillet 2026).
