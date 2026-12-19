#!/usr/bin/env python3
"""Generates the 'topics-*' groups of scripts/related-resources.json for the previous-bac pages
(/topics/bac-2025, /topics/bac-2024, /topics/bac-archives). Only links to pages that exist on disk.
Run:  python3 scripts/gen-topic-recs.py && python3 scripts/build-related.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFGP = os.path.join(ROOT, 'scripts', 'related-resources.json')
CFG = json.load(open(CFGP, encoding='utf8'))
def exists(u): return os.path.exists(os.path.join(ROOT, u.strip('/') + '.html'))

STREAMS = {'ge':'ge','le':'le','lp':'lp','matheleme':'math','sci':'sci','tech':'tech'}   # topics dir -> shuba/resources key
SUBJ = {  # topic slug: (arabic, resources dir, excellence file, archive file, channel-exams slug)
 'math':('الرياضيات','math','math','math','math'),
 'arabe':('اللغة العربية','arabic','arabic','arabe','arabic'),
 'francais':('اللغة الفرنسية','french','french','francais','french'),
 'anglais':('اللغة الإنجليزية','english','english','anglais','english'),
 'allemand':('اللغة الألمانية','german','german','allemand','german'),
 'espagnol':('اللغة الإسبانية','spanish','spanish','espagnol','spanish'),
 'italien':('اللغة الإيطالية','italian','italian','italien','italian'),
 'tamazight':('اللغة الأمازيغية','Tamaziɣt',None,'tamazight',None),
 'islamique':('العلوم الإسلامية','islamics','islamic','islamique','islamic'),
 'histoire-geo':('التاريخ والجغرافيا','hist-geo','histgeo','histoire-geo','history-geography'),
 'philosophie':('الفلسفة','philo',None,'philosophie','philosophy'),
 'loi':('القانون','law','law','loi','law'),
 'compta':('التسيير المحاسبي والمالي','accounting','compta','compta','accounting'),
 'economie':('الاقتصاد والمناجمنت','economics','econ','economie','economics'),
 'physique':('الفيزياء','physics','physics','physique','physics'),
 'sciences-nat':('العلوم الطبيعية','science','biology','sciences-nat','science'),
 'elec':('الهندسة الكهربائية','electrical-engineering','elec','electrique',None),
 'genie-civil':('الهندسة المدنية','civil-engineering','civil','civil',None),
 'mecanique':('الهندسة الميكانيكية','mechanical-engineering','meca','mecanique',None),
 'procedes':('هندسة الطرائق','road-engineering','process','routes',None),
}
CHANNEL = {'ge':'management','le':'languages','lp':'literature','matheleme':'math','sci':'science','tech':'tech'}
YEARS = ['2026','2025','2024']
def topic_url(y, st, kind, x):
    return f'/bac-2026/{st}/{kind}/{x}' if y == '2026' else f'/topics/bac-{y}/{st}/{kind}/{x}'

def cards_for(st, x, ar, kind, year):
    """returns ordered list of (key, card) candidates by role"""
    rs = STREAMS[st]; _, rx, ex, ax, cx = SUBJ[x]
    c = {}
    word = 'موضوع' if kind == 'topics' else 'تصحيح'
    others = [y for y in YEARS if y != year]
    if year != 'archives':
        others.sort(key=lambda y: abs(int(y) - int(year)) + (0 if int(y) > int(year) else .5))
    for y in others:
        u = topic_url(y, st, kind, x)
        if exists(u):
            c.setdefault('year', []).append((u, dict(icon='fa-file-contract' if kind=='topics' else 'fa-pen-alt',
                title=f'{word} {ar} بكالوريا {y}', desc='جرّب موضوعًا من دورة أخرى بنفس الشعبة' if kind=='topics' else 'قارن طريقة الحل مع دورة أخرى', cta='افتح الموضوع' if kind=='topics' else 'افتح التصحيح')))
    if year != 'archives':
        u = f'/topics/bac-archives/{st}/{ax}'
        if exists(u): c['arch'] = [(u, dict(icon='fa-folder-open', title=f'تجميعية بكالوريات {ar}', desc='مواضيع الدورات السابقة قبل 2024 في ملف واحد', cta='افتح التجميعية'))]
    u = f'/resources/{rs}/{rx}'
    if exists(u): c['res'] = [(u, dict(icon='fa-book-open', title=f'ملخصات وتمارين {ar}', desc='راجع دروس المادة وطبّق عليها قبل الموضوع التالي', cta='تصفّح المراجعة'))]
    if ex and exists(f'/topics/excellence-topics/{rs}/{ex}'):
        c['exc'] = [(f'/topics/excellence-topics/{rs}/{ex}', dict(icon='fa-medal', title=f'مواضيع التميز في {ar}', desc='مواضيع مقترحة للتدرب بمستوى أعلى', cta='افتح المواضيع'))]
    if cx:
        for u in (f'/topics/channel-exams/{CHANNEL[st]}/2026/{cx}', f'/topics/channel-exams/{CHANNEL[st]}/{cx}'):
            if exists(u):
                c['chan'] = [(u, dict(icon='fa-graduation-cap', title=f'بكالوريا تجريبية في {ar}', desc='امتحان تجريبي حصري من قناتنا للتدرّب بشروط الامتحان', cta='افتح الامتحان'))]; break
    return c

def pick(c, order, n=4):
    out = []
    for role in order:
        for item in c.get(role, []):
            if len(out) < n and item[0] not in [o[0] for o in out]: out.append(item)
            break  # one per role first pass
    for role in order:  # second pass: fill from remaining items (e.g. a second year)
        for item in c.get(role, []):
            if len(out) < n and item[0] not in [o[0] for o in out]: out.append(item)
    return out

groups = {k: v for k, v in CFG['groups'].items() if not k.startswith('topics-')}
total = 0
for year in ['2025', '2024', 'archives']:
    for st, sk in STREAMS.items():
        base = 'bac-archives' if year == 'archives' else f'bac-{year}'
        for kind in (['topics', 'solutions'] if year != 'archives' else [None]):
            sub = os.path.join(ROOT, 'topics', base, st, *( [kind] if kind else [] ))
            if not os.path.isdir(sub): continue
            pages, catalog = {}, {}
            for f in sorted(os.listdir(sub)):
                if not f.endswith('.html'): continue
                x = f[:-5]
                if year == 'archives':   # file name is the archive slug; find topic slug
                    x = next((k for k, v in SUBJ.items() if v[3] == x), None)
                    if not x: continue
                if x not in SUBJ: continue
                ar = SUBJ[x][0]
                c = cards_for(st, x, ar, kind or 'topics', year)
                if year == 'archives': order, badge = ['year', 'res', 'exc', 'chan'], 'تدرّب أكثر'
                elif kind == 'topics': order, badge = ['year', 'arch', 'res', 'exc', 'chan'], 'جرّب موضوعًا آخر'
                else: order, badge = ['res', 'year', 'arch', 'exc', 'chan'], 'راجع نقاط ضعفك'
                chosen = pick(c, order)
                if len(chosen) < 2: continue
                keys = []
                for u, card in chosen:
                    catalog[u] = dict(card, url=u); keys.append(u)
                slug = f[:-5]
                pages[slug] = dict(badge=badge, heading=f'تابع تحضيرك في {ar} — {{shuba}}', recommend=keys)
            if pages:
                gk = f'topics-{year}-{kind or "all"}-{st}'
                path = f'/topics/{base}/{st}' + (f'/{kind}' if kind else '') + '/{slug}'
                groups[gk] = dict(path=path, heading='تابع تحضيرك — {shuba}', streams=[sk], catalog=catalog, pages=pages)
                total += len(pages)
CFG['groups'] = groups
json.dump(CFG, open(CFGP, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
print('pages with cards:', total)
