#!/usr/bin/env python3
"""Regenerates the 'oqba' group of scripts/related-resources.json from the pages that exist under /oqba.
Every Okba page (year hubs, subject hubs, stream/subject pages) gets exactly 4 "recommended next" cards:
  1 (featured)  the same subject (and stream, when it has one) in the newest other year
  2             the same subject in the next most recent year
  3             the revision resources of that subject / stream (summaries, exercises)
  4             the monthly-style study plan of that subject, or the plans index
Run it after adding Okba pages, then:  python3 scripts/build-related.py  &&  python3 scripts/stamp-versions.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OQ = os.path.join(ROOT, 'oqba')
SUBJ = {'math': ('الرياضيات', 'fa-calculator'), 'physics': ('العلوم الفيزيائية', 'fa-atom'), 'science': ('العلوم الطبيعية', 'fa-dna'),
        'islamics': ('العلوم الإسلامية', 'fa-mosque'), 'english': ('اللغة الإنجليزية', 'fa-language'), 'arabic': ('اللغة العربية', 'fa-pen-nib'),
        'french': ('اللغة الفرنسية', 'fa-language'), 'history-geography': ('التاريخ و الجغرافيا', 'fa-globe-americas'), 'philosophy': ('الفلسفة', 'fa-brain'),
        'civil-engineering': ('الهندسة المدنية', 'fa-hard-hat'), 'electrical-engineering': ('الهندسة الكهربائية', 'fa-car-battery'),
        'mechanical-engineering': ('الهندسة الميكانيكية', 'fa-cogs'), 'methods-engineering': ('هندسة الطرائق', 'fa-road')}
STREAM = {'math': 'شعبة رياضيات', 'science': 'شعبة علوم تجريبية', 'technical': 'شعبة تقني رياضي', 'experimental': 'مواضيع تجريبية', 'term-2': 'اختبارات الفصل الثاني'}
RES_CODE = {'math': 'math', 'science': 'sci', 'technical': 'tech'}
RES_TECH = {'civil-engineering': 'civil-engineering', 'electrical-engineering': 'electrical-engineering', 'mechanical-engineering': 'mechanical-engineering', 'methods-engineering': 'road-engineering'}
RES_DIR = {'math': 'math', 'physics': 'physics', 'science': 'science'}
PLAN = {'arabic': 'arabic', 'english': 'english', 'french': 'french', 'history-geography': 'history-geography', 'islamics': 'islamic'}

nodes = {}
for dp, dn, fn in os.walk(OQ):
    for f in fn:
        if not f.endswith('.html'): continue
        rel = os.path.relpath(os.path.join(dp, f), OQ)[:-5]
        parts = rel.split('/')
        if not re.match(r'20\d\d$', parts[0]): continue
        nodes[rel] = dict(year=int(parts[0]), subject=parts[1] if len(parts) > 1 else None, stream=parts[2] if len(parts) > 2 else None)
exact = {(n['year'], n['subject'], n['stream']): k for k, n in nodes.items()}
years = sorted({n['year'] for n in nodes.values()}, reverse=True)

def find(year, subject, stream):
    return exact.get((year, subject, stream)) or exact.get((year, subject, None))

def title_of(k):
    n = nodes[k]
    if n['subject'] is None: return 'باقات عقبة بن نافع %d' % n['year']
    t = SUBJ[n['subject']][0]
    if n['stream']: t += ' (%s)' % STREAM[n['stream']]
    return '%s — باقة %d' % (t, n['year'])

def desc_of(k):
    n = nodes[k]
    if n['subject'] is None: return 'كل مواد وشعب دورة %d في صفحة واحدة' % n['year']
    if n['year'] == 2027: return 'ملفات دورة 2027 الأحدث، وتُضاف إليها الاختبارات فور صدورها'
    return 'مواضيع ونماذج اختبارات لدورة %d بصيغة PDF' % n['year']

catalog, pages = {}, {}
def add_cat(key, **v): catalog.setdefault(key, v)

for k, n in sorted(nodes.items()):
    y, s, st = n['year'], n['subject'], n['stream']
    cands, seen = [], {k}
    for y2 in years:
        if y2 == y: continue
        t = find(y2, s, st) if s else exact.get((y2, None, None))
        if t and t not in seen:
            seen.add(t); cands.append(t)
    # newest other year first when the page is older than 2027, otherwise the closest earlier year first
    cands = cands[:2]
    recs, kinds = [], []
    for t in cands:
        key = 'p:' + t
        add_cat(key, url='/oqba/' + t, icon=SUBJ[nodes[t]['subject']][1] if nodes[t]['subject'] else 'fa-calendar-alt', title=title_of(t), desc=desc_of(t), cta='افتح الباقة')
        recs.append(key)
    # resources card
    if s in RES_TECH:
        rk, ru, rt = 'res:tech/' + RES_TECH[s], '/resources/tech/' + RES_TECH[s], 'ملخصات وتمارين %s — شعبة تقني رياضي' % SUBJ[s][0]
    elif s in RES_DIR and st in RES_CODE:
        rk, ru, rt = 'res:%s/%s' % (RES_CODE[st], RES_DIR[s]), '/resources/%s/%s' % (RES_CODE[st], RES_DIR[s]), 'ملخصات وتمارين %s — %s' % (SUBJ[s][0], STREAM[st])
    elif s:
        rk, ru, rt = 'res:all:' + s, '/resources', 'ملخصات وتمارين %s' % SUBJ[s][0]
    else:
        rk, ru, rt = 'res:all-years', '/resources', 'ملخصات وتمارين كل المواد'
    add_cat(rk, url=ru, icon='fa-book-open', title=rt, desc=('ملخصات وأفكار وتمارين مرتبة حسب الدروس لمراجعة المادة' if (s in RES_TECH or (s in RES_DIR and st in RES_CODE)) else 'اختر شعبتك لتصل إلى ملخصات وتمارين المادة') if s else 'اختر شعبتك والمادة لتصل إلى الملخصات والتمارين', cta='ابدأ المراجعة')
    if s in RES_TECH or (s in RES_DIR and st in RES_CODE): pass
    else:
        catalog[rk]['title'] = rt
    # plan card
    if s in PLAN:
        pk, pu, pt, pd_ = 'plan:' + PLAN[s], '/plans/subject-plans/' + PLAN[s], 'خطة مراجعة %s' % SUBJ[s][0], 'خطة تميز منظّمة تقسّم المادة على أسابيع المراجعة'
    else:
        pk, pu, pt, pd_ = 'plan:index', '/plans/subject-plans', 'خطط التميز للمواد', 'خطة مراجعة منظّمة لكل مادة'
    add_cat(pk, url=pu, icon='fa-bullseye', title=pt, desc=pd_, cta='تصفّح الخطط' if pk == 'plan:index' else 'افتح الخطة')
    recs += [rk, pk]
    # pad to exactly 4 distinct cards
    for extra, (ek, eu, et, ed, ei, ec) in [('s', ('plan:index', '/plans/subject-plans', 'خطط التميز للمواد', 'خطة مراجعة منظّمة لكل مادة', 'fa-bullseye', 'تصفّح الخطط')),
                                           ('c', ('tool:countdown', '/tools/countdown', 'العدّ التنازلي للبكالوريا', 'كم بقي من الأيام على كل مرحلة من مراحل التحضير', 'fa-hourglass-half', 'افتح العداد'))]:
        if len(recs) < 4 and ek not in recs:
            add_cat(ek, url=eu, icon=ei, title=et, desc=ed, cta=ec); recs.append(ek)
    assert len(recs) == 4 and len(set(recs)) == 4, (k, recs)
    newer = cands and nodes[cands[0]]['year'] > y
    pages[k] = dict(badge='الأحدث' if newer else 'التالي', recommend=recs)

cfg_path = os.path.join(ROOT, 'scripts', 'related-resources.json')
cfg = json.load(open(cfg_path, encoding='utf8'))
cfg['groups']['oqba'] = dict(path='/oqba/{slug}', heading='تابع تحضيرك مع باقات عقبة بن نافع', catalog=catalog, pages=pages)
json.dump(cfg, open(cfg_path, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
open(cfg_path, 'a').write('\n')
print(len(pages), 'pages,', len(catalog), 'catalog entries')
