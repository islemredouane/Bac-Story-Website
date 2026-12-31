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
 'elec':('الهندسة الكهربائية','electrical-engineering','elec','electrique','electrical'),
 'genie-civil':('الهندسة المدنية','civil-engineering','civil','civil','civil'),
 'mecanique':('الهندسة الميكانيكية','mechanical-engineering','meca','mecanique','mechanical'),
 'procedes':('هندسة الطرائق','road-engineering','process','routes','methods'),
}
SIMS = {'ge':'management','lp':'literature','matheleme':'math','sci':'science'}
SIMX = {'math':'math','arabe':'arabic','francais':'french','anglais':'english','islamique':'islamic-sciences','histoire-geo':'history-geography',
        'philosophie':'philosophy','loi':'law','compta':'accounting','economie':'economics','physique':'physics','sciences-nat':'natural-sciences',
        'allemand':'german','espagnol':'spanish','italien':'italian'}
SIMTECH = {'elec':'electrical-engineering','genie-civil':'civil-engineering','mecanique':'mechanical-engineering','procedes':'process-engineering'}
def sim_url(st, x):
    """simulation page for a subject, or the speciality picker when the subject exists in several specialities"""
    if x in SIMTECH: return f'/simulation/{SIMTECH[x]}/technology', False
    if x in ('allemand','espagnol','italien'): return f'/simulation/{SIMX[x]}/{SIMX[x]}', False
    if x not in SIMX: return None, False
    if st in SIMS: return f'/simulation/{SIMS[st]}/{SIMX[x]}', False
    return ('/simulation/languages' if st == 'le' else '/simulation/technical'), True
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
    if year in YEARS:
        others.sort(key=lambda y: abs(int(y) - int(year)) + (0 if int(y) > int(year) else .5))
    for y in others:
        u = topic_url(y, st, kind, x)
        if exists(u):
            c.setdefault('year', []).append((u, dict(icon='fa-file-contract' if kind=='topics' else 'fa-pen-alt',
                title=f'{word} {ar} بكالوريا {y}', desc='جرّب موضوعًا من دورة أخرى بنفس الشعبة' if kind=='topics' else 'قارن طريقة الحل مع دورة أخرى', cta='افتح الموضوع' if kind=='topics' else 'افتح التصحيح')))
    if year != 'archives':
        u = f'/topics/bac-archives/{st}/{ax}'
        if exists(u): c['arch'] = [(u, dict(icon='fa-folder-open', title=f'تجميعية بكالوريات {ar}', desc='مواضيع وحلول 2008-2026 في ملف واحد', cta='افتح التجميعية'))]
    u = f'/resources/{rs}/{rx}'
    if exists(u): c['res'] = [(u, dict(icon='fa-book-open', title=f'ملخصات وتمارين {ar}', desc='راجع دروس المادة وطبّق عليها قبل الموضوع التالي', cta='تصفّح المراجعة'))]
    su, picker = sim_url(st, x)
    if su and exists(su):
        c['sim'] = [(su, dict(icon='fa-stopwatch', title=f'محاكاة بكالوريا {ar}' if picker else f'محاكاة {ar} بالمؤقت',
            desc='اختر تخصصك ثم ابدأ الاختبار بمؤقت' if picker else 'اختبر نفسك في ظروف الامتحان الحقيقي مع التصحيح بعده',
            cta='ابدأ المحاكاة'))]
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

GEN = ('topics-', 'exc-', 'chan-', 'ach-')
groups = {k: v for k, v in CFG['groups'].items() if not k.startswith(GEN)}
total = 0
EXC2X = {v[2]: k for k, v in SUBJ.items() if v[2]}
CH2X = {v[4]: k for k, v in SUBJ.items() if v[4]}
CH_REV = {v: k for k, v in CHANNEL.items()}          # channel dir -> topics stream
EXC_ST = {'ge':'ge','le':'le','lp':'lp','math':'matheleme','sci':'sci','tech':'tech'}

def emit(gk, path, sk, pages, catalog):
    global total
    if pages:
        groups[gk] = dict(path=path, heading='تابع تحضيرك - {shuba}', streams=[sk], catalog=catalog, pages=pages)
        total += len(pages)

def add(pages, catalog, slug, chosen, badge, ar, minimum=2):
    if len(chosen) < minimum: return
    keys = []
    import zlib
    for u, card in chosen:
        k = u if catalog.get(u, card)['title'] == card['title'] else f"{u}#{zlib.crc32(card['title'].encode()):08x}"
        catalog[k] = dict(card, url=u); keys.append(k)
    pages[slug] = dict(badge=badge, heading=f'تابع تحضيرك في {ar} - {{shuba}}', recommend=keys)

# 1) official bac pages: 2026, 2025, 2024 topics/solutions + archives
for year in ['2026', '2025', '2024', 'archives']:
    for st, sk in STREAMS.items():
        base = 'bac-archives' if year == 'archives' else f'bac-{year}'
        for kind in (['topics', 'solutions'] if year != 'archives' else [None]):
            root = os.path.join(ROOT, base if year == '2026' else os.path.join('topics', base), st, *([kind] if kind else []))
            if not os.path.isdir(root): continue
            pages, catalog = {}, {}
            for f in sorted(os.listdir(root)):
                if not f.endswith('.html'): continue
                x = f[:-5]
                if year == 'archives': x = next((k for k, v in SUBJ.items() if v[3] == x), None)
                if not x or x not in SUBJ: continue
                ar = SUBJ[x][0]
                c = cards_for(st, x, ar, kind or 'topics', year)
                if year == 'archives': order, badge = ['year', 'sim', 'res', 'exc', 'chan'], 'تدرّب أكثر'
                elif kind == 'topics': order, badge = ['year', 'sim', 'arch', 'res', 'exc', 'chan'], 'جرّب موضوعًا آخر'
                else: order, badge = ['res', 'year', 'sim', 'arch', 'exc', 'chan'], 'راجع نقاط ضعفك'
                add(pages, catalog, f[:-5], pick(c, order), badge, ar)
            path = ('/bac-2026' if year == '2026' else f'/topics/{base}') + f'/{st}' + (f'/{kind}' if kind else '') + '/{slug}'
            emit(f'topics-{year}-{kind or "all"}-{st}', path, sk, pages, catalog)

# 2) excellence topics (tamayoz)
for est, st in EXC_ST.items():
    sk = STREAMS[st]; root = os.path.join(ROOT, 'topics', 'excellence-topics', est)
    pages, catalog = {}, {}
    for f in sorted(os.listdir(root)):
        if f.endswith('.html'):
            h = open(os.path.join(root, f), encoding='utf8').read()
            if 'pdf-viewer' not in h: continue
            ex = f[:-5]; x = EXC2X.get(ex)
            if not x or x not in SUBJ: continue
            ar = SUBJ[x][0]; c = cards_for(st, x, ar, 'topics', 'exc'); c.pop('exc', None)
            for it in c.get('year', []): it[1]['desc'] = 'موضوع رسمي من دورة سابقة بنفس الشعبة'
            add(pages, catalog, ex, pick(c, ['res', 'sim', 'year', 'arch', 'chan']), 'ابدأ بالمراجعة', ar)
    # arabic sub-pages: siblings first
    ad = os.path.join(root, 'arabic')
    if os.path.isdir(ad):
        import re
        hub = open(os.path.join(root, 'arabic.html'), encoding='utf8').read()
        sib = re.findall(r'<a class="main-btn" href="(/topics/excellence-topics/[^"]+/arabic/([^"]+))"><i class="([^"]+)"></i>\s*([^<]+)</a>', hub)
        ar = SUBJ['arabe'][0]; c = cards_for(st, 'arabe', ar, 'topics', 'exc'); c.pop('exc', None)
        for i, (u, slug, icon, title) in enumerate(sib):
            if not os.path.exists(os.path.join(ad, slug + '.html')): continue
            others = [sib[(i + k) % len(sib)] for k in (1, 2)]
            chosen = [(o[0], dict(icon=o[2].replace('fas ', '').replace('fa-solid ', '').strip(), title=o[3].strip(), desc='مواضيع التميز في اللغة العربية', cta='افتح المواضيع')) for o in others if o[0] != u]
            chosen += pick(c, ['res', 'sim', 'year', 'arch', 'chan'], 4 - len(chosen))
            add(pages, catalog, 'arabic/' + slug, chosen[:4], 'تابع في العربية', ar)
    emit(f'exc-{est}', f'/topics/excellence-topics/{est}/{{slug}}', sk, pages, catalog)

# 3) channel mock exams
for cdir, st in CH_REV.items():
    sk = STREAMS[st]; cbase = os.path.join(ROOT, 'topics', 'channel-exams', cdir)
    pages, catalog = {}, {}
    years = [d for d in sorted(os.listdir(cbase)) if os.path.isdir(os.path.join(cbase, d)) and d.isdigit()]
    for yr in (years or [None]):
        folder = os.path.join(cbase, yr) if yr else cbase
        for f in sorted(os.listdir(folder)):
            if not f.endswith('.html'): continue
            if 'pdf-viewer' not in open(os.path.join(folder, f), encoding='utf8').read(): continue
            x = CH2X.get(f[:-5])
            if not x or x not in SUBJ: continue
            ar = SUBJ[x][0]; c = cards_for(st, x, ar, 'topics', 'chan'); c.pop('chan', None)
            chosen = []
            if yr:   # same exam from the other session
                for oy in years:
                    if oy != yr and os.path.exists(os.path.join(cbase, oy, f)):
                        chosen.append((f'/topics/channel-exams/{cdir}/{oy}/{f[:-5]}', dict(icon='fa-graduation-cap', title=f'بكالوريا تجريبية {oy} في {ar}', desc='امتحان تجريبي من دورة أخرى لقناتنا', cta='افتح الامتحان')))
            chosen += pick(c, ['res', 'sim', 'year', 'exc', 'arch'], 4 - len(chosen))
            add(pages, catalog, (yr + '/' if yr else '') + f[:-5], chosen[:4], 'بعد الامتحان التجريبي', ar)
    emit(f'chan-{cdir}', f'/topics/channel-exams/{cdir}/{{slug}}', sk, pages, catalog)

# 4) achbal el-oma
SIMHUB = {'matheleme': '/simulation/math', 'sci': '/simulation/science', 'tech': '/simulation/technical'}
ACH = {'matheleme': 'matheleme', 'sci': 'sci', 'tech': 'tech'}
for f in sorted(os.listdir(os.path.join(ROOT, 'topics', 'achbal-eloma'))):
    if not f.endswith('.html'): continue
    name = f[:-5]; kind, _, st = name.rpartition('-')
    single = {'french': 'francais', 'tamazight': 'tamazight', 'history-geo': 'histoire-geo'}.get(name)
    if single: kind, st = name, 'sci'   # one paper for both scientific streams
    elif st not in STREAMS: continue
    sk = STREAMS[st]; pages, catalog = {}, {}
    gk = f'ach-{name}'
    if single or kind in ('math', 'physique', 'sci'):
        x = single or {'math': 'math', 'physique': 'physique', 'sci': 'sciences-nat'}[kind]; ar = SUBJ[x][0]
        c = cards_for(st, x, ar, 'topics', 'ach')
        add(pages, catalog, name, pick(c, ['res', 'sim', 'year', 'exc', 'chan']), 'ابدأ بالمراجعة', ar)
    else:   # all subjects, one session
        hubs = [(f'/resources/{sk if sk != "math" else "math"}', 'fa-book-open', 'مراجعة جميع المواد', 'ملخصات وتمارين لكل مواد الشعبة', 'تصفّح المراجعة'),
                (f'/topics/bac-2025/{st}', 'fa-file-contract', 'مواضيع وحلول البكالوريا', 'مواضيع رسمية مع التصحيح النموذجي لنفس الشعبة', 'افتح المواضيع'),
                (SIMHUB.get(st, ''), 'fa-stopwatch', 'محاكاة البكالوريا', 'اختبر نفسك بمؤقت في ظروف الامتحان الحقيقي', 'ابدأ المحاكاة'),
                (f'/topics/excellence-topics/{sk}', 'fa-medal', 'مواضيع التميز', 'مواضيع مقترحة للتدرب بمستوى أعلى', 'افتح المواضيع'),
                (f'/topics/channel-exams/{CHANNEL[st]}', 'fa-graduation-cap', 'بكالوريات تجريبية', 'امتحانات تجريبية حصرية من قناتنا', 'افتح الامتحانات')]
        hubs = [h for h in hubs if h[0]] ; hubs.sort(key=lambda h: h[1] == 'fa-medal')
        chosen = [(u, dict(icon=i, title=t, desc=d, cta=cta)) for u, i, t, d, cta in hubs if exists(u)][:4]
        add(pages, catalog, name, chosen, 'ابدأ بالمراجعة', 'جميع المواد')
    emit(gk, f'/topics/achbal-eloma/{{slug}}', sk, pages, catalog)

CFG['groups'] = groups
json.dump(CFG, open(CFGP, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
print('pages with cards:', total)
