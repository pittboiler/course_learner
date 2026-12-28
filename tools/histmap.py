"""Shared base map for the History field: schematic SVG maps of Europe, the Mediterranean, the Near East, Iran and India.

    from histmap import Map
    m = Map(6, 20, 36, 47)      # width=520; the app shows figures 460 px wide, so stay under 600; lon0, lon1, lat0, lat1
    m.area([(12.2,41.7),(13,42.2),(13.5,41.4)], '#1a6fb5')     # shaded region, drawn under labels and clipped to the coast (land=False to shade sea)
    m.city(12.48, 41.9, 'Rome')                     # dx, dy, anchor='start|middle|end' move the label
    m.battle(16.15, 41.3, 'Cannae 216', dy=16)
    m.arrow([(5,43),(7,45),(9.5,45)], 'red', label='218 BC')    # smooth curve with a head
    m.text(17, 38, 'IONIAN SEA', kind='sea')
    m.key([('red','Hannibal'),('blue','Scipio')])
    m.save('courses/<id>/lessons/assets/03-02-fig1.svg')

Coordinates are longitude, latitude in degrees (east and north positive). The coastline was entered by hand
from known capes and ports: good for "where is it", not for measuring. Every map carries the word schematic.
Region covered: lon -25..90, lat 5..65. Rivers and ranges: the keys of RIVERS and RANGES below, passed as rivers=('rhine','danube')."""
import math, re
from xml.sax.saxutils import escape
def P(s): 
    v=[float(x) for x in s.replace('\n',' ').replace(',',' ').split()]; return list(zip(v[::2],v[1::2]))
LAND=[P('''8.1 57 8.1 55.5 8.6 54.9 8.9 54 8.5 53.6 7.2 53.6 6 53.4 4.8 52.9 4.5 52.3 4 51.8 3.4 51.4 2.5 51.1 1.8 50.95 1.6 50.4 1.4 50.1 .2 49.7 .1 49.5 -.3 49.3
-1.1 49.35 -1.3 49.7 -1.9 49.7 -1.8 49.1 -1.5 48.65 -2 48.65 -3 48.85 -4 48.7 -4.75 48.4 -4.6 47.85 -4.3 47.8 -3.4 47.7 -2.5 47.4 -2.2 47.2 -2 46.7 -1.2 46.2 -1.1 45.6
-1.25 44.7 -1.5 43.5 -1.9 43.35 -3 43.4 -3.8 43.5 -5.7 43.6 -7.7 43.75 -8.3 43.4 -9.2 43.1 -8.9 42.3 -8.7 41.2 -8.9 40.2 -9.45 38.8 -9.1 38.5 -8.8 38.4 -8.8 37.9 -8.98 37.02
-7.9 37 -7.4 37.2 -6.9 37.15 -6.4 36.75 -6.2 36.4 -5.6 36 -5.35 36.15 -4.4 36.7 -3 36.75 -2.2 36.73 -1.8 37.2 -1 37.6 -.7 37.65 -.65 38.2 -.1 38.55 .2 38.75 -.3 39.4 .3 40.2
.8 40.7 1.2 41.1 2.2 41.4 3.2 41.9 3.3 42.3 3.1 42.5 3.05 43 3.5 43.3 4.1 43.55 4.6 43.4 5 43.35 5.35 43.3 5.9 43.1 6.6 43.2 7 43.5 7.3 43.7 8 43.9 8.4 44.3 8.9 44.4 9.5 44.2
9.85 44.05 10.2 43.9 10.3 43.5 10.5 42.95 11.1 42.4 11.7 42.1 12.25 41.75 12.6 41.45 13.05 41.23 13.6 41.25 14 40.85 14.25 40.83 14.35 40.6 14.8 40.65 15 40.2 15.3 40.05
15.65 40 15.85 39.6 16.1 39 16.2 38.75 15.9 38.65 15.85 38.3 15.65 38.2 15.65 37.95 16.1 37.93 16.55 38.35 16.6 38.8 17.15 39 17.15 39.4 16.6 39.7 16.6 40 16.9 40.4 17.2 40.47
17.5 40.3 18 39.95 18.37 39.8 18.5 40.15 18 40.65 17.3 40.98 16.85 41.13 16.2 41.35 15.9 41.55 16.2 41.8 15.9 41.95 15.2 41.93 14.7 42.1 14.2 42.5 13.9 43 13.55 43.6 12.9 43.95
12.55 44.1 12.3 44.5 12.5 44.95 12.3 45.3 12.9 45.55 13.5 45.7 13.75 45.6 13.5 45.2 13.85 44.8 14.4 45.3 14.9 44.7 15.2 44.1 15.9 43.65 16.5 43.5 17.4 43 18.1 42.6 18.6 42.3
19.2 41.9 19.5 41.6 19.45 41.3 19.35 40.8 19.4 40.4 19.9 39.9 20.2 39.5 20.7 39 20.8 38.75 21.1 38.35 21.8 38.36 22.4 38.42 22.9 38.22 23 37.97 22.6 38.05 22 38.2 21.75 38.3
21.35 38.15 21.15 37.85 21.55 37.45 21.6 37 21.75 36.75 22 36.85 22.15 37 22.4 36.75 22.48 36.4 22.6 36.75 22.9 36.65 23.15 36.45 23.05 36.9 22.85 37.45 23.15 37.35 23.5 37.45
23.15 37.75 23.05 37.92 23.4 38 23.65 37.93 24.05 37.65 24 38.15 23.6 38.4 23 38.7 22.6 38.88 22.95 38.95 23.1 39.15 22.95 39.35 23.3 39.2 23 39.6 22.65 40.1 22.6 40.45 22.9 40.6
22.9 40.35 23.35 40 23.7 39.95 23.45 40.25 23.95 39.97 23.8 40.3 24.35 40.15 23.9 40.4 23.8 40.7 24.4 40.9 25 40.95 26 40.8 26.2 40.6 26.7 40.6 26.2 40.1 26.7 40.45 27.4 40.7
28 41 28.97 41.02 29.08 41.2 28.1 41.6 27.7 42.4 27.9 43.2 28.6 43.8 28.7 44.3 29.7 45.1 30.7 46.5 31.5 46.6 32.5 46.1 33.5 46 32.6 45.4 33.5 44.6 34.3 44.4 35.4 45 36.5 45.2
37.5 44.7 39 44 41 43 41.6 42 41.5 41.5 40 41 38.4 41 36.4 41.3 35.1 42 33.3 42 31.4 41.3 30.2 41.15 29.18 41.2 29.06 41 29.5 40.75 28.9 40.4 27.9 40.35 27.2 40.4 26.4 40.12
26.15 39.95 26.1 39.5 26.8 39.5 26.75 39.1 26.9 38.6 26.9 38.45 26.35 38.3 26.7 38.05 27.25 37.75 27.2 37.35 27.4 37 28.2 36.7 28.9 36.65 29.2 36.3 30.4 36.25 30.6 36.85
31.3 36.8 32.2 36.2 33 36.1 33.9 36.25 34.6 36.75 35.5 36.6 36.1 36.8 36.15 36.45 35.8 36.1 35.75 35.6 35.95 34.9 35.6 34.3 35.4 33.7 35.1 33.05 34.9 32.6 34.55 31.7 34.2 31.3
33.2 31.1 32.3 31.3 31.8 31.5 31 31.55 30.3 31.4 29.9 31.2 29 30.85 27.5 31.2 25.2 31.6 24 32 23.1 32.4 22.5 32.8 21.7 32.95 20.9 32.7 20.1 32.1 20 31 19.2 30.3 18 30.5
16.5 31.2 15.4 31.7 15.3 32.3 14.3 32.7 13.2 32.9 11.5 33.15 11.1 33.35 10.9 33.7 10.1 33.95 10.1 34.3 10.7 34.7 11 35.2 11 35.6 10.6 35.85 10.5 36.3 10.85 36.75 11.05 37.05
10.5 36.75 10.33 36.85 10.25 37.15 9.85 37.3 8.9 36.95 7.8 36.95 6.9 36.9 6.2 36.85 5.1 36.8 4 36.9 3 36.8 1.8 36.55 .6 36.3 -.6 35.8 -1.3 35.6 -2.2 35.1 -2.95 35.3 -3.9 35.2
-5 35.45 -5.3 35.9 -5.9 35.8 -6.3 34.9 -6.9 34 -8.5 33.2 -9.8 31.5 -9.6 30.4 -10.5 29 -13 27.5 -16 24 -17 15 -17 5 92 5 92 66 8.1 66'''),
P('8.1 58.1 7 58 5.6 58.7 5.3 59.5 5 61 5.3 62 7 63 9 63.8 11 65 12.5 66 14 66 14 58.8'),
P('12.43 37.8 12.5 38 12.75 38.1 13.35 38.18 14 38.03 15.1 38.13 15.62 38.27 15.3 37.85 15.1 37.5 15.25 37.05 15.1 36.68 14.5 36.78 13.9 37.1 13.3 37.3 12.65 37.55'),
P('8.2 40.9 9.2 41.25 9.65 40.9 9.8 40.4 9.65 39.6 9.55 39.15 9.1 39.2 8.9 38.9 8.4 39 8.45 39.8 8.35 40.4'), P('9.4 43 9.5 42.2 9.3 41.6 9.15 41.4 8.75 41.6 8.6 42.2 8.75 42.55 9.2 42.7'),
P('23.55 35.55 24.1 35.55 25.1 35.35 25.8 35.3 26.3 35.2 25.7 35 24.8 34.95 23.6 35.25'), P('32.3 35.05 33 35.35 34.55 35.65 33.95 35.1 34.05 34.97 33 34.65 32.4 34.75'),
P('27.75 36.1 28.2 36.45 28.05 36.1 27.8 35.9'), P('25.9 39.2 26.4 39.35 26.55 39.05 26.1 39.05'), P('25.95 38.55 26.15 38.5 26.1 38.2 25.9 38.3'), P('26.6 37.75 27 37.75 26.8 37.65'),
P('22.9 38.87 23.35 39 24.2 38.6 24.55 38 24.15 38.3 23.7 38.45'), P('2.4 39.55 3.1 39.95 3.45 39.65 3.05 39.3 2.6 39.5'), P('3.85 40.05 4.3 39.9 4.1 39.85'), P('1.2 38.9 1.6 39.1 1.4 38.85'),
P('19.65 39.8 19.9 39.78 20.1 39.4 19.8 39.55'), P('20.4 38.3 20.6 38.45 20.8 38.1 20.45 38.1'), P('14.3 36 14.55 35.85 14.4 35.83'), P('10.1 42.8 10.4 42.85 10.4 42.72 10.15 42.72'),
P('25.3 37.2 25.6 37.15 25.45 36.95'), P('24.6 40.8 24.75 40.75 24.65 40.6'), P('25 40 25.4 40 25.35 39.8 25.05 39.85'),
P('''-5.7 50.05 -5 50.4 -4.5 50.9 -4.2 51.2 -3.1 51.2 -2.7 51.6 -3.2 51.4 -4.3 51.6 -5.2 51.75 -4.7 52.1 -4.1 52.5 -4.6 52.85 -4.5 53.3 -3.4 53.35 -3.05 53.9 -3.5 54.5 -3.3 54.95 -4.8 54.7
-5 55.3 -5.6 56 -5.6 57.5 -5 58.6 -3.1 58.6 -4 57.7 -2 57.6 -2.2 56.8 -3 56.3 -2 55.8 -1.5 55 -.5 54.4 -.1 54.1 .1 53.6 .35 53.1 .4 52.8 1.3 52.95 1.75 52.5 1.4 51.9 .8 51.5 1.4 51.35
1.35 51.15 .9 50.9 .2 50.75 -1 50.75 -2 50.6 -2.5 50.6 -3.5 50.3 -3.7 50.2 -4.2 50.35 -5.1 50'''),
P('-6 53.3 -6.1 54 -5.5 54.5 -6.2 55.2 -8.2 55.1 -8.5 54.3 -10 54.2 -9.9 53.4 -9 53.2 -10.3 52.1 -9.8 51.5 -8.2 51.8 -6.4 52.2'),
P('-7.3 57.2 -7.4 57.7 -7 58.1 -6.3 58.5 -6.5 58 -7.1 57.7'), P('-3.4 58.9 -3.2 59.15 -2.7 59.1 -2.9 58.8'), P('-1.6 60.3 -1.2 60.7 -.9 60.5 -1.2 59.95'), P('-4.8 54.05 -4.4 54.4 -4.35 54.2'),
P('-22.7 63.8 -20 63.5 -18 63.5 -15 64.2 -13.7 65 -15 66.2 -18 66 -20.5 66 -22.5 66.4 -24.3 65.6 -22 65.3 -23.9 64.8 -22 64.5')]
ISLES=[P('11.1 55.7 12.3 56.1 12.6 55.6 12.1 55 11.2 55.2'), P('9.85 55.5 10.7 55.45 10.7 55.05 10.1 55.1'), P('18.1 57.2 18.7 57.9 19.2 57.95 18.7 57.3'), P('79.8 8 80 9.7 81.2 8.7 81.8 7.3 80.6 6')]   # drawn after WATER
WATER=[P('9.9 54.4 11 54 12.3 54.4 14.2 53.9 16.5 54.5 18.5 54.8 19.6 54.4 21 55.3 21.2 57 24 57.2 23.5 59.3 29.5 59.9 25 60.2 21 61 17.3 61 18.8 59.8 16.6 58.4 16.2 56.4 14.3 55.5 12.8 55.5 12.5 56.3 11 58.8 7 58 8.2 57 10.6 57.7 10.3 56.4 10.8 56.2 10 55.2'),
P('32.55 29.95 33.2 28.5 34 27.2 35.5 25 37 21.5 37.3 19.3 39.5 15.6 41.5 14 43.2 12.6 43.4 13 42.8 15 42.5 17 41 19.5 39.1 21.5 38 24 37.2 24.9 35.5 27.5 34.95 29.5 34.6 28.5 34.25 27.75 33.5 28.5 32.7 29.8'),
P('47.5 43 48.5 42 49.5 40.4 49 38.5 49 37.5 51 36.8 53.8 37 53 40 51 44.5 47.5 45'), P('48 30 50 30 51.5 27.8 54.5 26.6 56.3 27.1 57 26.7 57.8 25.7 61.5 25.1 64.5 25.2 66.5 25.3 67 24.7 68.2 23.6 69 22.3 70.2 20.8 72.2 21.2 72.8 19 73.5 16 74.8 13 76.3 9.9 77.5 8.1 78.2 8.9 79.8 10.3 80.3 13.2 80.1 15.3 82.3 16.7 85 19.4 87 21 89 21.8 92 22.3 92 4 47 4 51.2 11.8 43.4 11.6 43.2 12.6 45 12.8 48.5 14 52 15.6 54 17 57.8 19 59.8 22.5 58.6 23.6 56.6 24.8 56.4 26.3 55.3 25.3 51.5 24.2 50.2 26.5 48.5 28.5'), P('58.3 43.6 61.2 44 61.8 46 59.5 46.6 58.3 45.2')]
RIVERS=dict(indus=P('74 34.2 72.3 33.9 71 32 70.5 29 68.8 27.5 68 25.5 67.5 24'),oxus=P('71 37 67 37.3 64 39 61 41.5 59.5 43.6'),elbe=P('14.4 50.1 13.7 51.1 12.6 51.9 11.6 52.1 10.4 53.4 9 53.9'),weser=P('9.6 51.4 9 52.3 8.8 53.1 8.5 53.6'),
main=P('11.5 50 10 50 9 50.1 8.3 50'),meuse=P('5.5 48.2 4.9 49.8 4.9 50.25 4.87 50.47 5.2 50.52 5.57 50.64 5.7 50.9 5.8 51.6 4.6 51.8'),moselle=P('6.8 48 6.2 49.1 6.7 49.8 7.6 50.4'),thames=P('-1.7 51.7 -1 51.5 0 51.5 .7 51.5'),trent=P('-2 52.8 -1.2 53 -.75 53.6 .1 53.6'),dnieper=P('32 53 30.5 50.4 33 49 35.1 48.4 34 47 32.5 46.5'),garonne=P('1.4 43.6 .3 44.3 -.6 44.85 -1.1 45.5'),
po=P('7.6 45.05 8.8 45.05 9.7 45.1 10.8 45 12.4 44.95'),tiber=P('12.1 43.6 12.4 42.9 12.5 42.3 12.48 41.9 12.25 41.75'),ebro=P('-4 42.9 -2.4 42.45 -.9 41.65 .4 41.1 .8 40.7'),
rhone=P('6.2 46.2 5.5 45.8 4.85 45.75 4.8 44.9 4.65 43.9 4.6 43.4'),rhine=P('9.4 47.5 7.6 47.55 7.7 48.4 8.4 49.4 8.2 50 7.2 50.7 6.4 51.6 5 51.9 4.1 52'),
danube=P('8.5 48 11 48.8 13.4 48.6 16.4 48.2 18.9 47.8 19 46 20.4 44.8 22.6 44.2 25.5 43.7 28 45.3 29.7 45.1'),nile=P('31 31.5 31.15 30.05 31 28.5 31.7 26.5 32.7 25.7 32.9 24 31.3 21.8 30.5 19.5'),
seine=P('4.5 47.9 3.5 48.4 2.35 48.85 1.1 49.4 .2 49.5'),loire=P('4 45.2 3.2 46.8 1.9 47.9 .2 47.3 -1.6 47.2 -2.2 47.2'),euphrates=P('39 39.6 38.5 38.5 38 37 39 35.9 41 34.8 43 33.5 45 32 47.5 31'),
tigris=P('40.2 38 42.3 37.1 43.1 36.3 43.8 34.6 44.5 33.2 46 32.3 47.5 31'))
RANGES=dict(zagros=P('45.5 35.5 47 34 49 32.5 51.5 30.5 53.5 29'),hindukush=P('66.5 34.7 69 35.6 71 36.2 73.5 36.8'),caucasus=P('39 44 41 43.3 44 42.8 47.5 41.5'),carpathians=P('18 49.4 21 49.3 24 48 25.5 46.5 25 45.5 22.7 45.2'),haemus=P('22.8 43.2 25 42.8 27.3 42.8'),
alps=P('7.4 44.2 6.9 44.9 6.9 45.6 7.8 46 8.9 46.4 10.1 46.6 11.4 46.9 12.8 46.9'),apennines=P('9 44.5 10.2 44.3 11.3 44 12.3 43.3 13.1 42.7 13.8 42 14.6 41.4 15.4 40.8 16 40.1 16.4 39.3'),
pyrenees=P('-1.3 43 0 42.75 1.3 42.55 2.5 42.45'),pindus=P('20.6 41 20.9 40.3 21.2 39.7 21.7 39'),taurus=P('30.5 37.3 32.3 36.9 34 37.2 35.6 37.8 37.5 38.2'))
INK='#111'; COL=dict(red='#c0392b',blue='#1a6fb5',green='#2e8b57',gold='#b7791f',purple='#7d3c98',grey='#666')
class Map:
    def __init__(s,lon0,lon1,lat0,lat1,width=520,rivers=(),ranges=(),title=None):
        k=math.cos(math.radians((lat0+lat1)/2)); s.b=(lon0,lon1,lat0,lat1); s.W=width; s.sx=width/(lon1-lon0); s.sy=s.sx/k
        s.H=round((lat1-lat0)*s.sy); s.areas=[]; s.under=[]; s.over=[]; s.lab=[]; s.k=[]; s.title=title or 'Schematic map'
        for r in rivers: s.under.append(f'<path d="{s._d(RIVERS[r])}" fill="none" stroke="#7fb0d6" stroke-width="1.6"/>')
        for r in ranges:
            for x,y in s._walk([s.xy(*p) for p in RANGES[r]],13): s.under.append(f'<path d="M{x-5:.1f} {y+4:.1f}L{x:.1f} {y-5:.1f}L{x+5:.1f} {y+4:.1f}" fill="#d9cfb8" stroke="#8a7a55" stroke-width="1"/>')
    def xy(s,lon,lat): return (lon-s.b[0])*s.sx,(s.b[3]-lat)*s.sy
    def _d(s,pts,close=False): return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in (s.xy(*p) for p in pts))+('Z' if close else '')
    def _walk(s,q,step):
        out=[];need=0
        for (a,b),(c,d) in zip(q,q[1:]):
            L=math.hypot(c-a,d-b);t=need
            while t<L: out.append((a+(c-a)*t/L,b+(d-b)*t/L)); t+=step
            need=t-L
        return out
    def _smooth(s,pts):
        q=[s.xy(*p) for p in pts]
        if len(q)<3: return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q)
        d=f'M{q[0][0]:.1f} {q[0][1]:.1f}'; e=[q[0]]+q+[q[-1]]
        for i in range(1,len(e)-2):
            a,b,c,f=e[i-1],e[i],e[i+1],e[i+2]
            d+=f'C{b[0]+(c[0]-a[0])/6:.1f} {b[1]+(c[1]-a[1])/6:.1f} {c[0]-(f[0]-b[0])/6:.1f} {c[1]-(f[1]-b[1])/6:.1f} {c[0]:.1f} {c[1]:.1f}'
        return d
    def _t(s,x,y,t,size=14,anchor='start',fill=INK,extra=''):
        s.lab.append((x,y,t,size,anchor)); s.over.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" {extra}>{escape(t)}</text>')
    def area(s,pts,color='blue',opacity=.28,label=None,at=None,size=14,land=True):
        c=COL.get(color,color); (s.areas if land else s.under).append(f'<path{" clip-path=\"url(#land)\"" if land else ""} d="{s._d(pts,True)}" fill="{c}" fill-opacity="{opacity}" stroke="{c}" stroke-opacity=".5" stroke-width="1"/>')
        if label: x,y=s.xy(*(at or (sum(p[0] for p in pts)/len(pts),sum(p[1] for p in pts)/len(pts)))); s._t(x,y,label,size,'middle',c,'font-weight="600"')
    def city(s,lon,lat,label,dx=6,dy=4,anchor='start',size=14,big=False):
        x,y=s.xy(lon,lat); s.over.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{4.5 if big else 3.2}" fill="{INK}" stroke="#fff" stroke-width="1"/>'); s._t(x+dx,y+dy,label,size,anchor,INK,'font-weight="700"' if big else '')
    def battle(s,lon,lat,label,dx=8,dy=4,anchor='start',size=14,color='red'):
        x,y=s.xy(lon,lat); c=COL.get(color,color); s.over.append(f'<path d="M{x-5:.1f} {y-5:.1f}L{x+5:.1f} {y+5:.1f}M{x+5:.1f} {y-5:.1f}L{x-5:.1f} {y+5:.1f}" stroke="#fff" stroke-width="5"/><path d="M{x-5:.1f} {y-5:.1f}L{x+5:.1f} {y+5:.1f}M{x+5:.1f} {y-5:.1f}L{x-5:.1f} {y+5:.1f}" stroke="{c}" stroke-width="2.4"/>'); s._t(x+dx,y+dy,label,size,anchor,c)
    def arrow(s,pts,color='red',label=None,at=None,dashed=False,width=2.6,anchor='middle',size=14):
        c=COL.get(color,color); (a,b),(x,y)=s.xy(*pts[-2]),s.xy(*pts[-1]); t=math.atan2(y-b,x-a); h=10
        tri=' '.join(f'{x+h*math.cos(t+g)*(1 if g==0 else -1):.1f},{y+h*math.sin(t+g)*(1 if g==0 else -1):.1f}' for g in (0,.5,-.5)).split(' ')
        s.over.insert(0,f'<path d="{s._smooth(pts)}" fill="none" stroke="{c}" stroke-width="{width}" stroke-linecap="round"{" stroke-dasharray=\"7 5\"" if dashed else ""}/><polygon points="{" ".join(tri)}" fill="{c}"/>')
        if label: lx,ly=s.xy(*(at or pts[len(pts)//2])); s._t(lx,ly,label,size,anchor,c,'font-weight="600"')
    def text(s,lon,lat,t,kind='land',size=None,anchor='middle'):
        x,y=s.xy(lon,lat); s._t(x,y,t,size or (12 if kind=="sea" else 14),anchor,{'sea':'#4a7fa5','land':'#5b5130'}.get(kind,kind),'font-style="italic" letter-spacing="1"' if kind=='sea' else 'letter-spacing="1"')
    def key(s,items,corner='bl'): s.k=(items,corner)
    def svg(s):
        o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.W} {s.H}" font-family="Helvetica, Arial, sans-serif" role="img"><title>{escape(s.title)}</title>',f'<rect width="{s.W}" height="{s.H}" fill="#fff"/>',
           f'<clipPath id="land"><path d="{"".join(s._d(p,True) for p in LAND)}"/></clipPath><clipPath id="c"><rect width="{s.W}" height="{s.H}" rx="4"/></clipPath><g clip-path="url(#c)"><rect width="{s.W}" height="{s.H}" fill="#dcebf5"/>']
        o+=[f'<path d="{s._d(p,True)}" fill="#f4efe1" stroke="#8a8468" stroke-width="1" stroke-linejoin="round"/>' for p in LAND]+s.areas
        o+=[f'<path d="{s._d(p,True)}" fill="#dcebf5" stroke="#8a8468" stroke-width="1" stroke-linejoin="round"/>' for p in WATER]
        o+=[f'<path d="{s._d(p,True)}" fill="#f4efe1" stroke="#8a8468" stroke-width="1" stroke-linejoin="round"/>' for p in ISLES]
        o+=s.under+s.over
        if s.k:
            it,co=s.k; w=max(len(t) for _,t in it)*7+34; h=18*len(it)+10; x=8 if 'l' in co else s.W-w-8; y=s.H-h-8 if 'b' in co else 8
            o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="#fff" fill-opacity=".9" stroke="#999"/>')
            for i,(c,t) in enumerate(it): o.append(f'<rect x="{x+8}" y="{y+9+18*i}" width="12" height="10" fill="{COL.get(c,c)}"/><text x="{x+26}" y="{y+18+18*i}" font-size="12" fill="{INK}">{escape(t)}</text>')
        ax,an=(8,'start') if s.k and 'r' in s.k[1] and 'b' in s.k[1] else (s.W-8,'end')
        o.append(f'<text x="{ax}" y="{s.H-7}" font-size="11" text-anchor="{an}" fill="#777">schematic</text></g><rect x=".5" y=".5" width="{s.W-1}" height="{s.H-1}" rx="4" fill="none" stroke="#999"/></svg>'); return '\n'.join(o)
    def check(s):
        """Labels that leave the map or run into each other (widths are estimates)."""
        bx=[];bad=[]
        for x,y,t,z,a in s.lab:
            w=len(t)*z*.55; l=x-(0 if a=='start' else w if a=='end' else w/2); bx.append((l,y-z*.8,l+w,y+z*.2,t))
            if l<2 or l+w>s.W-2 or y-z<0 or y>s.H-2: bad.append('off the map: '+t)
        for i,a in enumerate(bx):
            for b in bx[i+1:]:
                if a[0]<b[2] and b[0]<a[2] and a[1]<b[3] and b[1]<a[3]: bad.append(f'overlap: {a[4]} / {b[4]}')
        return bad
    def save(s,path):
        open(path,'w').write(s.svg()); b=s.check(); print(path,f'{s.W}x{s.H}',*(b or ['labels ok']),sep='\n   ' if b else ' ')
