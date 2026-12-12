# Jour 1 — Migration legacy → entrepôt : « Les chiffres ne tombent pas juste »

## Contexte (inspiré d'offres réelles, déc. 2026)
• Offre **Mindex – Data Engineer (Informatica → Snowflake)** : *« comparer les sorties avec le legacy et résoudre les écarts »*
• Offre **GeorgiaTEK – SQL Data Analyst** : *« data quality, troubleshooting, ETL monitoring »*
• Offre **HumanIT – Senior Data Analyst** : *« profiler les données, identifier les incohérences entre systèmes »*

## Scénario
**Mboa Retail** (e-commerce, Douala) a migré ses commandes de l'ancien système (`legacy_*`) vers le nouvel entrepôt (`dwh_*`).
Le DAF vous écrit : *« Le CA du nouvel entrepôt ne correspond pas à l'ancien système. Je ne signe pas le go-live tant que vous ne m'avez pas expliqué l'écart. »*

## Données : `lab.db` (SQLite)
| Table | Rôle |
|---|---|
| `legacy_customers`, `legacy_orders` | Source de vérité (ancien système) |
| `dwh_customers`, `dwh_orders` | Résultat de la migration (à auditer) |
| `ref_status` | Correspondance statut legacy → code entrepôt |

Régénérer : `python3 generate_db.py`

## Mission (par étapes, on avance ensemble)
**Étape 1 — Profilage (15 min)** : nombre de lignes, plage de dates, valeurs distinctes de `status`/`channel`, NULL par colonne, sur legacy ET dwh.
**Étape 2 — Réconciliation globale (15 min)** : compare nb de commandes et CA total (legacy vs dwh). Quel est l'écart en XAF ?
**Étape 3 — Chasse aux écarts (45 min)** : trouve et **quantifie chaque cause** (lignes manquantes, doublons, montants, dates, statuts, clients orphelins, formats texte…).
**Étape 4 — Correction (30 min)** : écris une requête (ou script Python) qui produit une table `dwh_orders_clean` réconciliée.
**Étape 5 — Livrable (15 min)** : 5 lignes pour le DAF : écart expliqué, causes chiffrées, recommandation go/no-go.

## Règles
• Outils : Python 3 + `sqlite3` (ou DBeaver / DB Browser for SQLite).
• Pas de solution cherchée en ligne : écris, bloque, puis **envoie-moi ta requête ou ton blocage**.
• Je ne donne pas la liste des défauts : c'est le métier.

## Compétences travaillées
`JOIN` / `LEFT JOIN … IS NULL` · `GROUP BY … HAVING` · doublons · réconciliation · data quality · rédaction pour non-techniques
