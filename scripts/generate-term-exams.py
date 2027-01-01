#!/usr/bin/env python3
"""Builds the /topics/term-exams pages: a stream/specialty picker leading straight to each
subject's /resources/<stream>/<subject>/exams page (the الفصل الأول/الثاني/الثالث picker, term-1
content built by the one-off term exam build (pages are now edited directly), term-2/3 pending). No new exam content is built
here, only a hub tying existing pages together, modeled on /topics/units-compilations and
/topics/channel-exams.

Run after changing the subject/stream data below:
    python3 scripts/generate-term-exams.py
    python3 scripts/stamp-versions.py
    python3 scripts/generate-sitemap.py
Idempotent: rewrites every generated page from scratch.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITE = 'https://www.bac-story.com'

# ── sub-streams: (key, display name, general resources stream code, icon/flag, group) ──
STREAMS = [
    ('math', 'رياضيات', 'math', ('fas', 'fa-square-root-variable'), None),
    ('science', 'علوم تجريبية', 'sci', ('fas', 'fa-flask'), None),
    ('management', 'تسيير واقتصاد', 'ge', ('fas', 'fa-chart-pie'), None),
    ('literature', 'آداب وفلسفة', 'lp', ('fas', 'fa-feather-pointed'), None),
    ('tech_civil', 'الهندسة المدنية', 'tech', ('fas', 'fa-hard-hat'), 'tech'),
    ('tech_elec', 'الهندسة الكهربائية', 'tech', ('fas', 'fa-car-battery'), 'tech'),
    ('tech_mech', 'الهندسة الميكانيكية', 'tech', ('fas', 'fa-tools'), 'tech'),
    ('tech_process', 'هندسة الطرائق', 'tech', ('fas', 'fa-road'), 'tech'),
    ('lang_german', 'الألمانية', 'le', ('flag', 'fi-de'), 'languages'),
    ('lang_spanish', 'الإسبانية', 'le', ('flag', 'fi-es'), 'languages'),
    ('lang_italian', 'الإيطالية', 'le', ('flag', 'fi-it'), 'languages'),
]
STREAM_SLUG = {
    'math': 'math', 'science': 'science', 'management': 'management', 'literature': 'literature',
    'tech_civil': 'civil-engineering', 'tech_elec': 'electrical-engineering',
    'tech_mech': 'mechanical-engineering', 'tech_process': 'process-engineering',
    'lang_german': 'german', 'lang_spanish': 'spanish', 'lang_italian': 'italian',
}
# term-exams URL segment per sub-stream (top-level for the 4 general ones, nested under the group otherwise)
STREAM_PATH = {
    'math': 'math', 'science': 'science', 'management': 'management', 'literature': 'literature',
    'tech_civil': 'tech/civil-engineering', 'tech_elec': 'tech/electrical-engineering',
    'tech_mech': 'tech/mechanical-engineering', 'tech_process': 'tech/process-engineering',
    'lang_german': 'languages/german', 'lang_spanish': 'languages/spanish', 'lang_italian': 'languages/italian',
}

# subjects per sub-stream, in the order they should appear (own subject first, then by coefficient)
SUBJECTS = {
    'math': ['الرياضيات', 'العلوم الفيزيائية', 'العلوم الطبيعية', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'science': ['العلوم الطبيعية', 'الرياضيات', 'العلوم الفيزيائية', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'management': ['الاقتصاد والمناجمنت', 'التسيير المحاسبي والمالي', 'القانون', 'الرياضيات', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'literature': ['اللغة العربية', 'تاريخ وجغرافيا', 'الرياضيات', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'العلوم الإسلامية'],
    'tech_civil': ['التكنولوجيا (هندسة مدنية)', 'الرياضيات', 'العلوم الفيزيائية', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'tech_elec': ['التكنولوجيا (هندسة كهربائية)', 'الرياضيات', 'العلوم الفيزيائية', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'tech_mech': ['التكنولوجيا (هندسة ميكانيكية)', 'الرياضيات', 'العلوم الفيزيائية', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'tech_process': ['التكنولوجيا (هندسة طرائق)', 'الرياضيات', 'العلوم الفيزيائية', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'lang_german': ['اللغة الألمانية', 'الرياضيات', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'lang_spanish': ['اللغة الإسبانية', 'الرياضيات', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
    'lang_italian': ['اللغة الإيطالية', 'الرياضيات', 'اللغة العربية', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'تاريخ وجغرافيا', 'العلوم الإسلامية'],
}

SUBJECT_ICON = {
    'الرياضيات': ('fas', 'fa-square-root-variable'), 'العلوم الفيزيائية': ('fas', 'fa-atom'),
    'العلوم الطبيعية': ('fas', 'fa-dna'), 'اللغة العربية': ('fas', 'fa-language'),
    'اللغة الفرنسية': ('flag', 'fi-fr'), 'اللغة الإنجليزية': ('flag', 'fi-gb'),
    'تاريخ وجغرافيا': ('fas', 'fa-landmark'), 'العلوم الإسلامية': ('fas', 'fa-mosque'),
    'القانون': ('fas', 'fa-gavel'), 'الاقتصاد والمناجمنت': ('fas', 'fa-chart-line'),
    'التسيير المحاسبي والمالي': ('fas', 'fa-calculator'), 'اللغة الألمانية': ('flag', 'fi-de'),
    'اللغة الإسبانية': ('flag', 'fi-es'), 'اللغة الإيطالية': ('flag', 'fi-it'),
    'التكنولوجيا (هندسة مدنية)': ('fas', 'fa-hard-hat'), 'التكنولوجيا (هندسة كهربائية)': ('fas', 'fa-car-battery'),
    'التكنولوجيا (هندسة ميكانيكية)': ('fas', 'fa-tools'), 'التكنولوجيا (هندسة طرائق)': ('fas', 'fa-road'),
}
# real resources term-exam pages: the 4 common subjects across the 6 general streams
TERM1_SLUG = {'اللغة العربية': 'arabic', 'اللغة الإنجليزية': 'english', 'تاريخ وجغرافيا': 'hist-geo', 'العلوم الإسلامية': 'islamics'}
# already has its own /resources/<stream>/<subject>/preparation hub (part-1/part-2/bac-blanc or
# term-1/term-2/experimental) predating this build: route straight there, build nothing new.
PREP_FOLDER = {
    ('math', 'الرياضيات'): 'math', ('math', 'العلوم الفيزيائية'): 'physics', ('math', 'العلوم الطبيعية'): 'science',
    ('sci', 'العلوم الطبيعية'): 'science', ('sci', 'الرياضيات'): 'math', ('sci', 'العلوم الفيزيائية'): 'physics',
    ('ge', 'الرياضيات'): 'math',
    ('lp', 'الرياضيات'): 'math',
    ('tech', 'الرياضيات'): 'math', ('tech', 'العلوم الفيزيائية'): 'physics',
    ('tech', 'التكنولوجيا (هندسة مدنية)'): 'civil-engineering', ('tech', 'التكنولوجيا (هندسة كهربائية)'): 'electrical-engineering', ('tech', 'التكنولوجيا (هندسة طرائق)'): 'road-engineering',
    ('le', 'الرياضيات'): 'math',
}
# built by the one-off term exam build (pages are now edited directly): (general_stream, subject) -> resources subject-folder name
EXAMS_FOLDER = {
    ('math', 'اللغة الفرنسية'): 'french',
    ('sci', 'اللغة الفرنسية'): 'french',
    ('ge', 'الاقتصاد والمناجمنت'): 'economics', ('ge', 'التسيير المحاسبي والمالي'): 'accounting', ('ge', 'القانون'): 'law', ('ge', 'اللغة الفرنسية'): 'french',
    ('lp', 'اللغة الفرنسية'): 'french',
    ('tech', 'اللغة الفرنسية'): 'french',
    ('le', 'اللغة الفرنسية'): 'french',
    ('le', 'اللغة الألمانية'): 'german', ('le', 'اللغة الإسبانية'): 'spanish', ('le', 'اللغة الإيطالية'): 'italian',
}


def resolve_link(stream_key, general_stream, subject):
    if subject in TERM1_SLUG:
        return f'/resources/{general_stream}/{TERM1_SLUG[subject]}/term-1-exams'
    if stream_key == 'tech_mech' and subject == 'التكنولوجيا (هندسة ميكانيكية)':
        return '/resources/tech/mechanical-engineering/exams'
    if (general_stream, subject) in PREP_FOLDER:
        return f'/resources/{general_stream}/{PREP_FOLDER[(general_stream, subject)]}/preparation'
    return f'/resources/{general_stream}/{EXAMS_FOLDER[(general_stream, subject)]}/exams'


def icon_html(icon):
    kind, val = icon
    if kind == 'flag':
        return f'<i><span class="fi {val} fis" style="width:28px;height:28px;border-radius:6px;"></span></i>'
    return f'<i class="{kind} {val}"></i>'


def write(p, s):
    os.makedirs(os.path.dirname(p) or '.', exist_ok=True)
    with open(p, 'w', encoding='utf-8', newline='') as f:
        f.write(s)


HEAD = """<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<link rel="preload" href="/fonts/fa/fa-solid-900.woff2?v=a8f9152027" as="font" type="font/woff2" crossorigin="anonymous"/>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
    new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    }})(window,document,'script','dataLayer','GTM-T5H3TNJ4');</script>
<!-- End Google Tag Manager -->
<meta content="{desc}" name="description"/>
<meta content="{keywords}" name="keywords"/>
<link href="/favicon.ico?v=1147ea4ce2" rel="icon"/>
<link href="/favicon-16.png?v=189a0b610e" rel="icon" sizes="16x16" type="image/png"/>
<link href="/favicon-32.png?v=a44b418687" rel="icon" sizes="32x32" type="image/png"/>
<link href="/apple-touch-icon.png?v=6c85931a06" rel="apple-touch-icon" sizes="180x180"/>
<link href="/manifest.json" rel="manifest"/>
<meta content="#1a3a8f" name="theme-color"/>
<meta content="yes" name="apple-mobile-web-app-capable"/>
<meta content="black-translucent" name="apple-mobile-web-app-status-bar-style"/>
<meta content="BAC STORY" name="apple-mobile-web-app-title"/>
<title>{title}</title>
<link href="{url}" rel="canonical"/>
<meta content="redouane mohamed islem" name="author"/>
<meta content="index, follow" name="robots"/>
<link rel="preload" href="/components/navbar?v=b9028a9e27" as="fetch" crossorigin/>
<link rel="preload" href="/components/footer?v=1cfb9b171d" as="fetch" crossorigin/>
<link rel="preload" href="/components/search?v=ce552ee685" as="fetch" crossorigin/>
<link href="/style.css?v=17f468b1d4" rel="stylesheet"/>
<link as="style" href="/fonts/fa/fa.css?v=1b58faf6ae" onload="this.onload=null;this.rel='stylesheet'" rel="preload"/>
<noscript><link href="/fonts/fa/fa.css?v=1b58faf6ae" rel="stylesheet"/>
</noscript>
<script type="application/ld+json">
{ld}
</script>
<meta content="website" property="og:type"/>
<meta content="{url}" property="og:url"/>
<meta content="{title}" property="og:title"/>
<meta content="{desc}" property="og:description"/>
<meta content="https://pub-889477d66bc54c9582bba9a492cf605f.r2.dev/images/og-banner.png" property="og:image"/>
<meta content="summary_large_image" name="twitter:card"/>
<meta content="{title}" name="twitter:title"/>
<meta content="{desc}" name="twitter:description"/>
<meta content="https://pub-889477d66bc54c9582bba9a492cf605f.r2.dev/images/og-banner.png" name="twitter:image"/>
<meta content="BAC STORY" property="og:site_name"/><meta content="ar_DZ" property="og:locale"/>
</head>
<body>
<script>/* BAC STORY loader: drawn on every page (styles: PAGE LOADER in style.css, exit: _liftLoader in components/shared.js). Visit tracking (html.bs-quick after visiting within the last 30 min) only affects the ad strip's entrance. If shared.js has not arrived after 6 s (bad network) the intro removes itself. A closed ad strip gives back its room (same key and 24 h as ads-config.js). */(function(d){{try{{var h=d.documentElement,now=Date.now(),last=0;try{{var save=function(){{try{{localStorage.setItem('bs_visit',Date.now())}}catch(e){{}}}};last=+localStorage.getItem('bs_visit')||0;save();addEventListener('pagehide',save);var s=localStorage.getItem('bs_adstrip_v1');if(s&&now-JSON.parse(s).ts<864e5)h.classList.add('ad-strip-off')}}catch(e){{}}h.classList.add('loader-up');if(now-last<18e5)h.classList.add('bs-quick');if(d.getElementById('page-loader'))return;var l=d.createElement('div');l.id='page-loader';l.className='page-loader';l.innerHTML='<div class="loader-orb"></div><div class="loader-orb loader-orb--2"></div><div class="loader-content"><div class="loader-letters"><span class="ll">B</span><span class="ll">A</span><span class="ll">C</span><span class="loader-gap"></span><span class="ll">S</span><span class="ll">T</span><span class="ll">O</span><span class="ll">R</span><span class="ll">Y</span></div><div class="loader-divider"><span></span></div><div class="loader-tagline">منصة التميز في البكالوريا</div><div class="loader-bar"><div class="loader-bar-fill"></div><div class="loader-bar-glow"></div></div></div>';d.body.insertBefore(l,d.body.firstChild);window.__bsLoaderAt=now;setTimeout(function(){{if(typeof hideLoader!=='function'&&l.parentNode){{l.classList.add('loader-hiding');setTimeout(function(){{l.remove()}},300)}}}},6000)}}catch(e){{}}}})(document)</script>
<noscript><iframe height="0" src="https://www.googletagmanager.com/ns.html?id=GTM-T5H3TNJ4" style="display:none;visibility:hidden" width="0"></iframe></noscript>
<div id="navbar-placeholder"></div>
<div class="resource-content active">
<div class="container">
<div class="ad-card-inject"></div>
<h1 class="visually-hidden">{h1}</h1>
<div class="modern-section-header">
<h2>{h2}</h2>
</div>
{body}
<div style="text-align:center;width:fit-content;max-width:100%;margin:32px auto;">
<a class="view-all-btn" href="{back_url}" style="text-decoration-line: none;"><i class="fas fa-arrow-right"></i> {back_label}</a>
</div>
</div>
</div>
<div id="global-cta-placeholder"></div>
<div id="footer-placeholder"></div>
<script defer src="/ads-config.js?v=df322779cc"></script>
<script defer src="/components/shared.js?v=b6c1bae379"></script>
<script defer src="/script.js?v=f50b86ea9c"></script>
<!-- Cloudflare Web Analytics --><script data-cf-beacon='{{"token": "6153c3a6dd54435780cd9d84f9f958f8"}}' src="https://static.cloudflareinsights.com/beacon.min.js" type="module"></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
"""


def breadcrumbs(*items):
    els = [{'@type': 'ListItem', 'position': 1, 'name': 'BAC STORY', 'item': f'{SITE}/'},
           {'@type': 'ListItem', 'position': 2, 'name': 'المواضيع', 'item': f'{SITE}/topics'},
           {'@type': 'ListItem', 'position': 3, 'name': 'الإختبارات الفصلية', 'item': f'{SITE}/topics/term-exams'}]
    pos = 4
    for name, url in items:
        els.append({'@type': 'ListItem', 'position': pos, 'name': name, 'item': url})
        pos += 1
    return els


def page(path, title, desc, keywords, h1, h2, body, back_url, back_label, extra_crumbs=(), faq=None):
    url = f'{SITE}{path}'
    graph = [
        {'@type': 'WebPage', '@id': url, 'url': url, 'name': title, 'description': desc, 'inLanguage': 'ar',
         'isPartOf': {'@type': 'WebSite', '@id': f'{SITE}/#website', 'url': SITE, 'name': 'BAC STORY'}},
        {'@type': 'BreadcrumbList', 'itemListElement': breadcrumbs(*extra_crumbs)},
    ]
    if faq:
        graph.append({'@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]})
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, indent=4)
    html = HEAD.format(desc=desc, keywords=keywords, title=title, url=url, ld=ld, h1=h1, h2=h2, body=body,
                        back_url=back_url, back_label=back_label)
    write(f'.{path}.html' if path != '/topics/term-exams' else 'topics/term-exams.html', html)


def specialty_grid(entries):
    rows = []
    for href, label, icon, extra_cls in entries:
        cls = 'specialty-btn' + (f' {extra_cls}' if extra_cls else '')
        rows.append(f'<a class="{cls}" href="{href}">\n{icon_html(icon)} {label}\n</a>')
    return '<div class="specialty-grid">\n' + '\n'.join(rows) + '\n\n</div>'


def btn_grid(entries):
    rows = []
    for href, label, icon in entries:
        rows.append(f'<a class="main-btn" href="{href}">\n{icon_html(icon)} {label}\n</a>')
    return '<div class="btn-container">\n' + '\n'.join(rows) + '\n</div>'


# ── 1. hub: /topics/term-exams ──
page(
    '/topics/term-exams',
    'الإختبارات الفصلية لجميع الشعب | BAC STORY',
    'اختبارات الفصل الأول (ومواضيع الفصل الثاني والثالث حيث تتوفر) مع الحل لكل مادة وشعبة: رياضيات، علوم تجريبية، تسيير واقتصاد، آداب وفلسفة، تقني رياضي ولغات أجنبية. مجاناً على BAC STORY.',
    'الإختبارات الفصلية، اختبارات الفصل الأول، اختبارات الفصل الثاني، مواضيع مع الحل، البكالوريا 2027، BAC STORY',
    'الإختبارات الفصلية لجميع الشعب',
    'الإختبارات الفصلية',
    specialty_grid([
        ('/topics/term-exams/math', 'رياضيات', ('fas', 'fa-square-root-variable'), 'math-btn'),
        ('/topics/term-exams/science', 'علوم تجريبية', ('fas', 'fa-flask'), 'science-btn'),
        ('/topics/term-exams/tech', 'تقني رياضي', ('fas', 'fa-drafting-compass'), 'tech-btn'),
        ('/topics/term-exams/management', 'تسيير واقتصاد', ('fas', 'fa-chart-pie'), 'manage-btn'),
        ('/topics/term-exams/literature', 'آداب وفلسفة', ('fas', 'fa-feather-pointed'), 'literature-btn'),
        ('/topics/term-exams/languages', 'لغات أجنبية', ('fas', 'fa-language'), 'languages-btn'),
    ]),
    '/topics', 'بوابة المواضيع الرئيسية',
)

# ── 2. group pages: tech, languages ──
page(
    '/topics/term-exams/tech',
    'الإختبارات الفصلية لشعبة تقني رياضي | BAC STORY',
    'اختبارات الفصل الأول مع الحل لكل تخصص من شعبة تقني رياضي: الهندسة المدنية، الكهربائية، الميكانيكية وهندسة الطرائق، إضافة لموادّ الشعبة المشتركة.',
    'الإختبارات الفصلية تقني رياضي، الهندسة المدنية، الهندسة الكهربائية، الهندسة الميكانيكية، هندسة الطرائق، BAC STORY',
    'الإختبارات الفصلية - شعبة تقني رياضي',
    'شعبة تقني رياضي',
    btn_grid([
        ('/topics/term-exams/tech/civil-engineering', 'الهندسة المدنية', ('fas', 'fa-hard-hat')),
        ('/topics/term-exams/tech/electrical-engineering', 'الهندسة الكهربائية', ('fas', 'fa-car-battery')),
        ('/topics/term-exams/tech/mechanical-engineering', 'الهندسة الميكانيكية', ('fas', 'fa-tools')),
        ('/topics/term-exams/tech/process-engineering', 'هندسة الطرائق', ('fas', 'fa-road')),
    ]),
    '/topics/term-exams', 'رجوع للشعب',
    extra_crumbs=[('تقني رياضي', f'{SITE}/topics/term-exams/tech')],
)
page(
    '/topics/term-exams/languages',
    'الإختبارات الفصلية لشعبة لغات أجنبية | BAC STORY',
    'الإختبارات الفصلية المتوفرة مع الحل لكل لغة ثالثة من شعبة لغات أجنبية: الألمانية، الإسبانية والإيطالية، إضافة لموادّ الشعبة المشتركة.',
    'الإختبارات الفصلية لغات أجنبية، اللغة الألمانية، اللغة الإسبانية، اللغة الإيطالية، BAC STORY',
    'الإختبارات الفصلية - شعبة لغات أجنبية',
    'شعبة لغات أجنبية',
    btn_grid([
        ('/topics/term-exams/languages/german', 'اللغة الألمانية', ('flag', 'fi-de')),
        ('/topics/term-exams/languages/spanish', 'اللغة الإسبانية', ('flag', 'fi-es')),
        ('/topics/term-exams/languages/italian', 'اللغة الإيطالية', ('flag', 'fi-it')),
    ]),
    '/topics/term-exams', 'رجوع للشعب',
    extra_crumbs=[('لغات أجنبية', f'{SITE}/topics/term-exams/languages')],
)

# ── 3. subject-list pages, one per sub-stream ──
for key, name, general_stream, icon, group in STREAMS:
    path = f'/topics/term-exams/{STREAM_PATH[key]}'
    subjects = SUBJECTS[key]
    entries = []
    for subj in subjects:
        link = resolve_link(key, general_stream, subj)
        entries.append((link, subj, SUBJECT_ICON.get(subj, ('fas', 'fa-book'))))
    crumbs = []
    back_url, back_label = '/topics/term-exams', 'رجوع للشعب'
    if group == 'tech':
        crumbs = [('تقني رياضي', f'{SITE}/topics/term-exams/tech'), (name, f'{SITE}{path}')]
        back_url, back_label = '/topics/term-exams/tech', 'رجوع للتخصصات'
    elif group == 'languages':
        crumbs = [('لغات أجنبية', f'{SITE}/topics/term-exams/languages'), (name, f'{SITE}{path}')]
        back_url, back_label = '/topics/term-exams/languages', 'رجوع للغات'
    else:
        crumbs = [(name, f'{SITE}{path}')]
    faq = [(f'أين أجد الإختبارات الفصلية لشعبة {name}؟',
            f'تجد هنا الإختبارات الفصلية لكل مادة في شعبة {name}: الفصل الأول مع الحل، ومواضيع الفصل الثاني والثالث حيث تتوفر.')]
    page(
        path,
        f'الإختبارات الفصلية - {name} | BAC STORY',
        f'الإختبارات الفصلية مع الحل حسب المادة لشعبة {name}: {"، ".join(subjects)}. مجاناً على BAC STORY.',
        f'الإختبارات الفصلية {name}، اختبار الفصل الأول، ' + '، '.join(subjects) + '، BAC STORY',
        f'الإختبارات الفصلية - شعبة {name}',
        f'شعبة {name}',
        btn_grid(entries),
        back_url, back_label,
        extra_crumbs=crumbs, faq=faq,
    )

print(f'Wrote {2 + 2 + len(STREAMS)} term-exams pages.')
