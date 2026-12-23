#!/usr/bin/env python3
"""Crawls market value, age and nationality of every squad player from Transfermarkt (for js/realvals.js).

Usage (3 parallel workers, ~1 h in total at ~1.1 s between requests):
  node tools/list_clubs.js > clubs.json
  for k in 0 1 2; do python3 tools/tm_values.py $k 3 clubs.json & done; wait
  python3 tools/build_realvals.py tm2res_0.json tm2res_1.json tm2res_2.json
Be polite: keep the pause between requests; the data is only for this private, non-commercial family project.
"""
import json, re, html, time, unicodedata, difflib, urllib.request, urllib.parse, os, sys
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
CT = dict(sc=['Scotland'], wa=['Wales'], ni=['Northern Ireland'], ie=['Ireland'], de=['Germany'], at=['Austria'], ch=['Switzerland'], pt=['Portugal'], it=['Italy'], fr=['France'], nl=['Netherlands'], be=['Belgium'], lu=['Luxembourg'], dk=['Denmark'], se=['Sweden'], no=['Norway'], fi=['Finland'], fo=['Faroe Islands'], ee=['Estonia'], lv=['Latvia'], lt=['Lithuania'], pl=['Poland'], cz=['Czech Republic', 'Czechia'], sk=['Slovakia'], hu=['Hungary'], ro=['Romania'], bg=['Bulgaria'], rs=['Serbia'], hr=['Croatia'], si=['Slovenia'], ba=['Bosnia-Herzegovina', 'Bosnia and Herzegovina'], mk=['North Macedonia'], xk=['Kosovo'], gr=['Greece'], tr=['Türkiye', 'Turkey'], cy=['Cyprus'], ua=['Ukraine'], ru=['Russia'], by=['Belarus'], md=['Moldova'], am=['Armenia'], az=['Azerbaijan'], kz=['Kazakhstan'], il=['Israel'], us=['United States'], sa=['Saudi Arabia'], es=['Spain'], en=['England'], **{'is': ['Iceland']})
def get(u):
    for k in range(5):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA, 'Accept-Language': 'en'}), timeout=40).read().decode('utf8', 'replace')
        except Exception as e:
            time.sleep(4 * (k + 1))
    return None
def norm(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower().replace('&', ' and ')
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    return ' '.join(s.split())
STOP = set('fc sc fk sk nk cf ac as ss us afc cd sd ud ca club de la el the sv ks kf bk if hk jk ik il ff fo'.split())
def key(s): return ' '.join(t for t in norm(s).split() if t not in STOP) or norm(s)
def pos_of(t):
    t = t.strip()
    if t == 'Goalkeeper': return 0
    if 'Back' in t or t == 'Sweeper': return 1
    if 'Midfield' in t: return 2
    if 'Winger' in t or 'Forward' in t or 'Striker' in t: return 3
    return None
def val(s):
    m = re.search(r'€([\d.,]+)\s*(m|k|bn|Th\.|M)?', s, re.I)
    if not m: return 0
    v = float(m.group(1).replace(',', '.') if m.group(1).count(',') == 1 and '.' not in m.group(1) else m.group(1).replace(',', ''))
    u = (m.group(2) or '').lower(); return v * (1000 if u in ('m',) else 1 if u in ('k', 'th.') else 1000000 if u == 'bn' else 0.001)
POS = {'Goalkeeper': 'GK', 'Centre-Back': 'CB', 'Sweeper': 'CB', 'Left-Back': 'LB', 'Right-Back': 'RB', 'Defensive Midfield': 'CDM', 'Central Midfield': 'CM', 'Attacking Midfield': 'CAM', 'Left Midfield': 'LM', 'Right Midfield': 'RM', 'Left Winger': 'LW', 'Right Winger': 'RW', 'Second Striker': 'ST', 'Centre-Forward': 'ST'}
def vk(s):
    m = re.search(r'€\s*([\d.,]+)\s*(bn|m|k|Th\.)?', s, re.I)
    if not m: return 0
    x = m.group(1).replace(',', '')
    try: x = float(x)
    except: return 0
    u = (m.group(2) or '').lower()
    return round(x * (1e6 if u == 'bn' else 1000 if u == 'm' else 1))
def squad(url):
    k = get('https://www.transfermarkt.com' + url.replace('/startseite/', '/kader/') + '/plus/1')
    if not k: return None
    out = []
    for row in re.findall(r'<tr class="(?:odd|even)">(.*?)</tr>\s*(?=<tr class="(?:odd|even)">|</tbody>)', k, re.S):
        nm = re.search(r'class="hauptlink"[^>]*>\s*<a[^>]*>([^<]+)</a>', row)
        ps = re.search(r'</td>\s*</tr>\s*<tr>\s*<td>\s*([A-Za-z -]+?)\s*</td>', row)
        dob = re.search(r'<td class="zentriert">\s*\d\d/\d\d/\d{4}\s*\((\d+)\)', row)
        nat = re.search(r'<td class="zentriert"><img[^>]*title="([^"]+)"[^>]*class="flaggenrahmen"', row)
        mv = re.findall(r'<td class="rechts hauptlink">(.*?)</td>', row, re.S)
        if not nm or not ps: continue
        pos = POS.get(ps.group(1))
        if not pos: continue
        out.append(dict(n=html.unescape(nm.group(1).strip()), p=pos, a=int(dob.group(1)) if dob else 0, c=html.unescape(nat.group(1)) if nat else '', v=vk(mv[-1]) if mv else 0))
    return out
need = json.load(open(sys.argv[3]))
tmres = json.load(open('tmres.json')) if os.path.exists('tmres.json') else {}  # optional: {club: {tm: exact Transfermarkt club title}}
K, NK = int(sys.argv[1]), int(sys.argv[2])
done = json.load(open('tm2res.json')) if os.path.exists('tm2res.json') else {}
res = {}
log = open('tm2log_%d.txt' % K, 'a')
def cands(h):
    return [dict(n=html.unescape(m.group(1)), url=m.group(2), lg=html.unescape(m.group(4)), ct=html.unescape(m.group(5)), sq=int(m.group(6))) for m in re.finditer(r'<td class="hauptlink"><a title="([^"]*)" href="(/[^"]*/startseite/verein/(\d+))">[^<]*</a></td></tr><tr><td><a title="([^"]*)"[^>]*>[^<]*</a></td></tr></table></td><td class="zentriert"><img[^>]*title="([^"]*)"[^>]*class="flaggenrahmen"[^>]*/></td><td class="zentriert"><a[^>]*>(\d+)</a>', h or '')]
for i, c in enumerate(need):
    nm = c['name']
    if i % NK != K or nm in done: continue
    t = tmres.get(nm)
    title = t['tm'] if t else None
    q = title or nm
    h = get('https://www.transfermarkt.com/schnellsuche/ergebnis/schnellsuche?query=' + urllib.parse.quote_plus(q)); time.sleep(1.1)
    cs = cands(h)
    best = None
    if title:
        ex = [x for x in cs if x['n'] == title]
        if ex: best = (1.0, ex[0])
    else:
        ok = [x for x in cs if x['ct'] in CT.get(c['cc'], [])]
        for x in ok:
            a, b = key(nm), key(x['n'])
            sc = difflib.SequenceMatcher(None, a, b).ratio()
            if a == b: sc = 1.0
            ta, tb = set(a.split()), set(b.split())
            if ta and tb and (ta <= tb or tb <= ta): sc = max(sc, 0.85)
            ra = bool(re.search(r'\b(ii|b|2|u21|u23|u19)\b', norm(nm))); rb = bool(re.search(r'\b(ii|b|2|u21|u23|u19)\b', norm(x['n'])))
            if ra != rb: sc -= 0.3
            if best is None or sc > best[0]: best = (sc, x)
        if best and (best[0] < 0.72 or best[1]['sq'] < 12): best = None
    if not best:
        res[nm] = None; print(i, 'NOMATCH', nm, file=log, flush=True)
    else:
        sq = squad(best[1]['url']); time.sleep(1.1)
        if not sq or len(sq) < 12: res[nm] = None; print(i, 'THIN', nm, file=log, flush=True)
        else: res[nm] = dict(tm=best[1]['n'], url=best[1]['url'], sc=round(best[0], 2), players=sq); print(i, 'OK', nm, '<-', best[1]['n'], round(best[0], 2), len(sq), file=log, flush=True)
    if i % 5 == 0: json.dump(res, open('tm2res_%d.json' % K, 'w'), ensure_ascii=False)
json.dump(res, open('tm2res_%d.json' % K, 'w'), ensure_ascii=False)
print('DONE', file=log, flush=True)
