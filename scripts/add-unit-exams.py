#!/usr/bin/env python3
"""Builds the "تجميعيات البكالوريات" page of each language unit from scripts/unit-exams.json:
page, button inside the unit (never one button per unit on the subject page), the hub page
/topics/units-compilations, structured data, recommendation cards, search index, llms.txt.
Safe to run again after adding or changing files. Afterwards run build-related.py,
stamp-versions.py, commit, then generate-sitemap.py."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITE = 'https://www.bac-story.com'
SLUG, BTN = 'bac-exams', 'تجميعيات البكالوريات'
STREAM = {'sci': 'علوم تجريبية', 'math': 'رياضيات', 'tech': 'تقني رياضي', 'ge': 'تسيير واقتصاد',
          'lp': 'آداب وفلسفة', 'le': 'لغات أجنبية'}
# how people search for the streams together: (keywords, sentence added to the data)
SCI_GROUP = (['الشعب العلمية', 'الشعب العلمية تسيير واقتصاد'], 'ضمن الشعب العلمية وتسيير واقتصاد.')
LIT_GROUP = (['الشعب الأدبية', 'آداب وفلسفة ولغات أجنبية'], 'ضمن الشعب الأدبية.')
UNIT = {'ethics-in-business': 'Ethics in Business', 'safety-first': 'Safety First', 'astronomy': 'Astronomy',
        'ancient-civilizations': 'Ancient Civilizations', 'education': 'Education',
        'feelings-and-emotions': 'Feelings and Emotions', 'l-appel': "L'appel",
        'le-texte-argumentatif': 'Le texte argumentatif', 'le-texte-d-histoire': "Le texte d'histoire"}
# subject folder -> (short name, full name, file name under /topics/bac-archives/<stream>/)
SUBJ = {'english': ('الإنجليزية', 'اللغة الإنجليزية', 'anglais'), 'french': ('الفرنسية', 'اللغة الفرنسية', 'francais'),
        'italian': ('الإيطالية', 'اللغة الإيطالية', 'italien'), 'german': ('الألمانية', 'اللغة الألمانية', 'allemand'),
        'spanish': ('الإسبانية', 'اللغة الإسبانية', 'espagnol')}
# the French summaries shown first on each French unit's page
FRENCH_CARDS = {'l-appel': ['appeal-text-summary', 'appeal-compte-rendu'],
                'le-texte-argumentatif': ['argumentative-text-summary', 'argumentative-compte-rendu'],
                'le-texte-d-histoire': ['history-text-summary', 'history-compte-rendu']}
# the page of each unit that holds its compilation button: slug -> (page, button label, back label)
UNIT_PAGE = {
    'german': {'landeskunde': ('unit-1', 'تجميعية بكالوريات الوحدة', 'العودة للوحدة الأولى'),
               'kunst-und-kultur': ('unit-2', 'تجميعية بكالوريات الوحدة', 'العودة للوحدة الثانية'),
               'wissenschaft-technik-medien': ('unit-3', 'تجميعية بكالوريات الوحدة', 'العودة للوحدة الثالثة'),
               'umwelt-und-naturschutz': ('unit-4', 'تجميعية بكالوريات الوحدة', 'العودة للوحدة الرابعة')},
    'french': {'le-texte-d-histoire': ('history-text-summary', 'تجميعية بكالوريات النص التاريخي', 'العودة لملخص النص التاريخي'),
               'le-texte-argumentatif': ('argumentative-text-summary', 'تجميعية بكالوريات النص الحجاجي', 'العودة لملخص النص الحجاجي'),
               'l-appel': ('appeal-text-summary', 'تجميعية بكالوريات نص النداء', 'العودة لملخص نص النداء')}}
# Italian and Spanish have no unit pages: their subject page gets one button to the units list
HUB = '/topics/units-compilations'
HUB_NAME = 'تجميعيات البكالوريات حسب الوحدات'

def read(p):
    with open(p, encoding='utf-8', newline='') as f:
        return f.read()

def write(p, s):
    os.makedirs(os.path.dirname(p) or '.', exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='') as f:
        f.write(s)

def ld(s, change):
    def f(m):
        j = json.loads(m.group(1))
        change(j['@graph'])
        return '<script type="application/ld+json">\n' + json.dumps(j, ensure_ascii=False, indent=4) + '\n    </script>'
    return re.sub(r'<script type="application/ld\+json">(.*?)</script>', f, s, count=1, flags=re.S)

def meta(s, attr, value):
    return re.sub(rf'(<meta {attr} content=")[^"]*"', lambda m: m.group(1) + value + '"', s, count=1)

def topic_label(t):
    num = {1: 'الأول', 2: 'الثاني'}.get(t[1])
    extra = f' (الدورة ال{t[2]})' if len(t) > 2 else ''
    return f'{t[0]}{extra}' + (f' - الموضوع {num}' if num else '')

def years_of(topics):
    return sorted({t[0] for t in topics if t[0]})

def count_ar(n):
    if n == 1:
        return 'موضوع واحد'
    if n == 2:
        return 'موضوعان'
    return f'{n} مواضيع' if n <= 10 else f'{n} موضوعاً'

def facts(uname, sname, subject, topics, unsolved=0):
    """Years, count and FAQ, written only from the topic list of the PDF."""
    years = years_of(topics)
    span = f'{years[0]}-{years[-1]}' if len(years) > 1 else str(years[0])
    n = count_ar(len(topics))
    listed = '، '.join(topic_label(t) for t in topics if t[0])
    undated = sum(1 for t in topics if not t[0])
    if undated:
        listed += f'، إضافة إلى {count_ar(undated)} دون سنة محددة'
    intro = (f'تجميعية بكالوريات وحدة {uname} في {SUBJ[subject][1]} لشعبة {sname}: {n} من امتحانات البكالوريا '
             f'({span}) مع الإجابة النموذجية، في ملف PDF واحد للقراءة والتحميل مجاناً.')
    faq = [
        (f'ما هي المواضيع الموجودة في تجميعية {uname}؟',
         f'يضم الملف {n} من بكالوريا شعبة {sname}: {listed}.'),
        ('هل التجميعية مرفقة بالحلول؟',
         'معظم المواضيع متبوعة بإجابتها النموذجية، وبعضها دون حل.' if unsolved else
         'نعم، كل موضوع في الملف متبوع بإجابته النموذجية.'),
        (f'كيف أستعمل تجميعية {uname} في المراجعة؟',
         'راجع ملخص الوحدة ومصطلحاتها أولاً، ثم حلّ كل موضوع في وقت محدد قبل الاطلاع على الإجابة، '
         'وسجّل الأخطاء المتكررة لتعود إليها.'),
        ('هل التحميل مجاني؟', 'نعم، القراءة والتحميل مجاناً على BAC STORY.'),
    ]
    return span, n, intro, faq

def faq_html(uname, faq, nl):
    out = ['<!-- exam-info:start -->', '<div style="max-width:900px;margin:1rem auto 2rem auto;text-align:right;">',
           '<div class="modern-section-header" style="margin-bottom:1.5rem;">',
           f'<h2>أسئلة شائعة حول {uname if uname == "التجميعيات" else "تجميعية " + uname}</h2>', '</div>', '<div class="crc-faq">']
    for q, a in faq:
        out += ['<details>', f'<summary><span>{q}</span> <i class="fas fa-plus"></i></summary>', f'<p>{a}</p>', '</details>']
    out += ['</div>', '</div>', '<!-- exam-info:end -->']
    return nl.join(out) + nl

STREAM_BTN = {'sci': ('science-btn', 'fa-flask'), 'math': ('math-btn', 'fa-calculator'),
              'tech': ('tech-btn', 'fa-drafting-compass'), 'ge': ('manage-btn', 'fa-chart-pie'),
              'lp': ('literature-btn', 'fa-feather-pointed'), 'le': ('languages-btn', 'fa-language')}
# order and labels of the stream buttons, as on /resources/resumes-exercises
FLAG = {'english': 'gb', 'french': 'fr', 'german': 'de', 'italian': 'it', 'spanish': 'es'}
BTN_ORDER = ('math', 'sci', 'tech', 'ge', 'lp', 'le')
BTN_LABEL = dict(STREAM, ge='تسيير و اقتصاد', lp='آداب و فلسفة')
HUB_CRUMBS = [('الرئيسية', SITE + '/'), ('المواضيع', SITE + '/topics'), (HUB_NAME, SITE + HUB)]

def hub_page(path, title, desc, kw, heading, crumbs, links, body, back, faq=None):
    """One page of the hub, made from the bac-archives page. links: (url, name) for the ItemList."""
    full = SITE + path
    s = read('topics/bac-archives.html')
    nl = '\r\n' if '\r\n' in s else '\n'
    s = s.replace(f'"{SITE}/topics/bac-archives"', f'"{full}"')
    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{title}</title>', s, count=1)
    for attr, value in [('name="description"', desc), ('property="og:description"', desc), ('name="twitter:description"', desc),
                        ('property="og:title"', title), ('name="twitter:title"', title), ('name="keywords"', kw),
                        ('property="og:url"', full)]:
        s = re.sub(rf'(<meta[^>]*?content=")[^"]*("[^>]*?{attr})', lambda m: m.group(1) + value + m.group(2), s)
        s = re.sub(rf'(<meta {attr} content=")[^"]*"', lambda m: m.group(1) + value + '"', s)
    graph = [
        {'@type': 'CollectionPage', '@id': full + '#webpage', 'url': full, 'name': title, 'description': desc,
         'inLanguage': 'ar', 'isPartOf': {'@type': 'WebSite', '@id': SITE + '/#website', 'name': 'BAC STORY', 'url': SITE},
         'mainEntity': {'@type': 'ItemList', 'itemListElement': [
             {'@type': 'ListItem', 'position': i + 1, 'url': SITE + u, 'name': n} for i, (u, n) in enumerate(links)]}},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(crumbs)]}]
    if faq:
        graph.append({'@type': 'FAQPage', '@id': full + '#faq', 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]})
    block = ('<script type="application/ld+json">\n'
             + json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, indent=4)
             + '\n    </script>').replace('\n', nl)
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: block, s, count=1, flags=re.S)
    out = ['<div class="resource-content active">', '<div class="container">', '<div class="ad-card-inject"></div>',
           f'<h1 class="visually-hidden">{heading}</h1>', '<div class="modern-section-header">', f'<h2>{heading}</h2>', '</div>']
    out += body
    out += ['<div style="text-align:center;margin-top:1.5rem;">',
            f'<a class="modern-cta-btn" href="{back[0]}"><i class="fas fa-arrow-right"></i> {back[1]}</a>',
            '</div>']
    if faq:
        out.append(faq_html('التجميعيات', faq, nl).rstrip())
    out += ['</div>', '</div>', '']
    a = s.index('<div class="resource-content active">')
    b = s.index('<div id="global-cta-placeholder">')
    write(path[1:] + '.html', s[:a] + nl.join(out) + s[b:])

def add_entry(index, url, title, desc, keywords):
    base = next((e for e in index if e['url'] == '/topics/bac-topics'), None)
    item = {'title': title, 'desc': desc, 'url': url, 'icon': 'fas fa-layer-group',
            'specialty': base['specialty'] if base else 'all', 'keywords': keywords}
    pos = next((i for i, e in enumerate(index) if e['url'] == url), None)
    if pos is None:
        index.append(item)
    else:
        index[pos] = item

# Physics unit compilations already exist under /resources/<stream>/physics/tajmi3iyat; the hub only links to them.
PHYSICS = 'العلوم الفيزيائية'

def physics_units():
    """{stream: [(icon, unit name, url)]}, read from each stream's physics compilations page."""
    out = {}
    for st in BTN_ORDER:
        page = f'resources/{st}/physics/tajmi3iyat.html'
        if os.path.exists(page):
            out[st] = [(icon, name.strip(), url) for url, icon, name in re.findall(
                rf'<a class="main-btn" href="(/resources/{st}/physics/tajmi3iyat/[\w-]+)">\s*<i class="([^"]+)"></i>([^<]+)</a>',
                read(page))]
    return {st: rows for st, rows in out.items() if rows}

def build_physics(index):
    units = physics_units()
    url, heading = f'{HUB}/physics', 'تجميعيات بكالوريات العلوم الفيزيائية'
    crumbs = HUB_CRUMBS + [(PHYSICS, SITE + url)]
    desc = (f'تجميعيات بكالوريات العلوم الفيزيائية مع الحل حسب الوحدات: اختر شعبتك ({"، ".join(STREAM[st] for st in units)}) '
            'وحمّل ملفات PDF مجاناً.')
    gkw = ', '.join(SCI_GROUP[0][:1])
    body = ['<div class="specialty-grid">']
    body += [f'<a class="specialty-btn {STREAM_BTN[st][0]}" href="{url}/{st}"><i class="fas {STREAM_BTN[st][1]}"></i> {BTN_LABEL[st]}</a>'
             for st in units]
    body.append('</div>')
    hub_page(url, f'{heading} مع الحل | BAC STORY', desc, f'{heading}, تجميعيات بكالوريات العلوم الفيزيائية مع الحل, {PHYSICS}, {gkw}, بكالوريا 2027',
             heading, crumbs, [(f'{url}/{st}', STREAM[st]) for st in units], body, (HUB, 'العودة للتجميعيات'))
    add_entry(index, url, heading, desc, ['تجميعيات', 'الوحدات', 'الفيزياء', 'الفيزيائية'])
    for st, rows in units.items():
        surl, h = f'{url}/{st}', f'{heading} - شعبة {STREAM[st]}'
        d = f'تجميعيات بكالوريات العلوم الفيزيائية مع الحل لشعبة {STREAM[st]} حسب الوحدات: {"، ".join(r[1] for r in rows)}.'
        if len(d) > 160:
            d = f'تجميعيات بكالوريات العلوم الفيزيائية مع الحل لشعبة {STREAM[st]} حسب الوحدات، ملفات PDF مجانية.'
        body = ['<div class="btn-container">']
        body += [f'<a class="main-btn" href="{p}"><i class="{icon}"></i> {name}</a>' for icon, name, p in rows]
        archive = f'/topics/bac-archives/{st}/physique'
        if os.path.exists(archive[1:] + '.html'):
            body.append(f'<a class="main-btn" href="{archive}"><i class="fas fa-box-archive"></i> كل البكالوريات</a>')
        body.append('</div>')
        hub_page(surl, f'{h} | BAC STORY', d, f'{h}, تجميعيات بكالوريات العلوم الفيزيائية {STREAM[st]} مع الحل, {gkw}, بكالوريا 2027',
                 h, crumbs + [(STREAM[st], SITE + surl)], [(p, f'تجميعية بكالوريات {name} مع الحل') for _, name, p in rows],
                 body, (url, 'العودة للشعب'))
        add_entry(index, surl, h, d, ['تجميعيات', 'الوحدات', 'الفيزياء'] + STREAM[st].split())
    return units

def build_hub(built, index, llms):
    """/topics/units-compilations (subject buttons) -> /<subject> (stream buttons) -> /<subject>/<stream>
    (unit buttons, which open the pages inside resources)."""
    full = SITE + HUB
    subjects = [x for x in SUBJ if any(b[0] == x for b in built)]
    names = ' و'.join(SUBJ[x][0] for x in subjects)
    physics = build_physics(index)
    title = f'{HUB_NAME} مع الحل | BAC STORY'
    desc = (f'تجميعيات البكالوريات مع الحل حسب الوحدات في الفيزياء و{names}، لكل شعبة، '
            'ملفات PDF مجانية لبكالوريا 2027.')
    kw = ', '.join([HUB_NAME, 'تجميعيات البكالوريات', 'مواضيع البكالوريا حسب الوحدات', 'بكالوريا 2027']
                   + ['تجميعيات بكالوريات العلوم الفيزيائية'] + [f'تجميعيات {SUBJ[x][1]}' for x in subjects] + SCI_GROUP[0] + LIT_GROUP[0])
    faq = [('ما هي تجميعيات البكالوريات حسب الوحدات؟',
            'ملفات تجمع مواضيع البكالوريا السابقة الخاصة بوحدة واحدة مع حلولها، لتراجع كل وحدة على حدة.'),
           ('ما هي المواد المتوفرة؟', f'تتوفر حالياً تجميعيات {PHYSICS} واللغات: {names}.'),
           ('هل التحميل مجاني؟', 'نعم، القراءة والتحميل مجاناً على BAC STORY.')]
    body = ['<div class="btn-container">']
    body.append(f'<a class="main-btn" href="{HUB}/physics"><i class="fa-solid fa-atom"></i> {PHYSICS}</a>')
    body += [f'<a class="main-btn" href="{HUB}/{x}"><i><span class="fi fi-{FLAG[x]} fis" style="width:28px;height:28px;border-radius:6px;"></span></i> {SUBJ[x][1]}</a>' for x in subjects]
    body.append('</div>')
    hub_page(HUB, title, desc, kw, HUB_NAME, HUB_CRUMBS, [(f'{HUB}/physics', PHYSICS)] + [(f'{HUB}/{x}', SUBJ[x][1]) for x in subjects],
             body, ('/topics', 'العودة للمواضيع'), faq)
    add_entry(index, HUB, f'{HUB_NAME} مع الحل', desc,
              ['تجميعيات', 'الوحدات', 'مواضيع', 'البكالوريا', 'الفيزياء'] + [SUBJ[x][0] for x in subjects])

    for x in subjects:
        short, subject_name, archive_file = SUBJ[x]
        streams = [st for st in BTN_ORDER if any(b[0] == x and b[1] == st for b in built)]
        url = f'{HUB}/{x}'
        heading = f'تجميعيات {subject_name} حسب الوحدات'
        sdesc = (f'تجميعيات بكالوريات {subject_name} حسب الوحدات مع الحل: اختر شعبتك '
                 f'({"، ".join(STREAM[st] for st in streams)}) وحمّل ملفات PDF مجاناً.')
        crumbs = HUB_CRUMBS + [(subject_name, SITE + url)]
        single = len(streams) == 1  # one stream only: the subject page is the units list itself
        body = ['<div class="specialty-grid">']
        body += [f'<a class="specialty-btn {STREAM_BTN[st][0]}" href="{url}/{st}"><i class="fas {STREAM_BTN[st][1]}"></i> {BTN_LABEL[st]}</a>'
                 for st in streams]
        body.append('</div>')
        if not single:
            hub_page(url, f'{heading} مع الحل | BAC STORY', sdesc, f'{heading}, تجميعيات {subject_name}, بكالوريا 2027',
                     heading, crumbs, [(f'{url}/{st}', STREAM[st]) for st in streams], body, (HUB, 'العودة للتجميعيات'))
            add_entry(index, url, heading, sdesc, ['تجميعيات', 'الوحدات', short] + subject_name.split())

        for st in streams:
            rows = [b for b in built if b[0] == x and b[1] == st]
            surl = url if single else f'{url}/{st}'
            h = f'تجميعيات {subject_name} حسب الوحدات - شعبة {STREAM[st]}'
            d = (f'تجميعيات بكالوريات {subject_name} لشعبة {STREAM[st]} حسب الوحدات مع الحل: '
                 f'{"، ".join(b[3] for b in rows)}.')
            if len(d) > 160:
                d = f'تجميعيات بكالوريات {subject_name} لشعبة {STREAM[st]} حسب الوحدات مع الحل، ملفات PDF مجانية.'
            body = ['<div class="btn-container">']
            body += [f'<a class="main-btn" href="{p}"><i class="fas fa-layer-group"></i> <bdi dir="ltr">{u}</bdi></a>'
                     for _, _, _, u, p in rows]
            archive = f'/topics/bac-archives/{st}/{archive_file}'
            if os.path.exists(archive[1:] + '.html'):
                body.append(f'<a class="main-btn" href="{archive}"><i class="fas fa-box-archive"></i> كل البكالوريات</a>')
            body.append('</div>')
            hub_page(surl, f'{h} | BAC STORY', d, f'{h}, تجميعيات {subject_name} {STREAM[st]}, بكالوريا 2027',
                     h, crumbs if single else crumbs + [(STREAM[st], SITE + surl)],
                     [(p, f'{BTN} {u}') for _, _, _, u, p in rows],
                     body, (HUB, 'العودة للتجميعيات') if single else (url, 'العودة للشعب'))
            if single:  # drop the old stream page and its search entry
                old = f'{url}/{st}'
                index[:] = [e for e in index if e['url'] != old]
                if os.path.exists(old[1:] + '.html'):
                    os.remove(old[1:] + '.html')
                    if not os.listdir(url[1:]):
                        os.rmdir(url[1:])
            add_entry(index, surl, h, d, ['تجميعيات', 'الوحدات', short] + STREAM[st].split())

    topics = read('topics.html')
    if f'href="{HUB}"' not in topics:
        tnl = '\r\n' if '\r\n' in topics else '\n'
        button = f'<a class="main-btn" href="{HUB}">{tnl}<i class="fas fa-layer-group"></i> {HUB_NAME}{tnl}                </a>{tnl}'
        write('topics.html', topics.replace('<a class="main-btn" href="/topics/achbal-eloma">',
                                            button + '<a class="main-btn" href="/topics/achbal-eloma">', 1))

    navbar = read('components/navbar.html')
    if f'href="{HUB}"' not in navbar:
        link = (f'<a href="{HUB}"><i class="fas fa-layer-group" aria-hidden="true"></i>'
                '<span>تجميعيات البكالوريات حسب الوحدات</span></a>')
        navbar, n = re.subn(r'(\r?\n([ \t]*)<a href="/topics/bac-archives">[^\n]*?</a>)',
                            lambda m: m.group(1) + ('\r\n' if '\r\n' in m.group(1) else '\n') + m.group(2) + link,
                            navbar, count=1)
        if not n:
            raise SystemExit('navbar: archive link not found')
        write('components/navbar.html', navbar)

    head = f'## {HUB_NAME}'
    lines = [head, '', f'- [{HUB_NAME}]({full})']
    for st, rows in physics.items():
        for _, name, page_url in rows:
            lines.append(f'- [تجميعية بكالوريات {name} - {PHYSICS} - شعبة {STREAM[st]}]({SITE}{page_url})')
    for subject, st, _, uname, page_url in built:
        lines.append(f'- [تجميعية بكالوريات {uname} مع الحل - {SUBJ[subject][1]} - شعبة {STREAM[st]}]({SITE}{page_url})')
    # replace only this section: the ones after it stay
    before, _, old = llms.partition('\n' + head)
    after = old[old.index('\n## '):] if '\n## ' in old else '\n'
    return before.rstrip('\n') + '\n\n' + '\n'.join(lines) + ('\n' + after if after != '\n' else '\n')

def remove_button(s, page_url, full):
    s = re.sub(rf'[ \t]*<a class="main-btn" href="{re.escape(page_url)}">.*?</a>\r?\n', '', s, flags=re.S)
    def f(graph):
        for n in graph:
            if 'hasPart' in n:
                n['hasPart'] = [x for x in n['hasPart'] if x.get('url') != full]
                if not n['hasPart']:
                    del n['hasPart']
    return ld(s, f) if f'"{full}"' in s else s

def main():
    data = json.loads(read('scripts/unit-exams.json'))
    index = json.loads(read('search-index.json'))
    cfg = json.loads(read('scripts/related-resources.json'))
    llms = read('llms.txt')
    built = []
    for group, cfg_group in data.items():
        if group.startswith('_'):
            continue
        subject = cfg_group.get('subject', 'english')
        short, full_subject, _ = SUBJ[subject]
        english = subject == 'english'
        for unit, info in cfg_group['units'].items():
            files, topics = info['files'], info['topics']
            if not files or not topics:
                continue
            for st in cfg_group['streams']:
                uname, sname = info.get('name') or UNIT[unit], STREAM[st]
                base = f'/resources/{st}/{subject}'
                url = f'{base}/{unit}'
                page_url, full = f'{url}/{SLUG}', f'{SITE}{url}/{SLUG}'
                # English units have their own hub and vocabulary page; the other languages do not
                unit_page = UNIT_PAGE.get(subject, {}).get(unit)
                hubf = (url if english else f'{base}/{unit_page[0]}' if unit_page else base)[1:] + '.html'
                source = f'{url}/vocabulary' if english else f'{base}/summaries'
                hub = read(hubf)
                unit_label = re.search(r'<h2>(الوحدة [^:]+):', hub).group(1) if english else ''
                label = 'تجميعية بكالوريات الوحدة' if english else f'تجميعية {uname}'
                span, n_topics, intro, faq = facts(uname, sname, subject, topics, info.get('unsolved', 0))
                title = f'تجميعية بكالوريات {uname} مع الحل ({span}) | {short} - شعبة {sname} | BAC STORY'
                name = f'تجميعية بكالوريات {uname} مع الحل - {full_subject} - شعبة {sname}'
                desc = f'تجميعية بكالوريات {uname} مع الحل: {n_topics} ({span}) في {full_subject} لشعبة {sname}، PDF مجاني.'
                gkw, gtext = LIT_GROUP if st in ('lp', 'le') else SCI_GROUP
                kw = f'{uname}, مواضيع {uname}, تجميعية {uname}, بكالوريات {uname} مع الحل, {BTN}, {full_subject}, {sname}, الثالثة ثانوي, بكالوريا 2027'
                kw += ''.join(f', {k}, تجميعية {uname} {k}' for k in gkw)
                desc = f'{desc} {gtext}' if len(desc) + len(gtext) < 160 else desc

                # the page: same layout as the unit's vocabulary page (or the subject's summaries page)
                s = read(source[1:] + '.html')
                nl = '\r\n' if '\r\n' in s else '\n'
                old = SITE + source
                s = s.replace(old, full)
                s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{title}</title>', s, count=1)
                for a in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
                    s = meta(s, a, desc)
                for a in ('property="og:title"', 'name="twitter:title"'):
                    s = meta(s, a, title)
                s = meta(s, 'name="keywords"', kw)
                def page_ld(graph):
                    for n in graph:
                        n['name'], n['description'] = name, desc
                        if 'breadcrumb' in n:
                            n['breadcrumb']['itemListElement'][-1]['name'] = f'تجميعية بكالوريات {uname}'
                        if n['@type'] == 'LearningResource':
                            n['learningResourceType'], n['keywords'] = f'{BTN} {unit_label}'.strip(), kw
                            years = years_of(topics)
                            n['temporalCoverage'] = f'{years[0]}/{years[-1]}'
                            n['isAccessibleForFree'] = True
                            n['abstract'] = f'{intro} {gtext}'  # data only, not shown on the page
                    graph.append({'@type': 'FAQPage', '@id': full + '#faq', 'mainEntity': [
                        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}}
                        for q, a in faq]})
                s = ld(s, page_ld)
                s = re.sub(r'(<h1 class="visually-hidden">|<h2>)[^<]*(</h[12]>)',
                           lambda m: m.group(1) + name + m.group(2), s, count=2)
                tabs = nl.join(
                    f'                        <button class="pdf-switcher-tab{" active" if i == 0 else ""}" '
                    f'onclick="switchPdf(this, \'{fid}\')"><i class="fas fa-file-pdf"></i> {label}</button>'
                    for i, (label, fid) in enumerate(files))
                s = re.sub(r'(id="pdfTabPill"></span>\r?\n).*?(\r?\n\s*</div>\r?\n\s*</div>\r?\n\s*<div class="pdf-wrapper">)',
                           lambda m: m.group(1) + tabs + m.group(2), s, count=1, flags=re.S)
                if len(files) == 1:  # nothing to switch between
                    s, n = re.subn(r'[ \t]*<div class="pdf-switcher-wrap">.*?(?=<div class="pdf-wrapper">)', ' ' * 16, s, count=1, flags=re.S)
                    assert n == 1, full
                first = files[0][1]
                s = re.sub(r'(id="pdfFrame" src="https://drive\.google\.com/file/d/)[^/]+', lambda m: m.group(1) + first, s)
                s = re.sub(r'(export=download&id=)[\w-]{20,}', lambda m: m.group(1) + first, s)
                s = re.sub(r'(class="responsive-pdf"[^>]*title=")[^"]*"', lambda m: m.group(1) + f'{BTN} {uname} - {sname}"', s, count=1)
                s = re.sub(r'<!-- related:start -->.*?<!-- related:end -->',
                           lambda m: '<!-- related:start -->' + nl + '<!-- related:end -->', s, count=1, flags=re.S)
                s = re.sub(r'<!-- exam-info:start -->.*?<!-- exam-info:end -->\r?\n', '', s, flags=re.S)
                s = s.replace('<!-- related:end -->' + nl, '<!-- related:end -->' + nl + faq_html(uname, faq, nl), 1)
                # back button above the questions
                s, n = re.subn(r'(<!-- exam-info:start -->.*?<!-- exam-info:end -->\r?\n)\s*?([ \t]*<div style="text-align:center;margin-top:1\.5rem;">\s*<a [^>]*class="modern-cta-btn">.*?</a>\s*</div>\r?\n)',
                               lambda m: m.group(2) + m.group(1), s, count=1, flags=re.S)
                assert n == 1, full
                if unit_page:  # back to the unit, not to the subject
                    up = f'{SITE}{base}/{unit_page[0]}'
                    s, n = re.subn(r'<a href="[^"]*" class="modern-cta-btn"><i class="fas fa-arrow-right"></i>[^<]*</a>',
                                   lambda m: f'<a href="{up}" class="modern-cta-btn"><i class="fas fa-arrow-right"></i> {unit_page[2]}</a>', s, count=1)
                    assert n == 1, full
                    def crumb(graph):
                        for n in graph:
                            b = n if n['@type'] == 'BreadcrumbList' else n.get('breadcrumb')
                            if b and 'itemListElement' in b:
                                b['itemListElement'].insert(-1, {'@type': 'ListItem', 'position': 0, 'name': unit_page[2].replace('العودة لل', 'ال').replace('العودة ل', ''), 'item': up})
                                for i, x in enumerate(b['itemListElement']):
                                    x['position'] = i + 1
                    s = ld(s, crumb)
                write(f'{url[1:]}/{SLUG}.html', s)

                # the unit: one button and structured data
                if not english:  # no button per unit on the subject page
                    sf = base[1:] + '.html'
                    before = read(sf)
                    after = remove_button(before, page_url, full)
                    if not unit_page and f'href="{HUB}/{subject}"' not in after:
                        snl = '\r\n' if '\r\n' in after else '\n'
                        one = (f'                <a class="main-btn" href="{HUB}/{subject}">{snl}'
                               f'                    <i class="fas fa-layer-group"></i> {HUB_NAME}{snl}                </a>{snl}')
                        after = re.sub(r'(<div class="btn-container">.*?)([ \t]*</div>)',
                                       lambda m: m.group(1) + one + m.group(2), after, count=1, flags=re.S)
                    if after != before:
                        write(sf, after)
                if unit_page:
                    hnl = '\r\n' if '\r\n' in hub else '\n'
                    if f'href="{page_url}"' not in hub:
                        button = (f'                <div style="margin-bottom:20px;">{hnl}'
                                  f'                    <a href="{page_url}" class="modern-cta-btn"><i class="fas fa-layer-group"></i> {unit_page[1]}</a>{hnl}'
                                  f'                </div>{hnl}')
                        hub, n = re.subn(r'(class="search-telegram-btn">.*?</a>\r?\n)', lambda m: m.group(1) + button, hub, count=1, flags=re.S)
                        assert n == 1, hubf
                        def unit_ld(graph):
                            w = next(n for n in graph if n['@type'] in ('WebPage', 'LearningResource'))
                            w.setdefault('hasPart', []).append({'@type': 'WebPage', '@id': full + '#webpage', 'url': full, 'name': name})
                        write(hubf, ld(hub, unit_ld))
                elif not english:
                    pass
                elif f'href="{page_url}"' not in hub:
                    hnl = '\r\n' if '\r\n' in hub else '\n'
                    button = (f'                <a class="main-btn" href="{page_url}">{hnl}'
                              f'                    <i class="fas fa-layer-group"></i> {label}{hnl}                </a>{hnl}')
                    hub = re.sub(r'(<div class="btn-container">.*?)([ \t]*</div>)',
                                 lambda m: m.group(1) + button + m.group(2), hub, count=1, flags=re.S)
                    def hub_ld(graph):
                        w = next(n for n in graph if n['@type'] == 'WebPage')
                        w.setdefault('hasPart', []).append({'@type': 'WebPage', '@id': full + '#webpage', 'url': full,
                                             'name': name})
                    write(hubf, ld(hub, hub_ld))
                else:  # keep the button's label up to date
                    new = re.sub(rf'(href="{re.escape(page_url)}">\s*<i [^>]*></i> )[^\r\n<]*', lambda m: m.group(1) + label, hub)
                    if new != hub:
                        write(hubf, new)

                # recommendation cards
                if english:
                    g = cfg['groups'][f'english-units-{unit}-{st}']
                    key, recommend = f'{unit}/{SLUG}', [f'{unit}/summaries', f'{unit}/vocabulary', 'x-exc', 'x-sol']
                else:
                    g = next(g for g in cfg['groups'].values()
                             if g['path'] == f'/resources/{{stream}}/{subject}/{{slug}}' and st in g['streams'])
                    key = f'{unit}/{SLUG}'
                    first = (FRENCH_CARDS.get(unit) or ([unit_page[0]] if unit_page else [])) + ['summaries']
                    rest = [k for k in g['catalog'] if k not in first and '/' not in k]
                    recommend = (first + rest)[:4]
                g['catalog'][key] = {'icon': 'fa-layer-group', 'title': f'{BTN} {uname}',
                                     'desc': f'مواضيع سنوات سابقة في وحدة {uname}', 'cta': 'افتح المواضيع'}
                g['pages'][key] = {'badge': 'التالي', 'recommend': recommend}

                # search index
                entry = next(e for e in index if e['url'] == (url if english else source))
                item = {'title': f'{name} - مع الحل', 'desc': desc, 'url': page_url, 'icon': entry['icon'], 'specialty': entry['specialty'],
                        'keywords': ['تجميعيات', 'مواضيع', uname] + full_subject.split() + sname.split() + gkw}
                pos = next((i for i, e in enumerate(index) if e['url'] == page_url), None)
                if pos is None:
                    index.insert(index.index(entry) + 1, item)
                else:
                    index[pos] = item

                built.append((subject, st, unit, uname, page_url))
    if built:
        llms = build_hub(built, index, llms)
        write('search-index.json', json.dumps(index, ensure_ascii=False, indent=2) + '\n')
        write('scripts/related-resources.json', json.dumps(cfg, ensure_ascii=False, indent=2) + '\n')
        write('llms.txt', llms)
    print(f'{len(built)} exam pages built')

main()

# same button order and icons as the rest of the site
import subprocess, sys, pathlib
subprocess.run([sys.executable, str(pathlib.Path(__file__).resolve().parent / 'order-subject-buttons.py')], check=True)
