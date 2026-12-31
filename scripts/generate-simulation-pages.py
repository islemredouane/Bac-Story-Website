#!/usr/bin/env python3
"""Generates the crawlable /simulation/... pages from simulation.html + the simulator data.

  /simulation                               home, stream picker        (simulation.html, hand-written)
  /simulation/technical, /languages         pick the speciality        (light pages, no player JS)
  /simulation/<stream>                      subjects of the stream     (light pages, no player JS)
  /simulation/<stream>/<subject>            mode screen + the player   (full page, SIM_ROUTE tells the engine
                                                                        which subject it opens on)

Run after changing simulation.html, simulation.js or simulation-term.js:

    python3 scripts/generate-simulation-pages.py
    python3 scripts/stamp-versions.py

Idempotent: the generated files are rewritten from scratch, and the sitemap entries between the
/simulation entry and the next unrelated entry are replaced. Needs node (the data lives in JS).
"""
import html
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.bac-story.com'
TODAY = os.environ.get('SIM_LASTMOD', '2026-12-01')

STREAM_SLUG = {
    'math': 'math', 'science': 'science', 'management': 'management', 'literature': 'literature',
    'tech_elec': 'electrical-engineering', 'tech_civil': 'civil-engineering',
    'tech_mech': 'mechanical-engineering', 'tech_process': 'process-engineering',
    'lang_german': 'german', 'lang_spanish': 'spanish', 'lang_italian': 'italian',
}
STREAM_TITLE = {  # how the stream is named in titles and sentences
    'math': 'رياضيات', 'science': 'علوم تجريبية', 'management': 'تسيير واقتصاد', 'literature': 'آداب وفلسفة',
    'tech_elec': 'تقني رياضي (هندسة كهربائية)', 'tech_civil': 'تقني رياضي (هندسة مدنية)',
    'tech_mech': 'تقني رياضي (هندسة ميكانيكية)', 'tech_process': 'تقني رياضي (هندسة طرائق)',
    'lang_german': 'لغات أجنبية (ألمانية)', 'lang_spanish': 'لغات أجنبية (إسبانية)', 'lang_italian': 'لغات أجنبية (إيطالية)',
}
STREAM_ICON = {
    'tech_elec': 'fas fa-car-battery', 'tech_civil': 'fas fa-hard-hat', 'tech_mech': 'fas fa-tools', 'tech_process': 'fas fa-road',
}
STREAM_FLAG = {'lang_german': 'fi-de', 'lang_spanish': 'fi-es', 'lang_italian': 'fi-it'}
STREAM_SHORT = {  # card titles inside the group pages
    'tech_elec': 'الهندسة الكهربائية', 'tech_civil': 'الهندسة المدنية', 'tech_mech': 'الهندسة الميكانيكية',
    'tech_process': 'هندسة الطرائق', 'lang_german': 'الألمانية', 'lang_spanish': 'الإسبانية', 'lang_italian': 'الإيطالية',
}
GROUPS = {
    'technical': {
        'title': 'تقني رياضي', 'streams': ['tech_civil', 'tech_elec', 'tech_mech', 'tech_process'],
        'h': 'اختر تخصصك في شعبة تقني رياضي', 'icon': 'fas fa-drafting-compass', 'cls': 'tech',
        'intro': 'شعبة تقني رياضي فيها أربعة تخصصات هندسية، ولكل تخصص مادته التكنولوجية الخاصة. اختر تخصصك لتجد موادّه واختبارات الفصل الأول ومواضيع البكالوريا التجريبية الخاصة به.',
    },
    'languages': {
        'title': 'لغات أجنبية', 'streams': ['lang_german', 'lang_spanish', 'lang_italian'],
        'h': 'اختر اللغة الأجنبية الثالثة في شعبة لغات أجنبية', 'icon': 'fas fa-language', 'cls': 'languages',
        'intro': 'في شعبة لغات أجنبية تختلف مادة اللغة الثالثة حسب اختيارك: الألمانية أو الإسبانية أو الإيطالية. اختر لغتك لتجد موادّها واختبارات الفصل الأول ومواضيع البكالوريا التجريبية.',
    },
}
STREAM_GROUP = {k: g for g, v in GROUPS.items() for k in v['streams']}
SUBJECT_SLUG = {
    'الرياضيات': 'math', 'العلوم الفيزيائية': 'physics', 'العلوم الطبيعية': 'natural-sciences',
    'اللغة العربية': 'arabic', 'اللغة الفرنسية': 'french', 'اللغة الإنجليزية': 'english',
    'تاريخ وجغرافيا': 'history-geography', 'العلوم الإسلامية': 'islamic-sciences',
    'التسيير المحاسبي والمالي': 'accounting', 'الاقتصاد والمناجمنت': 'economics', 'القانون': 'law',
    'الفلسفة': 'philosophy', 'اللغة الألمانية': 'german', 'اللغة الإسبانية': 'spanish', 'اللغة الإيطالية': 'italian',
}


def subject_slug(name):
    if name.startswith('التكنولوجيا'):
        return 'technology'
    return SUBJECT_SLUG[name]


def esc(s):
    return html.escape(str(s), quote=True)


def fmt_min(m):
    m = int(m)
    h, r = divmod(m, 60)
    if h and r:
        hp = 'ساعة' if h == 1 else ('ساعتان' if h == 2 else f'{h} ساعات')
        return f'{hp} و{r} دقيقة'
    if h:
        return 'ساعة واحدة' if h == 1 else ('ساعتان' if h == 2 else f'{h} ساعات')
    return f'{r} دقيقة'


def ar_count(n, one, two, few, many):
    if n == 1:
        return one
    if n == 2:
        return two
    return f'{n} {few if 3 <= n <= 10 else many}'


def n_tests(n):
    return ar_count(n, 'اختبار واحد', 'اختباران', 'اختبارات', 'اختباراً')


def n_topics(n):
    return ar_count(n, 'موضوع واحد', 'موضوعان', 'مواضيع', 'موضوعاً')


def load_data():
    out = subprocess.run(['node', os.path.join(ROOT, 'scripts', 'sim-extract.cjs'), ROOT], capture_output=True, text=True)
    if out.returncode != 0:
        sys.exit('node extract failed:\n' + out.stderr)
    return json.loads(out.stdout)


def counts_html(t, b):
    spans = []
    if t:
        spans.append(f'<span>{esc(n_tests(t))} للفصل الأول</span>')
    if b:
        spans.append(f'<span>{esc(n_topics(b))} للبكالوريا</span>')
    return ''.join(spans) or '<span>قريباً</span>'


# ── template pieces ────────────────────────────────────────────────────────────
TPL = open(os.path.join(ROOT, 'simulation.html'), encoding='utf-8').read()
HEAD_END = TPL.index('</head>')
HEAD = TPL[:HEAD_END]
BODY_OPEN = TPL.index('<body')
HOME_MARK = TPL.index('<!-- ======== STEP 1: HERO + STREAM SELECTION')
PRE = TPL[BODY_OPEN:HOME_MARK]                      # <body>, loader, GTM noscript, navbar placeholder
TAIL_START = TPL.index('<div id="global-cta-placeholder">')
TAIL = TPL[TAIL_START:]                             # placeholders + scripts + audio + analytics


def set_meta(head, title, desc, url):
    head = re.sub(r'<title>.*?</title>', lambda m: f'<title>{esc(title)}</title>', head, flags=re.S)
    head = re.sub(r'<link href="https://www\.bac-story\.com/simulation" rel="canonical"/>',
                  f'<link href="{url}" rel="canonical"/>', head)
    head = re.sub(r'<meta content="[^"]*" name="description"/>', lambda m: f'<meta content="{esc(desc)}" name="description"/>', head)
    head = re.sub(r'<meta content="[^"]*" property="og:title"/>', lambda m: f'<meta content="{esc(title)}" property="og:title"/>', head)
    head = re.sub(r'<meta content="[^"]*" property="og:description"/>', lambda m: f'<meta content="{esc(desc)}" property="og:description"/>', head)
    head = re.sub(r'<meta content="https://www\.bac-story\.com/simulation" property="og:url"/>', f'<meta content="{url}" property="og:url"/>', head)
    head = re.sub(r'<meta content="[^"]*" name="twitter:title"/>', lambda m: f'<meta content="{esc(title)}" name="twitter:title"/>', head)
    head = re.sub(r'<meta content="[^"]*" name="twitter:description"/>', lambda m: f'<meta content="{esc(desc)}" name="twitter:description"/>', head)
    return head


def set_jsonld(head, graph):
    block = '<script type="application/ld+json">\n' + json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, indent=2) + '\n</script>'
    new, n = re.subn(r'<script type="application/ld\+json">.*?</script>', lambda m: block, head, count=1, flags=re.S)
    assert n == 1, 'json-ld block not found in template'
    return new


def breadcrumb(items):
    return {'@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)]}


def faq_ld(qas):
    return {'@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in qas]}


def stepper_html(idx, ups=None):
    ups = ups or {}
    labels = ['الشعبة', 'المادة', 'نوع المحاكاة', 'الموضوع', 'الانطلاق']
    lis = []
    for i, l in enumerate(labels):
        inner = '<b>' + ('<i class="fas fa-check"></i>' if i < idx else '<span class="sim-step-n">' + str(i + 1) + '</span>') + '</b><span>' + l + '</span>'
        up = ups.get(i) if i < idx else None
        if up:
            inner = f'<a href="{up}" style="display:contents;color:inherit;text-decoration:none">{inner}</a>'
        cls = 'done' if i < idx else ('current' if i == idx else '')
        cur = ' aria-current="step"' if i == idx else ''
        lis.append(f'<li class="{cls}"{cur}>{inner}</li>')
    return ('<div id="sim-stepper" class="sim-stepper-wrap"><div class="container"><ol class="sim-stepper" aria-label="مراحل المحاكاة">'
            + ''.join(lis) + '</ol></div></div>\n')


def hero_html(label_ic, label, h1, sub):
    return (f'<div class="sim-source-hero"><div class="sim-source-hero-label"><i class="{label_ic}"></i> {label}</div>'
            f'<h1>{h1}</h1><p class="sim-source-hero-sub">{sub}</p></div>')


def crumbs_html(items):
    out = []
    for i, (n, u) in enumerate(items):
        last = i == len(items) - 1
        out.append(f'<span aria-current="page">{esc(n)}</span>' if last else f'<a href="{u.replace(SITE, "") or "/"}">{esc(n)}</a>')
    return ('<nav class="sim-crumbs sim-sr" aria-label="مسار التصفح">' + ' <span aria-hidden="true">›</span> '.join(out) + '</nav>')


def faq_html(qas):
    items = ''.join(f'<details><summary><span>{esc(q)}</span> <i class="fas fa-plus"></i></summary><p>{esc(a)}</p></details>' for q, a in qas)
    return f'<section class="sim-faq-wrap sim-sr"><div class="modern-section-header"><h2><i class="fas fa-circle-question"></i> أسئلة شائعة</h2></div><div class="crc-faq">{items}</div></section>'


def write(rel, content):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(content)


def light_page(title, desc, url, graph, main_html):
    head = set_jsonld(set_meta(HEAD, title, desc, url), graph)
    tail = TAIL
    # light pages do not need the player: drop the engine scripts and the bell
    tail = re.sub(r'<script src="/simulation-term\.js[^"]*"></script>\n?', '', tail)
    tail = re.sub(r'<script src="/simulation\.js[^"]*"></script>\n?', '', tail)
    tail = re.sub(r'<!-- Sound Effects -->.*?</script>\n', '', tail, flags=re.S)
    head = re.sub(r'<link rel="preload" href="/fonts/fa/fa-solid-900[^>]*>', lambda m: m.group(0), head)
    return head + '</head>\n' + PRE + main_html + '\n' + tail


# ── page builders ──────────────────────────────────────────────────────────────
HOME_CRUMB = ('الرئيسية', SITE)
SIM_CRUMB = ('محاكاة البكالوريا', SITE + '/simulation')


def card_stream(key, data, href, title):
    cls = 'tech' if key.startswith('tech') else ('languages' if key.startswith('lang') else key)
    if key in STREAM_FLAG:
        icon = f'<span class="fi {STREAM_FLAG[key]} fis"></span>'
    else:
        icon = f'<i class="{STREAM_ICON.get(key, data[key]["icon"])}"></i>'
    return f'<a href="{href}" class="field-card {cls}"><div class="field-icon">{icon}</div><h3 class="field-title">{esc(title)}</h3></a>'


def build_group(gslug, g, data):
    url = f'{SITE}/simulation/{gslug}'
    title = f'محاكاة بكالوريا 2027 | {g["title"]}: اختر تخصصك | BAC STORY'
    desc = f'محاكاة بكالوريا 2027 لشعبة {g["title"]}: اختر {"تخصصك" if gslug == "technical" else "لغتك"} لتجد المواد واختبارات الفصل الأول ومواضيع البكالوريا التجريبية، بمؤقت دقيق وتصحيح نموذجي مجاناً.'
    crumbs = [HOME_CRUMB, SIM_CRUMB, (g['title'], url)]
    cards = ''.join(card_stream(k, data, f'/simulation/{STREAM_SLUG[k]}', STREAM_SHORT[k]) for k in g['streams'])
    qas = [(f'ما هي تخصصات {g["title"]} المتوفرة في المحاكاة؟',
            'المتوفر: ' + '، '.join(STREAM_SHORT[k] for k in g['streams']) + '. لكل تخصص موادّه واختبارات الفصل الأول ومواضيع البكالوريا التجريبية الخاصة به.')]
    graph = [
        {'@type': 'CollectionPage', '@id': url + '#webpage', 'url': url, 'name': title, 'description': desc, 'inLanguage': 'ar',
         'isPartOf': {'@type': 'WebSite', '@id': SITE + '/#website', 'name': 'BAC STORY', 'url': SITE}},
        {'@type': 'ItemList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': STREAM_SHORT[k], 'url': f'{SITE}/simulation/{STREAM_SLUG[k]}'} for i, k in enumerate(g['streams'])]},
        breadcrumb(crumbs), faq_ld(qas)]
    gsub = 'اختر تخصصك' if gslug == 'technical' else 'اختر لغتك'
    main = (stepper_html(0) + f'<div class="resource-content active"><div class="container">{crumbs_html(crumbs)}'
            + hero_html(g['icon'], 'ماذا تريد أن تحل؟', esc(g['h']), gsub) +
            f'<p class="sim-lead sim-sr">{esc(g["intro"])}</p>'
            f'<div class="field-selection sim-streams">{cards}</div>'
            f'{faq_html(qas)}'
            f'<div class="sim-back-row"><a class="modern-cta-btn" href="/simulation"><i class="fas fa-arrow-right"></i> العودة لاختيار الشعبة</a></div>'
            f'</div></div>')
    write(f'simulation/{gslug}.html', light_page(title, desc, url, graph, main))
    return url


def stream_summary(st):
    t = sum(len(s['term']) for s in st['subjects'])
    b = sum(len(s['bac']) for s in st['subjects'])
    return t, b


def build_stream(key, data):
    st = data[key]
    slug = STREAM_SLUG[key]
    url = f'{SITE}/simulation/{slug}'
    name = STREAM_TITLE[key]
    t_total, b_total = stream_summary(st)
    subs = [s['name'] for s in st['subjects']]
    title = f'محاكاة بكالوريا 2027 | شعبة {name} | BAC STORY'
    desc = (f'حاكِ امتحان البكالوريا 2027 لشعبة {name}: {len(subs)} مواد، '
            f'{n_tests(t_total)} للفصل الأول و{n_topics(b_total)} للبكالوريا التجريبية، بمؤقت دقيق وتصحيح نموذجي مجاناً.')
    group = STREAM_GROUP.get(key)
    crumbs = [HOME_CRUMB, SIM_CRUMB]
    if group:
        crumbs.append((GROUPS[group]['title'], f'{SITE}/simulation/{group}'))
    crumbs.append((name, url))
    cards = []
    for s in (st['subjects'][i] for i in st['order']):
        ic = s['icon']
        if ic.startswith('flag:'):
            ico = f'<span class="fi fi-{ic[5:]} fis" style="width:28px;height:28px;border-radius:6px;"></span>'
        else:
            ico = f'<i class="{ic}"></i>' if ic.startswith('fa') else f'<span class="tamazight-icon">{ic}</span>'
        cards.append(
            f'<a class="sim-subject-card" href="/simulation/{slug}/{subject_slug(s["name"])}">'
            f'<div class="sim-subj-icon-wrap">{ico}</div>'
            f'<div class="sim-subj-info"><div class="sim-subj-name">{esc(s["name"])}</div>'
            f'<div class="sim-subj-meta sim-sr">{counts_html(len(s["term"]), len(s["bac"]))}</div></div>'
            f'<div class="sim-subj-arrow"><i class="fas fa-arrow-left"></i></div></a>')
    qas = [
        (f'ما هي المواد المتوفرة في محاكاة شعبة {name}؟', 'المواد المتوفرة: ' + '، '.join(subs) + '.'),
        ('كيف تعمل المحاكاة؟', 'تختار المادة ثم نوع المحاكاة (اختبار الفصل الأول أو موضوع بكالوريا تجريبي أو تمرين واحد)، ثم يبدأ مؤقت دقيق ويظهر التصحيح النموذجي بعد أن تنتهي. تُحفظ نتائجك على جهازك فقط.'),
    ]
    graph = [
        {'@type': 'CollectionPage', '@id': url + '#webpage', 'url': url, 'name': title, 'description': desc, 'inLanguage': 'ar',
         'isPartOf': {'@type': 'WebSite', '@id': SITE + '/#website', 'name': 'BAC STORY', 'url': SITE}},
        {'@type': 'ItemList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i + 1, 'name': s['name'], 'url': f'{SITE}/simulation/{slug}/{subject_slug(s["name"])}'} for i, s in enumerate(st['subjects'])]},
        breadcrumb(crumbs), faq_ld(qas)]
    back_href = f'/simulation/{group}' if group else '/simulation'
    back_txt = 'تغيير التخصص' if group else 'تغيير الشعبة'
    ups = {0: back_href}
    main = (stepper_html(1, ups) + f'<div class="resource-content active"><div class="container">{crumbs_html(crumbs)}'
            + hero_html('fas fa-layer-group', 'اختر المادة', f'<span>شعبة</span> {esc(name)}', 'اختر المادة التي تريد أن تحاكي امتحانها') +
            f'<p class="sim-lead sim-sr">اختر المادة التي تريد أن تحاكي امتحانها. لكل مادة اختبارات الفصل الأول ومواضيع البكالوريا التجريبية، بمؤقت دقيق وتصحيح نموذجي بعد انتهائك.</p>'
            f'<div class="sim-subject-grid">{"".join(cards)}</div>'
            f'{faq_html(qas)}'
            f'<div class="sim-back-row"><a class="modern-cta-btn" href="{back_href}"><i class="fas fa-arrow-right"></i> {back_txt}</a></div>'
            f'</div></div>')
    write(f'simulation/{slug}.html', light_page(title, desc, url, graph, main))
    return url


def paper_list(items, with_year=False):
    lis = []
    for e in items:
        extra = []
        if e.get('year'):
            extra.append(str(e['year']))
        if e.get('duration'):
            extra.append(fmt_min(e['duration']))
        lis.append(f'<li><span>{esc(e["label"])}</span>' + (f'<em>{esc(" · ".join(extra))}</em>' if extra else '') + '</li>')
    return '<ul class="sim-paper-list">' + ''.join(lis) + '</ul>'


def build_subject(key, si, data):
    st = data[key]
    s = st['subjects'][si]
    slug = STREAM_SLUG[key]
    sslug = subject_slug(s['name'])
    url = f'{SITE}/simulation/{slug}/{sslug}'
    sname = s['name']
    stream_name = STREAM_TITLE[key]
    t, b = len(s['term']), len(s['bac'])
    title = f'محاكاة {sname.split(" (")[0]} بكالوريا 2027 | {stream_name} | BAC STORY'
    got = []
    if t:
        got.append(f'{n_tests(t)} للفصل الأول')
    if b:
        got.append(f'{n_topics(b)} للبكالوريا التجريبية')
    import re as _re
    dname = _re.sub(r'\s*\([^)]*\)\s*$', '', sname) if '(' in stream_name else sname
    desc = (f'حاكِ امتحان {dname} لشعبة {stream_name}: ' + ' و'.join(got) + ' بمؤقت دقيق وتصحيح نموذجي، مجاناً على BAC STORY.') if got else \
        f'محاكاة امتحان {sname} لشعبة {stream_name} على BAC STORY: بمؤقت دقيق وتمرين واحد بالوقت المناسب.'
    group = STREAM_GROUP.get(key)
    crumbs = [HOME_CRUMB, SIM_CRUMB]
    if group:
        crumbs.append((GROUPS[group]['title'], f'{SITE}/simulation/{group}'))
    crumbs += [(stream_name, f'{SITE}/simulation/{slug}'), (sname, url)]

    # FAQ, every answer comes from the data
    qas = [(f'كيف أحاكي امتحان {sname} لشعبة {stream_name}؟',
            'اختر نوع المحاكاة: اختبار الفصل الأول (مدة مقترحة يمكنك تعديلها بـ ±15 دقيقة)، أو موضوع بكالوريا تجريبي بالمدة الرسمية، أو تمرين واحد بمؤقتك. ثم يبدأ المؤقت ويظهر التصحيح النموذجي بعد أن تنتهي.')]
    if s['duration']:
        qas.append((f'كم مدة امتحان {sname} في البكالوريا؟', f'المدة الرسمية لموضوع {sname} في هذه الشعبة هي {fmt_min(s["duration"])}.'))
    if t:
        ds = sorted({e['duration'] for e in s['term'] if e.get('duration')})
        rng = fmt_min(ds[0]) if len(ds) == 1 else f'من {fmt_min(ds[0])} إلى {fmt_min(ds[-1])}'
        qas.append((f'كم اختباراً للفصل الأول متوفراً في {sname}؟', f'يتوفر {n_tests(t)} للفصل الأول في {sname}، وتتراوح مدتها {rng} حسب المكتوب على كل ورقة.'))
    else:
        qas.append((f'هل تتوفر اختبارات الفصل الأول في {sname}؟', 'لم تُضف بعد، وستُضاف قريباً. يمكنك الآن حل مواضيع البكالوريا التجريبية أو تمرين واحد.'))

    sections = []
    if t:
        sections.append(f'<h2>اختبارات الفصل الأول في {esc(sname)} ({t})</h2>{paper_list(s["term"])}')
    if b:
        sections.append(f'<details class="sim-paper-more"><summary><h2>مواضيع البكالوريا التجريبية في {esc(sname)} ({b})</h2><i class="fas fa-plus"></i></summary>{paper_list(s["bac"])}</details>')
    seo = (f'<section class="sim-seo sim-sr"><p class="sim-lead">محاكاة امتحان <b>{esc(sname)}</b> لشعبة <b>{esc(stream_name)}</b> بمؤقت دقيق، '
           f'ثم تصحيح نموذجي تقارن به إجاباتك. تُحفظ محاولاتك على جهازك فقط.</p>{"".join(sections)}</section>')

    graph = [
        {'@type': 'WebPage', '@id': url + '#webpage', 'url': url, 'name': title, 'description': desc, 'inLanguage': 'ar',
         'isPartOf': {'@type': 'WebSite', '@id': SITE + '/#website', 'name': 'BAC STORY', 'url': SITE},
         'about': {'@type': 'Thing', 'name': sname}},
        {'@type': 'LearningResource', '@id': url + '#learningresource', 'name': f'محاكاة امتحان {sname} | شعبة {stream_name}',
         'description': desc, 'url': url, 'inLanguage': 'ar', 'educationalLevel': 'بكالوريا، ثالثة ثانوي',
         'learningResourceType': 'محاكاة امتحان', 'educationalUse': 'التحضير للبكالوريا', 'isAccessibleForFree': True,
         'audience': {'@type': 'EducationalAudience', 'educationalRole': 'student', 'audienceType': 'تلاميذ البكالوريا الجزائريين'},
         'provider': {'@type': 'EducationalOrganization', 'name': 'BAC STORY', 'url': SITE}},
        breadcrumb(crumbs), faq_ld(qas)]
    if t:
        graph.append({'@type': 'ItemList', 'name': f'اختبارات الفصل الأول في {sname}', 'numberOfItems': t,
                      'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': e['label']} for i, e in enumerate(s['term'])]})

    head = set_jsonld(set_meta(HEAD, title, desc, url), graph)

    # body: the full template, opened on the mode screen of this subject
    body = TPL[BODY_OPEN:]
    # 1) the home screen keeps only an empty stub (the engine anchors the stepper to it)
    hs = body.index('<div class="resource-content active" id="sim-home">')
    he = body.index('<!-- ======== STEP 2: SUBJECT SELECTION')
    bstart = body.index('<div class="sim-resume" id="resume-banner"', hs)
    banner_html = body[bstart:body.index('<section class="sim-hero">', bstart)]
    body = body[:hs] + '<div class="resource-content" id="sim-home"><div class="container"></div></div>\n' + body[he:]
    # 2) drop the generic subjects screen (not reachable from here)
    ss = body.index('<!-- ======== STEP 2: SUBJECT SELECTION')
    se = body.index('<!-- ======== STEP 2.2: MODE')
    body = body[:ss] + body[se:]
    # 3) the mode screen: active, pre-rendered, h1, resume banner, back link, SEO text
    body = body.replace('<div class="resource-content" id="sim-mode">', '<div class="resource-content active" id="sim-mode">', 1)
    label = f'<span>شعبة</span> {esc(st["label"])} <em class="sim-sep" aria-hidden="true"></em> <span>مادة</span> {esc(sname)}'
    body = body.replace('<h2 id="mode-subject-label"></h2>', f'<h1 id="mode-subject-label">{label}</h1>', 1)
    body = body.replace('<span id="mode-term-count"></span>', f'<span id="mode-term-count">{esc(n_tests(t) if t else "قريباً")}</span>', 1)
    body = body.replace('<span id="mode-bac-count"></span>', f'<span id="mode-bac-count">{esc(n_topics(b) if b else "قريباً")}</span>', 1)
    mi = body.index('<div class="resource-content active" id="sim-mode">')
    ci = body.index('<div class="container">', mi) + len('<div class="container">')
    body = body[:ci] + crumbs_html(crumbs) + banner_html + body[ci:]
    back = re.compile(r'<div class="sim-back-row"><button class="modern-cta-btn" type="button" onclick="simApp\.goBack\(\)"><i class="fas fa-arrow-right"></i> تغيير المادة</button></div>')
    assert back.search(body[mi:]), 'back button of the mode screen not found'
    up1 = f'/simulation/{slug}'
    mode_end = body.index('<!-- ======== STEP 2.5: BAC SOURCE SELECTION')
    seg = body[mi:mode_end]
    seg = back.sub(seo + faq_html(qas) + f'<div class="sim-back-row"><a class="modern-cta-btn" href="{up1}"><i class="fas fa-arrow-right"></i> تغيير المادة</a></div>', seg, count=1)
    body = body[:mi] + seg + body[mode_end:]
    # 4) tell the engine where it is
    route = {'stream': key, 'subject': si, 'up0': ('/simulation/' + group) if group else '/simulation', 'up1': up1}
    body = body.replace('<script src="/simulation-term.js', f'<script>window.SIM_ROUTE={json.dumps(route)};</script>\n<script src="/simulation-term.js', 1)
    write(f'simulation/{slug}/{sslug}.html', head + '</head>\n' + body)
    return url


def update_sitemap(urls):
    p = os.path.join(ROOT, 'sitemap.xml')
    s = open(p, encoding='utf-8').read()
    # remove previously generated entries
    s = re.sub(r'  <url>\n    <loc>https://www\.bac-story\.com/simulation/[^<]*</loc>\n(?:    <[^\n]*\n)*?  </url>\n', '', s)
    anchor = re.search(r'  <url>\n    <loc>https://www\.bac-story\.com/simulation</loc>\n(?:    <[^\n]*\n)*?  </url>\n', s)
    assert anchor, '/simulation entry missing from sitemap.xml'
    new = ''.join(f'  <url>\n    <loc>{u}</loc>\n    <lastmod>{TODAY}</lastmod>\n  </url>\n' for u in urls)
    hub = re.sub(r'<lastmod>[^<]*</lastmod>', f'<lastmod>{TODAY}</lastmod>', anchor.group(0))
    s = s[:anchor.start()] + hub + new + s[anchor.end():]
    open(p, 'w', encoding='utf-8').write(s)


def _page_meta(url):
    rel = url.replace('https://www.bac-story.com/', '')
    h = open(os.path.join(ROOT, rel + '.html'), encoding='utf-8').read()
    t = re.search(r'<title>(.*?)</title>', h, re.S).group(1).strip()
    d = re.search(r'<meta content="([^"]*)" name="description"', h).group(1)
    return t, d


def update_discovery(urls, data):
    """Keep search-index.json, llms.txt and llms-full.txt in step with the generated pages."""
    import json
    metas = [(u, *_page_meta(u)) for u in urls]
    # --- search-index.json: replace every /simulation/... entry, refresh the hub entry
    p = os.path.join(ROOT, 'search-index.json')
    idx = json.loads(open(p, encoding='utf-8').read())
    idx = [e for e in idx if not e['url'].startswith('/simulation/')]
    entries = []
    for u, t, d in metas:
        path = u.replace('https://www.bac-story.com', '')
        short = t.replace(' | BAC STORY', '')
        parts = [x.strip() for x in short.split('|')]
        kws = ['محاكاة', 'محاكاة الباك', 'اختبار الفصل الأول', 'امتحان تجريبي', 'بكالوريا 2027', 'simulation'] + [x for x in parts if x not in ('بكالوريا 2027',)]
        entries.append({'title': short, 'desc': d, 'url': path, 'icon': 'fas fa-vr-cardboard', 'specialty': None,
                        'keywords': list(dict.fromkeys(kws))})
    hub = next(i for i, e in enumerate(idx) if e['url'] == '/simulation')
    idx[hub].update({
        'title': 'محاكاة البكالوريا 2027',
        'desc': 'حل اختبارات الفصل الأول ومواضيع البكالوريا التجريبية بمؤقت دقيق، أو تمرين واحد بالوقت المناسب، ثم قارن بالتصحيح النموذجي',
        'keywords': ['محاكاة', 'تجريبي', 'امتحان تجريبي', 'simulation', 'محاكاة الباك', 'اختبار تجريبي', 'اختبار الفصل الأول', 'بكالوريا 2027', 'مؤقت الامتحان']})
    idx[hub + 1:hub + 1] = entries
    open(p, 'w', encoding='utf-8').write(json.dumps(idx, indent=2, ensure_ascii=False))
    # --- llms.txt: hub line + one indented link per stream/group page
    top = [(u, t) for u, t, d in metas if u.count('/') == 4]  # https://www.bac-story.com/simulation/<x>
    lines = ''.join(f'  - [{t.replace(" | BAC STORY", "")}]({u})\n' for u, t in top)
    p = os.path.join(ROOT, 'llms.txt')
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'(- \[محاكاة امتحان البكالوريا\]\(https://www\.bac-story\.com/simulation\):[^\n]*\n)(?:  - \[[^\n]*\n)*',
               lambda m: ('- [محاكاة امتحان البكالوريا](https://www.bac-story.com/simulation): Free browser exam simulator for BAC 2027 with precise timers: first-term exams, mock BAC papers and single-exercise mode, each with the model solution. One page per stream and per subject:\n' + lines), s, count=1)
    open(p, 'w', encoding='utf-8').write(s)
    # --- llms-full.txt
    p = os.path.join(ROOT, 'llms-full.txt')
    s = open(p, encoding='utf-8').read()
    nsub = sum(1 for u, t, d in metas if u.count('/') == 5)
    block = ('   - Functionality: Free exam simulator for BAC 2027. The student picks a stream and a subject, then runs first-term exams or mock BAC papers against a precise timer (or a single exercise with its own suggested time), reads the PDF paper and compares with the model solution. The timer survives a reload and resumes where it stopped.\n'
             '   - Pages by stream:\n' + ''.join(f'     - {t.replace(" | BAC STORY", "")}: {u}\n' for u, t in top) +
             f'   - Subject pages: {nsub} pages of the form https://www.bac-story.com/simulation/<stream>/<subject> (for example https://www.bac-story.com/simulation/math/physics)\n')
    s = re.sub(r'(   - URL: https://www\.bac-story\.com/simulation\n)   - Functionality: [^\n]*\n(?:   - Pages by stream:\n(?:     - [^\n]*\n)*)?(?:   - Subject pages: [^\n]*\n)?',
               lambda m: m.group(1) + block, s, count=1)
    open(p, 'w', encoding='utf-8').write(s)


def main():
    data = load_data()
    # sanity: every stream and subject has a slug
    for k, st in data.items():
        assert k in STREAM_SLUG, f'new stream without a slug: {k}'
        for s in st['subjects']:
            subject_slug(s['name'])
    out_dir = os.path.join(ROOT, 'simulation')
    if os.path.isdir(out_dir):
        shutil.rmtree(out_dir)
    urls = []
    for gslug, g in GROUPS.items():
        urls.append(build_group(gslug, g, data))
    for key in data:
        urls.append(build_stream(key, data))
        for si in range(len(data[key]['subjects'])):
            urls.append(build_subject(key, si, data))
    update_sitemap(urls)
    update_discovery(urls, data)
    print(f'generated {len(urls)} pages')


if __name__ == '__main__':
    main()
