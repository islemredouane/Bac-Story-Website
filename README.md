<div align="center">

<a href="https://www.bac-story.com">
  <img src=".github/assets/banner.webp" alt="BAC STORY, منصة التميز في البكالوريا. The free, all-in-one preparation platform for the Algerian Baccalaureate." width="100%">
</a>

<br>

[![Website](https://img.shields.io/badge/www.bac--story.com-live-2C5CC3?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.bac-story.com)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-1A3A8F?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://pages.cloudflare.com)
[![PWA](https://img.shields.io/badge/PWA-installable-FF6B35?style=for-the-badge&logo=pwa&logoColor=white)](#performance--caching)
[![Telegram](https://img.shields.io/badge/Telegram-@islembacdz-2C5CC3?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/islembacdz)

**Summaries · past exams with solutions · books · revision plans · BAC simulation · grade calculators · university guide**<br>
for all six streams of the Algerian Baccalaureate, in Arabic, free, on any phone.

[**Visit the site**](https://www.bac-story.com) &nbsp;·&nbsp;
[Features](#features) &nbsp;·&nbsp;
[Architecture](#architecture) &nbsp;·&nbsp;
[SEO](#seo--ai-discoverability) &nbsp;·&nbsp;
[Analytics](#analytics--monitoring) &nbsp;·&nbsp;
[Performance](#performance--caching)

</div>

<br>

<img src=".github/assets/stats.webp" alt="By the numbers, December 2026: 2,920 HTML pages (2,788 indexable URLs in the sitemap), 3,700+ study documents, 260 university guides, 2,940 search entries. Audience, 19 November to 16 December 2026: 175K Google clicks (up 152% on the previous 28 days), 2.87M impressions, average position 5.2, 119K visitors and 278K sessions, 71% of Google clicks on mobile, 98% of Google clicks from Algeria, 2,740 pages indexed on Google, and on Bing (18 Nov to 16 Dec) 6.7K clicks and 49.5K Copilot citations." width="100%">

<br>

## <img src=".github/assets/icons/layout-dashboard.svg" width="26" height="26" align="absmiddle" alt=""> Overview

**BAC STORY** (باك ستوري) is an Arabic-first study platform for students preparing the Algerian
Baccalaureate. It puts everything a student needs in one place, organised by stream
(شعبة) and subject, and it costs nothing to use.

It is a **hand-built static site**: plain HTML, CSS and JavaScript, no framework and no bundler (small Python scripts
stamp cache versions and build the "recommended next" cards before each commit).
It is served from **Cloudflare's edge**, the study documents are streamed from **Google Drive**,
the images come from **Cloudflare R2**, and a few **Pages Functions** handle the forms.
The result is fast on a cheap phone and a mobile connection, and it installs as an app.
Repeat visits load styles, scripts and images from the device cache.

<div align="center">
  <img src=".github/assets/preview.webp" alt="The BAC STORY homepage on a desktop browser and on a phone" width="100%">
</div>

<br>

## <img src=".github/assets/icons/layers-3.svg" width="26" height="26" align="absmiddle" alt=""> Features

<table>
<tr>
<td width="50%" valign="top">

### <img src=".github/assets/icons/book-open.svg" width="26" height="26" align="absmiddle" alt=""> Study resources
Summaries, exercises, mind maps and revision packs for every subject of every stream,
with a built-in PDF viewer, one-tap download and "recommended next" cards under each file.<br>
<sub>`/resources/{math,sci,tech,ge,le,lp}` · 1,600+ pages</sub>

### <img src=".github/assets/icons/file-text.svg" width="26" height="26" align="absmiddle" alt=""> BAC exams archive
Official BAC 2024, 2025 and 2026 papers with solutions, the channel's own trial exams,
older archives and monthly *excellence topics* (مواضيع التميز) with a file switcher.<br>
<sub>`/topics` · `/bac-2026` · 700+ pages</sub>

### <img src=".github/assets/icons/library-big.svg" width="26" height="26" align="absmiddle" alt=""> Books and Oqba packs
External books (Bournane and others) per stream and subject, textbooks with their solutions,
and the Oqba Ibn Nafi exam packs for 2023 to 2027.<br>
<sub>`/resources/books` · `/oqba` · 420+ pages</sub>

### <img src=".github/assets/icons/graduation-cap.svg" width="26" height="26" align="absmiddle" alt=""> University guide
260 speciality and school guides (*grandes écoles*, ENS, medicine, paramedical…),
admission averages and the orientation process.<br>
<sub>`/university` · `/orientation`</sub>

</td>
<td width="50%" valign="top">

### <img src=".github/assets/icons/timer.svg" width="26" height="26" align="absmiddle" alt=""> BAC simulation
A timed exam room with the official duration for each subject and stream,
a pool of real and trial papers, focus mode and a solution viewer.<br>
<sub>`/simulation` · 100+ pages</sub>

### <img src=".github/assets/icons/calculator.svg" width="26" height="26" align="absmiddle" alt=""> Tools
- **Grade calculator** for every stream, with the official coefficients and a shareable result
- **First-term average calculator** for the third year
- **Weighted average calculator** for 6 university fields
- **Free-candidate fees calculator** for BAC 2027
- **Countdown** to the BAC exam
- **Official answer sheets** to practise on<br>
<sub>`/tools`</sub>

### <img src=".github/assets/icons/calendar-check.svg" width="26" height="26" align="absmiddle" alt=""> Plans and challenges
Monthly excellence plans, the December remediation plan with its daily organizer and
remediation notebook, per-subject plans and revision challenges.<br>
<sub>`/plans`</sub>

### <img src=".github/assets/icons/newspaper.svg" width="26" height="26" align="absmiddle" alt=""> News
Official BAC 2027 updates, such as registration dates and curriculum changes.<br>
<sub>`/news` · `/bac-2027-curriculum-changes`</sub>

### <img src=".github/assets/icons/users.svg" width="26" height="26" align="absmiddle" alt=""> Community
Stories from top students (تجارب المتفوقين), the graduation honours page,
resource sharing (files upload straight to Drive), a feedback form and a page to
support or advertise on the platform.<br>
<sub>`/experiences` · `/contribute` · `/feedback` · `/support` · `/advertise`</sub>

</td>
</tr>
</table>

> [!NOTE]
> Every stream is covered: **Mathematics, Experimental Sciences, Technical Mathematics, Management & Economics,
> Foreign Languages, and Literature & Philosophy** (in the code: `math`, `sci`, `tech`, `ge`, `le`, `lp`).

<br>

## <img src=".github/assets/icons/server.svg" width="26" height="26" align="absmiddle" alt=""> Architecture

```mermaid
flowchart LR
    U(["Student<br>browser + service worker"])

    subgraph CF["Cloudflare"]
        direction TB
        P["<b>Pages</b><br>static HTML · CSS · JS<br>_headers · _redirects"]
        F["<b>Pages Functions</b><br>_middleware.js<br>/api/feedback · /api/upload"]
        R2[("R2<br>images")]
    end

    subgraph G["Google"]
        direction TB
        D[("Drive<br>PDF documents")]
        AS["Apps Script<br>form backends"]
        GTM["Tag Manager → GA4"]
    end

    U -- "pages" --> P
    U -- "forms" --> F
    U -- "images" --> R2
    U -- "PDF viewer" --> D
    U -- "events" --> GTM
    F --> AS
    AS --> D
```

| Layer | What it does |
|---|---|
| **Static pages** | Every page is a real `.html` file. Cloudflare Pages serves `page.html` as the clean URL `/page`. |
| **Shared components** | `components/shared.js` injects the navbar, footer and search box into each page, runs the search engine, the page loader, the popups, the ad strip and cards, and the share button. |
| **Documents** | PDFs live in Google Drive and open in an embedded viewer, with a direct download button. Pages with several files use a switcher instead of one page per file. |
| **Recommended next** | `scripts/build-related.py` writes the cards under each PDF viewer as plain HTML from `scripts/related-resources.json`, so there is no JavaScript at runtime. |
| **Images** | Served from a Cloudflare R2 bucket. |
| **Forms** | `functions/api/feedback.js` and `functions/api/upload.js` proxy to Google Apps Script. Uploads go to Drive in resumable chunks, through the function, to avoid CORS limits. |
| **Edge rules** | `functions/_middleware.js` sends the old `pages.dev` address to `www`, hides internal files, and answers `410 Gone` for removed sections. |

> [!IMPORTANT]
> Pages Functions only run for the paths listed in **`_routes.json`** (the API, guarded files, removed URLs).
> Everything else is served as a static file. This keeps the site inside the free plan's daily
> Functions quota. Add a path there only if code must run for it.

<br>

## <img src=".github/assets/icons/folder-tree.svg" width="26" height="26" align="absmiddle" alt=""> Project structure

```text
.
├── index.html, about.html, …          23 top-level pages
├── resources/                         study resources per stream, plus books/
├── topics/                            BAC 2024–2025, excellence topics, channel exams, archives
├── bac-2026/                          BAC 2026 papers and solutions per stream
├── university/                        university guide, speciality/ pages (260)
├── tools/                             calculator/, weighted-calc/, trimester-calculator/, countdown, exam-sheet/
├── simulation/                        one page per BAC simulation exam
├── plans/  oqba/  news/               revision plans · Oqba Ibn Nafi packs · BAC 2027 news
│
├── components/
│   ├── shared.js                      component loader, search engine, popups, ads, share, loader
│   ├── navbar.html  footer.html  search.html
│   └── calculator.js                  grade calculator logic
├── style.css                          design system (colours, radii, shadows, components)
├── script.js  simulation.js  bac-2026.js  ads-config.js
│
├── functions/
│   ├── _middleware.js                 redirects, blocked files, 410 Gone
│   └── api/  feedback.js  upload.js   form backends (proxy to Apps Script)
├── _headers                           cache and security headers
├── _redirects                         340+ redirects (old URLs, /tg/ links)
├── _routes.json                       which paths run Functions
│
├── sitemap.xml  robots.txt            search engines
├── llms.txt  llms-full.txt            AI assistants (llmstxt.org)
├── search-index.json                  data for the site search
├── manifest.json  sw.js               installable app and asset cache
├── app-icon-*.png  apple-touch-icon.png  favicon*   app icons (see Design system)
├── fonts/fa/                          the site's own Font Awesome (only the icons it uses)
├── fonts/tajawal/  fonts/pattaya/     the text fonts (Google Fonts v12 files, OFL licences inside)
├── fonts/amiri/  fonts/cairo/         calculator fonts (+ fonts/amiri-cairo.css), OFL licences inside
├── images/flags/                      the country flags used on the language pages
│
├── scripts/
│   ├── generate-sitemap.py            rebuilds sitemap.xml from the real pages
│   ├── stamp-versions.py              sets every ?v= to the linked file's content hash
│   ├── build-related.py               writes the "recommended next" cards (data: related-resources.json)
│   ├── build-fa-subset.py             rebuilds fonts/fa/ from the icons the pages use
│   ├── generate-simulation-pages.py   builds the simulation exam pages
│   └── indexnow.py                    tells Bing which pages changed after a deploy
├── .githooks/pre-commit               refuses stale ?v= links, stale related cards or a Google Fonts link
└── .github/
    ├── workflows/                     check-versions.yml (?v= check) · indexnow.yml (ping after deploy)
    └── assets/                        the README images, their icons and HTML sources (src/)
```

<br>

## <img src=".github/assets/icons/palette.svg" width="26" height="26" align="absmiddle" alt=""> Design system

| Element | Choice |
|---|---|
| **Colours** | Primary blue `#2C5CC3` (deep `#1A3A8F`) · accent orange `#FF6B35` · success `#28A745` · text `#212529` |
| **Type** | **Tajawal** for all Arabic UI · **Pattaya** for the *BAC STORY* wordmark · Font Awesome 6 icons. All served from `fonts/` (declared at the top of `style.css`), not Google Fonts; the calculator pages also use Amiri and Cairo. |
| **Shape** | Rounded cards and pills (radius 8–18 px, pills 999 px), soft blue shadows, gradient hero blocks |
| **Layout** | Right-to-left, mobile first, with a bottom tab bar on phones |
| **App icons** | The Bs logo is centred in every size. `app-icon-192/512.png` sit in a rounded-corner box on a transparent background; `app-icon-maskable-*.png` and `apple-touch-icon.png` are opaque squares (the OS rounds them, and a circular crop keeps the logo whole); `favicon*` are circles. The maskable 512 px file is also the one to use as a profile picture on social networks. |

All tokens are CSS variables at the top of `style.css` (`--primary-color`, `--secondary-color`, `--radius-*`, `--shadow-*`).

<br>

## <img src=".github/assets/icons/search-check.svg" width="26" height="26" align="absmiddle" alt=""> SEO & AI discoverability

<details open>
<summary><b>What is in place</b></summary>
<br>

| Area | How it works |
|---|---|
| **Sitemap** | `scripts/generate-sitemap.py` lists only real, indexable pages whose canonical points to themselves; `lastmod` comes from git. |
| **Canonical URLs** | Identical files published under several streams point to one canonical copy (the one Google already chose), so search engines don't see duplicates. |
| **Titles** | Subject hubs follow `مادة X للسنة الثالثة ثانوي - شعبة Y | BAC STORY`, and inner pages that exist in several streams carry the stream name, so every tab title is unique. |
| **Structured data** | JSON-LD on every page: `EducationalOrganization`, `BreadcrumbList`, `FAQPage`, `LearningResource`, `Book`, `CollectionPage`… validated against the schema.org vocabulary. |
| **Real links** | Navigation uses real `<a href>` links styled as buttons, so crawlers can follow them. |
| **robots.txt** | *Answers yes, training no*: it carries `Content-Signal: search=yes, ai-input=yes, ai-train=no`, search engines and AI assistants are welcome, and named crawlers that only collect AI training data are blocked. `/api/` is not crawled. |
| **llms.txt** | `llms.txt` (short index) and `llms-full.txt` (full guide) describe the site for AI assistants. |
| **IndexNow** | A GitHub Action (`indexnow.yml`) sends the changed pages to Bing after each deploy, once the new version is live. |
| **Redirects** | Renamed pages keep their traffic through `301` redirects; removed sections answer `410 Gone`. |
| **Telegram links** | Share `bac-story.com/tg/<page>`: it redirects to `<page>` with UTM tags, so Telegram visits show up in Analytics. |

</details>

> [!WARNING]
> **Rules for `_redirects`**: exact paths go **first**, rules with `*` or `:placeholders` go in the section at the end.
> Cloudflare counts every rule after the first wildcard as dynamic, allows **100** of them, and silently
> skips the rest.

<br>

## <img src=".github/assets/icons/bar-chart-3.svg" width="26" height="26" align="absmiddle" alt=""> Analytics & monitoring

| Tool | Used for |
|---|---|
| **Google Search Console** | Domain property `bac-story.com`: clicks, queries, indexing, duplicates, 404s |
| **Google Analytics 4** | Through Google Tag Manager (`GTM-T5H3TNJ4`): visitors, pages, sources, events |
| **Bing Webmaster Tools** | Bing indexing, sitemap, and *AI Performance* (citations in Copilot answers) |
| **Cloudflare** | Requests, cache, security events, Functions usage |
| **Ahrefs** (free) | Site audit and backlink checks |

**Custom events** sent to the `dataLayer`:

| Event | Fired when | Source |
|---|---|---|
| `page_view` | a section opens inside a multi-section page | `script.js`, `shared.js` |
| `calculator_result` | the grade calculator shows a result (with `bac_stream`) | `components/calculator.js` |
| `exam_completed` | a BAC simulation is finished (subject, stream, time spent) | `simulation.js` |
| `feedback_sent` | the feedback form is sent | `feedback.html` |
| `telegram_click` | a Telegram link is clicked | GTM trigger |
| `file_download` | a download button or PDF/Drive download link is clicked (file URL, link text, page, stream) | `components/shared.js` |
| `advertise_click` | an ad strip, ad card or "advertise with us" link is clicked (where, target) | `components/shared.js` |
| `search` | a visitor stops typing in the site search (term, number of results, stream) | `components/shared.js` |
| `page_not_found` | the 404 page is shown (the wrong address, where the visitor came from) | `components/shared.js` |
| `bac_stream_detected` | a page that belongs to one stream opens (`bac_stream`: science, math, tech, management, literature, languages) | `components/shared.js` |
| `advertise_contact` | a contact button (Telegram or email) of the advertise page is clicked (`link_area` says which package) | `components/shared.js` |
| `nav_click` | a link in the navbar, its menus, the mobile drawer or the floating bottom bar (`link_text`, `link_url`, `link_area` e.g. `menu: المصادر`, `bottom_bar`, `logo`, `top_link`) | `components/shared.js` |
| `footer_link_click` | a footer link (`link_text`, `link_url`, `link_area` e.g. `footer: الأدوات`, `footer: bottom`, `footer: social`). Replaces GTM's automatic `footer_click`, which had no column information | `components/shared.js` |
| `pdf_view` | a study file finishes loading in the Google Drive viewer, once per file (file URL, file name, page, stream) | `components/shared.js` |
| `pdf_read` | the visitor leaves or hides the tab after reading inside the viewer: seconds spent with focus in the viewer, from 5 s (`time_spent_seconds`, file URL, file name, page, stream). GA4's own engagement time stops when focus moves into the iframe, so this is the real reading time | `components/shared.js` |

Each event needs a trigger and a GA4 event tag in Tag Manager. `bac_stream` is also saved as a user property, so reports can be split by stream.

<br>

## <img src=".github/assets/icons/gauge.svg" width="26" height="26" align="absmiddle" alt=""> Performance & caching

| Asset | Browser cache |
|---|---|
| Site images (`png`, `jpg`, `webp`, `svg`…) | 1 year, `immutable` |
| Fonts (`fonts/`: Font Awesome, Tajawal, Pattaya, Amiri, Cairo) | 1 year, `immutable` (a changed font gets a new file name or `?v=`) |
| CSS, JS, navbar/footer/search, `search-index.json` | 1 week (every link carries `?v=<content hash>`) |
| HTML pages | always revalidated, so new content shows at once |
| `manifest.json` | always revalidated, so a new icon or colour reaches installed apps |
| `sw.js` | never cached |

The **service worker** (`sw.js`) never touches page navigations or the manifest. It caches CSS, JS, images and
components the first time a page uses them, serves them from that cache afterwards and refreshes
them in the background. That makes repeat visits instant and helps on a weak connection.

- Nothing is downloaded in advance (no precache list): files are cached when a page first asks for them.
- When a new `?v=` version of a file is cached, the older versions of that file are deleted, so the
  cache keeps one copy per file.
- `/api/` and `search-index.json` (about 2 MB, only fetched when someone searches) are left to the browser.
- After changing `sw.js` itself, raise `CACHE_NAME` (now `bac-story-v37`): the old cache is then deleted.
- The installed app has a stable identity (`id` and `scope` are `/`), so updating the icon does not create a second app.

> [!CAUTION]
> **Images and fonts are cached for a year and never re-checked.** To change one, give the new file
> a **new name** (as the app icons did: `icon-192.png` → `app-icon-192.png`) and add a `301` from the
> old name in `_redirects`. Overwriting a file under the same name leaves visitors with the old one.

### Layout stability and animations

These rules took the desktop homepage from CLS 0.39 to 0.04 and the mobile one from 0.26 to 0.001.
Keep them when changing the shared parts:

| Rule | Where |
|---|---|
| The ad strip's height (52 px) is reserved from the first paint (`body` padding 127 px = navbar 75 + strip 52). When no strip is shown, `html.ad-strip-off` gives the room back. Change `AD_H` in `shared.js` and the padding together. | `style.css`, `shared.js` `injectAdStrip`, the inline loader script |
| The homepage feature cards stay hidden until the fonts are ready (`.fonts-ok`, 3 s at the latest), so the ticker doesn't jump when Tajawal arrives. | `index.html` |
| Gradient text (`background-clip: text`) gets `padding: .15em 0; margin: -.15em 0 …` so the tops of the digits and Arabic letters aren't cut off on iPhone. | `.crc-stat-num` and similar in `style.css` |
| Animations move with `transform` (`translateX`, `scaleX`) and `opacity` only, never `width`/`left`/`right`, so they run on the GPU. | `style.css` |
| Endless background effects (title shine, stats gradient, skeleton cards) are paused while the loader covers the screen. | `body:has(> #page-loader:not(.loader-hiding))` in `style.css` |

<details>
<summary><b>Tried and dropped</b> (measured, made things worse)</summary>
<br>

- **Preloading the font files**: they competed with `style.css` and delayed the first paint on mobile.
- **Inlined critical CSS with `style.css` loaded later** (branch `perf-a`): faster first paint, but the
  navbar and section headers then appeared after the content and moved it (CLS 0.24–0.31 on PDF pages).
- **Delaying Google Tag Manager**: not done, Analytics must see every visit.

</details>

> [!IMPORTANT]
> After editing any CSS, JS, `navbar.html` / `footer.html` / `search.html` or `search-index.json`,
> run **`python3 scripts/stamp-versions.py`** before committing. It sets every `?v=` to the file's
> content hash, so visitors get the new version at once even though browsers keep these files for
> a week. Editing a component or the search data rewrites the `shared.js` link on every page: a
> diff that touches all pages is normal then.
>
> - **Safety net:** run `git config core.hooksPath .githooks` once in your clone and a commit with
>   stale links is refused. Every push is also checked by GitHub (*Actions → Check ?v= links*;
>   GitHub emails you if it fails).
> - **If an old file is stuck in visitors' browsers:** re-stamp and push (a new hash is a new
>   address). Changing `_headers` back does not remove copies browsers already keep.
> - **Going to 1-year caching later:** set the Cloudflare Pages build command to
>   `python3 scripts/stamp-versions.py --check` (a stale link then fails the deploy), then change
>   the 1-week rules in `_headers` to `public, max-age=31536000, immutable`.

<br>

## <img src=".github/assets/icons/scale.svg" width="26" height="26" align="absmiddle" alt=""> License and content rights

**&copy; 2026 Redouane Mohamed Islem. All rights reserved.** Full terms are in [`LICENSE`](LICENSE).

<table>
<tr>
<td width="50%" valign="top">

### Code and design
- The code, layout, design and text of this repository may not be copied, reused or redistributed without written permission.
- Permission requests: [contact@bac-story.com](mailto:contact@bac-story.com)

</td>
<td width="50%" valign="top">

### Study documents
- Summaries, exercises, exams and books linked to or hosted on the site remain the property of their authors.
- They are not covered by this licence.

</td>
</tr>
<tr>
<td valign="top">

### Name and logo
- *BAC STORY* and its logo are reserved.
- Do not use them without permission.

</td>
<td valign="top">

### Contribute
- Have a document to share? Use the [contribute page](https://www.bac-story.com/contribute).

</td>
</tr>
<tr>
<td valign="top">

### Security
- Report a vulnerability privately to [contact@bac-story.com](mailto:contact@bac-story.com), not in a public issue.
- Details and scope: [`SECURITY.md`](SECURITY.md)

</td>
<td valign="top">

### Credits
- **Fonts:** Tajawal, Pattaya, Amiri and Cairo, under the SIL Open Font License (licence files in `fonts/`).
- **Icons:** Font Awesome Free 6.5.1 (icons CC BY 4.0, fonts SIL OFL 1.1, code MIT), and Lucide (ISC) for the README artwork.

</td>
</tr>
</table>

<br><br>

<img src=".github/assets/license/code.webp" alt="Code and design: all rights reserved. The code, layout, design and text may not be copied, reused or redistributed without written permission." width="32%">
<img src=".github/assets/license/docs.webp" alt="Study documents: summaries, exercises, exams and books linked to or hosted on the site remain the property of their authors." width="32%">
<img src=".github/assets/license/name.webp" alt="Name and logo: BAC STORY and its logo are reserved and may not be used without permission." width="32%">
<br>
<a href="https://www.bac-story.com/contribute"><img src=".github/assets/license/contribute.webp" alt="Contribute: share a document on the site" width="32%"></a>
<a href="SECURITY.md"><img src=".github/assets/license/security.webp" alt="Security report: report a vulnerability privately to contact@bac-story.com" width="32%"></a>
<a href="LICENSE"><img src=".github/assets/license/licence.webp" alt="Read the licence: LICENSE and SECURITY.md" width="32%"></a>

<sub><b>Credits</b> &nbsp;·&nbsp; Fonts: Tajawal, Pattaya, Amiri and Cairo under the SIL Open Font License (licence files in <code>fonts/</code>) &nbsp;·&nbsp; Icons: Font Awesome Free 6.5.1 (icons CC BY 4.0, fonts SIL OFL 1.1, code MIT) and Lucide (ISC) for the README artwork</sub>

</div>

<br>Icons: Font Awesome Free 6.5.1 (icons CC BY 4.0, fonts SIL OFL 1.1, code MIT), and Lucide (ISC) for the README artwork.</td>
</tr>
<tr>
<td valign="top"><b>Contribute</b></td>
<td>Have a document to share? Use the <a href="https://www.bac-story.com/contribute">contribute page</a>.</td>
</tr>
<tr>
<td valign="top"><b>Security</b></td>
<td>To report a vulnerability, write privately to <a href="mailto:contact@bac-story.com">contact@bac-story.com</a> rather than opening a public issue (see <a href="SECURITY.md"><code>SECURITY.md</code></a>).</td>
</tr>
</table>

<br>

## <img src=".github/assets/icons/mail.svg" width="26" height="26" align="absmiddle" alt=""> Contact

<div align="center">

<img src=".github/assets/contact/header.webp" alt="Get in touch, تواصل معنا. Redouane Mohamed Islem, founder and developer." width="100%">
<br><br>

<a href="https://t.me/islembacdz"><img src=".github/assets/contact/telegram.webp" alt="Telegram channel @islembacdz" width="32%"></a>
<a href="https://t.me/bacstorycontact"><img src=".github/assets/contact/contact.webp" alt="Direct contact on Telegram @bacstorycontact" width="32%"></a>
<a href="mailto:contact@bac-story.com"><img src=".github/assets/contact/email.webp" alt="Email contact@bac-story.com" width="32%"></a>
<br>
<a href="https://www.instagram.com/bacstory.co?xtok=OWF2OTN6bHVqdnl5&utm_source=qr"><img src=".github/assets/contact/instagram.webp" alt="Instagram @bacstory.co" width="32%"></a>
<a href="https://www.tiktok.com/@bacstory.platform"><img src=".github/assets/contact/tiktok.webp" alt="TikTok @bacstory.platform" width="32%"></a>
<a href="https://www.facebook.com/share/1EMz54rJGz/"><img src=".github/assets/contact/facebook.webp" alt="Facebook page" width="32%"></a>

</div>

<br>

<a href="https://www.bac-story.com"><img src=".github/assets/footer.webp" alt="BAC STORY, منصة التميز في البكالوريا. © 2026. Study documents remain the property of their authors." width="100%"></a>

<div align="center">
<sub><a href="#"><img src=".github/assets/icons/arrow-up.svg" width="14" height="14" align="absmiddle" alt=""> Back to top</a></sub>
</div>
