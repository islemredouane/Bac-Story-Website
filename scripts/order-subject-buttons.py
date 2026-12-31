#!/usr/bin/env python3
"""Keep subject and stream buttons the same everywhere.

- Subject buttons are ordered by coefficient (highest first) for the page's stream and use the icons of
  the /resources pages. Lists that mix streams use each subject's highest coefficient.
- Stream buttons use the order, icons and colours of /resources.
Only buttons whose whole label is a subject or stream name are touched; other buttons keep their place.
Safe to run again. Run it after any generator that writes button lists, then stamp-versions.py.
"""
import pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent

def fa(name):
    return f'<i class="{name}"></i>'

def flag(code):
    return f'<i><span class="fi fi-{code} fis" style="width:28px;height:28px;border-radius:6px;"></span></i>'

# key: (labels, icon)
SUBJECTS = {
    'math': (['الرياضيات'], fa('fa-solid fa-calculator')),
    'physics': (['العلوم الفيزيائية', 'الفيزياء'], fa('fa-solid fa-atom')),
    'science': (['العلوم الطبيعية', 'علوم الطبيعة والحياة', 'العلوم الطبيعية والحياة'], fa('fa-solid fa-dna')),
    'arabic': (['اللغة العربية', 'الأدب العربي', 'العربية'], fa('fa-solid fa-language')),
    'french': (['اللغة الفرنسية', 'الفرنسية'], flag('fr')),
    'english': (['اللغة الإنجليزية', 'اللغة الانجليزية', 'الإنجليزية'], flag('gb')),
    'german': (['اللغة الألمانية', 'الألمانية'], flag('de')),
    'spanish': (['اللغة الإسبانية', 'الإسبانية'], flag('es')),
    'italian': (['اللغة الإيطالية', 'الإيطالية'], flag('it')),
    'islamic': (['العلوم الإسلامية'], fa('fa-solid fa-mosque')),
    'histgeo': (['التاريخ والجغرافيا', 'التاريخ و الجغرافيا'], fa('fas fa-landmark')),
    'philo': (['الفلسفة'], fa('fas fa-brain')),
    'tamazight': (['اللغة الأمازيغية', 'الأمازيغية'], '<span class="tamazight-icon">ⵣ</span>'),
    'accounting': (['المحاسبة', 'التسيير المحاسبي والمالي', 'التسيير المحاسبي'], fa('fas fa-file-invoice-dollar')),
    'economics': (['الاقتصاد', 'الاقتصاد والمناجمنت', 'اقتصاد ومناجمنت'], fa('fas fa-chart-line')),
    'law': (['القانون'], fa('fas fa-gavel')),
    'technology': (['التكنولوجيا'], fa('fas fa-microchip')),
    'civil': (['الهندسة المدنية', 'هندسة مدنية'], fa('fas fa-hard-hat')),
    'electrical': (['الهندسة الكهربائية', 'هندسة كهربائية'], fa('fas fa-car-battery')),
    'mechanical': (['الهندسة الميكانيكية', 'هندسة ميكانيكية'], fa('fas fa-tools')),
    'methods': (['هندسة الطرائق', 'هندسة طرائق', 'هندسة الطرق'], fa('fas fa-road')),
}
BY_LABEL = {label: key for key, (labels, _) in SUBJECTS.items() for label in labels}
ENGINEERING = 'civil electrical mechanical methods'
ORDER = {s: o.split() for s, o in {
    'math': 'math physics arabic science french english islamic histgeo philo tamazight',
    'sci': 'science math physics arabic french english islamic histgeo philo tamazight',
    'tech': f'technology {ENGINEERING} math physics arabic french english islamic histgeo philo tamazight',
    'ge': 'accounting economics math histgeo arabic law french english islamic philo tamazight',
    'lp': 'arabic philo histgeo french english islamic math tamazight',
    'le': 'arabic french english german spanish italian histgeo islamic philo math tamazight',
    'mixed': f'math technology {ENGINEERING} science physics accounting arabic philo economics french english '
             'histgeo german spanish italian law islamic tamazight',
}.items()}

# stream: (labels, button class, icon), in the order of /resources
STREAMS = {
    'math': (['رياضيات', 'شعبة رياضيات'], 'math-btn', 'fas fa-square-root-variable'),
    'sci': (['علوم تجريبية', 'شعبة علوم تجريبية'], 'science-btn', 'fas fa-flask'),
    'tech': (['تقني رياضي', 'شعبة تقني رياضي', 'هندسة'], 'tech-btn', 'fas fa-drafting-compass'),
    'ge': (['تسيير واقتصاد', 'تسيير و اقتصاد', 'تسيير وإقتصاد', 'تسيير و إقتصاد', 'شعبة تسيير واقتصاد', 'شعبة تسيير و اقتصاد', 'شعبة تسيير و إقتصاد'],
           'manage-btn', 'fas fa-chart-pie'),
    'lp': (['آداب وفلسفة', 'آداب و فلسفة', 'شعبة آداب وفلسفة', 'شعبة آداب و فلسفة'], 'literature-btn', 'fas fa-feather-pointed'),
    'le': (['لغات أجنبية', 'اللغات الأجنبية', 'شعبة لغات أجنبية'], 'languages-btn', 'fas fa-language'),
}
BY_STREAM = {label: key for key, (labels, _, _) in STREAMS.items() for label in labels}
PATH_STREAM = {'math': 'math', 'matheleme': 'math', 'sci': 'sci', 'science': 'sci', 'tech': 'tech', 'ge': 'ge',
               'lp': 'lp', 'le': 'le'}

BUTTON = re.compile(r'<(a|button)\b([^>]*)>((?:(?!</?(?:a|button)\b).)*?)</\1>', re.S)
ICON = re.compile(r'^(\s*)(?:<i\b[^>]*>(?:\s*<span\b[^>]*></span>\s*)?</i>|<span class="tamazight-icon"[^>]*>[^<]*</span>)')

def label_of(inner):
    text = re.sub(r'<[^>]+>', '', inner).replace('ⵣ', '')
    text = re.sub(r'\s+', ' ', text).strip()
    return re.sub(r'\s*\((?:الدورة الاستثنائية|اختياري)\)$', '', text)

def classes(attrs):
    m = re.search(r'class="([^"]*)"', attrs)
    return m[1].split() if m else []

def kind_of(attrs, inner):
    cls = classes(attrs)
    if not {'main-btn', 'specialty-btn'} & set(cls):
        return None
    label = label_of(inner)
    if label in BY_LABEL:
        return 'subject', BY_LABEL[label]
    if label in BY_STREAM:
        return 'stream', BY_STREAM[label]
    return None

def stream_of(path, hrefs):
    """The one stream a list belongs to, from its links or else its address; 'mixed' otherwise."""
    found = set()
    for h in hrefs:
        parts = h.split('/')
        hit = next((PATH_STREAM[p] for p in parts[1:4] if p in PATH_STREAM), None)
        if hit:
            found.add(hit)
    if len(found) == 1:
        return found.pop()
    if not found:
        for p in pathlib.PurePosixPath(path).with_suffix('').parts:
            if p in PATH_STREAM:
                return PATH_STREAM[p]
    return 'mixed'

def restyle(tag, attrs, inner, kind, key):
    if kind == 'subject':
        icon = SUBJECTS[key][1]
        inner = ICON.sub(lambda m: m[1] + icon, inner, count=1) if ICON.match(inner) else f'{icon} {inner.lstrip()}'
        if key == 'tamazight' and 'main-btn' in classes(attrs) and 'tamazight-btn' not in classes(attrs):
            attrs = attrs.replace('main-btn', 'main-btn tamazight-btn', 1)
    else:
        _, button, icon_class = STREAMS[key]
        cls = [c for c in classes(attrs) if c not in {s[1] for s in STREAMS.values()} | {'main-btn', 'specialty-btn'}]
        attrs = re.sub(r'class="[^"]*"', f'class="{" ".join(["specialty-btn", button] + cls)}"', attrs)
        icon = f'<i aria-hidden="true" class="{icon_class}"></i>'
        inner = ICON.sub(lambda m: m[1] + icon, inner, count=1) if ICON.match(inner) else f'{icon} {inner.lstrip()}'
        inner = re.sub(r'(?<=</i>)(\s*)هندسة(?=\s*$)', r'\1تقني رياضي', inner)
    return f'<{tag}{attrs}>{inner}</{tag}>'

def do_run(path, run):
    items = [m for m in BUTTON.finditer(run)]
    kinds = [kind_of(m[2], m[3]) for m in items]
    if not any(kinds):
        return run
    out = [restyle(m[1], m[2], m[3], *k) if k else m[0] for m, k in zip(items, kinds)]
    for kind in ('subject', 'stream'):
        slots = [i for i, k in enumerate(kinds) if k and k[0] == kind]
        if len(slots) < 2:
            continue
        if kind == 'subject':
            hrefs = [h[1] for i in slots if (h := re.search(r'href="([^"]*)"', items[i][2]))]
            order = ORDER[stream_of(path, hrefs)]
        else:
            order = list(STREAMS)
        rank = lambda i: order.index(kinds[i][1]) if kinds[i][1] in order else len(order)
        sorted_items = [out[i] for i in sorted(slots, key=rank)]
        for i, text in zip(slots, sorted_items):
            out[i] = text
    # keep the original white space between the buttons
    pieces, last = [], 0
    for m, text in zip(items, out):
        pieces += [run[last:m.start()], text]
        last = m.end()
    return ''.join(pieces) + run[last:]

def main():
    files = subprocess.check_output(['git', '-C', str(ROOT), '-c', 'core.quotepath=off', 'ls-files', '-co',
                                     '--exclude-standard', '*.html'], text=True, encoding='utf-8').split('\n')
    changed = 0
    for name in files:
        if not name or name.startswith(('.github', 'components/')):
            continue
        path = ROOT / name
        old = path.read_bytes().decode('utf-8')
        new = group_runs(name, old)
        if new != old:
            path.write_bytes(new.encode('utf-8'))
            changed += 1
    print(changed, 'pages updated')

def group_runs(path, text):
    """Apply do_run to every stretch of adjacent buttons."""
    out, pos, group = [], 0, None
    for m in BUTTON.finditer(text):
        if group and not text[group[1]:m.start()].strip():
            group[1] = m.end()
            continue
        if group:
            out += [text[pos:group[0]], do_run(path, text[group[0]:group[1]])]
            pos = group[1]
        group = [m.start(), m.end()]
    if group:
        out += [text[pos:group[0]], do_run(path, text[group[0]:group[1]])]
        pos = group[1]
    return ''.join(out) + text[pos:]

if __name__ == "__main__":
    main()
