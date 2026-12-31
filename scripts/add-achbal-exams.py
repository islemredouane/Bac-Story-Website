#!/usr/bin/env python3
"""Put the أشبال الأمة papers on their pages: one tab per file, newest first after the compilation.

The files and their Drive ids are in scripts/achbal-exams.json. Safe to re-run after adding a file.
After running it: gen-topic-recs.py, build-related.py, stamp-versions.py, commit, generate-sitemap.py.
"""
import html, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://www.bac-story.com'
HUB = '/topics/achbal-eloma'
DATA = json.loads((ROOT / 'scripts/achbal-exams.json').read_text(encoding='utf-8'))
TEMPLATE = 'math-sci'
esc = lambda s: html.escape(s, quote=True)

SWITCHER = '''<div class="pdf-switcher-wrap">
<div class="pdf-switcher-toggle is-scroll" id="pdfTabBar">
<span class="pdf-switcher-pill" id="pdfTabPill"></span>
{tabs}
</div>
</div>
'''
# places the pill under the open tab, on load and when the screen turns
PILL = ('<script>(function(){function p(){var t=document.querySelector(".pdf-switcher-tab.active");'
        'if(t)switchPdf(t,null,true)}document.addEventListener("DOMContentLoaded",p);'
        'addEventListener("load",p);addEventListener("resize",p)})();</script>\n')


def read(path):
    return (ROOT / path).read_bytes().decode('utf-8-sig')


def write(path, text, bom):
    (ROOT / path).write_bytes((b'\xef\xbb\xbf' if bom else b'') + text.encode('utf-8'))


def texts(p):
    years = f'{p["years"][0]}-{p["years"][1]}' if p['years'][0] != p['years'][1] else str(p['years'][0])
    stream = f' {p["stream"]}' if p['stream'] else ''
    name = f'مواضيع أشبال الأمة في {p["subject"]}{stream}'
    solved = 'مع الحل' if p['solved'] else 'مع بعض الحلول'
    desc = (f'مواضيع بكالوريا أشبال الأمة التجريبية في {p["subject"]}{stream} {solved} من {years}، '
            f'عرض وتحميل مباشر بصيغة PDF مجانا على BAC STORY.' if p['years'][0] != p['years'][1] else
            f'موضوع أشبال الأمة التجريبي {years} في {p["subject"]}{stream} {solved}، '
            f'عرض وتحميل مباشر بصيغة PDF مجانا على BAC STORY.')
    keywords = (f'مواضيع أشبال الأمة {p["subject"]}، أشبال الأمة {p["short"]}، بكالوريا تجريبية أشبال الأمة، '
                f'حلول أشبال الأمة {p["subject"]}، ' + '، '.join(f'أشبال الأمة {p["subject"]} {y}' for y in p['year_list']))
    return name, f'{name} {solved} {years} | BAC STORY', desc, keywords


def build(slug, p):
    path = f'topics/achbal-eloma/{slug}.html'
    source = path if (ROOT / path).exists() else f'topics/achbal-eloma/{TEMPLATE}.html'
    raw = (ROOT / source).read_bytes()
    s = raw.decode('utf-8-sig')
    nl = '\r\n' if '\r\n' in s else '\n'
    s = s.replace('\r\n', '\n')
    url = f'{HUB}/{slug}'
    name, title, desc, keywords = texts(p)

    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{esc(title)}</title>', s, count=1)
    for attr, value in (('name="description"', desc), ('name="keywords"', keywords),
                        ('property="og:description"', desc), ('name="twitter:description"', desc),
                        ('property="og:title"', title), ('name="twitter:title"', title),
                        ('property="og:url"', SITE + url)):
        s, n = re.subn(rf'<meta content="[^"]*" {attr}', lambda m: f'<meta content="{esc(value)}" {attr}', s, count=1)
        assert n == 1, (slug, attr)
    s = re.sub(r'<link href="[^"]*" rel="canonical"/>', f'<link href="{SITE + url}" rel="canonical"/>', s, count=1)

    publisher = {'@type': 'EducationalOrganization', 'name': 'BAC STORY', 'url': SITE}
    crumbs = [('BAC STORY', SITE), ('المواضيع', SITE + '/topics'), ('مواضيع أشبال الأمة', SITE + HUB), (name, SITE + url)]
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', 'name': title.split(' | ')[0], 'description': desc, 'url': SITE + url,
         'inLanguage': 'ar', 'publisher': publisher},
        {'@type': 'LearningResource', 'name': name, 'description': desc, 'url': SITE + url, 'inLanguage': 'ar',
         'learningResourceType': 'Exam', 'educationalLevel': 'ثانوي - بكالوريا', 'keywords': keywords,
         'temporalCoverage': f'{p["years"][0]}/{p["years"][1]}', 'isAccessibleForFree': True, 'provider': publisher},
        {'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': i, 'name': n, 'item': u} for i, (n, u) in enumerate(crumbs, 1)]}]}
    s, n = re.subn(r'(<script type="application/ld\+json">).*?(</script>)',
                   lambda m: m[1] + '\n    ' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')) + '\n    ' + m[2],
                   s, count=1, flags=re.S)
    assert n == 1, slug
    s = re.sub(r'(<h1 class="visually-hidden">|<h2>)[^<]*(</h[12]>)', lambda m: m[1] + name + m[2], s, count=2)

    files = p['files']
    first = files[0][1]
    switcher = ''
    if len(files) > 1:
        switcher = SWITCHER.format(tabs='\n'.join(
            f'<button class="pdf-switcher-tab{" active" if i == 0 else ""}" onclick="switchPdf(this, \'{fid}\')">'
            f'<i class="fas fa-file-pdf"></i> {esc(label)}</button>' for i, (label, fid) in enumerate(files)))
    # the switcher sits below the Telegram button; drop the old one first so a re-run doesn't double it
    s = re.sub(r'<div class="pdf-switcher-wrap">.*?</button>\n</div>\n</div>\n', '', s, count=1, flags=re.S)
    s, n = re.subn(r'(<section class="pdf-viewer"[^>]*>\n).*?(<div class="pdf-wrapper">\n<a class="telegram-btn".*?</a>\n)',
                   lambda m: m[1] + m[2] + switcher, s, count=1, flags=re.S)
    assert n == 1, slug
    s = re.sub(r'<iframe ([^>]*)class="responsive-pdf"[^>]*></iframe>',
               f'<iframe allowfullscreen="" class="responsive-pdf" loading="lazy" title="{esc(name)}" '
               f'src="https://drive.google.com/file/d/{first}/preview"></iframe>', s, count=1)
    s = re.sub(r'(export=download&amp;id=)[^"]*', lambda m: m[1] + first, s, count=1)
    if p.get('back'):
        s = re.sub(r'href="/topics/achbal-eloma[^"]*"><i class="fas fa-arrow-right"></i>[^<]*</a>',
                   f'href="{HUB}"><i class="fas fa-arrow-right"></i> {p["back"]}</a>', s, count=1)
    if 'global-cta-placeholder' not in s:  # the rotating cards at the bottom
        s = s.replace('<div id="footer-placeholder"></div>', '<div id="global-cta-placeholder"></div>\n<div id="footer-placeholder"></div>', 1)
    s = s.replace(PILL, '')
    if switcher:
        s = s.replace('<div id="footer-placeholder"></div>\n', '<div id="footer-placeholder"></div>\n' + PILL, 1)
    if source != path:  # cards come from gen-topic-recs.py and build-related.py
        s = re.sub(r'<!-- related:start -->.*?<!-- related:end -->', '<!-- related:start -->\n<!-- related:end -->', s, count=1, flags=re.S)
    write(path, s.replace('\n', nl), raw.startswith(b'\xef\xbb\xbf'))
    return {'title': title.split(' | ')[0], 'desc': desc, 'url': url, 'icon': p['icon'],
            'specialty': p['specialty'], 'keywords': ['مواضيع', 'أشبال الأمة', p['subject'], p['short'], 'PDF']}


def main():
    entries = {e['url']: e for e in (build(slug, p) for slug, p in DATA.items())}
    path = 'search-index.json'
    index = json.loads(read(path))
    for i, e in enumerate(index):
        if e.get('url') in entries:
            index[i] = dict(e, **entries.pop(e['url']))
    index += entries.values()
    write(path, json.dumps(index, ensure_ascii=False, indent=2) + '\n', False)


if __name__ == '__main__':
    main()
