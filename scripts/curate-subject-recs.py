#!/usr/bin/env python3
"""Curates the LAST TWO recommendation cards of a subject's resource pages by learning stage.
The first two cards (next step in the unit / the other teacher) stay as authored in
scripts/related-resources.json; the generic hubs (monthly plans, bac-topics hub) are replaced by
intent-specific, verified links (timed simulation, a real bac topic, its solution, excellence topics).

Usage:  python3 scripts/curate-subject-recs.py math   &&   python3 scripts/build-related.py
Idempotent: it rewrites the tail from the first two cards each time (the original generic tail is
remembered under 'base' in the group, so re-running never compounds)."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFGP = os.path.join(ROOT, 'scripts', 'related-resources.json')
CFG = json.load(open(CFGP, encoding='utf8'))
def exists(u): return os.path.exists(os.path.join(ROOT, u.strip('/') + '.html'))

TOPIC_ST = {'ge': 'ge', 'le': 'le', 'lp': 'lp', 'math': 'matheleme', 'sci': 'sci', 'tech': 'tech'}   # resources stream -> bac topic dir
SIM_ST = {'ge': 'management', 'lp': 'literature', 'math': 'math', 'sci': 'science'}
ENG = dict(learn=r'^(program|moktasabat|resumes|unit-conversion|top-students)', exam=r'^(preparation|foroud|exams|annales|common-questions)')
SUBJECTS = {
 'physics': dict(prefix='physics-', ar='العلوم الفيزيائية', topic='physique', sim='physics', exc='physics',
              learn=r'(^|/)(resume|personal-resume|program|moktasabat|tahwilat)', exam=r'^(preparation|tajmi3iyat|afkar)'),
 'science': dict(prefix='science-', ar='العلوم الطبيعية', topic='sciences-nat', sim='natural-sciences', exc='biology',
              learn=r'(^|/)(resume|personal-resume|program|moktasabat|mindmaps|texts|diagrams)', exam=r'^(preparation|methodology)'),
 'eng-civil': dict(prefix='eng-civil', ar='الهندسة المدنية', topic='genie-civil', sim='technology', sim_url='/simulation/civil-engineering/technology', exc='civil', **ENG),
 'eng-electrical': dict(prefix='eng-electrical', ar='الهندسة الكهربائية', topic='elec', sim='technology', sim_url='/simulation/electrical-engineering/technology', exc='elec', **ENG),
 'eng-mechanical': dict(prefix='eng-mechanical', ar='الهندسة الميكانيكية', topic='mecanique', sim='technology', sim_url='/simulation/mechanical-engineering/technology', exc='meca', **ENG),
 'eng-road': dict(prefix='eng-road', ar='هندسة الطرائق', topic='procedes', sim='technology', sim_url='/simulation/process-engineering/technology', exc='process', **ENG),
 'math': dict(prefix='math-', ar='الرياضيات', topic='math', sim='math', exc='math',
              learn=r'(^|/)(resume|program|moktasabat)', exam=r'^(preparation|foroud|excellence)'),
}

def card(icon, title, desc, cta, url): return dict(icon=icon, title=title, desc=desc, cta=cta, url=url)

def curate(name):
    S = SUBJECTS[name]; n = 0
    for gk, g in CFG['groups'].items():
        if not gk.startswith(S['prefix']): continue
        rs = g['streams'][0]; ts = TOPIC_ST[rs]; ar = S['ar']
        cat = g['catalog']
        # candidate tail cards (only those whose target exists)
        direct = rs in SIM_ST or 'sim_url' in S
        sim = S.get('sim_url') or (f'/simulation/{SIM_ST[rs]}/{S["sim"]}' if rs in SIM_ST else '/simulation/technical')
        cand = {
          'sim': (sim, card('fa-stopwatch', f'محاكاة {ar} بالمؤقت' if direct else f'محاكاة بكالوريا {ar}',
                  'طبّق ما راجعته في اختبار بمؤقت، والتصحيح بعد أن تنتهي' if direct else 'اختر تخصصك ثم ابدأ الاختبار بمؤقت', 'ابدأ المحاكاة', sim)),
          'topic': (f'/bac-2026/{ts}/topics/{S["topic"]}', card('fa-file-signature', f'موضوع {ar} بكالوريا 2026', 'اختبر نفسك على موضوع رسمي حقيقي', 'افتح الموضوع', f'/bac-2026/{ts}/topics/{S["topic"]}')),
          'sol': (f'/bac-2026/{ts}/solutions/{S["topic"]}', card('fa-check-double', f'تصحيح {ar} بكالوريا 2026', 'قارن حلّك بالتصحيح النموذجي', 'افتح التصحيح', f'/bac-2026/{ts}/solutions/{S["topic"]}')),
          'exc': (f'/topics/excellence-topics/{rs}/{S["exc"]}', card('fa-medal', f'مواضيع التميز في {ar}', 'مواضيع أصعب لمن يطمح إلى علامة كاملة', 'افتح المواضيع', f'/topics/excellence-topics/{rs}/{S["exc"]}')),
          'plans': ('/plans/monthly', cat.get('plans') or card('fa-medal', 'خطط التميز الشهرية', 'خطة مراجعة لكل شهر', 'تصفّح الخطط', '/plans/monthly')),
        }
        cand['bactopics'] = ('/topics/bac-topics', card('fa-folder-open', 'مواضيع البكالوريا', 'تصفّح مواضيع البكالوريا حسب السنة والشعبة', 'تصفّح المواضيع', '/topics/bac-topics'))
        cand = {k: v for k, v in cand.items() if exists(v[0])}
        for idx, (slug, p) in enumerate(g['pages'].items()):
            base = list(p.setdefault('base', p['recommend'][:2]))      # the two authored flow cards
            if slug.endswith('/exercises'):                              # after the exercises: the unit's methods (ideas) beat a re-read of the summary
                ideas = slug.rsplit('/', 1)[0] + '/ideas'
                if ideas in cat and ideas in g['pages'] and ideas not in base: base[1] = ideas
            # relevance-ordered pool per stage; the start rotates per page so cards spread over simulation,
            # bac topic, solution, excellence, plans and the topics hub instead of repeating one pair
            if re.search(S['exam'], slug): order = ['sim', 'sol', 'topic', 'exc', 'bactopics']
            elif re.search(S['learn'], slug): order = ['topic', 'plans', 'sim', 'sol', 'exc', 'bactopics']
            else: order = ['sim', 'topic', 'exc', 'sol', 'plans', 'bactopics']
            order = [k for k in order if k in cand]
            tail = []
            for j in range(len(order)):
                k = order[(idx + j) % len(order)]
                if len(tail) < 2 and cand[k][0] not in [cand[t][0] for t in tail]: tail.append(k)
            keys = []
            for k in tail:
                key = 'x-' + k
                cat[key] = cand[k][1]; keys.append(key)
            p['recommend'] = base + keys; n += 1
    json.dump(CFG, open(CFGP, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
    print(name, 'pages curated:', n)

if __name__ == '__main__':
    for nm in (sys.argv[1:] or ['math']): curate(nm)
