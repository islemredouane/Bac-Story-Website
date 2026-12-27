#!/usr/bin/env python3
"""Recommendation cards for the book pages  /resources/books/<stream>/<subject>/<book>.
Cards: 1 the next book of the same subject (or the previous when it is the last one), 2 all books of the
subject, 3 the subject's summaries and lessons for the same stream, 4 one of timed simulation / bac topic /
solution / excellence topics (rotates per page so the same card is not repeated everywhere).
Groups are named 'books-<stream>-<subject>' and rewritten on every run.
  python3 scripts/gen-books-recs.py && python3 scripts/build-related.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFGP = os.path.join(ROOT, 'scripts', 'related-resources.json')
CFG = json.load(open(CFGP, encoding='utf8'))
def exists(u): return os.path.exists(os.path.join(ROOT, u.strip('/') + '.html'))
def read(p): return open(os.path.join(ROOT, p), encoding='utf8').read()
TOPIC_ST = {'ge': 'ge', 'le': 'le', 'lp': 'lp', 'math': 'matheleme', 'sci': 'sci', 'tech': 'tech'}
SIM_ST = {'ge': 'management', 'lp': 'literature', 'math': 'math', 'sci': 'science'}
ENGSIM = {'civil': 'civil-engineering', 'electrical': 'electrical-engineering', 'road': 'process-engineering'}
# books folder: (resources dir, arabic name, bac topic, simulation slug, excellence file)
S = {
 'arabic': ('arabic', 'اللغة العربية', 'arabe', 'arabic', 'arabic'),
 'english': ('english', 'اللغة الإنجليزية', 'anglais', 'english', 'english'),
 'french': ('french', 'اللغة الفرنسية', 'francais', 'french', 'french'),
 'german': ('german', 'اللغة الألمانية', 'allemand', 'german', 'german'),
 'spanish': ('spanish', 'اللغة الإسبانية', 'espagnol', 'spanish', 'spanish'),
 'italian': ('italian', 'اللغة الإيطالية', 'italien', 'italian', 'italian'),
 'hist-geo': ('hist-geo', 'التاريخ والجغرافيا', 'histoire-geo', 'history-geography', 'histgeo'),
 'history': ('hist-geo', 'التاريخ والجغرافيا', 'histoire-geo', 'history-geography', 'histgeo'),
 'philosophy': ('philo', 'الفلسفة', 'philosophie', 'philosophy', None),
 'islamics': ('islamics', 'العلوم الإسلامية', 'islamique', 'islamic-sciences', 'islamic'),
 'math': ('math', 'الرياضيات', 'math', 'math', 'math'),
 'physics': ('physics', 'العلوم الفيزيائية', 'physique', 'physics', 'physics'),
 'science': ('science', 'العلوم الطبيعية', 'sciences-nat', 'natural-sciences', 'biology'),
 'accounting': ('accounting', 'التسيير المحاسبي والمالي', 'compta', 'accounting', 'compta'),
 'economics': ('economics', 'الاقتصاد والمناجمنت', 'economie', 'economics', 'econ'),
 'law': ('law', 'القانون', 'loi', 'law', 'law'),
 'civil': ('civil-engineering', 'الهندسة المدنية', 'genie-civil', 'technology', 'civil'),
 'electrical': ('electrical-engineering', 'الهندسة الكهربائية', 'elec', 'technology', 'elec'),
 'road': ('road-engineering', 'هندسة الطرائق', 'procedes', 'technology', 'process'),
}
def title(path):
    h = read(path); t = re.search(r'<h2[^>]*>(.*?)</h2>', h, re.S)
    return re.sub(r'<[^>]+>', '', t.group(1)).replace(' — ', ' - ').split(' - ')[0].strip() if t else ''
def order(hub, base):
    """books in hub-button order, then any others"""
    out = []
    if exists(hub):
        out = [k for k in re.findall(r'<a class="main-btn" href="([^"#?]+)"', read(hub[1:] + '.html')) if k.startswith(base + '/') and exists(k)]
    return out
def sim_url(st, subj, sim):
    if subj in ENGSIM: return f'/simulation/{ENGSIM[subj]}/technology'
    if subj in ('german', 'spanish', 'italian'): return f'/simulation/{subj}/{subj}'
    if st in SIM_ST: return f'/simulation/{SIM_ST[st]}/{sim}'
    return '/simulation/technical' if st == 'tech' else '/simulation/languages'

CFG['groups'] = {k: v for k, v in CFG['groups'].items() if not k.startswith('books-')}
tot = 0
for st in TOPIC_ST:
    bdir = f'resources/books/{st}'
    for subj in sorted(d for d in os.listdir(os.path.join(ROOT, bdir)) if os.path.isdir(os.path.join(ROOT, bdir, d))):
        if subj not in S: print('skip', st, subj); continue
        rdir, ar, topic, sim, exc = S[subj]
        base = f'/{bdir}/{subj}'
        files = sorted(f[:-5] for f in os.listdir(os.path.join(ROOT, bdir, subj)) if f.endswith('.html'))
        ordered = [u.rsplit('/', 1)[1] for u in order(base, base)]
        books = [b for b in ordered if b in files] + [b for b in files if b not in ordered]
        books = [b for b in books if 'class="pdf-viewer"' in read(f'{bdir}/{subj}/{b}.html')]
        if not books: continue
        ts = TOPIC_ST[st]
        tail = {
          'sim': (sim_url(st, subj, sim), ('fa-stopwatch', f'محاكاة بكالوريا {ar}', 'طبّق ما راجعته في اختبار بمؤقت، والتصحيح بعد أن تنتهي', 'ابدأ المحاكاة')),
          'topic': (f'/bac-2026/{ts}/topics/{topic}', ('fa-file-signature', f'موضوع {ar} بكالوريا 2026', 'اختبر نفسك على موضوع رسمي حقيقي', 'افتح الموضوع')),
          'sol': (f'/bac-2026/{ts}/solutions/{topic}', ('fa-check-double', f'تصحيح {ar} بكالوريا 2026', 'قارن حلّك بالتصحيح النموذجي', 'افتح التصحيح')),
          'exc': (f'/topics/excellence-topics/{st}/{exc}' if exc else '', ('fa-medal', f'مواضيع التميز في {ar}', 'مواضيع أصعب لمن يطمح إلى علامة كاملة', 'افتح المواضيع')),
          'bt': ('/topics/bac-topics', ('fa-folder-open', 'مواضيع البكالوريا', 'تصفّح مواضيع البكالوريا حسب السنة والشعبة', 'تصفّح المواضيع')),
        }
        tail = {k: v for k, v in tail.items() if v[0] and exists(v[0])}
        pool = [k for k in ['topic', 'sim', 'sol', 'exc', 'bt'] if k in tail]
        cat, pages = {}, {}
        def put(key, url, icon, t, d, cta): cat[key] = dict(icon=icon, title=t, desc=d, cta=cta, url=url)
        res_hub = f'/resources/{st}/{rdir}'
        for i, b in enumerate(books):
            picks = []
            others = [x for x in books if x != b]
            if others:
                nx = books[i + 1] if i + 1 < len(books) else books[i - 1]
                put('book-' + nx, f'{base}/{nx}', 'fa-book', title(f'{bdir}/{subj}/{nx}.html'), 'كتاب آخر لنفس المادة' if i + 1 >= len(books) else 'الكتاب التالي لنفس المادة', 'افتح الكتاب'); picks.append('book-' + nx)
            if exists(base) and len(books) > 1 or not picks:
                put('hub', base, 'fa-books' if False else 'fa-layer-group', f'كل كتب {ar}', 'تصفّح كل الكتب والسلاسل المتوفرة لهذه المادة', 'تصفّح الكتب'); picks.append('hub')
            if exists(res_hub):
                put('res', res_hub, 'fa-file-alt', f'ملخصات ودروس {ar}', 'ملخصات وملفات المراجعة لنفس المادة', 'افتح الملخصات'); picks.append('res')
            for j in range(len(pool)):
                if len(picks) >= 4: break
                k = pool[(i + j) % len(pool)]
                put('x-' + k, tail[k][0], *tail[k][1][:1], *tail[k][1][1:]); picks.append('x-' + k)
            if len(picks) >= 4: pages[b] = dict(badge='كتاب مقترح' if picks[0].startswith('book-') else 'التالي', recommend=picks[:4])
        if pages:
            CFG['groups'][f'books-{st}-{subj}'] = dict(path=f'/resources/books/{{stream}}/{subj}/{{slug}}', heading=f'أكمل مراجعتك في {ar} - {{shuba}}', streams=[st], catalog=cat, pages=pages)
            tot += len(pages)
json.dump(CFG, open(CFGP, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
print('pages:', tot)
