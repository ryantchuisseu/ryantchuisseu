"""Jour 1 - génère lab.db (SQLite) : migration legacy -> entrepôt, avec défauts cachés.
Usage: python3 generate_db.py   (seed fixe => mêmes données pour tout le monde)
"""
import sqlite3, random, os
from datetime import datetime, timedelta

random.seed(42)
DB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "lab.db")
if os.path.exists(DB):
    os.remove(DB)
con = sqlite3.connect(DB)
c = con.cursor()

c.executescript("""
CREATE TABLE legacy_customers(customer_id INTEGER PRIMARY KEY, full_name TEXT, email TEXT, city TEXT, created_at TEXT);
CREATE TABLE legacy_orders(order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_ts TEXT, status TEXT, amount_xaf INTEGER, channel TEXT);
CREATE TABLE dwh_customers(customer_id INTEGER, full_name TEXT, email TEXT, city TEXT, created_at TEXT);
CREATE TABLE dwh_orders(order_id INTEGER, customer_id INTEGER, order_ts TEXT, status_code TEXT, amount_xaf REAL, channel TEXT, loaded_at TEXT);
CREATE TABLE ref_status(legacy_status TEXT, status_code TEXT);
""")

cities = ["Douala", "Yaoundé", "Bafoussam", "Garoua", "Kribi", "Limbe", "Bamenda"]
first = ["Ryan","Aïcha","Jean","Marie","Paul","Fatou","Eric","Nadine","Samuel","Clarisse","Brice","Estelle","Hervé","Mireille","Arnaud"]
last = ["Tchuisseu","Mballa","Nkoulou","Kamga","Fotso","Ndongo","Biya","Essomba","Tagne","Ngassa","Onana","Wouapi"]

# --- clients legacy
N_CUST = 800
cust = []
for i in range(1, N_CUST + 1):
    fn, ln = random.choice(first), random.choice(last)
    email = f"{fn}.{ln}{i}@mail.cm".lower().replace("ï","i").replace("é","e").replace("è","e")
    created = datetime(2023,1,1) + timedelta(days=random.randint(0, 900))
    cust.append((i, f"{fn} {ln}", email, random.choice(cities), created.strftime("%Y-%m-%d %H:%M:%S")))
c.executemany("INSERT INTO legacy_customers VALUES (?,?,?,?,?)", cust)

# --- commandes legacy
statuses = ["LIVREE","ANNULEE","EN_COURS","RETOURNEE","PAYEE"]
channels = ["web","mobile","boutique","whatsapp"]
orders = []
N_ORD = 12000
for oid in range(1, N_ORD + 1):
    ts = datetime(2025,1,1) + timedelta(seconds=random.randint(0, 340*86400))
    amt = int(random.lognormvariate(9.6, 0.8) // 50 * 50) + 500
    orders.append((oid, random.randint(1, N_CUST), ts.strftime("%Y-%m-%d %H:%M:%S"),
                   random.choices(statuses, [55,10,10,5,20])[0], amt, random.choice(channels)))
c.executemany("INSERT INTO legacy_orders VALUES (?,?,?,?,?,?)", orders)

c.executemany("INSERT INTO ref_status VALUES (?,?)",
    [("LIVREE","DELIVERED"),("ANNULEE","CANCELLED"),("EN_COURS","PENDING"),("RETOURNEE","RETURNED"),("PAYEE","PAID")])

# --- DWH : copie "migrée" avec défauts injectés
smap = dict(c.execute("SELECT * FROM ref_status").fetchall())
dwh_c = []
for (i, n, e, city, cr) in cust:
    if i % 97 == 0:            # D1 : email en MAJUSCULES + espaces
        e = "  " + e.upper() + " "
    if i % 131 == 0:           # D2 : ville vide
        city = None
    dwh_c.append((i, n, e, city, cr))
dwh_c += [dwh_c[k] for k in random.sample(range(len(dwh_c)), 25)]   # D3 : 25 clients dupliqués
c.executemany("INSERT INTO dwh_customers VALUES (?,?,?,?,?)", dwh_c)

dwh_o = []
loaded = "2026-11-30 02:15:00"
for (oid, cid, ts, st, amt, ch) in orders:
    if oid % 211 == 0:         # D4 : ~56 commandes jamais migrées
        continue
    code = smap[st]
    if oid % 389 == 0:         # D5 : statut faux (tout devient DELIVERED)
        code = "DELIVERED" if st != "LIVREE" else code
    a = float(amt)
    if oid % 157 == 0:         # D6 : montant arrondi / tronqué à la centaine
        a = float(amt // 100 * 100)
    if oid % 503 == 0:         # D7 : décalage de fuseau +1h (UTC vs WAT)
        ts = (datetime.strptime(ts, "%Y-%m-%d %H:%M:%S") + timedelta(hours=1)).strftime("%Y-%m-%d %H:%M:%S")
    cid2 = cid
    if oid % 701 == 0:         # D8 : client orphelin (inexistant dans dwh_customers)
        cid2 = 9000 + oid % 50
    if oid % 977 == 0:         # D9 : canal en majuscules
        ch = ch.upper()
    dwh_o.append((oid, cid2, ts, code, a, ch, loaded))
dwh_o += [dwh_o[k] for k in random.sample(range(len(dwh_o)), 40)]   # D10 : 40 commandes dupliquées
c.executemany("INSERT INTO dwh_orders VALUES (?,?,?,?,?,?,?)", dwh_o)

con.commit()
for t in ["legacy_customers","legacy_orders","dwh_customers","dwh_orders","ref_status"]:
    print(t, c.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0])
con.close()
