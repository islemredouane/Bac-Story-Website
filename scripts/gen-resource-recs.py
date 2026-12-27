#!/usr/bin/env python3
"""Builds recommendation cards for resource pages of subjects that have no hand-written flow
(philosophy, Arabic, Islamic sciences, history-geography, English, languages, law ...).
For each leaf page (one that has a .pdf-viewer) of resources/<stream>/<dir>/ it writes 4 cards:
  1. the next leaf in curriculum order inside the same section (order = the hub pages' button order)
  2. the page's own section hub ("all pages of this lesson") or the previous leaf
  3-4. by learning stage:  learn  -> subject plan (or monthly plans) + a real bac topic
                           practice -> timed simulation + a real bac topic
                           exam -> timed simulation + the official solution
Only existing pages are linked. Groups are named 'auto-<key>-<stream>' and rewritten on every run.
  python3 scripts/gen-resource-recs.py [key ...] && python3 scripts/build-related.py"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFGP = os.path.join(ROOT, 'scripts', 'related-resources.json')
CFG = json.load(open(CFGP, encoding='utf8'))
def exists(u): return os.path.exists(os.path.join(ROOT, u.strip('/') + '.html'))
def read(p): return open(os.path.join(ROOT, p), encoding='utf8').read()

TOPIC_ST = {'ge': 'ge', 'le': 'le', 'lp': 'lp', 'math': 'matheleme', 'sci': 'sci', 'tech': 'tech'}
SIM_ST = {'ge': 'management', 'lp': 'literature', 'math': 'math', 'sci': 'science'}
LEARN = r'(^|/)(resume|resumes|summary|summaries|program|moktasabat|mindmaps?|lessons?|dorous|mulakhas\w*)(/|$)'
EXAM = r'(^|/)(preparation|annales|exams?|bac\w*|foroud|tajmi3iyat|mawadi3|topics?)(/|$)'
# key: (resources dir, arabic name, bac topic slug, simulation slug, excellence file, subject-plan slug)
SUBJ = {
 'philo': ('philo', 'الفلسفة', 'philosophie', 'philosophy', None, None),
 'islamics': ('islamics', 'العلوم الإسلامية', 'islamique', 'islamic-sciences', 'islamic', 'islamic'),
 'arabic': ('arabic', 'اللغة العربية', 'arabe', 'arabic', 'arabic', 'arabic'),
 'hist-geo': ('hist-geo', 'التاريخ والجغرافيا', 'histoire-geo', 'history-geography', 'histgeo', 'history-geography'),
 'english': ('english', 'اللغة الإنجليزية', 'anglais', 'english', 'english', 'english'),
 'tamazight': ('Tamaziɣt', 'اللغة الأمازيغية', 'tamazight', None, None, None),
 'german': ('german', 'اللغة الألمانية', 'allemand', 'german', 'german', None),
 'spanish': ('spanish', 'اللغة الإسبانية', 'espagnol', 'spanish', 'spanish', None),
 'italian': ('italian', 'اللغة الإيطالية', 'italien', 'italian', 'italian', None),
 'accounting': ('accounting', 'التسيير المحاسبي والمالي', 'compta', 'accounting', 'compta', None),
 'economics': ('economics', 'الاقتصاد والمناجمنت', 'economie', 'economics', 'econ', None),
 'law': ('law', 'القانون', 'loi', 'law', 'law', None),
}
LANG_SIM = {'german': '/simulation/german/german', 'spanish': '/simulation/spanish/spanish', 'italian': '/simulation/italian/italian'}

def meta(path):
    """(is_leaf, children[list of hrefs inside own path], title)"""
    h = read(path)
    t = re.search(r'<h2[^>]*>(.*?)</h2>', h, re.S)
    title = re.sub(r'<[^>]+>', '', t.group(1)).replace(' — ', ' - ').split(' - ')[0].strip() if t else ''
    leaf = 'class="pdf-viewer"' in h and re.search(r'class="pdf-viewer".*?</section>\n', h, re.S) is not None
    own = '/' + path[:-5]
    kids = [k for k in re.findall(r'<a class="main-btn" href="([^"#?]+)"', h) if k.startswith(own + '/')]
    return leaf, kids, title

def build(key, spec, rs):
    d, ar, topic, sim, exc, plan = spec
    base = f'resources/{rs}/{d}'
    if not os.path.exists(os.path.join(ROOT, base + '.html')) and not os.path.isdir(os.path.join(ROOT, base)): return None
    ts = TOPIC_ST[rs]
    pages = {}
    for root, _, fs in os.walk(os.path.join(ROOT, base)):
        for f in fs:
            if f.endswith('.html'): pages['/' + os.path.relpath(os.path.join(root, f), ROOT)[:-5].replace(os.sep, '/')] = None
    info = {}
    for u in pages: info[u] = meta(u.strip('/') + '.html')
    # curriculum order: DFS through hubs by button order, then any page not reached
    order, seen = [], set()
    def dfs(u):
        if u in seen or u not in info: return
        seen.add(u); order.append(u)
        for k in info[u][1]: dfs(k)
    dfs('/' + base)
    for u in sorted(info):
        if u not in seen: order.append(u)
    leaves = [u for u in order if info[u][0]]
    if not leaves: return None
    def section(u): return u[len('/' + base) + 1:].split('/')[0]
    simu = LANG_SIM.get(key) or (f'/simulation/{SIM_ST[rs]}/{sim}' if sim and rs in SIM_ST else ('/simulation/technical' if sim and rs == 'tech' else ('/simulation/languages' if sim and rs == 'le' else None)))
    picker = simu in ('/simulation/technical', '/simulation/languages')
    tail = {
      'sim': (simu, dict(icon='fa-stopwatch', title=f'محاكاة بكالوريا {ar}' if picker else f'محاكاة {ar} بالمؤقت',
              desc='اختر تخصصك ثم ابدأ الاختبار بمؤقت' if picker else 'طبّق ما راجعته في اختبار بمؤقت، والتصحيح بعد أن تنتهي', cta='ابدأ المحاكاة')) if simu else None,
      'topic': (f'/bac-2026/{ts}/topics/{topic}', dict(icon='fa-file-signature', title=f'موضوع {ar} بكالوريا 2026', desc='اختبر نفسك على موضوع رسمي حقيقي', cta='افتح الموضوع')),
      'sol': (f'/bac-2026/{ts}/solutions/{topic}', dict(icon='fa-check-double', title=f'تصحيح {ar} بكالوريا 2026', desc='قارن حلّك بالتصحيح النموذجي', cta='افتح التصحيح')),
      'exc': (f'/topics/excellence-topics/{rs}/{exc}', dict(icon='fa-medal', title=f'مواضيع التميز في {ar}', desc='مواضيع أصعب لمن يطمح إلى علامة كاملة', cta='افتح المواضيع')) if exc else None,
      'subjplan': (f'/plans/subject-plans/{plan}', dict(icon='fa-list-check', title=f'خطة مراجعة {ar}', desc='ترتيب المراجعة أسبوعًا بأسبوع', cta='افتح الخطة')) if plan else None,
      'bactopics': ('/topics/bac-topics', dict(icon='fa-folder-open', title='مواضيع البكالوريا', desc='تصفّح مواضيع البكالوريا حسب السنة والشعبة', cta='تصفّح المواضيع')),
      'plans': ('/plans/monthly', dict(icon='fa-medal', title='خطط التميز الشهرية', desc='خطة مراجعة لكل شهر', cta='تصفّح الخطط')),
    }
    tail = {k: v for k, v in tail.items() if v and exists(v[0])}
    catalog, outpages = {}, {}
    prefix = '/' + base + '/'
    def put(u, icon, title, desc, cta):
        k = u[len(prefix):] if u.startswith(prefix) else u
        catalog[k] = dict(icon=icon, title=title or ar, desc=desc, cta=cta, url=u); return k
    for u in leaves:
        par = u.rsplit('/', 1)[0]
        same = [x for x in leaves if x.rsplit('/', 1)[0] == par]               # siblings under the same hub
        if len(same) < 2: same = [x for x in leaves if section(x) == section(u)]   # else the whole top-level section
        if len(same) < 2: same = leaves                                           # else the subject in curriculum order
        i = same.index(u)
        picks = []
        nxt = same[i + 1] if i + 1 < len(same) else (same[i - 1] if i > 0 else None)
        if nxt: picks.append(put(nxt, 'fa-file-alt', info[nxt][2], 'تابع بالصفحة التالية في نفس القسم' if i + 1 < len(same) else 'ارجع إلى الصفحة السابقة في القسم', 'افتح الصفحة'))
        parent = u.rsplit('/', 1)[0]
        if parent != '/' + base and parent in info and parent != u:
            picks.append(put(parent, 'fa-folder-open', f'كل صفحات: {info[parent][2]}', 'تصفّح كل ملفات هذا القسم', 'تصفّح القسم'))
        else:
            alt = same[i + 2] if i + 2 < len(same) else (same[i - 2] if i >= 2 else None)
            if alt and alt != nxt: picks.append(put(alt, 'fa-file-alt', info[alt][2], 'صفحة أخرى في نفس القسم', 'افتح الصفحة'))
        rel = u[len(prefix):]
        # pools are ordered by relevance to the stage; the starting point rotates per page so the
        # tail cards are spread across simulation, bac topic, solution, excellence, plans, topics hub
        if re.search(EXAM, rel): pool, badge = ['sim', 'sol', 'topic', 'exc', 'bactopics'], 'بعد المراجعة'
        elif re.search(LEARN, rel): pool, badge = ['subjplan', 'topic', 'sim', 'plans', 'exc', 'bactopics'], 'التالي'
        else: pool, badge = ['sim', 'topic', 'exc', 'sol', 'plans', 'bactopics'], 'التالي'
        pool = [k for k in pool if k in tail]
        r = leaves.index(u)
        for j in range(len(pool)):
            if len(picks) >= 4: break
            k = pool[(r + j) % len(pool)]
            if tail[k][0] in [catalog[x]['url'] for x in picks if x in catalog]: continue
            key = 'x-' + k; catalog[key] = dict(tail[k][1], url=tail[k][0]); picks.append(key)
        picks = picks[:4]
        if len(picks) >= 3: outpages[rel] = dict(badge=badge, recommend=picks)
    if not outpages: return None
    return dict(path='/resources/{stream}/' + d + '/{slug}', heading=f'أكمل مراجعتك في {ar} - {{shuba}}', streams=[rs], catalog=catalog, pages=outpages)

keys = sys.argv[1:] or list(SUBJ)
CFG['groups'] = {k: v for k, v in CFG['groups'].items() if not any(k.startswith(f'auto-{x}-') for x in keys)}
tot = 0
for key in keys:
    for rs in TOPIC_ST:
        g = build(key, SUBJ[key], rs)
        if g: CFG['groups'][f'auto-{key}-{rs}'] = g; tot += len(g['pages'])
json.dump(CFG, open(CFGP, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
print('pages:', tot)
