#!/usr/bin/env python3
"""Writes the "recommended next" cards under the PDF viewer of resource pages, as plain HTML
(no JavaScript at runtime). Data: scripts/related-resources.json. The block lives between
<!-- related:start --> and <!-- related:end -->; if a page has no markers yet they are inserted
right after the </section> that closes its .pdf-viewer.

  python3 scripts/build-related.py          rewrite pages
  python3 scripts/build-related.py --check  exit 1 if any page is out of date (used by the pre-commit hook)
Run stamp-versions.py afterwards if style.css changed."""
import json, os, re, sys
from html import escape
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(ROOT, 'scripts', 'related-resources.json'), encoding='utf8'))
LATIN = re.compile(r"[A-Za-zÀ-ÿ'’]+(?: [A-Za-zÀ-ÿ'’]+)*")
def text(s):
    """Escape, and keep Latin phrases (Le compte rendu...) from scrambling inside right-to-left text."""
    return LATIN.sub(lambda m: f'<bdi dir="ltr">{m.group(0)}</bdi>', escape(s, quote=False))
START, END = '<!-- related:start -->', '<!-- related:end -->'

def block(g, st, slug):
    page = g['pages'][slug]
    head = page.get('heading', g['heading']).format(shuba=CFG['shuba'].get(st, ''))
    cards = []
    for i, r in enumerate(page['recommend']):
        c = g['catalog'][r]
        feat = i == 0
        href = c.get('url', g['path']).format(stream=st, slug=r)
        cards.append(
            f'<a class="rec-card{" rec-card--featured" if feat else ""}" href="{href}" data-rec-from="{slug}" data-rec-to="{r}">'
            + (f'<span class="rec-card__badge">{escape(page["badge"])}</span>' if feat else '')
            + f'<span class="rec-card__icon"><i class="fas {c["icon"]}"></i></span>'
            + f'<span class="rec-card__title">{text(c["title"])}</span>'
            + f'<span class="rec-card__desc">{text(c["desc"])}</span>'
            + f'<span class="rec-card__go">{escape(c["cta"])} <i class="fas fa-arrow-left"></i></span></a>')
    return (f'{START}\n<section class="rec-section{(" " + g["cls"]) if g.get("cls") else ""}" aria-labelledby="rec-title">\n'
            f'<div class="modern-section-header"><h2 id="rec-title">{text(head)}</h2></div>\n'
            f'<div class="rec-cards">\n' + '\n'.join(cards) + f'\n</div>\n</section>\n{END}')

def process(path, new_block):
    h = open(path, encoding='utf8').read()
    if START in h:
        n = re.sub(re.escape(START) + r'.*?' + re.escape(END), lambda m: new_block, h, count=1, flags=re.S)
    else:
        m = re.search(r'class="pdf-viewer".*?</section>\n', h, re.S)
        if m:
            n = h[:m.end()] + new_block + '\n' + h[m.end():]
        else:  # hub pages without a viewer: just before the closing "back" button
            backs = list(re.finditer(r'<div style="text-align:center[^>]*>\s*<a class="modern-cta-btn"', h))
            if not backs: raise SystemExit(f'{path}: no .pdf-viewer section and no back button')
            n = h[:backs[-1].start()] + new_block + '\n' + h[backs[-1].start():]
    return h, n

def main():
    check = '--check' in sys.argv
    stale = []
    for g in CFG['groups'].values():
        for st in g.get('streams', [None]):
            for slug in g['pages']:
                path = os.path.join(ROOT, g['path'].format(stream=st, slug=slug).lstrip('/') + '.html')
                if not os.path.exists(path): continue
                old, new = process(path, block(g, st, slug))
                if old != new:
                    stale.append(os.path.relpath(path, ROOT))
                    if not check: open(path, 'w', encoding='utf8').write(new)
    if check:
        if stale:
            print('\n'.join(stale)); print('\nout of date: run  python3 scripts/build-related.py'); sys.exit(1)
        print('related cards up to date')
    else:
        print(f'{len(stale)} pages updated')
main()
