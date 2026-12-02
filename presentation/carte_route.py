import os, sys, math
import numpy as np
import geopandas as gpd
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.collections import LineCollection
from shapely import contains_xy
out = sys.argv[1]
for f in ('Sora-Regular','Sora-SemiBold','Sora-ExtraBold','Sora-Light'):
    p = os.path.expanduser(f'~/.fonts/{f}.ttf')
    if os.path.exists(p): fm.fontManager.addfont(p)
plt.rcParams['font.family'] = 'Sora'
ORANGE, TURQ, LAND, LIGNE = '#F6A343', '#2DB8BD', '#3F4876', '#2C3147'
w = gpd.read_file(os.path.join(os.path.dirname(gpd.__file__), 'datasets', 'naturalearth_lowres', 'naturalearth_lowres.shp'))
x0, x1, y0, y1 = -26, 64, -16, 59
fig = plt.figure(figsize=(7.1, 5.9), dpi=300); ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(x0, x1); ax.set_ylim(y0, y1); ax.axis('off')
fig.patch.set_alpha(0); ax.patch.set_alpha(0)
step = 0.95
gx, gy = np.meshgrid(np.arange(x0, x1, step), np.arange(y0, y1, step * 0.95))
gx, gy = gx.ravel(), gy.ravel()
inland = np.zeros(len(gx), bool); cam = np.zeros(len(gx), bool); che = np.zeros(len(gx), bool)
for _, r in w.iterrows():
    m = contains_xy(r.geometry, gx, gy); inland |= m
    if r['iso_a3'] == 'CMR': cam |= m
    if r['iso_a3'] == 'CHE': che |= m
rest = inland & ~cam & ~che
ax.scatter(gx[rest], gy[rest], s=7, c=LAND, linewidths=0, zorder=2)
# Cameroun et Suisse : pays hôte et pays du sommet, en couleurs, plus denses
for iso, col in (('CMR', ORANGE), ('CHE', TURQ)):
    g = w[w.iso_a3 == iso].geometry.iloc[0]
    ax.add_patch(plt.Polygon(np.array(g.exterior.coords) if g.geom_type == 'Polygon' else np.array(list(g.geoms)[0].exterior.coords), closed=True, fc=col, ec=col, alpha=0.9, lw=0.8, zorder=3))
yde = (11.52, 3.87); gva = (6.14, 46.20)
# arc : courbe de Bézier légèrement bombée vers l'est
mx, my = (yde[0] + gva[0]) / 2 + 13, (yde[1] + gva[1]) / 2
t = np.linspace(0, 1, 220)
bx = (1 - t) ** 2 * yde[0] + 2 * (1 - t) * t * mx + t ** 2 * gva[0]
by = (1 - t) ** 2 * yde[1] + 2 * (1 - t) * t * my + t ** 2 * gva[1]
pts = np.array([bx, by]).T.reshape(-1, 1, 2); segs = np.concatenate([pts[:-1], pts[1:]], axis=1)
c0, c1 = np.array(matplotlib.colors.to_rgb(ORANGE)), np.array(matplotlib.colors.to_rgb(TURQ))
cols = [tuple(c0 + (c1 - c0) * k / (len(segs) - 1)) for k in range(len(segs))]
ax.add_collection(LineCollection(segs, colors=cols, linewidths=6, alpha=0.22, capstyle='round', zorder=4))
ax.add_collection(LineCollection(segs, colors=cols, linewidths=2.6, capstyle='round', zorder=5))
for (px, py), col in ((yde, ORANGE), (gva, TURQ)):
    ax.scatter([px], [py], s=520, c=col, alpha=0.22, zorder=6, linewidths=0)
    ax.scatter([px], [py], s=130, c='#FFFFFF', zorder=7, linewidths=0)
    ax.scatter([px], [py], s=55, c=col, zorder=8, linewidths=0)
# distance orthodromique
def hav(a, b):
    R = 6371; la1, lo1, la2, lo2 = map(math.radians, (a[1], a[0], b[1], b[0]))
    d = 2 * R * math.asin(math.sqrt(math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2)); return d
km = int(round(hav(yde, gva), -2)); print('km', km)
ax.text(yde[0] + 3.2, yde[1] - 1.5, 'Yaoundé', color='#FFFFFF', fontsize=17, fontweight='bold', va='center', zorder=9)
ax.text(yde[0] + 3.2, yde[1] - 5.0, '27 & 28 avril 2027', color=ORANGE, fontsize=11, va='center', zorder=9)
ax.text(gva[0] + 3.4, gva[1] + 1.0, 'Genève', color='#FFFFFF', fontsize=17, fontweight='bold', va='center', zorder=9)
ax.text(gva[0] + 3.4, gva[1] - 2.6, '21 & 22 juin 2027', color=TURQ, fontsize=11, va='center', zorder=9)
ax.text((bx[110]) + 2.5, by[110], f'~{km:,} km'.replace(',', ' '), color='#B5BAD0', fontsize=11, va='center', zorder=9)
fig.savefig(out, transparent=True); print('saved')
