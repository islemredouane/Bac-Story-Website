#!/usr/bin/env python3
"""Builds the missing /resources/<stream>/<subject>/exams pages: an overview page with a
الفصل الأول/الثاني/الثالث picker (مثل resources/tech/mechanical-engineering/exams.html), and the
term-1 content page under exams/term-1 (exam + model-solution pairs, same pdf-switcher format as
the existing arabic/english/hist-geo/islamics term-1-exams.html pages), using the Drive files
already embedded in simulation-term.js. الفصل الثاني/الثالث stay disabled (قريباً) until that
content is built later. Also adds the "اختبارات الفصول" button to each subject's own hub page,
right before its "مواضيع البكالوريا" button (or appended).

Source of truth for the exam/solution Drive IDs: /tmp/simTermData.json (a Node dump of
simulation-term.js's simTermData object: `node -e "$(cat simulation-term.js); console.log(JSON.stringify(simTermData))"`).
Re-run that dump first if this file is missing.

Run once:
    python3 scripts/build-term1-exams.py
    python3 scripts/stamp-versions.py
    python3 scripts/generate-sitemap.py
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITE = 'https://www.bac-story.com'
TODAY = '2027-01-01'

SIM_DATA = json.load(open('/tmp/simTermData.json', encoding='utf-8'))

STREAM_BREADCRUMB = {
    'math': 'شعبة الرياضيات', 'science': 'شعبة العلوم التجريبية', 'management': 'شعبة التسيير والاقتصاد',
    'literature': 'شعبة الآداب والفلسفة', 'tech': 'شعبة تقني رياضي', 'languages': 'شعبة اللغات الأجنبية',
}
STREAM_SHORT = {
    'math': 'رياضيات', 'science': 'علوم تجريبية', 'management': 'تسيير واقتصاد',
    'literature': 'آداب وفلسفة', 'tech': 'تقني رياضي', 'languages': 'لغات أجنبية',
}
STREAM_URL = {
    'math': '/resources/math', 'science': '/resources/sci', 'management': '/resources/ge',
    'literature': '/resources/lp', 'tech': '/resources/tech', 'languages': '/resources/le',
}

# (folder path under resources/, display group, sim-data stream key, sim-data subject key)
NEW_PAGES = [
    # Math, physics, science subjects and the 3 tech engineering specialties are NOT listed here:
    # they already had their own /resources/<stream>/<subject>/preparation hub (part-1/part-2/bac-blanc
    # or term-1/term-2/experimental) before this build, with real term-1 AND term-2 content, so building
    # a second "exams" page for them duplicated the existing one. generate-term-exams.py's
    # resolve_link() routes those straight to their existing /preparation page instead (PREP_FOLDER).
    ('math/french', 'math', 'math', 'اللغة الفرنسية'),

    ('sci/french', 'science', 'science', 'اللغة الفرنسية'),

    ('ge/economics', 'management', 'management', 'الاقتصاد والمناجمنت'),
    ('ge/accounting', 'management', 'management', 'التسيير المحاسبي والمالي'),
    ('ge/law', 'management', 'management', 'القانون'),
    ('ge/french', 'management', 'management', 'اللغة الفرنسية'),

    ('lp/french', 'literature', 'literature', 'اللغة الفرنسية'),

    ('tech/french', 'tech', 'tech_civil', 'اللغة الفرنسية'),

    ('le/french', 'languages', 'lang_german', 'اللغة الفرنسية'),
    ('le/german', 'languages', 'lang_german', 'اللغة الألمانية'),
    ('le/spanish', 'languages', 'lang_spanish', 'اللغة الإسبانية'),
    ('le/italian', 'languages', 'lang_italian', 'اللغة الإيطالية'),
]


def subject_display(folder):
    """Reuse the exact subject name already used in that hub page's own <title>."""
    html = open(f'resources/{folder}.html', encoding='utf-8').read()
    m = re.search(r'<title>مادة (.+?) للسنة الثالثة ثانوي', html)
    if not m:
        raise SystemExit(f'Could not find subject title in resources/{folder}.html')
    return m.group(1)


def build_page(folder, group, sim_stream, sim_subject):
    subject = subject_display(folder)
    stream_short = STREAM_SHORT[group]
    stream_breadcrumb = STREAM_BREADCRUMB[group]
    stream_url = STREAM_URL[group]
    items = SIM_DATA[sim_stream][sim_subject]
    n = len(items)
    url = f'{SITE}/resources/{folder}/exams/term-1'
    overview_url = f'{SITE}/resources/{folder}/exams'
    title = f'اختبارات الفصل الأول في {subject} مع الحل لـ{stream_short} | BAC STORY'
    desc = (f'{n} اختبارات الفصل الأول في مادة {subject} مع الحل النموذجي لـ{stream_breadcrumb} '
            f'(للسنة الثالثة ثانوي، بكالوريا 2027، 3 ثانوي). معاينة وتحميل بصيغة PDF مجاناً على BAC STORY.')
    keywords = f'اختبارات الفصل الأول {subject}, اختبارات الثلاثي الأول {subject}, {subject}, {stream_short}, حل نموذجي, بكالوريا 2027, BAC DZ'

    def fid(drive_url):
        return re.search(r'/d/([^/]+)/', drive_url).group(1)

    tabs = []
    for i, it in enumerate(items, 1):
        n2 = f'{i:02d}'
        exam_id, sol_id = fid(it['examUrl']), fid(it['solutionUrl'])
        active = ' active' if i == 1 else ''
        sel = 'true' if i == 1 else 'false'
        tabs.append(f'                        <button type="button" role="tab" aria-selected="true" class="pdf-switcher-tab{active}" onclick="switchPdf(this, \'{exam_id}\')"><i class="fas fa-file-pdf"></i> اختبار الفصل الأول {n2}</button>'
                    if i == 1 else
                    f'                        <button type="button" role="tab" aria-selected="false" class="pdf-switcher-tab" onclick="switchPdf(this, \'{exam_id}\')"><i class="fas fa-file-pdf"></i> اختبار الفصل الأول {n2}</button>')
        tabs.append(f'                        <button type="button" role="tab" aria-selected="false" class="pdf-switcher-tab" onclick="switchPdf(this, \'{sol_id}\')"><i class="fas fa-check-circle"></i> الحل {n2}</button>')
    first_exam_id = fid(items[0]['examUrl'])

    html = f'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
    new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    }})(window,document,'script','dataLayer','GTM-T5H3TNJ4');</script>
    <!-- End Google Tag Manager -->
    <meta name="description" content="{desc}">
    <meta name="keywords" content="{keywords}">
    <meta name="author" content="redouane mohamed islem">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{url}">
    <meta property="og:type" content="article">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{desc}">
    <meta property="og:image" content="https://pub-889477d66bc54c9582bba9a492cf605f.r2.dev/images/og-banner.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:url" content="{url}">
    <meta property="og:locale" content="ar_DZ">
    <meta property="og:site_name" content="BAC STORY">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{title}">
    <meta name="twitter:description" content="{desc}">
    <meta name="twitter:image" content="https://pub-889477d66bc54c9582bba9a492cf605f.r2.dev/images/og-banner.png">
    <script type="application/ld+json">
{json.dumps({
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage", "@id": f"{url}#webpage",
                "name": f"اختبارات الفصل الأول في {subject} مع الحل لـ{stream_short}",
                "description": desc, "url": url, "inLanguage": "ar", "dateModified": TODAY,
                "isPartOf": {"@type": "WebSite", "@id": f"{SITE}/#website", "name": "BAC STORY", "url": SITE},
                "publisher": {"@type": "EducationalOrganization", "name": "BAC STORY", "url": SITE},
                "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": f"{SITE}/"},
                    {"@type": "ListItem", "position": 2, "name": "المصادر الدراسية", "item": f"{SITE}/resources"},
                    {"@type": "ListItem", "position": 3, "name": stream_breadcrumb, "item": f"{SITE}{stream_url}"},
                    {"@type": "ListItem", "position": 4, "name": f"مادة {subject}", "item": f"{SITE}/resources/{folder}"},
                    {"@type": "ListItem", "position": 5, "name": "الإختبارات الفصلية", "item": overview_url},
                    {"@type": "ListItem", "position": 6, "name": "اختبارات الفصل الأول", "item": url},
                ]},
            },
            {
                "@type": "LearningResource", "@id": f"{url}#learningresource",
                "name": f"اختبارات الفصل الأول في {subject} مع الحل لـ{stream_short}",
                "description": desc, "url": url, "educationalLevel": "بكالوريا، ثالثة ثانوي",
                "learningResourceType": "اختبارات وفروض محلولة", "educationalUse": "المراجعة والتحضير للبكالوريا",
                "inLanguage": "ar", "keywords": keywords,
                "about": {"@type": "Thing", "name": subject},
                "audience": {"@type": "EducationalAudience", "educationalRole": "student", "audienceType": "تلاميذ البكالوريا الجزائريين"},
                "provider": {"@type": "EducationalOrganization", "name": "BAC STORY", "url": SITE},
            },
            {
                "@type": "FAQPage", "@id": f"{url}#faq", "mainEntity": [
                    {"@type": "Question", "name": f"كم عدد اختبارات الفصل الأول في {subject} لـ{stream_breadcrumb}؟",
                     "acceptedAnswer": {"@type": "Answer", "text": f"تضم هذه الصفحة {n} اختبارات رسمية مقترحة للفصل الأول في مادة {subject} لـ{stream_breadcrumb}، كل اختبار مرفق بملف الحل النموذجي الخاص به مباشرة في شريط التبديل."}},
                    {"@type": "Question", "name": f"هل اختبارات {subject} مرفقة بالحل النموذجي؟",
                     "acceptedAnswer": {"@type": "Answer", "text": "نعم، بعد كل اختبار في شريط التبديل ستجد تبويب الحل الخاص به (الحل 01، الحل 02...) لتصحيح محاولتك ومراجعة الإجابة النموذجية خطوة بخطوة لبكالوريا 2027."}},
                    {"@type": "Question", "name": "كيف يمكنني معاينة الاختبارات أو تحميلها بصيغة PDF؟",
                     "acceptedAnswer": {"@type": "Answer", "text": "اختر رقم الاختبار أو الحل من شريط التبديل العلوي للمعاينة الفورية داخل الصفحة، كما يمكنك الضغط على زر تكبير الملف أو تحميل الملف بصيغة PDF مجاناً."}},
                ],
            },
        ],
    }, ensure_ascii=False, indent=4)}
    </script>
    <link rel="icon" href="/favicon.ico?v=1147ea4ce2">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png?v=189a0b610e">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=a44b418687">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=6c85931a06">
    <link rel="manifest" href="/manifest.json">
    <meta name="theme-color" content="#1a3a8f">
    <link rel="preload" href="/components/navbar?v=b9028a9e27" as="fetch" crossorigin/>
    <link rel="preload" href="/components/footer?v=1cfb9b171d" as="fetch" crossorigin/>
    <link rel="preload" href="/components/search?v=ce552ee685" as="fetch" crossorigin/>
    <link rel="stylesheet" href="/style.css?v=17f468b1d4">
    <link as="style" href="/fonts/fa/fa.css?v=1b58faf6ae" onload="this.onload=null;this.rel='stylesheet'" rel="preload"/>
    <noscript><link href="/fonts/fa/fa.css?v=1b58faf6ae" rel="stylesheet"/>
    </noscript>
    <style>
        /* ── Premium PDF Switcher Bar ── */
        .pdf-switcher-wrap {{ text-align: center; margin: 0 0 20px 0; display: flex; justify-content: center; width: 100%; }}
        .pdf-switcher-toggle {{ display: inline-flex !important; align-items: center; position: relative; vertical-align: top; background: #f1f5f9; border-radius: 999px; padding: 4px; gap: 0; border: 1px solid rgba(44, 92, 197, 0.1); max-width: 100%; overflow-x: auto; overflow-y: hidden; white-space: nowrap; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; -ms-overflow-style: none; scrollbar-width: none; }}
        .pdf-switcher-toggle::-webkit-scrollbar {{ display: none; }}
        .pdf-switcher-pill {{ position: absolute; top: 4px; bottom: 4px; background: #2c5cc5; border-radius: 999px; transition: left 0.28s cubic-bezier(0.34,1.56,0.64,1), width 0.28s cubic-bezier(0.34,1.56,0.64,1); box-shadow: 0 2px 8px rgba(44,92,195,0.3); pointer-events: none; z-index: 0; }}
        .pdf-switcher-tab {{ position: relative; z-index: 1; margin: 0 !important; padding: 0.5rem 1.25rem; border: none; background: transparent; border-radius: 999px; font-family: 'Tajawal', sans-serif; font-size: 0.9rem; font-weight: 700; color: #64748b; cursor: pointer; white-space: nowrap; transition: color 0.22s ease; display: inline-flex; align-items: center; gap: 6px; user-select: none; flex-shrink: 0; width: auto !important; min-width: 0 !important; box-shadow: none !important; }}
        .pdf-switcher-tab.active {{ color: #fff !important; }}
        @media (max-width: 600px) {{ .pdf-switcher-tab {{ padding: 0.5rem 0.9rem; font-size: 0.8rem; }} }}
    </style>
</head>
<body>
<script>/* BAC STORY loader: drawn on every page (styles: PAGE LOADER in style.css, exit: _liftLoader in components/shared.js). Visit tracking (html.bs-quick after visiting within the last 30 min) only affects the ad strip's entrance. If shared.js has not arrived after 6 s (bad network) the intro removes itself. A closed ad strip gives back its room (same key and 24 h as ads-config.js). */(function(d){{try{{var h=d.documentElement,now=Date.now(),last=0;try{{var save=function(){{try{{localStorage.setItem('bs_visit',Date.now())}}catch(e){{}}}};last=+localStorage.getItem('bs_visit')||0;save();addEventListener('pagehide',save);var s=localStorage.getItem('bs_adstrip_v1');if(s&&now-JSON.parse(s).ts<864e5)h.classList.add('ad-strip-off')}}catch(e){{}}h.classList.add('loader-up');if(now-last<18e5)h.classList.add('bs-quick');if(d.getElementById('page-loader'))return;var l=d.createElement('div');l.id='page-loader';l.className='page-loader';l.innerHTML='<div class="loader-orb"></div><div class="loader-orb loader-orb--2"></div><div class="loader-content"><div class="loader-letters"><span class="ll">B</span><span class="ll">A</span><span class="ll">C</span><span class="loader-gap"></span><span class="ll">S</span><span class="ll">T</span><span class="ll">O</span><span class="ll">R</span><span class="ll">Y</span></div><div class="loader-divider"><span></span></div><div class="loader-tagline">منصة التميز في البكالوريا</div><div class="loader-bar"><div class="loader-bar-fill"></div><div class="loader-bar-glow"></div></div></div>';d.body.insertBefore(l,d.body.firstChild);window.__bsLoaderAt=now;setTimeout(function(){{if(typeof hideLoader!=='function'&&l.parentNode){{l.classList.add('loader-hiding');setTimeout(function(){{l.remove()}},300)}}}},6000)}}catch(e){{}}}})(document)</script>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T5H3TNJ4" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <div id="navbar-placeholder"></div>
    <div class="resource-content active">
        <div class="container">
            <div class="ad-card-inject"></div>
            <h1 class="visually-hidden">اختبارات الفصل الأول في {subject} مع الحل لـ{stream_breadcrumb}</h1>
            <div class="modern-section-header">
                <h2>اختبارات الفصل الأول في {subject} لـ{stream_short}</h2>
            </div>

            <section class="pdf-viewer" style="text-align:center;padding-bottom:40px;">
                <a href="https://t.me/islembacdz" target="_blank" rel="noopener" style="margin-bottom:20px;" class="search-telegram-btn">
                    <i class="fab fa-telegram-plane"></i>
                    <span>انضم إلينا على التلغرام</span>
                </a>
                <div class="pdf-switcher-wrap">
                    <div class="pdf-switcher-toggle" id="pdfTabBar" role="tablist" aria-label="التنقل بين الاختبارات والحلول">
                        <span class="pdf-switcher-pill" id="pdfTabPill"></span>
{chr(10).join(tabs)}
                    </div>
                </div>
                <div class="pdf-wrapper">
                    <div class="pdf-iframe-wrap">
                    <iframe id="pdfFrame" src="https://drive.google.com/file/d/{first_exam_id}/preview"
                        class="responsive-pdf" loading="lazy" allowfullscreen title="اختبارات الفصل الأول في {subject} لـ{stream_short}"></iframe>
                    </div>

                    <div class="pdf-buttons">
                        <button type="button" onclick="toggleFullScreen(event)" class="full-btn" style="flex:1;border:none;font-size:16px;font-weight:500;cursor:pointer;">
                            <i class="fa-solid fa-expand"></i> تكبير الملف
                        </button>
                        <a id="downloadPdfBtn" href="https://drive.google.com/uc?export=download&id={first_exam_id}" download class="down-btn"
                            style="flex:1;text-decoration:none;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:500;">
                            <i class="fa-solid fa-download"></i> تحميل الملف
                        </a>
                    </div>
                </div>
            </section>

            <div style="text-align:center;margin-top:1.5rem;">
                <a href="/resources/{folder}/exams" class="modern-cta-btn"><i class="fas fa-arrow-right"></i> العودة للإختبارات الفصلية</a>
            </div>
        </div>
    </div>
    <div id="global-cta-placeholder"></div>
    <div id="footer-placeholder"></div>
    <script defer src="/ads-config.js?v=df322779cc"></script>
    <script defer src="/components/shared.js?v=b6c1bae379"></script>
    <script defer src="/script.js?v=f50b86ea9c"></script>
    <script>
        function updatePill(tab, animate) {{
            var bar = document.getElementById('pdfTabBar');
            var pill = document.getElementById('pdfTabPill');
            if (!bar || !pill || !tab) return;
            if (!animate) pill.style.transition = 'none';
            pill.style.left = tab.offsetLeft + 'px';
            pill.style.width = tab.offsetWidth + 'px';
            if (!animate) {{
                pill.offsetHeight;
                pill.style.transition = '';
            }}
        }}
        function switchPdf(tab, fileId) {{
            document.querySelectorAll('.pdf-switcher-tab').forEach(function(t) {{
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            }});
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            updatePill(tab, true);
            tab.scrollIntoView({{ behavior: 'smooth', block: 'nearest', inline: 'center' }});
            var iframe = document.getElementById('pdfFrame') || document.querySelector('.responsive-pdf');
            if (iframe) {{
                iframe.src = 'https://drive.google.com/file/d/' + fileId + '/preview';
            }}
            var downBtn = document.getElementById('downloadPdfBtn') || document.querySelector('.down-btn');
            if (downBtn) {{
                downBtn.href = 'https://drive.google.com/uc?export=download&id=' + fileId;
            }}
        }}
        document.addEventListener('DOMContentLoaded', function() {{
            var activeTab = document.querySelector('.pdf-switcher-tab.active');
            if (activeTab) {{
                setTimeout(function() {{ updatePill(activeTab, false); }}, 50);
            }}
        }});
        window.addEventListener('resize', function() {{
            var activeTab = document.querySelector('.pdf-switcher-tab.active');
            if (activeTab) updatePill(activeTab, false);
        }});
    </script>
    <!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "6153c3a6dd54435780cd9d84f9f958f8"}}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
'''
    os.makedirs(f'resources/{folder}/exams', exist_ok=True)
    with open(f'resources/{folder}/exams/term-1.html', 'w', encoding='utf-8', newline='') as f:
        f.write(html)


def build_overview(folder, group, subject):
    stream_short = STREAM_SHORT[group]
    stream_breadcrumb = STREAM_BREADCRUMB[group]
    stream_url = STREAM_URL[group]
    url = f'{SITE}/resources/{folder}/exams'
    title = f'الإختبارات الفصلية في {subject} لـ{stream_short} | BAC STORY'
    desc = f'نماذج الإختبارات الفصلية (الفصل الأول، الفصل الثاني، ومواضيع تجريبية للفصل الثالث) في مادة {subject} لـ{stream_breadcrumb} للسنة الثالثة ثانوي، بكالوريا 2027.'
    ld = json.dumps({"@context": "https://schema.org", "@graph": [
        {"@type": "WebPage", "name": f"الإختبارات الفصلية في {subject} لـ{stream_short}", "description": desc,
         "url": url, "inLanguage": "ar",
         "publisher": {"@type": "EducationalOrganization", "name": "BAC STORY", "url": SITE},
         "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [
             {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": f"{SITE}/"},
             {"@type": "ListItem", "position": 2, "name": "المصادر الدراسية", "item": f"{SITE}/resources"},
             {"@type": "ListItem", "position": 3, "name": stream_breadcrumb, "item": f"{SITE}{stream_url}"},
             {"@type": "ListItem", "position": 4, "name": f"مادة {subject}", "item": f"{SITE}/resources/{folder}"},
             {"@type": "ListItem", "position": 5, "name": "الإختبارات الفصلية", "item": url},
         ]}},
        {"@type": "LearningResource", "name": f"الإختبارات الفصلية في {subject} لـ{stream_short}", "description": desc,
         "url": url, "educationalLevel": "بكالوريا، ثالثة ثانوي", "learningResourceType": "دليل مصادر دراسية",
         "inLanguage": "ar", "about": {"@type": "Thing", "name": subject},
         "audience": {"@type": "EducationalAudience", "educationalRole": "student"},
         "provider": {"@type": "EducationalOrganization", "name": "BAC STORY", "url": SITE}},
    ]}, ensure_ascii=False)

    term1_href = (f'/resources/{folder}/preparatory-topics' if folder.endswith('/french')
                  else f'/resources/{folder}/exams/term-1')

    def soon_btn(icon, label):
        return (f'                <span class="main-btn" aria-disabled="true" style="opacity:.5;cursor:not-allowed;pointer-events:none;position:relative;">\n'
                f'                    <i class="fas {icon}"></i> {label}\n'
                f'                    <span style="position:absolute;top:-8px;left:8px;background:#64748b;color:#fff;font-size:.65rem;padding:2px 8px;border-radius:999px;">قريباً</span>\n'
                f'                </span>\n')

    html = f'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){{w[l]=w[l]||[];w[l].push({{'gtm.start':
    new Date().getTime(),event:'gtm.js'}});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    }})(window,document,'script','dataLayer','GTM-T5H3TNJ4');</script>
    <!-- End Google Tag Manager -->
    <meta name="description" content="{desc}">
    <meta name="keywords" content="الإختبارات الفصلية {subject}, اختبارات الفصل الأول {subject}, اختبارات الفصل الثاني {subject}, اختبارات الفصل الثالث {subject}, مواضيع تجريبية {subject}, {stream_short}, بكالوريا 2027">
    <meta name="author" content="redouane mohamed islem">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{url}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{desc}">
    <meta property="og:image" content="https://pub-889477d66bc54c9582bba9a492cf605f.r2.dev/images/og-banner.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:url" content="{url}">
    <meta property="og:locale" content="ar_DZ">
    <meta property="og:site_name" content="BAC STORY">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{title}">
    <meta name="twitter:description" content="{desc}">
    <meta name="twitter:image" content="https://pub-889477d66bc54c9582bba9a492cf605f.r2.dev/images/og-banner.png">
    <script type="application/ld+json">
    {ld}
    </script>
    <link rel="icon" href="/favicon.ico?v=1147ea4ce2">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png?v=189a0b610e">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=a44b418687">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=6c85931a06">
    <link rel="manifest" href="/manifest.json">
    <meta name="theme-color" content="#1a3a8f">
    <link rel="preload" href="/components/navbar?v=b9028a9e27" as="fetch" crossorigin/>
    <link rel="preload" href="/components/footer?v=1cfb9b171d" as="fetch" crossorigin/>
    <link rel="preload" href="/components/search?v=ce552ee685" as="fetch" crossorigin/>
    <link rel="stylesheet" href="/style.css?v=17f468b1d4">
    <link as="style" href="/fonts/fa/fa.css?v=1b58faf6ae" onload="this.onload=null;this.rel='stylesheet'" rel="preload"/>
    <noscript><link href="/fonts/fa/fa.css?v=1b58faf6ae" rel="stylesheet"/>
    </noscript>
</head>
<body>
<script>/* BAC STORY loader: drawn on every page (styles: PAGE LOADER in style.css, exit: _liftLoader in components/shared.js). Visit tracking (html.bs-quick after visiting within the last 30 min) only affects the ad strip's entrance. If shared.js has not arrived after 6 s (bad network) the intro removes itself. A closed ad strip gives back its room (same key and 24 h as ads-config.js). */(function(d){{try{{var h=d.documentElement,now=Date.now(),last=0;try{{var save=function(){{try{{localStorage.setItem('bs_visit',Date.now())}}catch(e){{}}}};last=+localStorage.getItem('bs_visit')||0;save();addEventListener('pagehide',save);var s=localStorage.getItem('bs_adstrip_v1');if(s&&now-JSON.parse(s).ts<864e5)h.classList.add('ad-strip-off')}}catch(e){{}}h.classList.add('loader-up');if(now-last<18e5)h.classList.add('bs-quick');if(d.getElementById('page-loader'))return;var l=d.createElement('div');l.id='page-loader';l.className='page-loader';l.innerHTML='<div class="loader-orb"></div><div class="loader-orb loader-orb--2"></div><div class="loader-content"><div class="loader-letters"><span class="ll">B</span><span class="ll">A</span><span class="ll">C</span><span class="loader-gap"></span><span class="ll">S</span><span class="ll">T</span><span class="ll">O</span><span class="ll">R</span><span class="ll">Y</span></div><div class="loader-divider"><span></span></div><div class="loader-tagline">منصة التميز في البكالوريا</div><div class="loader-bar"><div class="loader-bar-fill"></div><div class="loader-bar-glow"></div></div></div>';d.body.insertBefore(l,d.body.firstChild);window.__bsLoaderAt=now;setTimeout(function(){{if(typeof hideLoader!=='function'&&l.parentNode){{l.classList.add('loader-hiding');setTimeout(function(){{l.remove()}},300)}}}},6000)}}catch(e){{}}}})(document)</script>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T5H3TNJ4" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <div id="navbar-placeholder"></div>
    <div class="resource-content active">
        <div class="container">
            <div class="ad-card-inject"></div>
            <h1 class="visually-hidden">الإختبارات الفصلية لمادة {subject} - شعبة {stream_short}</h1>
            <div class="modern-section-header">
                <h2>اختبارات {subject}</h2>
            </div>

            <div class="btn-container">
                <a class="main-btn" href="{term1_href}">
                    <i class="fas fa-file-alt"></i> اختبارات الفصل الأول
                </a>
{soon_btn('fa-file-signature', 'اختبارات الفصل الثاني')}{soon_btn('fa-tasks', 'مواضيع تجريبية')}            </div>

            <div style="text-align:center;margin-top:1.5rem;">
                <a href="/resources/{folder}" class="modern-cta-btn"><i class="fas fa-arrow-right"></i> العودة لـ مادة {subject}</a>
            </div>
        </div>
    </div>
    <div id="global-cta-placeholder"></div>
    <div id="footer-placeholder"></div>
    <script defer src="/ads-config.js?v=df322779cc"></script>
    <script defer src="/components/shared.js?v=b6c1bae379"></script>
    <script defer src="/script.js?v=f50b86ea9c"></script>
    <!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "6153c3a6dd54435780cd9d84f9f958f8"}}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
'''
    with open(f'resources/{folder}/exams.html', 'w', encoding='utf-8', newline='') as f:
        f.write(html)


def add_hub_button(folder):
    path = f'resources/{folder}.html'
    html = open(path, encoding='utf-8').read()
    btn = f'                <a class="main-btn" href="/resources/{folder}/exams">\n                    <i class="fas fa-graduation-cap"></i> الإختبارات الفصلية\n                </a>\n'
    if f'/resources/{folder}/exams' in html:
        return  # already linked
    m = re.search(r'( *)<a class="main-btn" href="/topics/bac-topics">', html)
    if m:
        new_html = html[:m.start()] + btn + html[m.start():]
    else:
        m2 = re.search(r'(<div class="btn-container">\n)', html)
        if not m2:
            raise SystemExit(f'{path}: no btn-container found to insert button')
        new_html = html[:m2.end()] + btn + html[m2.end():]
    open(path, 'w', encoding='utf-8', newline='').write(new_html)


def main():
    for folder, group, sim_stream, sim_subject in NEW_PAGES:
        subject = subject_display(folder)
        build_overview(folder, group, subject)
        if not folder.endswith('/french'):  # French term 1 is the existing preparatory-topics page
            build_page(folder, group, sim_stream, sim_subject)
        add_hub_button(folder)
    print(f'Built {len(NEW_PAGES)} exams overview + term-1 pages and updated their hub buttons.')


main()
