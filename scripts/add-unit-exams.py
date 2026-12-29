#!/usr/bin/env python3
"""Builds the "تجميعيات البكالوريا" page of each English unit from scripts/unit-exams.json:
page, fourth button on the unit hub, structured data, recommendation cards, search index, llms.txt.
Safe to run again after adding or changing files. Afterwards run build-related.py,
stamp-versions.py, commit, then generate-sitemap.py."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITE = 'https://www.bac-story.com'
SLUG, BTN = 'bac-exams', 'تجميعيات البكالوريا'
STREAM = {'sci': 'علوم تجريبية', 'math': 'رياضيات', 'tech': 'تقني رياضي', 'ge': 'تسيير واقتصاد',
          'lp': 'آداب وفلسفة', 'le': 'لغات أجنبية'}
# how people search for the streams together: (keywords, sentence added to the data)
SCI_GROUP = (['الشعب العلمية', 'الشعب العلمية تسيير واقتصاد'], 'ضمن الشعب العلمية وتسيير واقتصاد.')
LIT_GROUP = (['الشعب الأدبية', 'آداب وفلسفة ولغات أجنبية'], 'ضمن الشعب الأدبية.')
GROUP = {'sci': SCI_GROUP, 'lp': LIT_GROUP, 'le': LIT_GROUP}
UNIT = {'ethics-in-business': 'Ethics in Business', 'safety-first': 'Safety First', 'astronomy': 'Astronomy',
        'ancient-civilizations': 'Ancient Civilizations', 'education': 'Education',
        'feelings-and-emotions': 'Feelings and Emotions'}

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
    year, num = t[0], 'الأول' if t[1] == 1 else 'الثاني'
    extra = f' (الدورة ال{t[2]})' if len(t) > 2 else ''
    return f'{year}{extra} - الموضوع {num}'

def count_ar(n):
    if n == 1:
        return 'موضوع واحد'
    if n == 2:
        return 'موضوعان'
    return f'{n} مواضيع' if n <= 10 else f'{n} موضوعاً'

def facts(uname, sname, url, topics):
    """Years, count and FAQ, written only from the topic list of the PDF."""
    years = sorted({t[0] for t in topics})
    span = f'{years[0]}-{years[-1]}' if len(years) > 1 else str(years[0])
    n = count_ar(len(topics))
    listed = '، '.join(topic_label(t) for t in topics)
    intro = (f'تجميعية بكالوريات وحدة {uname} في اللغة الإنجليزية لشعبة {sname}: {n} من امتحانات البكالوريا '
             f'({span}) مع الإجابة النموذجية، في ملف PDF واحد للقراءة والتحميل مجاناً.')
    faq = [
        (f'ما هي المواضيع الموجودة في تجميعية {uname}؟',
         f'يضم الملف {n} من بكالوريا شعبة {sname}: {listed}.'),
        ('هل التجميعية مرفقة بالحلول؟',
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
           f'<h2>أسئلة شائعة حول تجميعية {uname}</h2>', '</div>', '<div class="crc-faq">']
    for q, a in faq:
        out += ['<details>', f'<summary><span>{q}</span> <i class="fas fa-plus"></i></summary>', f'<p>{a}</p>', '</details>']
    out += ['</div>', '</div>', '<!-- exam-info:end -->']
    return nl.join(out) + nl

def main():
    data = json.loads(read('scripts/unit-exams.json'))
    index = json.loads(read('search-index.json'))
    cfg = json.loads(read('scripts/related-resources.json'))
    llms = read('llms.txt')
    built = 0
    for group in ('sci', 'lp', 'le'):
        for unit, info in data[group]['units'].items():
            files, topics = info['files'], info['topics']
            if not files:
                continue
            for st in data[group]['streams']:
                uname, sname = UNIT[unit], STREAM[st]
                url = f'/resources/{st}/english/{unit}'
                page_url, full = f'{url}/{SLUG}', f'{SITE}{url}/{SLUG}'
                hubf = url[1:] + '.html'
                hub = read(hubf)
                unit_label = re.search(r'<h2>(الوحدة [^:]+):', hub).group(1)
                span, n_topics, intro, faq = facts(uname, sname, url, topics)
                title = f'تجميعية بكالوريات {uname} مع الحل ({span}) | الإنجليزية - شعبة {sname} | BAC STORY'
                name = f'{BTN} {uname} - {unit_label} - شعبة {sname}'
                desc = (f'تجميعية بكالوريات وحدة {uname} مع الحل: {n_topics} ({span}) في اللغة الإنجليزية '
                        f'لشعبة {sname}، مع الإجابة النموذجية، PDF مجاني لتلاميذ بكالوريا 2027.')
                gkw, gtext = GROUP[group]
                kw = f'{uname}, مواضيع {uname}, تجميعية {uname}, بكالوريات {uname} مع الحل, {BTN}, اللغة الإنجليزية, {sname}, الثالثة ثانوي, بكالوريا 2027'
                kw += ''.join(f', {k}, تجميعية {uname} {k}' for k in gkw)
                desc = f'{desc} {gtext}'

                # the page: same layout as the unit's vocabulary page
                s = read(url[1:] + '/vocabulary.html')
                nl = '\r\n' if '\r\n' in s else '\n'
                old = f'{SITE}{url}/vocabulary'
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
                            n['breadcrumb']['itemListElement'][-1]['name'] = BTN
                        if n['@type'] == 'LearningResource':
                            n['learningResourceType'], n['keywords'] = f'{BTN} {unit_label}', kw
                            years = sorted({t[0] for t in topics})
                            n['temporalCoverage'] = f'{years[0]}/{years[-1]}'
                            n['isAccessibleForFree'] = True
                            n['abstract'] = f'{intro} {gtext}'  # data only, not shown on the page
                    graph.append({'@type': 'FAQPage', '@id': full + '#faq', 'mainEntity': [
                        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}}
                        for q, a in faq]})
                s = ld(s, page_ld)
                s = re.sub(r'(<h1 class="visually-hidden">|<h2>)[^<]*(</h[12]>)',
                           lambda m: m.group(1) + f'{BTN} {uname} - شعبة {sname}' + m.group(2), s, count=2)
                tabs = nl.join(
                    f'                        <button class="pdf-switcher-tab{" active" if i == 0 else ""}" '
                    f'onclick="switchPdf(this, \'{fid}\')"><i class="fas fa-file-pdf"></i> {label}</button>'
                    for i, (label, fid) in enumerate(files))
                s = re.sub(r'(id="pdfTabPill"></span>\r?\n).*?(\r?\n\s*</div>\r?\n\s*</div>\r?\n\s*<div class="pdf-wrapper">)',
                           lambda m: m.group(1) + tabs + m.group(2), s, count=1, flags=re.S)
                first = files[0][1]
                s = re.sub(r'(id="pdfFrame" src="https://drive\.google\.com/file/d/)[^/]+', lambda m: m.group(1) + first, s)
                s = re.sub(r'(export=download&id=)[\w-]{20,}', lambda m: m.group(1) + first, s)
                s = re.sub(r'(class="responsive-pdf"[^>]*title=")[^"]*"', lambda m: m.group(1) + f'{BTN} {uname} - {sname}"', s, count=1)
                s = re.sub(r'<!-- related:start -->.*?<!-- related:end -->',
                           lambda m: '<!-- related:start -->' + nl + '<!-- related:end -->', s, count=1, flags=re.S)
                s = re.sub(r'<!-- exam-info:start -->.*?<!-- exam-info:end -->\r?\n', '', s, flags=re.S)
                s = s.replace('<!-- related:end -->' + nl, '<!-- related:end -->' + nl + faq_html(uname, faq, nl), 1)
                write(f'{url[1:]}/{SLUG}.html', s)

                # the hub: fourth button and structured data
                if f'href="{page_url}"' not in hub:
                    hnl = '\r\n' if '\r\n' in hub else '\n'
                    button = (f'                <a class="main-btn" href="{page_url}">{hnl}'
                              f'                    <i class="fas fa-layer-group"></i> {BTN}{hnl}                </a>{hnl}')
                    hub = re.sub(r'(<div class="btn-container">.*?)([ \t]*</div>)',
                                 lambda m: m.group(1) + button + m.group(2), hub, count=1, flags=re.S)
                    def hub_ld(graph):
                        w = next(n for n in graph if n['@type'] == 'WebPage')
                        w['hasPart'].append({'@type': 'WebPage', '@id': full + '#webpage', 'url': full,
                                             'name': f'{BTN} - {w["breadcrumb"]["itemListElement"][-1]["name"]}'})
                    write(hubf, ld(hub, hub_ld))

                # recommendation cards
                g = cfg['groups'][f'english-units-{unit}-{st}']
                key = f'{unit}/{SLUG}'
                g['catalog'][key] = {'icon': 'fa-layer-group', 'title': f'{BTN} {uname}',
                                     'desc': f'مواضيع سنوات سابقة في وحدة {uname}', 'cta': 'افتح المواضيع'}
                g['pages'][key] = {'badge': 'التالي', 'recommend': [f'{unit}/summaries', f'{unit}/vocabulary', 'x-exc', 'x-sol']}

                # search index
                entry = next(e for e in index if e['url'] == url)
                item = {'title': f'{name} - مع الحل', 'desc': desc, 'url': page_url, 'icon': entry['icon'], 'specialty': entry['specialty'],
                        'keywords': ['تجميعيات', 'مواضيع', uname, 'اللغة', 'الإنجليزية'] + sname.split() + gkw}
                pos = next((i for i, e in enumerate(index) if e['url'] == page_url), None)
                if pos is None:
                    index.insert(index.index(entry) + 1, item)
                else:
                    index[pos] = item

                # llms.txt lists only some streams
                if full not in llms:
                    llms = re.sub(rf'(  - \[[^\n]*\]\({re.escape(SITE + url)}\)\r?\n)',
                                  lambda m: m.group(1) + f'    - [{BTN} {uname}]({full})\n', llms, count=1)
                built += 1
    if built:
        write('search-index.json', json.dumps(index, ensure_ascii=False, indent=2) + '\n')
        write('scripts/related-resources.json', json.dumps(cfg, ensure_ascii=False, indent=2) + '\n')
        write('llms.txt', llms)
    print(f'{built} exam pages built')

main()
