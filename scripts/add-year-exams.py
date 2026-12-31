#!/usr/bin/env python3
"""Build the official BAC pages for 2008 to 2023: one page per year, stream, paper and correction.

Drive file ids are read from scripts/year-exams.json ({file name: id}). A page is only built
when its file has an id, so the script can be re-run as uploads arrive. After running it:
build-related.py, stamp-versions.py, commit, generate-sitemap.py.
"""
import html, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://www.bac-story.com'
TODAY = '2026-12-31'
YEARS = range(2023, 2007, -1)

# stream: (name, button class, icon, button label)
STREAMS = {
    'matheleme': ('رياضيات', 'math-btn', 'fa-square-root-variable', 'رياضيات'),
    'sci': ('علوم تجريبية', 'science-btn', 'fa-flask', 'علوم تجريبية'),
    'tech': ('تقني رياضي', 'tech-btn', 'fa-drafting-compass', 'تقني رياضي'),
    'ge': ('تسيير واقتصاد', 'manage-btn', 'fa-chart-pie', 'تسيير واقتصاد'),
    'lp': ('آداب وفلسفة', 'literature-btn', 'fa-feather-pointed', 'آداب وفلسفة'),
    'le': ('لغات أجنبية', 'languages-btn', 'fa-language', 'لغات أجنبية'),
}
# stream code in a file name -> the streams that sat that paper
CODES = {
    'all': list(STREAMS), 'math-sci-tech-ge': ['matheleme', 'sci', 'tech', 'ge'], 'lp-le': ['lp', 'le'],
    'math-tech': ['matheleme', 'tech'], 'tech-ge': ['tech', 'ge'], 'math-sci': ['matheleme', 'sci'],
    'math': ['matheleme'], 'sci': ['sci'], 'tech': ['tech'], 'ge': ['ge'], 'lp': ['lp'], 'le': ['le'],
}

def flag(code):
    return f'<i><span class="fi fi-{code} fis" style="width:28px;height:28px;border-radius:6px;"></span></i>'

def fa(name):
    return f'<i class="{name}"></i>'

# slug: (name, file prefix, button icon, search icon, related resources folder), in button order
SUBJECTS = {
    'math': ('الرياضيات', 'math', fa('fa-solid fa-calculator'), 'fas fa-calculator', 'math'),
    'physique': ('العلوم الفيزيائية', 'physics', fa('fa-solid fa-atom'), 'fas fa-atom', 'physics'),
    'sciences-nat': ('العلوم الطبيعية', 'natural-science', fa('fa-solid fa-dna'), 'fas fa-dna', 'science'),
    'compta': ('التسيير المحاسبي والمالي', 'accounting', fa('fas fa-file-invoice-dollar'), 'fas fa-file-invoice-dollar', 'accounting'),
    'economie': ('الاقتصاد والمناجمنت', 'economics', fa('fas fa-chart-line'), 'fas fa-chart-line', 'economics'),
    'loi': ('القانون', 'law', fa('fas fa-gavel'), 'fas fa-gavel', 'law'),
    'elec': ('الهندسة الكهربائية', 'electrical-engineering', fa('fas fa-bolt'), 'fas fa-bolt', 'electrical-engineering'),
    'genie-civil': ('الهندسة المدنية', 'civil-engineering', fa('fas fa-hard-hat'), 'fas fa-hard-hat', 'civil-engineering'),
    'mecanique': ('الهندسة الميكانيكية', 'mechanical-engineering', fa('fas fa-cogs'), 'fas fa-cogs', 'mechanical-engineering'),
    'procedes': ('هندسة الطرائق', 'roads-engineering', fa('fas fa-industry'), 'fas fa-industry', 'methods-engineering'),
    'arabe': ('اللغة العربية', 'arabic', fa('fa-solid fa-language'), 'fas fa-language', 'arabic'),
    'francais': ('اللغة الفرنسية', 'french', flag('fr'), 'fas fa-language', 'french'),
    'anglais': ('اللغة الإنجليزية', 'english', flag('gb'), 'fas fa-language', 'english'),
    'allemand': ('اللغة الألمانية', 'german', flag('de'), 'fas fa-language', 'german'),
    'italien': ('اللغة الإيطالية', 'italian', flag('it'), 'fas fa-language', 'italian'),
    'espagnol': ('اللغة الإسبانية', 'spanish', flag('es'), 'fas fa-language', 'spanish'),
    'tamazight': ('اللغة الأمازيغية', 'tamazight', '<span class="tamazight-icon" style="font-size:1.6rem;">ⵣ</span>', 'fas fa-language', 'tamazight'),
    'islamique': ('العلوم الإسلامية', 'islamic-sciences', fa('fa-solid fa-mosque'), 'fas fa-mosque', 'islamic'),
    'histoire-geo': ('التاريخ والجغرافيا', 'hist-geo', fa('fas fa-landmark'), 'fas fa-landmark', 'history-geo'),
    'philosophie': ('الفلسفة', 'philosophy', fa('fas fa-brain'), 'fas fa-brain', 'philosophy'),
}
PREFIX = {v[1]: k for k, v in SUBJECTS.items()}
KINDS = {'topic': ('topics', 'موضوع', 'المواضيع'), 'correction': ('solutions', 'التصحيح النموذجي', 'الحلول')}
FILE = re.compile(r'(.+?)-(topic|correction)-(.+)-bac(\d{4})(-exceptional)?-BAC STORY\.pdf$')

TEMPLATE = (ROOT / 'topics/bac-2025/sci/topics/math.html').read_text(encoding='utf-8-sig')
esc = lambda s: html.escape(s, quote=True)

def write(url, text):
    path = ROOT / (url.lstrip('/') + '.html')
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding='utf-8', newline='')

def page(url, title, desc, keywords, crumbs, body, resource=None):
    """A page with the same head, loader and scripts as the existing BAC pages."""
    full = SITE + url
    publisher = {'@type': 'EducationalOrganization', 'name': 'BAC STORY', 'url': SITE}
    graph = [{'@type': 'WebPage', 'name': title, 'description': desc, 'keywords': keywords, 'url': full,
              'datePublished': TODAY, 'dateModified': TODAY, 'inLanguage': 'ar', 'publisher': publisher}]
    if resource:
        graph.append(dict(resource, **{'@type': 'LearningResource', 'description': desc, 'url': full,
                                       'inLanguage': 'ar', 'educationalLevel': 'ثانوي - بكالوريا',
                                       'isAccessibleForFree': True, 'provider': publisher}))
    graph.append({'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i, 'name': n, 'item': SITE + u}
        for i, (n, u) in enumerate([('BAC STORY', ''), ('مواضيع البكالوريا', '/topics/bac-topics')] + crumbs, 1)]})
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, indent=2)
    s = TEMPLATE
    for attr, value in (('name="description"', desc), ('name="keywords"', keywords),
                        ('property="og:description"', desc), ('name="twitter:description"', desc),
                        ('property="og:title"', title), ('name="twitter:title"', title),
                        ('property="og:url"', full)):
        s, n = re.subn(rf'<meta content="[^"]*" {attr}', lambda m: f'<meta content="{esc(value)}" {attr}', s, count=1)
        assert n == 1, attr
    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{esc(title)}</title>', s, count=1)
    s = re.sub(r'<link href="[^"]*" rel="canonical"/>', lambda m: f'<link href="{full}" rel="canonical"/>', s, count=1)
    s = re.sub(r'(<script type="application/ld\+json">).*?(</script>)', lambda m: m[1] + '\n' + ld + '\n    ' + m[2], s, count=1, flags=re.S)
    s, n = re.subn(r'(<div id="navbar-placeholder"></div>).*?(<div id="global-cta-placeholder"></div>)',
                   lambda m: m[1] + '\n<div class="resource-content active">\n<div class="container"> ' + body + '\n</div>\n</div>\n' + m[2],
                   s, count=1, flags=re.S)
    assert n == 1
    write(url, s)

def heading(back_url, back_label, title):
    return (f'<div class="ad-card-inject"><a class="modern-cta-btn" href="{back_url}"><i class="fas fa-arrow-right"></i> {back_label}</a>\n</div>\n'
            f'<div class="modern-section-header">\n<h1 class="visually-hidden">{title}</h1>\n<h2>{title}</h2>\n</div>\n')

def buttons(items):
    return ('<div class="btn-container" style="margin-top:32px;">\n'
            + ''.join(f'<a class="main-btn" href="{u}">{icon} {label}</a>\n' for u, icon, label in items) + '</div>\n')

def back(url, label):
    return (f'<div style="text-align:center;width:40%;margin:32px auto;">\n'
            f'<a class="view-all-btn" href="{url}" style="text-decoration-line: none;"><i class="fas fa-arrow-right"></i> {label}</a>\n</div>')

def card(url, icon, title, desc, cta, featured=False):
    cls = 'rec-card rec-card--featured' if featured else 'rec-card'
    return (f'<a class="{cls}" href="{url}"><span class="rec-card__icon"><i class="fas {icon}"></i></span>'
            f'<span class="rec-card__title">{title}</span><span class="rec-card__desc">{desc}</span>'
            f'<span class="rec-card__go">{cta} <i class="fas fa-arrow-left"></i></span></a>\n')

def exists(url):
    return (ROOT / (url.lstrip('/') + '.html')).exists()

def load():
    """{(year, stream, subject slug, exceptional): {kind: drive id}}"""
    data = ROOT / 'scripts/year-exams.json'
    found = {}
    for name, fid in json.loads(data.read_text(encoding='utf-8')).items():
        m = FILE.match(name)
        assert m, name
        prefix, kind, code, year, exc = m.groups()
        if int(year) in YEARS and fid:
            for st in CODES[code]:
                found.setdefault((int(year), st, PREFIX[prefix], bool(exc)), {})[kind] = fid
    return found

def subject_page(year, st, slug, exc, kind, ids, found):
    folder, what, kinds = KINDS[kind]
    name, _, _, _, res = SUBJECTS[slug]
    sname = STREAMS[st][0]
    session = ' الدورة الاستثنائية' if exc else ''
    base = f'/topics/bac-{year}/{st}'
    page_slug = slug + ('-exceptional' if exc else '')
    url = f'{base}/{folder}/{page_slug}'
    h = f'{what} {name} بكالوريا {year}{session} شعبة {sname}'
    title = f'{what} {name} بكالوريا {year}{session} شعبة {sname}{" PDF" if kind == "topic" else ""} | BAC STORY'
    desc = f'{what} {name} في بكالوريا {year}{session} لشعبة {sname} بالجزائر، عرض وتحميل مباشر بصيغة PDF مجانا.'
    keywords = (f'{what} {name} بكالوريا {year}، بكالوريا {year} {sname} {name}، حل {name} بكالوريا {year}، '
                f'تصحيح {name} {year}، تحميل بكالوريا {year} pdf، BAC {year} {slug}')
    other = 'correction' if kind == 'topic' else 'topic'
    fid = ids[kind]
    link = ''
    if other in ids:
        label = 'انتقل إلى التصحيح النموذجي ←' if kind == 'topic' else 'انتقل إلى الموضوع ←'
        link = f'<a class="correct-btn floating" href="{base}/{KINDS[other][0]}/{page_slug}" style="text-decoration-line: none;">{label}</a>\n'
    cards = ''
    near = next((y for y in (year + 1, year - 1) if (y, st, slug, False) in found and kind in found[(y, st, slug, False)]), None)
    if near:
        cards += card(f'/topics/bac-{near}/{st}/{folder}/{slug}', 'fa-file-contract', f'{what} {name} بكالوريا {near}',
                      'دورة أخرى بنفس الشعبة', 'افتح الملف', True)
    if exists(f'/topics/bac-archives/{st}/{slug}'):
        cards += card(f'/topics/bac-archives/{st}/{slug}', 'fa-folder-open', f'تجميعية بكالوريات {name}',
                      'مواضيع الدورات السابقة في ملف واحد', 'افتح التجميعية')
    if exists(f'/resources/{st.replace("matheleme", "math")}/{res}'):
        cards += card(f'/resources/{st.replace("matheleme", "math")}/{res}', 'fa-book-open', f'ملخصات وتمارين {name}',
                      'راجع دروس المادة وطبّق عليها', 'تصفّح المراجعة')
    body = (heading(f'{base}/{folder}', f'العودة إلى {kinds}', h)
            + '<section class="pdf-viewer" style="text-align:center;padding-bottom:0;">\n<div class="pdf-wrapper">\n'
            '<a class="telegram-btn" href="https://t.me/islembacdz" target="_blank">انضم إلى قناتنا على التلغرام</a>\n'
            f'<div class="pdf-iframe-wrap"><iframe allowfullscreen="" class="responsive-pdf" loading="lazy" title="{h}" src="https://drive.google.com/file/d/{fid}/preview"></iframe></div>\n'
            '<div class="pdf-buttons">\n<button class="full-btn" onclick="toggleFullScreen(event)"><i class="fa-solid fa-expand"></i> تكبير الملف</button>\n'
            f'<a class="down-btn" download="" href="https://drive.google.com/uc?export=download&amp;id={fid}"><i class="fa-solid fa-download"></i> تحميل الملف</a>\n</div>\n'
            f'<div class="correct-btn-group">\n{link}<a class="view-all-btn" href="/topics/bac-{year}/{st}" style="text-decoration-line: none;"><i class="fas fa-list"></i> باقي مواد الشعبة</a>\n</div>\n'
            '</div>\n</section>')
    if cards:
        body += (f'\n<section class="rec-section" aria-labelledby="rec-title">\n<div class="modern-section-header"><h2 id="rec-title">تابع تحضيرك في {name}</h2></div>\n'
                 f'<div class="rec-cards">\n{cards}</div>\n</section>')
    crumbs = [(f'بكالوريا {year}', f'/topics/bac-{year}'), (f'شعبة {sname}', base), (kinds, f'{base}/{folder}'), (f'{what} {name}', url)]
    page(url, title, desc, keywords, crumbs, body,
         {'name': h, 'learningResourceType': 'Exam' if kind == 'topic' else 'Exam solution', 'temporalCoverage': str(year)})
    return {'title': title.split(' | ')[0], 'desc': desc, 'url': url, 'icon': SUBJECTS[slug][3], 'specialty': sname,
            'keywords': [what, name, 'بكالوريا', str(year), 'شعبة', sname, 'PDF']}

def main():
    found = load()
    index = []
    order = list(SUBJECTS)
    years = sorted({k[0] for k in found}, reverse=True)
    llms = []
    for year in years:
        streams = [st for st in STREAMS if any(k[:2] == (year, st) for k in found)]
        url = f'/topics/bac-{year}'
        title = f'مواضيع وتصحيحات بكالوريا {year} جميع الشعب | BAC STORY'
        desc = f'مواضيع بكالوريا {year} وحلولها النموذجية لجميع الشعب بصيغة PDF: علوم تجريبية، رياضيات، تقني رياضي، تسيير واقتصاد، آداب ولغات.'
        kw = f'مواضيع بكالوريا {year}، حلول بكالوريا {year}، تصحيح بكالوريا {year}، بكالوريا {year} pdf، BAC {year}'
        grid = ''.join(f'<a class="specialty-btn {STREAMS[s][1]}" href="{url}/{s}">\n<i class="fas {STREAMS[s][2]}"></i> {STREAMS[s][3]}\n</a>\n' for s in streams)
        body = (heading('/topics/bac-topics', 'كل السنوات', f'مواضيع و حلول بكالوريا {year}')
                + f'<div class="specialty-grid">\n{grid}</div>')
        page(url, title, desc, kw, [(f'بكالوريا {year}', url)], body)
        index.append({'title': title.split(' | ')[0], 'desc': desc, 'url': url, 'icon': 'fas fa-folder-open',
                      'specialty': 'جميع الشعب', 'keywords': ['مواضيع', 'حلول', 'بكالوريا', str(year)]})
        llms.append(f'- [بكالوريا {year}]({SITE}{url}): ' + ' | '.join(f'[{STREAMS[s][0]}]({SITE}{url}/{s})' for s in streams))
        for st in streams:
            sname = STREAMS[st][0]
            base = f'{url}/{st}'
            h = f'مواضيع و حلول بكالوريا {year} شعبة {sname}'
            kinds = [k for k in KINDS if any(key[:2] == (year, st) and k in v for key, v in found.items())]
            desc = f'مواضيع بكالوريا {year} شعبة {sname} مع التصحيح النموذجي لكل المواد بصيغة PDF.'
            kw = f'مواضيع بكالوريا {year} {sname}، حلول بكالوريا {year} {sname}، بكالوريا {year} pdf'
            body = (heading(url, f'العودة لمواضيع {year}', h)
                    + buttons([(f'{base}/{KINDS[k][0]}', fa('fas fa-file-contract' if k == 'topic' else 'fas fa-pen-alt'), KINDS[k][2]) for k in kinds])
                    + back(url, 'باقي الشعب'))
            crumbs = [(f'بكالوريا {year}', url), (f'شعبة {sname}', base)]
            page(base, f'{h} | BAC STORY', desc, kw, crumbs, body)
            index.append({'title': h, 'desc': desc, 'url': base, 'icon': 'fas fa-folder-open', 'specialty': sname,
                          'keywords': ['مواضيع', 'حلول', 'بكالوريا', str(year), sname]})
            for kind in kinds:
                folder, what, label = KINDS[kind]
                items = sorted((k for k, v in found.items() if k[:2] == (year, st) and kind in v),
                               key=lambda k: (order.index(k[2]), k[3]))
                h = f'{label} بكالوريا {year} شعبة {sname}'
                desc = f'{label} الرسمية لبكالوريا {year} شعبة {sname} لكل المواد، عرض وتحميل PDF.' if kind == 'topic' else \
                       f'الحلول النموذجية لبكالوريا {year} شعبة {sname} لكل المواد، عرض وتحميل PDF.'
                body = (heading(base, 'العودة', h)
                        + buttons([(f'{base}/{folder}/{k[2]}{"-exceptional" if k[3] else ""}', SUBJECTS[k[2]][2],
                                    SUBJECTS[k[2]][0] + (' (الدورة الاستثنائية)' if k[3] else '')) for k in items])
                        + back(url, 'باقي الشعب'))
                page(f'{base}/{folder}', f'{h} PDF | BAC STORY', desc, f'{h} pdf، {kw}', crumbs + [(label, f'{base}/{folder}')], body)
                index.append({'title': h, 'desc': desc, 'url': f'{base}/{folder}', 'icon': 'fas fa-file-contract', 'specialty': sname,
                              'keywords': [label, 'بكالوريا', str(year), sname]})
                for k in items:
                    index.append(subject_page(year, st, k[2], k[3], kind, found[k], found))

    old = json.loads((ROOT / 'search-index.json').read_text(encoding='utf-8'))
    urls = {e['url'] for e in index}
    (ROOT / 'search-index.json').write_text(
        json.dumps([e for e in old if e['url'] not in urls] + index, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    if llms:
        head = '## مواضيع وحلول البكالوريا حسب السنة (2008 - 2023)'
        text = (ROOT / 'llms.txt').read_text(encoding='utf-8').split('\n' + head)[0].rstrip('\n')
        (ROOT / 'llms.txt').write_text(text + '\n\n' + head + '\n' + '\n'.join(llms) + '\n', encoding='utf-8')
    print(len(index), 'pages built for', len(years), 'years')
    subprocess.run([sys.executable, str(ROOT / 'scripts/order-subject-buttons.py')], check=True)

main()
