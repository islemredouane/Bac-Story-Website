/**
 * shared.js — Runs on every page of Bac Story Website
 * Handles: component injection, loader, navbar, mobile menu, dropdowns, section nav
 */

// ─── PAGE LOADER ─────────────────────────────────────────────────────────────
// Every page draws the loader itself, with a tiny inline <script> right after <body>, so it is on
// screen as soon as style.css arrives instead of after this file has downloaded (on a slow phone
// that was a blank white screen for seconds). That inline copy sets window.__bsLoaderAt.
// The code below is the fallback for a page without it: same markup, so keep the two in sync.
const _loaderShownAt = window.__bsLoaderAt || Date.now();
const _LOADER_MIN_MS = 1000; // visible for at least 1.0 s for animation
let _loaderDismissed = false;

(function injectLoader() {
    // The page's inline loader already drew it (or already removed it because this file came
    // too late, see its 6 s failsafe): never draw a second one over a page that is showing.
    if (!window.__bsLoaderAt && !document.getElementById('page-loader')) try {
        const loader = document.createElement('div');
        loader.id = 'page-loader';
        loader.className = 'page-loader';
        // HTML matches the CSS classes in style.css exactly
        loader.innerHTML = `
            <div class="loader-orb"></div>
            <div class="loader-orb loader-orb--2"></div>
            <div class="loader-content">
                <div class="loader-letters">
                    <span class="ll">B</span>
                    <span class="ll">A</span>
                    <span class="ll">C</span>
                    <span class="loader-gap"></span>
                    <span class="ll">S</span>
                    <span class="ll">T</span>
                    <span class="ll">O</span>
                    <span class="ll">R</span>
                    <span class="ll">Y</span>
                </div>
                <div class="loader-divider"><span></span></div>
                <div class="loader-tagline">منصة التميز في البكالوريا</div>
                <div class="loader-bar">
                    <div class="loader-bar-fill"></div>
                    <div class="loader-bar-glow"></div>
                </div>
            </div>`;
        (document.body || document.documentElement).prepend(loader);
    } catch (e) {
        console.warn('Loader inject error', e);
    }
    // The loader now covers the screen, so the page behind it can be painted right away
    // (style.css keeps the body hidden until this class exists). The visitor still sees the
    // loader first; the page just no longer waits for the whole boot sequence to start painting.
    document.documentElement.classList.add('loader-up');
})();

// Safety Watchdog: the loader normally leaves when the page has finished booting (bootPage ->
// hideLoader). If boot is very slow or stuck, it still never blocks the screen for more than 6 s.
// (It used to be 2.5 s, which on slow connections removed the loader while the navbar, footer and
// the sections injected by JS were not there yet, so visitors saw a half-built page.)
setTimeout(function () {
    // <main> (one page) is hidden until boot finishes: show it instead of leaving a blank page
    try { const m = document.querySelector('main'); if (m) m.classList.add('fade-in'); } catch (e) {}
    hideLoader();
}, 6000);

// ─── COMPONENT INJECTOR ───────────────────────────────────────────────────────
// Component URLs (?v= is set by scripts/stamp-versions.py). They are requested as soon as this
// script runs, in parallel, so the navbar/footer/search are usually ready by DOMContentLoaded.
const _NAVBAR_URL = '/components/navbar?v=9f97ad271d';
const _FOOTER_URL = '/components/footer?v=a580a5152f';
const _SEARCH_URL = '/components/search?v=ce552ee685';
const _componentFetches = {};

// Resolves to the component's HTML text. The body is read right away (inside this chain) so the
// 2.2 s guard only covers the network wait and can never cut a download that already arrived
// while the page was still parsing. Rejects on a network error, a timeout or a non-OK status.
function _fetchComponent(url) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 2200) : null;
    return fetch(url, controller ? { signal: controller.signal } : {})
        .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.text();
        })
        .finally(function () { if (timer) clearTimeout(timer); });
}

if (document.getElementById('navbar-placeholder')) {
    [_NAVBAR_URL, _FOOTER_URL, _SEARCH_URL].forEach(function (u) {
        try {
            const p = _fetchComponent(u);
            p.catch(function () {});               // errors are handled where the result is used
            _componentFetches[u] = p;
        } catch (e) {}
    });
}

async function injectComponent(selector, url) {
    let html = null;
    const early = _componentFetches[url];
    delete _componentFetches[url];
    try {
        html = await (early || _fetchComponent(url));
    } catch (e) {
        if (early) {
            // The early download failed (slow network): try once more now, like before.
            try { html = await _fetchComponent(url); } catch (e2) { e = e2; }
        }
        if (html === null) { console.warn(`Could not load component: ${url}`, e); return; }
    }
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
}

// ─── HIDE LOADER ─────────────────────────────────────────────────────────────
function hideLoader() {
    if (_loaderDismissed) return;
    const loader = document.getElementById('page-loader');
    if (!loader) {
        _loaderDismissed = true;
        return;
    }
    _loaderDismissed = true;
    const elapsed = Date.now() - _loaderShownAt;
    const delay   = Math.max(0, _LOADER_MIN_MS - elapsed);
    setTimeout(function () {
        loader.classList.add('loader-hiding');
        loader.style.pointerEvents = 'none';
        loader.addEventListener('transitionend', () => {
            if (loader.parentNode) loader.remove();
        }, { once: true });
        setTimeout(() => { if (loader.parentNode) loader.remove(); }, 600);
    }, delay);
}

// ─── GLOBAL CTA SECTION ──────────────────────────────────────────────────────
function injectGlobalCTA() {
    const ph = document.getElementById('global-cta-placeholder');
    if (!ph) return;

    ph.innerHTML = `
<section class="global-cta" id="global-cta">
    <!-- CTA Cards (rotating, 5 cards, colours alternate orange/blue by position; simulation, plans and top-rankers experiences are covered by the recommendation cards above) -->
    <div class="gcta-cards" id="gcta-cards">
        <!-- 1. Registration guide (official Ministry notice 21 Dec 2026: free candidates 4 Jan-2 Feb 2027 on dzds.dz, scholarized 15 Feb-7 Mar 2027) -->
        <a href="/news/bac-2027-registration" class="gcta-card gcta-card--registration">
            <div class="gcta-icon-circle"><i class="fas fa-file-pen"></i></div>
            <div class="gcta-text">
                <strong>تسجيلات بكالوريا 2027: الأحرار من 4 جانفي</strong>
                <span>أعلنت الوزارة الرزنامة: الأحرار من 4 جانفي إلى 2 فيفري عبر dzds.dz، والمتمدرسون من 15 فيفري إلى 7 مارس</span>
            </div>
            <div class="gcta-btn">دليل التسجيل <i class="fas fa-arrow-left"></i></div>
        </a>
        <!-- 2. Winter-break plan: first-term tests (6-10 Dec) are over, break runs 17 Dec - 3 Jan -->
        <a href="/plans/monthly/december" class="gcta-card gcta-card--december">
            <div class="gcta-icon-circle"><i class="fas fa-calendar-check"></i></div>
            <div class="gcta-text">
                <strong>خطة الاستدراك لشهر ديسمبر 2026</strong>
                <span>ما تراجعه من الفصل الأول وكيف تعالج نقائصك وتستغل العطلة، لجميع المواد والشعب</span>
            </div>
            <div class="gcta-btn">حمّل الخطة <i class="fas fa-arrow-left"></i></div>
        </a>
        <!-- 3. Oqba packs: first-term official tests with solutions are what the page really has -->
        <a href="/oqba/2027" class="gcta-card gcta-card--oqba">
            <div class="gcta-icon-circle"><i class="fas fa-briefcase"></i></div>
            <div class="gcta-text">
                <strong>باقات عقبة بن نافع 2027</strong>
                <span>اختبارات الفصل الأول الرسمية مع الحل، لتصحح بها أخطاءك وتراجع نقاط ضعفك</span>
            </div>
            <div class="gcta-btn">افتح الباقات <i class="fas fa-arrow-left"></i></div>
        </a>
        <!-- 4. Simulator: timed practice on official tests and trial bac topics, with model corrections -->
        <a href="/simulation" class="gcta-card gcta-card--simulation">
            <div class="gcta-icon-circle"><i class="fas fa-stopwatch"></i></div>
            <div class="gcta-text">
                <strong>محاكاة الاختبارات بمؤقت دقيق</strong>
                <span>حل مواضيع الاختبارات والبكالوريا التجريبية في ظروف حقيقية ثم قارن إجابتك بالتصحيح النموذجي</span>
            </div>
            <div class="gcta-btn">ابدأ المحاكاة <i class="fas fa-arrow-left"></i></div>
        </a>
        <!-- 5. Contribute: students can share their own summaries, lessons and tests (published under their name after review) -->
        <a href="/contribute" class="gcta-card gcta-card--contribute">
            <div class="gcta-icon-circle"><i class="fas fa-hand-holding-heart"></i></div>
            <div class="gcta-text">
                <strong>شارك مصادرك مع تلاميذ البكالوريا</strong>
                <span>عندك ملخصات أو دروس أو اختبارات؟ ارفع ملفك أو رابطك وتُنشر باسمك بعد المراجعة</span>
            </div>
            <div class="gcta-btn">شارك الآن <i class="fas fa-arrow-left"></i></div>
        </a>
    </div>
    <!-- Rotation navigation dots (count = 5 active cards) -->
    <div class="gcta-dots" id="gcta-dots">
        <span class="gcta-dot gcta-dot--active"></span>
        <span class="gcta-dot"></span>
        <span class="gcta-dot"></span>
        <span class="gcta-dot"></span>
        <span class="gcta-dot"></span>
    </div>
</section>`;

    // A page must not promote itself: drop the card (and one dot) of the page we are on.
    [[/^\/plans\/monthly\/december\/?$/, '.gcta-card--december'],
     [/^\/simulation(\/|$)/, '.gcta-card--simulation'],
     [/^\/contribute\/?$/, '.gcta-card--contribute']].forEach(function (r) {
        if (!r[0].test(location.pathname.replace(/\.html$/, ''))) return;
        const own = ph.querySelector(r[1]);
        const lastDot = ph.querySelector('#gcta-dots .gcta-dot:last-child');
        if (own) own.remove();
        if (lastDot) lastDot.remove();
    });

    // Same rule for the Oqba 2027 pages: drop the Oqba card (and one dot) on /oqba/2027 and below.
    if (/^\/oqba\/2027(\/|$)/.test(location.pathname.replace(/\.html$/, ''))) {
        const ownOqba = ph.querySelector('.gcta-card--oqba');
        const lastDotOqba = ph.querySelector('#gcta-dots .gcta-dot:last-child');
        if (ownOqba) ownOqba.remove();
        if (lastDotOqba) lastDotOqba.remove();
    }

    // ── Card rotation (viewport-aware + hover pause + dot navigation) ──
    const gcCards   = document.querySelectorAll('.gcta-card');
    const gcDots    = document.querySelectorAll('#gcta-dots .gcta-dot');
    const gcWrapper = document.getElementById('gcta-cards');
    const gcSection = document.getElementById('global-cta');
    let gcCurrent   = 0;
    let gcTimer     = null;
    let isPaused    = false;

    function gcSetHeight() {
        if (!gcCards.length || !gcCards[gcCurrent]) return;
        gcCards[gcCurrent].style.position = 'relative';
        gcWrapper.style.minHeight = gcCards[gcCurrent].offsetHeight + 'px';
        gcCards[gcCurrent].style.position = '';
    }

    function gcShow(idx) {
        gcCurrent = (idx + gcCards.length) % gcCards.length;
        gcCards.forEach(function(c, i) {
            if (i === gcCurrent) {
                c.classList.remove('gcta-hidden');
                c.classList.add('gcta-visible');
            } else {
                c.classList.remove('gcta-visible');
                c.classList.add('gcta-hidden');
            }
        });
        gcDots.forEach(function(d, i) {
            d.classList.toggle('gcta-dot--active', i === gcCurrent);
        });
        setTimeout(gcSetHeight, 20);
    }

    function gcRotate() {
        if (!isPaused) {
            gcShow(gcCurrent + 1);
        }
    }

    function startTimer() {
        if (gcTimer) clearInterval(gcTimer);
        gcTimer = setInterval(gcRotate, 4500);
    }

    function stopTimer() {
        if (gcTimer) {
            clearInterval(gcTimer);
            gcTimer = null;
        }
    }

    // Interactive dots
    gcDots.forEach(function(dot, idx) {
        dot.style.cursor = 'pointer';
        dot.addEventListener('click', function() {
            gcShow(idx);
            startTimer();
        });
    });

    // Pause on hover
    if (gcWrapper) {
        gcWrapper.addEventListener('mouseenter', function() { isPaused = true; });
        gcWrapper.addEventListener('mouseleave', function() { isPaused = false; });
    }

    // Always show dots
    var dotsEl = document.getElementById('gcta-dots');
    if (dotsEl) dotsEl.style.display = 'flex';

    gcShow(0);
    window.addEventListener('resize', gcSetHeight);

    // Viewport-aware: only rotate when CTA section is in view
    if (gcSection && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    startTimer();
                } else {
                    stopTimer();
                }
            });
        }, { threshold: 0.15 });
        obs.observe(gcSection);
    } else {
        startTimer();
    }
}

// ─── MOBILE MENU SETUP ───────────────────────────────────────────────────────
function setupMobileMenu() {
    // Highlight the bottom-bar tab for the current page
    try {
        const norm = (x) => (x || '/').replace(/\.html$/, '').replace(/\/+$/, '') || '/';
        const here = norm(location.pathname);
        document.querySelectorAll('.mobile-bottom-bar a.bottom-nav-item').forEach((a) => {
            const h = norm(a.getAttribute('href'));
            const on = h === '/' ? here === '/' : (here === h || here.indexOf(h + '/') === 0);
            a.classList.toggle('active', on);
            if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
        });
    } catch (e) {}
    const hamburger = document.getElementById('hamburger');
    const bottomMenuBtn = document.getElementById('bottomMenuBtn');
    const menuClose = document.getElementById('menuClose');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.querySelector('.nav-overlay');

    if (!navLinks) return;

    const toggleMenu = (show) => {
        navLinks.classList.toggle('active', show);
        if (hamburger) hamburger.classList.toggle('active', show);
        if (bottomMenuBtn) bottomMenuBtn.classList.toggle('active', show);
        if (navOverlay) navOverlay.classList.toggle('active', show);
        document.body.style.overflow = show ? 'hidden' : '';
    };

    if (hamburger) hamburger.addEventListener('click', () => toggleMenu(true));
    if (bottomMenuBtn) bottomMenuBtn.addEventListener('click', () => toggleMenu(true));
    if (menuClose) menuClose.addEventListener('click', () => toggleMenu(false));
    if (navOverlay) navOverlay.addEventListener('click', () => toggleMenu(false));

    // Close on link click
    navLinks.querySelectorAll('a:not(.dropdown-btn)').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // Mobile dropdowns
    navLinks.querySelectorAll('.dropdown').forEach(dropdown => {
        const btn = dropdown.querySelector('.dropdown-btn');
        if (!btn) return;
        btn.addEventListener('click', (e) => {
            // CSS mobile menu triggers at 1100px
            if (window.innerWidth <= 1100) {
                e.preventDefault();
                e.stopPropagation();
                const isOpen = dropdown.classList.contains('active');

                // Close all other dropdowns
                navLinks.querySelectorAll('.dropdown').forEach(d => {
                    if (d !== dropdown) d.classList.remove('active');
                });

                // Toggle this one
                if (!isOpen) {
                    dropdown.classList.add('active');
                } else {
                    dropdown.classList.remove('active');
                }
            }
        });
    });
}

// Run fn once the browser has drawn the next frame (layout already computed, so reading
// scroll/size values there costs nothing). Falls back to a plain timeout where rAF is missing.
function _afterNextPaint(fn) {
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => setTimeout(fn, 0));
    else setTimeout(fn, 16);
}

// ─── SCROLL HIDE/SHOW NAVBAR ─────────────────────────────────────────────────
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const navBrand = document.querySelector('.nav-brand');
    if (!navbar) return;

    // Read the start position right after the next frame is drawn: reading scrollY here, just after
    // the navbar/footer HTML was injected, forced a full-page layout in the middle of boot (~90 ms
    // on a slow phone). After the frame the layout is already done, so the read is free.
    let lastScrollY = 0;
    _afterNextPaint(() => { lastScrollY = window.scrollY; });
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 768) {
            navbar.classList.remove('hidden');
            navBrand && navBrand.classList.remove('fixed');
            return;
        }
        if (window.scrollY === 0) {
            navbar.classList.remove('hidden');
            navBrand && navBrand.classList.remove('fixed');
        } else if (window.scrollY > lastScrollY) {
            navbar.classList.add('hidden');
            navBrand && navBrand.classList.add('fixed');
        } else {
            navbar.classList.remove('hidden');
            navBrand && navBrand.classList.remove('fixed');
        }
        lastScrollY = window.scrollY;
    }, { passive: true });
}

// ─── SCROLL TO TOP BUTTON ────────────────────────────────────────────────────
function setupScrollToTop() {
    if (document.getElementById('scrollTopBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'scrollTopBtn';
    btn.className = 'scroll-top-btn';
    btn.setAttribute('data-tooltip', 'العودة للأعلى');
    btn.innerHTML = `
        <i class="fas fa-chevron-up"></i>
    `;
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(btn);

    function updateProgress() {
        const scrollTop = window.scrollY;

        if (scrollTop > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    }

    // Run once on load, after the next frame (same reason as in setupNavbarScroll)
    _afterNextPaint(updateProgress);

    window.addEventListener('scroll', updateProgress, { passive: true });
}

// ─── BAC 2026 GLOBAL SHARE BUTTON ───────────────────────────────────────────
function buildBac2026ShareBtn() {
    if (document.getElementById('bacShareBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'bacShareBtn';
    btn.className = 'uni-share-btn visible';
    btn.setAttribute('data-tooltip', 'مشاركة الصفحة');
    btn.innerHTML = '<i class="fas fa-share"></i>';
    btn.addEventListener('click', handleBac2026Share);
    document.body.appendChild(btn);
}

function handleBac2026Share() {
    const url = location.href;
    const title = document.title;
    if (navigator.share) {
        navigator.share({ title, url }).catch(() => {});
    } else {
        navigator.clipboard.writeText(url).then(() => showBac2026ShareToast('تم نسخ الرابط ✓')).catch(() => {});
    }
}

function showBac2026ShareToast(msg) {
    let t = document.getElementById('bacShareToast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'bacShareToast';
        t.className = 'uni-share-toast';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('visible');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('visible'), 2200);
}

// ─── WITHIN-PAGE SECTION NAVIGATION ─────────────────────────────────────────
// showSection is defined in script.js, but for pages that don't need it,
// this is a no-op fallback.
if (typeof window.showSection === 'undefined') {
    window.showSection = function (id) {
        document.querySelectorAll('.resource-content').forEach(s => s.classList.remove('active'));
        const el = document.getElementById(id);
        if (el) el.classList.add('active');

        // --- GOOGLE ANALYTICS VIRTUAL PAGEVIEW (FALLBACK) ---
        if (window.dataLayer) {
            window.dataLayer.push({
                event: 'page_view',
                page_path: window.location.pathname + (id ? '#' + id : ''),
                page_title: document.title + ' - ' + id
            });
        }
    };
}

// ─── POPUP MODAL SYSTEM (Experiences / Telegram announcement) ─────────────
const EXP_POPUP_KEY = 'bs_seen_study_advice_announce_2026_v15';
const EXP_POPUP_HIDE_MS = 24 * 60 * 60 * 1000; // 24 hours (86400000 ms)
const REG_POPUP_KEY = 'bs_seen_bac_registration_urgent_2026_12_21';
// Urgent notice: official BAC 2027 registration calendar (Ministry notice of 21 Dec 2026). Shown until the free-candidate window closes.
const REG_POPUP_END_MS = Date.UTC(2027, 1, 2, 23);

function mountAnnouncementModal(htmlContent, storageKey) {
    if (document.querySelector('.bac2026-overlay')) return;

    // Mark timestamp immediately upon presentation to prevent race conditions
    try {
        localStorage.setItem(storageKey, Date.now().toString());
    } catch (e) {}

    const overlay = document.createElement('div');
    overlay.className = 'bac2026-overlay';
    overlay.innerHTML = htmlContent;

    document.body.appendChild(overlay);

    // Prevent background scroll — set on <html> not <body> to avoid breaking position:fixed containing block
    document.documentElement.style.overflow = 'hidden';

    // Double RAF for smooth paint transition
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            overlay.classList.add('active');
        });
    });

    const dismissModal = () => {
        try { localStorage.setItem(storageKey, Date.now().toString()); } catch (e) {}
        overlay.classList.remove('active');
        document.documentElement.style.overflow = '';
        setTimeout(() => {
            if (overlay.parentNode) overlay.remove();
        }, 500);
        document.removeEventListener('keydown', handleEsc);
    };

    // Close buttons click events
    const closeBtn = overlay.querySelector('.announcement-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', dismissModal);

    overlay.querySelectorAll('.card-cta-web, .card-cta-telegram, .card-cta-ghost').forEach(btn => {
        btn.addEventListener('click', dismissModal);
    });

    // Close on click outside the card
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            dismissModal();
        }
    });

    // Close on ESC
    const handleEsc = (e) => {
        if (e.key === 'Escape') {
            dismissModal();
        }
    };
    document.addEventListener('keydown', handleEsc);
}

function showBac2026AnnouncementModal() {
    // 1. Singleton guard — prevent duplicate modals if invoked multiple times
    if (document.querySelector('.bac2026-overlay')) return;

    // 2. Blacklisted routes check
    if (location.pathname.replace(/\/$/, '').endsWith('/feedback')) return;

    // Urgent: BAC 2027 registration calendar, once every 24 hours until the free-candidate window closes.
    // Not shown on the registration page itself, which already says all of this.
    try {
        const onRegPage = location.pathname.replace(/\/$/, '').endsWith('/news/bac-2027-registration');
        if (!onRegPage && Date.now() < REG_POPUP_END_MS) {
            let showReg = true;
            const rawReg = localStorage.getItem(REG_POPUP_KEY);
            if (rawReg) {
                const lastReg = parseInt(rawReg, 10);
                if (!isNaN(lastReg) && (Date.now() - lastReg) < EXP_POPUP_HIDE_MS) showReg = false;
            }
            if (showReg) {
                const regHtml = `
                <div class="welcome-announcement-card modal-version" role="dialog" aria-modal="true" aria-label="عاجل: تسجيلات البكالوريا 2027">
                    <button class="announcement-modal-close" aria-label="إغلاق">&times;</button>
                    <div class="welcome-badge-pill" style="background: linear-gradient(135deg, #ef4444, #b91c1c); color: #fff; box-shadow: 0 4px 14px rgba(185,28,28,0.35); border: none;">
                        <i class="fas fa-bell"></i> عاجل
                    </div>
                    <h3>تسجيلات بكالوريا 2027 للأحرار<br>تنطلق يوم 4 جانفي</h3>
                    <p style="margin-bottom: 1.2rem; line-height: 1.7; color: rgba(255, 255, 255, 0.95);">أعلنت وزارة التربية الوطنية عن مواعيد انطلاق التسجيلات في البكالوريا للنظاميين والأحرار. <b>اكتشف الآن المواعيد وطريقة التسجيل قبل أن تفوتك.</b></p>
                    <div class="card-cta-group" style="display: flex; flex-direction: column; gap: 10px; width: 100%;">
                        <a href="/news/bac-2027-registration" class="card-cta-btn card-cta-web">
                            <i class="fas fa-file-pen" style="color:#1a3c8d;line-height:1;"></i><span>كل التفاصيل والخطوات</span>
                        </a>
                        <a href="/tools/free-candidate-fees" class="card-cta-btn card-cta-ghost">
                            <i class="fas fa-calculator" style="line-height:1;"></i><span>احسب حقوق التسجيل</span>
                        </a>
                    </div>
                </div>`;
                mountAnnouncementModal(regHtml, REG_POPUP_KEY);
                return;
            }
        }
    } catch (e) {}

    {
        // Experiences / Telegram announcement, once every 24 hours
        let shouldShowExp = false;
        try {
            const rawExp = localStorage.getItem(EXP_POPUP_KEY);
            if (!rawExp) {
                shouldShowExp = true;
            } else {
                const lastExp = parseInt(rawExp, 10);
                if (isNaN(lastExp) || (Date.now() - lastExp) >= EXP_POPUP_HIDE_MS) {
                    shouldShowExp = true;
                }
            }
        } catch (e) {
            shouldShowExp = false;
        }

        if (shouldShowExp) {
            const expHtml = `
                <div class="welcome-announcement-card modal-version">
                    <button class="announcement-modal-close" aria-label="إغلاق">&times;</button>
                    <div class="welcome-badge-pill" style="background: linear-gradient(135deg, #ff6b1a, #e8420e); color: #fff; box-shadow: 0 4px 14px rgba(232,66,14,0.35); border: none;">
                        <i class="fas fa-star"></i> جديد على قناتنا
                    </div>
                    <h3>استغلّ العطلة:<br>نصائح المتفوقين وخطة جاهزة</h3>
                    <p style="margin-bottom: 1.2rem; line-height: 1.65; color: rgba(255, 255, 255, 0.95);">يشارك متفوقون على قناتنا في التلغرام نصائحهم لمعالجة نقائص الفصل الأول واستغلال العطلة، وكيف تنظّم وقتك. وشاركنا أيضاً خطة لاستغلال العطلة والتقدّم في المراجعة. استفد من النصائح وكن على تواصل مع المتفوقين عبر التلغرام.</p>
                    <div class="card-cta-group" style="display: flex; flex-direction: column; gap: 10px; width: 100%;">
                        <a href="https://t.me/islembacdz/4862" target="_blank" rel="noopener noreferrer" class="card-cta-btn card-cta-telegram" style="display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 8px !important; width: 100% !important; font-size: 1.05rem !important; font-weight: 800 !important; padding: 13px 24px !important; background-color: #2AABEE !important; background: #2AABEE !important; color: #ffffff !important; border: none !important; border-radius: 999px !important; box-shadow: 0 6px 20px rgba(42, 171, 238, 0.4) !important; text-decoration: none !important; cursor: pointer !important; box-sizing: border-box !important; transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease !important;" onmouseenter="this.style.setProperty('transform', 'translateY(-3px)', 'important'); this.style.setProperty('box-shadow', '0 12px 24px rgba(42,171,238,0.55)', 'important'); this.style.setProperty('background', '#1a9adc', 'important'); this.style.setProperty('background-color', '#1a9adc', 'important');" onmouseleave="this.style.setProperty('transform', 'translateY(0)', 'important'); this.style.setProperty('box-shadow', '0 6px 20px rgba(42,171,238,0.4)', 'important'); this.style.setProperty('background', '#2AABEE', 'important'); this.style.setProperty('background-color', '#2AABEE', 'important');">
                            <i class="fab fa-telegram-plane" style="display:inline-flex !important;align-items:center !important;justify-content:center !important;line-height:1 !important;"></i><span style="color: #ffffff !important; font-weight: 800 !important; line-height: 1.4 !important;">انضم لقناة التلغرام</span>
                        </a>
                        <a href="/plans/monthly/december" class="card-cta-btn card-cta-plan" style="display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 8px !important; width: 100% !important; font-size: 1.05rem !important; font-weight: 800 !important; padding: 13px 24px !important; background-color: #ffffff !important; background: #ffffff !important; color: #1a3c8d !important; border: 2px solid #ffffff !important; border-radius: 999px !important; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18) !important; text-decoration: none !important; cursor: pointer !important; box-sizing: border-box !important; transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease !important;" onmouseenter="this.style.setProperty('transform', 'translateY(-3px)', 'important'); this.style.setProperty('box-shadow', '0 12px 24px rgba(0,0,0,0.25)', 'important'); this.style.setProperty('background', '#f8fafc', 'important'); this.style.setProperty('background-color', '#f8fafc', 'important');" onmouseleave="this.style.setProperty('transform', 'translateY(0)', 'important'); this.style.setProperty('box-shadow', '0 6px 20px rgba(0,0,0,0.18)', 'important'); this.style.setProperty('background', '#ffffff', 'important'); this.style.setProperty('background-color', '#ffffff', 'important');">
                            <i class="fas fa-clipboard-list" style="color: #ff6b35 !important; font-size: 1.1rem !important; display:inline-flex !important;align-items:center !important;justify-content:center !important;line-height:1 !important;"></i><span style="color: #1a3c8d !important; font-weight: 800 !important; line-height: 1.4 !important;">خطة الإستدراك لشهر ديسمبر</span>
                        </a>
                        <a href="/experiences" class="card-cta-link" style="align-self: center; color: rgba(255,255,255,0.92) !important; font-size: 0.95rem !important; font-weight: 700 !important; text-decoration: underline !important; text-underline-offset: 4px; padding: 4px 8px;">تصفّح تجارب المتفوقين</a>
                    </div>
                </div>
            `;
            mountAnnouncementModal(expHtml, EXP_POPUP_KEY);
        }
    }
}

// ─── HASH-BASED NAVIGATION ON LOAD ───────────────────────────────────────────
function handleHashNav() {
    const hash = location.hash.slice(1);
    if (hash) {
        const el = document.getElementById(hash);
        if (el && el.classList.contains('resource-content')) {
            window.showSection(hash, false);
        }
    }
}

// ─── PAGE BOOT ───────────────────────────────────────────────────────────────
// ─── SEARCH FUNCTIONALITY ─────────────────────────────────────────────────────
function setupSearch() {
    const searchOverlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const clearSearch = document.getElementById('clearSearch');
    const closeSearch = document.getElementById('closeSearch');
    const searchBtnMobile = document.getElementById('searchBtnMobile');
    const searchBtnDesktop = document.getElementById('searchBtnDesktop');

    if (!searchOverlay || !searchInput) return;

    // ── RECENT SEARCHES ───────────────────────────────────────────────────────
    const RECENT_KEY = 'bs_recent_searches';
    const MAX_RECENT = 5;
    function getRecent() { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; } }
    function saveRecent(q) {
        if (!q || q.length < 2) return;
        let r = getRecent();
        r = [q, ...r.filter(x => x !== q)].slice(0, MAX_RECENT);
        try { localStorage.setItem(RECENT_KEY, JSON.stringify(r)); } catch {}
    }
    function renderRecent() {
        const sec = document.getElementById('searchRecentSection');
        const list = document.getElementById('recentSearchesList');
        if (!sec || !list) return;
        const r = getRecent();
        if (!r.length) { sec.style.display = 'none'; return; }
        list.innerHTML = r.map(q => '<button class="recent-search-item" data-q="' + q.replace(/"/g, '&quot;') + '"><i class="fas fa-history"></i><span>' + q + '</span></button>').join('');
        list.querySelectorAll('.recent-search-item').forEach(btn => {
            btn.addEventListener('click', () => {
                searchInput.value = btn.dataset.q;
                searchInput.dispatchEvent(new Event('input'));
                searchInput.focus();
            });
        });
        sec.style.display = 'block';
    }
    function hideRecent() { const s = document.getElementById('searchRecentSection'); if (s) s.style.display = 'none'; }

    // ── KEYBOARD NAVIGATION ───────────────────────────────────────────────────
    let focusIdx = -1;
    function setFocus(idx) {
        const items = searchResults.querySelectorAll('.search-result-item');
        focusIdx = Math.max(-1, Math.min(idx, items.length - 1));
        items.forEach((el, i) => el.classList.toggle('is-focused', i === focusIdx));
        if (focusIdx >= 0 && items[focusIdx]) items[focusIdx].scrollIntoView({ block: 'nearest' });
    }

    // Stream-aware ranking: a visitor browsing one stream (/resources/math/..., /bac-2026/sci/...) sees that
    // stream's results first for generic searches like "ملخص" or "تمارين". Other streams still show, just lower.
    const STREAM_KEY = { sci: 'sci', math: 'math', matheleme: 'math', tech: 'tech', ge: 'ge', lp: 'lp', le: 'le' };
    const streamKeyOf = (path) => {
        const m = (path || '').match(/^\/(?:resources|bac-2026)\/(?:books\/)?(sci|math|matheleme|tech|ge|lp|le)(?:\/|$)/);
        return m ? STREAM_KEY[m[1]] : '';
    };
    const currentStreamKey = streamKeyOf(location.pathname);

    // ── SENIOR-GRADE NORMALIZATION & ARABIC STEMMING ENGINE ────────────────────
    const normalizeSearch = (text) => {
        if (!text) return '';
        return text.toString()
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // remove Latin diacritics
            .replace(/[\u064B-\u065F\u0670\u0640]/g, '')   // remove Arabic tashkeel & tatweel
            .replace(/[أإآٱ]/g, 'ا')
            .replace(/ة/g, 'ه')
            .replace(/[ىئ]/g, 'ي')
            .replace(/ؤ/g, 'و')
            .replace(/[^\w\s\u0600-\u06FF]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    };

    // Senior Arabic NLP Lemmatization & Morphological Dictionary
    const ARABIC_SYNONYMS_AND_PLURALS = {
        'تجربه': ['تجارب', 'تجريبيه', 'تجريب', 'ممارسه', 'قصه'],
        'تجارب': ['تجربه', 'تجريبيه', 'قصص', 'خبرات', 'نصائح'],
        'متفوق': ['متفوقين', 'متفوقه', 'متفوقات', 'اوائل', 'تفوق', 'ناجح', 'امتياز'],
        'متفوقين': ['متفوق', 'متفوقه', 'متفوقات', 'اوائل', 'تفوق', 'ناجحين', 'امتياز'],
        'متفوقه': ['متفوق', 'متفوقين', 'متفوقات', 'اوائل', 'تفوق'],
        'اوائل': ['اول', 'اولي', 'متفوقين', 'متفوق', 'مرتبه'],
        'رياضيات': ['رياضي', 'رياضيه', 'رياضه', 'ماط', 'math'],
        'رياضي': ['رياضيات', 'رياضيه', 'تقني', 'math'],
        'مواضيع': ['موضوع', 'امتحانات', 'اختبارات', 'حوليات'],
        'موضوع': ['مواضيع', 'امتحان', 'اختبار', 'حوليه'],
        'حلول': ['حل', 'تصحيح', 'تصحيحات', 'اجابه', 'اجوبه'],
        'تصحيح': ['تصحيحات', 'حلول', 'حل', 'نموذجي'],
        'تصحيحات': ['تصحيح', 'حلول', 'حل'],
        'ملخصات': ['ملخص', 'دروس', 'مراجع'],
        'ملخص': ['ملخصات', 'درس', 'مذكره'],
        'تخصصات': ['تخصص', 'شعب', 'شعبات', 'فروع'],
        'تخصص': ['تخصصات', 'فرع', 'شعب'],
        'شعب': ['شعبه', 'شعبات', 'تخصصات'],
        'شعبه': ['شعب', 'شعبات', 'تخصص'],
        'نظامي': ['نظاميون', 'نظاميين', 'متمدرس', 'تلميذ', 'تلميذه'],
        'نظاميه': ['نظامي', 'نظاميون', 'نظاميين', 'تلميذه'],
        'نظاميين': ['نظامي', 'متمدرسين', 'تلاميذ'],
        'نظاميون': ['نظامي', 'متمدرسين'],
        'حر': ['احرار', 'اعاده', 'طالب حر', 'طالبه حره'],
        'حره': ['حر', 'احرار', 'طالبه حره', 'اعاده'],
        'احرار': ['حر', 'طالب حر', 'اعاده', 'حره'],
        'امتحانات': ['امتحان', 'مواضيع', 'اختبارات', 'بكالوريات'],
        'امتحان': ['امتحانات', 'موضوع', 'اختبار', 'بكالوريا'],
        'مراجعات': ['مراجعه', 'تحضير', 'خطه'],
        'مراجعه': ['مراجعات', 'تحضير', 'تحدي'],
        'تمارين': ['تمرين', 'سلاسل', 'مسائل', 'انشطه'],
        'تمرين': ['تمارين', 'سلسله', 'مساله'],
        'فيديوهات': ['فيديو', 'يوتيوب', 'قناه', 'شروحات'],
        'فيديو': ['فيديوهات', 'شرح', 'يوتيوب'],
        'دروس': ['درس', 'محاضرات', 'شروحات'],
        'درس': ['دروس', 'شرح'],
        'اساتذه': ['استاذ', 'معلم', 'مؤطر'],
        'استاذ': ['اساتذه', 'معلم'],
        'سلاسل': ['سلسله', 'تمارين', 'حقائب'],
        'سلسله': ['سلاسل', 'تمارين'],
        'حوليات': ['حوليه', 'ارشيف', 'مواضيع', 'سوابق'],
        'حوليه': ['حوليات', 'مواضيع', 'ارشيف'],
        'كتب': ['كتاب', 'مراجع', 'كتيب'],
        'كتاب': ['كتب', 'مرجع'],
        'درايفات': ['درايف', 'drive', 'ملفات'],
        'درايف': ['درايفات', 'drive', 'ملف']
    };

    const ARABIC_STOP_WORDS = new Set([
        'في', 'من', 'عن', 'على', 'علي', 'الى', 'الي', 'مع', 'حتى', 'او', 'و', 'ثم', 'ف', 'ب', 'ل', 'ك',
        'هو', 'هي', 'هم', 'هن', 'هذا', 'هذه', 'هؤلاء', 'ذلك', 'تلك', 'التي', 'الذي', 'الذين', 'اللواتي',
        'كل', 'جميع', 'بعض', 'غير', 'سوى', 'عند', 'نحو', 'بين', 'خلال', 'ضد', 'اما', 'ان', 'انما', 'لكن'
    ]);

    // "PDF" as students type it ("بدياف", "بي دي اف", "pdf"...). Nearly every book/subject page is a PDF,
    // so the word carries no topical meaning: it is dropped from the query (not expanded as a synonym),
    // otherwise "بدياف كتاب ..." would never get the all-words-matched bonus. Matched on the normalized
    // query (ي/ى unified, ة->ه). A query made only of this word is left as typed.
    const PDF_NOISE_RE = /(^|\s)(pdf|بدياف|بيدياف|بديف|بي ?دي ?اف|بي ?دي ?ايف)(?=\s|$)/g;
    const stripPdfNoise = (q) => {
        const cleaned = q.replace(PDF_NOISE_RE, ' ').replace(/\s+/g, ' ').trim();
        return cleaned || q;
    };

    // Arabic prefix/suffix stem generator for matching flexibility
    const getWordStems = (word) => {
        const stems = new Set([word]);
        if (word.startsWith('ال') && word.length > 3) {
            stems.add(word.slice(2));
        }
        for (const w of Array.from(stems)) {
            if (w.length > 3) {
                if (w.endsWith('ات')) stems.add(w.slice(0, -2));
                if (w.endsWith('ون')) stems.add(w.slice(0, -2));
                if (w.endsWith('ين')) stems.add(w.slice(0, -2));
                if (w.endsWith('ان')) stems.add(w.slice(0, -2));
                if (w.endsWith('يه')) stems.add(w.slice(0, -2));
                if (w.endsWith('ية')) stems.add(w.slice(0, -2));
                if (w.endsWith('ه'))  stems.add(w.slice(0, -1));
                if (w.endsWith('ة'))  stems.add(w.slice(0, -1));
            }
            if (ARABIC_SYNONYMS_AND_PLURALS[w]) {
                ARABIC_SYNONYMS_AND_PLURALS[w].forEach(s => stems.add(s));
            }
        }
        return Array.from(stems);
    };

    // Levenshtein distance for fuzzy matching
    const editDistance = (a, b) => {
        if (a.length === 0) return b.length;
        if (b.length === 0) return a.length;
        const matrix = [];
        for (let i = 0; i <= b.length; i++) matrix[i] = [i];
        for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                if (b.charAt(i - 1) === a.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        return matrix[b.length][a.length];
    };

    // Highlight matches in rendering
    const highlightMatches = (text, tokens) => {
        if (!text || !tokens || !tokens.length) return text;
        const stems = tokens.flatMap(t => getWordStems(t)).filter(t => t && t.length >= 2);
        if (!stems.length) return text;
        const escaped = stems.map(s => s.replace(/[.*+?^$${}()|[\]\\]/g, '\\$&'));
        try {
            const regex = new RegExp('(' + escaped.join('|') + ')', 'gi');
            return text.replace(regex, '<mark class="search-highlight">$1</mark>');
        } catch (e) {
            return text;
        }
    };

    // ── SEARCH DATA (lazy-loaded) ─────────────────────────────────────────────
    // The search index lives in /search-index.json (~1.6 MB). It is downloaded
    // only when a visitor opens or hovers the search button, so ordinary page
    // loads stay light. After editing /search-index.json, run scripts/stamp-versions.py
    // so the ?v= below changes and browsers fetch the new copy.
    const SEARCH_INDEX_URL = '/search-index.json?v=b8308eea1d';
    let navSearchData = null;
    let searchIndexPromise = null;
    const loadSearchIndex = () => {
        if (navSearchData) return Promise.resolve(navSearchData);
        if (!searchIndexPromise) {
            searchIndexPromise = fetch(SEARCH_INDEX_URL)
                .then(res => {
                    if (!res.ok) throw new Error('Search index HTTP ' + res.status);
                    return res.json();
                })
                .then(data => {
                    if (!Array.isArray(data)) throw new Error('Search index is not an array');
                    navSearchData = data;
                    return data;
                })
                .catch(err => {
                    searchIndexPromise = null; // allow a retry on the next attempt
                    console.warn('Search index failed to load', err);
                    throw err;
                });
        }
        return searchIndexPromise;
    };
    const warmSearchIndex = () => { loadSearchIndex().catch(() => {}); };

    const PLACEHOLDER = '<div class="search-placeholder"><i class="fas fa-keyboard"></i><p>ابدأ الكتابة للبحث في المنصة</p></div>';
    const NORESULT   = '<div class="search-placeholder"><i class="fas fa-search"></i><p>لا توجد نتائج — جرّب كلمة أخرى</p></div>';
    const LOADING    = '<div class="search-placeholder"><i class="fas fa-spinner fa-spin"></i><p>جارٍ تحميل البحث…</p></div>';
    const LOADERROR  = '<div class="search-placeholder"><i class="fas fa-wifi"></i><p>تعذّر تحميل البحث — تحقّق من الاتصال وحاول مجددًا</p></div>';

    // ── OPEN / CLOSE ──────────────────────────────────────────────────────────
    const toggleSearch = (show) => {
        searchOverlay.classList.toggle('active', show);
        document.body.classList.toggle('search-active', show);
        document.body.style.overflow = show ? 'hidden' : '';
        focusIdx = -1;
        if (show) {
            warmSearchIndex();
            setTimeout(() => searchInput.focus(), 300);
            if (!searchInput.value.trim()) renderRecent();
        } else {
            // reset after the fade-out so the panel does not change while it is closing
            setTimeout(() => {
                if (searchOverlay.classList.contains('active')) return;
                searchInput.value = '';
                searchResults.innerHTML = PLACEHOLDER;
                clearSearch.classList.remove('visible');
                hideRecent();
            }, 320);
        }
    };

    // Global keyboard shortcut Ctrl+K / ⌘K
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            toggleSearch(!searchOverlay.classList.contains('active'));
        }
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            toggleSearch(false);
        }
    });

    // Arrow-key navigation inside the input
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setFocus(focusIdx + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setFocus(focusIdx - 1); }
        else if (e.key === 'Enter') {
            const items = searchResults.querySelectorAll('.search-result-item');
            if (focusIdx >= 0 && items[focusIdx]) { e.preventDefault(); items[focusIdx].click(); }
        }
    });

    // Start downloading the index as soon as the visitor shows intent to search
    [searchBtnMobile, searchBtnDesktop].forEach(btn => {
        if (!btn) return;
        btn.addEventListener('pointerenter', warmSearchIndex, { once: true, passive: true });
        btn.addEventListener('touchstart',   warmSearchIndex, { once: true, passive: true });
    });

    if (searchBtnMobile)  searchBtnMobile.addEventListener('click',  () => toggleSearch(true));
    if (searchBtnDesktop) searchBtnDesktop.addEventListener('click', () => toggleSearch(true));
    if (closeSearch)      closeSearch.addEventListener('click',      () => toggleSearch(false));
    if (searchOverlay)    searchOverlay.addEventListener('click',    (e) => { if (e.target === searchOverlay) toggleSearch(false); });

    // ── SEARCH HANDLER WITH ADVANCED RELEVANCE SCORING ────────────────────────
    let debounceTimer = null;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const queryRaw = e.target.value.trim();
        clearSearch.classList.toggle('visible', queryRaw.length > 0);
        focusIdx = -1;

        if (!queryRaw) {
            searchResults.innerHTML = PLACEHOLDER;
            renderRecent();
            return;
        }
        hideRecent();
        if (queryRaw.length < 2) { searchResults.innerHTML = PLACEHOLDER; return; }

        debounceTimer = setTimeout(() => {
            // Index not downloaded yet: show a loader, then re-run this search
            if (!navSearchData) {
                searchResults.innerHTML = LOADING;
                loadSearchIndex()
                    .then(() => {
                        if (searchInput.value.trim()) searchInput.dispatchEvent(new Event('input'));
                    })
                    .catch(() => {
                        if (searchInput.value.trim() === queryRaw) searchResults.innerHTML = LOADERROR;
                    });
                return;
            }

            const query = stripPdfNoise(normalizeSearch(queryRaw));
            const queryWords = query.split(/\s+/).filter(w => w.length >= 1);

            const scored = navSearchData.map(item => {
                const normTitle   = normalizeSearch(item.title);
                const normDesc    = normalizeSearch(item.desc);
                const normKws     = (item.keywords || []).map(k => normalizeSearch(k));
                const normSp      = item.specialty ? normalizeSearch(item.specialty) : '';

                let totalScore = 0;
                let matchedWordsCount = 0;

                // Exact full query boost
                if (normTitle === query)                   totalScore += 250;
                else if (normTitle.startsWith(query))       totalScore += 160;
                else if (normTitle.includes(query))         totalScore += 110;
                else if (normDesc.includes(query))          totalScore += 45;

                for (const word of queryWords) {
                    let bestTokenScore = 0;
                    const stems = getWordStems(word);

                    for (const stem of stems) {
                        // Title matches
                        if (normTitle === stem) {
                            bestTokenScore = Math.max(bestTokenScore, 100);
                        } else if (normTitle.startsWith(stem) || normTitle.includes(' ' + stem)) {
                            bestTokenScore = Math.max(bestTokenScore, 75);
                        } else if (normTitle.includes(stem)) {
                            bestTokenScore = Math.max(bestTokenScore, 45);
                        }

                        // Specialty matches
                        if (normSp) {
                            if (normSp === stem || normSp.startsWith(stem)) {
                                bestTokenScore = Math.max(bestTokenScore, 65);
                            } else if (normSp.includes(stem)) {
                                bestTokenScore = Math.max(bestTokenScore, 35);
                            }
                        }

                        // Keywords matches
                        for (const kw of normKws) {
                            if (!kw) continue;
                            if (kw === stem) {
                                bestTokenScore = Math.max(bestTokenScore, 55);
                            } else if (kw.startsWith(stem) || kw.includes(' ' + stem)) {
                                bestTokenScore = Math.max(bestTokenScore, 40);
                            } else if (kw.includes(stem)) {
                                bestTokenScore = Math.max(bestTokenScore, 25);
                            }
                        }

                        // Description matches
                        if (normDesc.includes(stem)) {
                            bestTokenScore = Math.max(bestTokenScore, 18);
                        }

                        // Fuzzy tolerance for words >= 4 letters if no exact hit
                        if (bestTokenScore === 0 && stem.length >= 4) {
                            const titleWords = normTitle.split(/\s+/);
                            for (const tw of titleWords) {
                                if (Math.abs(tw.length - stem.length) <= 1 && editDistance(tw, stem) === 1) {
                                    bestTokenScore = Math.max(bestTokenScore, 30);
                                    break;
                                }
                            }
                        }
                    }

                    if (bestTokenScore > 0) {
                        matchedWordsCount++;
                        totalScore += bestTokenScore;
                    }
                }

                // If no tokens matched at all
                if (matchedWordsCount === 0) return { item, score: 0, matched: false };

                // Conjunction bonus: matching all user words gives a significant multiplier
                if (matchedWordsCount === queryWords.length) {
                    totalScore *= 1.8;
                } else {
                    totalScore *= (matchedWordsCount / queryWords.length) * 0.6;
                }

                if (currentStreamKey && streamKeyOf(item.url) === currentStreamKey) totalScore *= 1.3;

                return { item, score: Math.round(totalScore), matched: totalScore > 0 };
            })
                .filter(x => x.matched && x.score > 0)
                .sort((a, b) => b.score - a.score);

            const topItems = scored.slice(0, 10).map(x => x.item);

            if (!topItems.length) {
                searchResults.innerHTML = NORESULT;
                return;
            }

            searchResults.innerHTML = '';
            topItems.forEach(item => {
                const a = document.createElement('a');
                a.href = item.url;
                a.className = 'search-result-item';
                const highlightedTitle = highlightMatches(item.title, queryWords);
                const highlightedDesc  = highlightMatches(item.desc, queryWords);
                a.innerHTML = '<i class="' + item.icon + '"></i><div class="result-info"><h4>' + highlightedTitle + (item.specialty ? '<span class="result-specialty-badge">' + item.specialty + '</span>' : '') + '</h4><p>' + highlightedDesc + '</p></div>';
                a.addEventListener('click', () => { saveRecent(queryRaw); toggleSearch(false); });
                searchResults.appendChild(a);
            });
        }, 40);
    });

    clearSearch.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.focus();
        clearSearch.classList.remove('visible');
        focusIdx = -1;
        searchResults.innerHTML = PLACEHOLDER;
        renderRecent();
    });
}

// ─── AD STRIP INJECTION ──────────────────────────────────────────────────────
function _setNavbarHeightVar() {
    const nav = document.querySelector('.navbar');
    if (nav) document.documentElement.style.setProperty('--navbar-height', nav.offsetHeight + 'px');
}

function injectAdStrip() {
    // style.css reserves the strip's room from the first paint (so the page doesn't jump down
    // when the strip arrives); give it back when no strip is shown.
    const noStrip = () => document.documentElement.classList.add('ad-strip-off');
    if (typeof window.BAC_ADS === 'undefined') return noStrip();
    if (BAC_ADS.isStripDismissed()) return noStrip();

    const ads = BAC_ADS.getActiveStripAds();
    if (!ads.length) return noStrip();

    requestAnimationFrame(_setNavbarHeightVar);
    document.fonts.ready.then(_setNavbarHeightVar);
    window.addEventListener('load', _setNavbarHeightVar);
    window.addEventListener('resize', _setNavbarHeightVar);

    const AD_H = 52;
    let currentIdx = 0;

    function buildContentHTML(ad) {
        return `
            <span class="ad-strip-emoji">${ad.emoji || '📢'}</span>
            <span class="ad-strip-text">
                <span class="ad-strip-headline">${ad.headline}</span>
                ${ad.subline ? `<span class="ad-strip-subline">${ad.subline}</span>` : ''}
            </span>
            ${ad.badge ? `<span class="ad-strip-badge">${ad.badge}</span>` : ''}`;
    }

    const strip = document.createElement('div');
    strip.className = 'ad-strip is-hidden';
    strip.innerHTML = `
        <div class="ad-strip-inner">
            <div class="ad-strip-content">${buildContentHTML(ads[0])}</div>
            <div class="ad-strip-actions">
                <a href="${ads[0].ctaHref}" data-ad-id="${ads[0].id || ''}" target="${ads[0].ctaTarget || '_self'}" class="ad-strip-cta">
                    ${ads[0].ctaText}
                </a>
                <button class="ad-strip-dismiss" aria-label="إغلاق الإعلان">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>`;
    document.body.appendChild(strip);

    // Adjust body padding-top
    document.documentElement.style.setProperty('--ad-strip-height', AD_H + 'px');
    document.body.style.paddingTop = (75 + AD_H) + 'px';

    // Animate in
    requestAnimationFrame(() => requestAnimationFrame(() => strip.classList.remove('is-hidden')));

    // Dismiss
    strip.querySelector('.ad-strip-dismiss').addEventListener('click', () => {
        BAC_ADS.dismissStrip();
        strip.classList.add('is-hidden');
        const cleanup = () => {
            if (strip.parentNode) strip.remove();
            document.documentElement.style.setProperty('--ad-strip-height', '0px');
            document.body.style.paddingTop = '75px';
        };
        strip.addEventListener('transitionend', cleanup, { once: true });
        setTimeout(cleanup, 500);
    });

    // Auto-rotation (only if multiple active ads)
    if (ads.length > 1) {
        setInterval(() => {
            currentIdx = (currentIdx + 1) % ads.length;
            const ad = ads[currentIdx];
            const contentEl = strip.querySelector('.ad-strip-content');
            const ctaEl = strip.querySelector('.ad-strip-cta');
            contentEl.classList.add('rotating-out');
            contentEl.addEventListener('animationend', () => {
                contentEl.innerHTML = buildContentHTML(ad);
                ctaEl.href = ad.ctaHref;
                ctaEl.setAttribute('data-ad-id', ad.id || '');
                ctaEl.textContent = ad.ctaText;
                contentEl.classList.remove('rotating-out');
                contentEl.classList.add('rotating-in');
                contentEl.addEventListener('animationend', () => {
                    contentEl.classList.remove('rotating-in');
                }, { once: true });
            }, { once: true });
        }, 6000);
    }
}

// ─── INLINE AD CARD INJECTION ────────────────────────────────────────────────
function injectAdCards() {
    if (typeof window.BAC_ADS === 'undefined') return;

    const cards = BAC_ADS.getActiveRotatingCards ? BAC_ADS.getActiveRotatingCards() : [          { title: 'ESESM - الصم والبكم', desc: 'المدرسة العليا لأساتذة الصم والبكم', url: '/university/speciality/esesm', icon: 'fas fa-hands-helping', specialty: 'المدارس العليا للأساتذة', keywords: ['ESESM', 'esesm', 'صم', 'بكم', 'أساتذة', 'تربية'] },
];
    if (!cards.length) return;

    const placeholders = document.querySelectorAll('.ad-card-inject');
    if (!placeholders.length) return;

    let currentIdx = 0;

    // Rich layout: advertiser background photo + HTML text overlay (layout: 'rich-bg')
    function buildRichCardHTML(card) {
        const chipsHTML = (card.chips || []).map(function (c) {
            return `<span class="adx-chip"><i class="${c.icon || 'fas fa-check'}"></i> ${c.text}</span>`;
        }).join('');
        const dealHTML = card.dealAmount ? `
                <div class="adx-deal">
                    <div class="adx-deal-inline">
                        <span class="adx-deal-top">${card.dealLabel || ''}</span>
                        <span class="adx-deal-num">${card.dealAmount}<small>${card.dealUnit || ''}</small></span>
                    </div>
                    ${card.dealCode ? `<span class="adx-code">${card.dealCode}</span>` : ''}
                </div>` : '';
        return `
            <div class="ad-card-wrap">
                <div class="adx-hybrid">
                    <div class="adx-hybrid-bg" style="--bg:url('${card.bgImage}')"></div>
                    <div class="adx-hybrid-scrim"></div>
                    <span class="adx-sponsor">${card.sponsorLabel || 'إعلان مموّل'}</span>
                    <div class="adx-hybrid-inner">
                        <div class="adx-info">
                            <div class="adx-head-row">
                                ${card.logoUrl ? `
                                <div class="adx-logo">
                                    <img src="${card.logoUrl}" alt="${card.name}">
                                </div>` : ''}
                                <div class="adx-hybrid-body">
                                    <p class="adx-name">${card.name}</p>
                                    ${card.subline ? `<p class="adx-sub">${card.subline}</p>` : ''}
                                </div>
                            </div>
                            ${chipsHTML ? `<div class="adx-chips">${chipsHTML}</div>` : ''}
                        </div>
                        ${dealHTML}
                        <div class="adx-actions">
                            <a class="adx-cta" href="${card.ctaHref}" data-ad-id="${card.id || ''}" target="${card.ctaTarget || '_self'}" rel="noopener">
                                <i class="${card.ctaIcon || 'fas fa-arrow-left'}"></i> ${card.ctaText}
                            </a>
                            ${card.secondaryHref ? `
                            <a class="adx-ig" href="${card.secondaryHref}" target="_blank" rel="noopener" aria-label="${card.secondaryLabel || ''}">
                                <i class="${card.secondaryIcon || 'fas fa-link'}"></i>
                            </a>` : ''}
                        </div>
                    </div>
                </div>
            </div>`;
    }

    function buildCardHTML(card) {
        if (card.layout === 'rich-bg' && card.bgImage) return buildRichCardHTML(card);
        const stat = card.stat && card.stat.value ? card.stat : null;
        const iconCls = card.avatarIcon || 'fas fa-star';
        const iconFallback = iconCls.replace(/'/g, "\\'");
        // Rail: advertiser logo tile if supplied, otherwise icon; plus one figure when the card has `stat`
        const railLead = card.logoUrl
            ? `<span class="ad-card-logo-tile"><img src="${card.logoUrl}" alt="${card.name}" class="ad-card-logo-img" onerror="this.outerHTML='<i class=\\'${iconFallback}\\'></i>'"></span>`
            : `<i class="${iconCls}" aria-hidden="true"></i>`;
        const railStat = stat
            ? `<b dir="auto">${stat.value}</b>${stat.label ? `<small>${stat.label}</small>` : ''}` : '';
        const specialtyHTML = card.specialty
            ? `<span class="ad-card-specialty">${card.specialty}</span>` : '';
        const subjectHTML = card.subject ? `<span class="ad-card-subject">${card.subject}</span>` : '';
        return `
            <div class="ad-card-wrap">
                <div class="ad-card${stat ? '' : ' no-stat'}${card.logoUrl ? ' has-logo' : ''}">
                    <div class="ad-card-rail">${railLead}${railStat}</div>
                    <div class="ad-card-main">
                        <span class="ad-card-sponsor">${card.sponsorLabel || 'محتوى مدعوم'}</span>
                        <div class="ad-card-body">
                            <p class="ad-card-name">${card.name}</p>
                            ${(subjectHTML || specialtyHTML) ? `<div class="ad-card-meta">${subjectHTML}${specialtyHTML}</div>` : ''}
                            <p class="ad-card-pitch">${card.pitch}</p>
                        </div>
                        <div class="ad-card-actions">
                            <a href="${card.ctaHref}" data-ad-id="${card.id || ''}" target="${card.ctaTarget || '_self'}" class="ad-card-cta">
                                ${card.ctaText} <i class="${card.ctaIcon || 'fas fa-arrow-left'}"></i>
                            </a>
                            ${card.secondaryHref ? `
                            <a href="${card.secondaryHref}" target="_blank" rel="noopener" class="ad-card-cta-secondary" aria-label="${card.secondaryLabel || ''}">
                                <i class="${card.secondaryIcon || 'fas fa-link'}"></i>
                            </a>` : ''}
                        </div>
                    </div>
                </div>
            </div>`;
    }

    // Render a specific card index on all placeholders with a fade transition
    function renderCard(idx, animate) {
        if (animate) {
            placeholders.forEach(ph => ph.classList.add('ad-card-fade-out'));
            setTimeout(() => {
                placeholders.forEach(ph => {
                    ph.innerHTML = buildCardHTML(cards[idx]);
                    ph.classList.remove('ad-card-fade-out');
                    ph.classList.add('ad-card-fade-in');
                    setTimeout(() => ph.classList.remove('ad-card-fade-in'), 400);
                });
            }, 300);
        } else {
            placeholders.forEach(ph => { ph.innerHTML = buildCardHTML(cards[idx]); });
        }
    }

    // Initial render (no animation on first paint)
    renderCard(0, false);

    // Rotate globally if multiple active cards
    if (cards.length > 1) {
        setInterval(() => {
            currentIdx = (currentIdx + 1) % cards.length;
            renderCard(currentIdx, true);
        }, BAC_ADS.cardRotationMs || 7000);
    }
}

// ── School Detail Tabs bootstrap for standalone speciality pages ─────────
// script.js already defines TAB_KEYWORDS / TAB_LABELS / initSchoolTabs(sectionId),
// but it's only ever invoked from the single-page university.html showSection hook.
// Standalone /university/speciality/*.html pages render their section as already
// "active" and never call showSection, so the tab bar never got built there.
// This just calls the existing global initSchoolTabs() with that section's id.
function setupSpecFilterTabs() {
    if (typeof window.initSchoolTabs !== 'function') return;
    var sectionEl = document.querySelector('.resource-content.active');
    if (sectionEl && sectionEl.id) window.initSchoolTabs(sectionEl.id);
}

// ─── PAGE BOOT ───────────────────────────────────────────────────────────────
async function bootPage() {
    try {
        // Share button runs immediately — before any async ops that could fail
        try { buildBac2026ShareBtn(); } catch (e) { console.warn(e); }

        // Inject components concurrently with safe timeouts.
        // Browsers cache these for 1 hour (see _headers): bump ?v= after editing a component.
        await Promise.all([
            injectComponent('#navbar-placeholder', _NAVBAR_URL),
            injectComponent('#footer-placeholder', _FOOTER_URL)
        ]);

        // Ensure search placeholder is at body level for max z-index
        if (!document.getElementById('search-placeholder')) {
            const sp = document.createElement('div');
            sp.id = 'search-placeholder';
            (document.body || document.documentElement).appendChild(sp);
        }
        await injectComponent('#search-placeholder', _SEARCH_URL);

        // Setup after injection - isolate each step so one failure cannot kill boot
        try { setupMobileMenu(); } catch (e) { console.warn('MobileMenu error', e); }
        try { setupNavbarScroll(); } catch (e) { console.warn('NavbarScroll error', e); }
        try { setupSearch(); } catch (e) { console.warn('Search error', e); }
        try { injectAdStrip(); } catch (e) { console.warn('AdStrip error', e); }
        try { injectAdCards(); } catch (e) { console.warn('AdCards error', e); }
        try { setupScrollToTop(); } catch (e) { console.warn('ScrollToTop error', e); }
        try { setupSpecFilterTabs(); } catch (e) { console.warn('SpecFilter error', e); }

        // Handle hash-based section
        try { handleHashNav(); } catch (e) { console.warn('HashNav error', e); }

        // Fade in the content
        const pageContent = document.querySelector('main');
        if (pageContent) {
            pageContent.classList.add('fade-in');
        }
        if (document.body) {
            document.body.classList.add('page-ready');
        }

        // Inject global CTA section (all pages except university)
        try { injectGlobalCTA(); } catch (e) { console.warn('CTA error', e); }

        // Setup smooth accordion animations for FAQs across the site
        try { initSmoothDetails(); } catch (e) { console.warn('FAQ anim error', e); }

        // Setup sticky stack cards animation (.adp-scard on advertise & contribute pages)
        try { initStickyStackCards(); } catch (e) { console.warn('StickyStack error', e); }

        // Setup network-aware smart speculative prefetching (0% data waste, instant clicks on good networks)
        try { setupSmartPrefetch(); } catch (e) { console.warn('SmartPrefetch error', e); }
    } catch (err) {
        console.error('Error during page boot:', err);
    } finally {
        // GUARANTEE LOADER DISMISSAL: hideLoader() is always called regardless of success or failure
        hideLoader();
    }

    // Show the experiences announcement popup (once every 24 hours) when the visitor starts
    // scrolling, or after 10 s if they never scroll. It used to open 0.9 s after the loader: it
    // covered the page the visitor came for, and as the biggest thing on screen it became the
    // page's "Largest Contentful Paint" for Google (~6 s on mobile), which hurt the speed score.
    try {
        let popupQueued = false;
        const queuePopup = function () {
            if (popupQueued) return;
            popupQueued = true;
            window.removeEventListener('scroll', queuePopup);
            clearTimeout(popupTimer);
            setTimeout(function () {
                // Build the popup when the browser is idle so a tap is never blocked by it
                if ('requestIdleCallback' in window) window.requestIdleCallback(showBac2026AnnouncementModal, { timeout: 1500 });
                else showBac2026AnnouncementModal();
            }, 700);
        };
        const popupTimer = setTimeout(queuePopup, 10000);
        window.addEventListener('scroll', queuePopup, { passive: true });
    } catch (e) {}

    // Register Service Worker for PWA / Shortcut functionality
    if ('serviceWorker' in navigator) {
        var hadController = !!navigator.serviceWorker.controller;

        const regSw = () => {
            // register() alone does not re-download sw.js when it is already installed. The extra
            // reg.update() that used to run on every page made /sw.js the most requested file
            // (about 70,000 a day, ~5 per visit). The browser also checks it by itself, so ask at
            // most once every 6 hours per visitor.
            navigator.serviceWorker.register('/sw.js')
                .then(reg => {
                    try {
                        var last = +localStorage.getItem('bs_sw_upd') || 0;
                        if (Date.now() - last > 6 * 36e5) {
                            localStorage.setItem('bs_sw_upd', String(Date.now()));
                            reg.update();
                        }
                    } catch (e) { reg.update(); }
                })
                .catch(err => console.warn('SW failed', err));
        };

        if (document.readyState === 'complete') {
            regSw();
        } else {
            window.addEventListener('load', regSw, { once: true });
        }

    }
}

/* ── Global Interactive Sticky Stack Cards (.adp-scard) ── */
function initStickyStackCards() {
    const stacks = document.querySelectorAll('.adp-why-stack, .cnt-why-stack');
    if (!stacks.length) return;

    stacks.forEach(stack => {
        if (stack._stackInit) return;
        stack._stackInit = true;

        const cards = [...stack.querySelectorAll('.adp-scard')];
        if (cards.length < 2) return;

        // Ensure proper ascending z-index so next cards always stack cleanly above previous ones
        cards.forEach((card, idx) => {
            card.style.zIndex = (idx + 1).toString();
        });

        let ticking = false;

        function update() {
            ticking = false;
            const N = cards.length;

            cards.forEach((card, i) => {
                const computedTop = parseFloat(window.getComputedStyle(card).top) || 110;
                const cardH = card.offsetHeight || 160;
                let depth = 0;

                for (let j = i + 1; j < N; j++) {
                    const nextRect = cards[j].getBoundingClientRect();
                    const nextComputedTop = parseFloat(window.getComputedStyle(cards[j]).top) || (computedTop + (j - i) * 20);
                    const dist = nextRect.top - nextComputedTop;
                    if (dist <= 0) {
                        depth += 1;
                    } else if (dist < cardH) {
                        depth += (1 - dist / cardH);
                    }
                }

                if (depth <= 0.001) {
                    card.style.transform = 'none';
                    card.style.filter = 'none';
                } else {
                    const scale = (1 - depth * 0.045).toFixed(4);
                    const translateY = -(depth * 14).toFixed(1);
                    const brightness = Math.max(1 - depth * 0.07, 0.72).toFixed(4);

                    card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                    card.style.filter = `brightness(${brightness})`;
                }
            });
        }

        function requestUpdate() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate, { passive: true });
        // Immediate runs
        requestAnimationFrame(update);
        setTimeout(update, 100);
        setTimeout(update, 400);
        window.addEventListener('load', update, { once: true });
    });
}

// Auto-run immediately when script loads if DOM is ready
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    initStickyStackCards();
} else {
    document.addEventListener('DOMContentLoaded', initStickyStackCards);
}

/* ── Global Smooth Details / FAQ Accordion ── */
function initSmoothDetails() {
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function getElementClosedHeight(el, summary) {
        var computed = window.getComputedStyle(el);
        var padTop = parseFloat(computed.paddingTop) || 0;
        var padBottom = parseFloat(computed.paddingBottom) || 0;
        var borderTop = parseFloat(computed.borderTopWidth) || 0;
        var borderBottom = parseFloat(computed.borderBottomWidth) || 0;
        var summaryHeight = summary.getBoundingClientRect().height;
        return Math.ceil(summaryHeight + padTop + padBottom + borderTop + borderBottom);
    }

    function setupSmoothDetails(el) {
        if (el._smoothInit) return;
        el._smoothInit = true;

        var summary = el.querySelector('summary');
        if (!summary || !el.animate) return;

        var content = el.querySelector('p, .crc-faq-content') || Array.prototype.find.call(el.children, function (c) { return c.tagName !== 'SUMMARY'; });
        var anim = null;
        var contentAnim = null;
        var isClosing = false;
        var isExpanding = false;

        function finishAnimation(isOpen) {
            el.open = isOpen;
            anim = null;
            contentAnim = null;
            isClosing = false;
            isExpanding = false;
            el.style.height = '';
            el.style.overflow = '';
            el.classList.remove('is-closing');
        }

        function shrink() {
            if (isClosing || !el.open) return;
            isClosing = true;
            isExpanding = false;
            el.classList.add('is-closing');

            if (reducedMotion) {
                finishAnimation(false);
                return;
            }

            var startHeight = el.getBoundingClientRect().height;
            var endHeight = getElementClosedHeight(el, summary);

            if (anim) anim.cancel();
            if (contentAnim) contentAnim.cancel();

            el.style.overflow = 'hidden';

            anim = el.animate(
                [{ height: startHeight + 'px' }, { height: endHeight + 'px' }],
                { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
            );

            if (content) {
                contentAnim = content.animate(
                    [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-6px)' }],
                    { duration: 240, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
                );
            }

            anim.onfinish = function () { finishAnimation(false); };
            anim.oncancel = function () { isClosing = false; };
        }

        function open() {
            if (isExpanding || el.open) return;
            isExpanding = true;
            isClosing = false;
            el.classList.remove('is-closing');

            if (reducedMotion) {
                finishAnimation(true);
                return;
            }

            var startHeight = el.getBoundingClientRect().height || getElementClosedHeight(el, summary);
            el.style.height = startHeight + 'px';
            el.style.overflow = 'hidden';
            el.open = true;

            window.requestAnimationFrame(function () {
                var computed = window.getComputedStyle(el);
                var borderTop = parseFloat(computed.borderTopWidth) || 0;
                var borderBottom = parseFloat(computed.borderBottomWidth) || 0;
                var endHeight = Math.ceil(el.scrollHeight + borderTop + borderBottom);

                if (anim) anim.cancel();
                if (contentAnim) contentAnim.cancel();

                anim = el.animate(
                    [{ height: startHeight + 'px' }, { height: endHeight + 'px' }],
                    { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
                );

                if (content) {
                    contentAnim = content.animate(
                        [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'translateY(0)' }],
                        { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
                    );
                }

                anim.onfinish = function () { finishAnimation(true); };
                anim.oncancel = function () { isExpanding = false; };
            });
        }

        function doToggle() {
            if (el.open && !isClosing) {
                shrink();
            } else {
                open();
            }
        }

        summary.addEventListener('click', function (e) {
            e.preventDefault();
            doToggle();
        });

        el.addEventListener('click', function (e) {
            if (e.target.closest('a, button, input, textarea, select')) return;
            if (e.target === el) {
                e.preventDefault();
                doToggle();
            }
        });

        el._smoothOpen = open;
        el._smoothClose = shrink;
    }

    document.querySelectorAll('.crc-faq details, .faq-accordion details, details.smooth-details, .accordion-item details').forEach(setupSmoothDetails);
}


// ─── NETWORK-AWARE SMART SPECULATIVE PREFETCHER ───────────────────────────────
// Smooth, zero-data-waste speculative prefetching for instant page transitions
function setupSmartPrefetch() {
    // 1. Connection check: Don't prefetch if user has Save-Data or is on 2G/3G
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn) {
        if (conn.saveData) return; // User requested data saver
        if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.effectiveType === '3g') {
            return; // Slow network -> preserve bandwidth
        }
    }

    var prefetched = new Set();
    var isInternal = function(url) {
        try {
            var u = new URL(url, location.href);
            return u.origin === location.origin &&
                   !u.pathname.match(/\.(pdf|zip|png|jpg|jpeg|webp|svg|ico)$/i) &&
                   u.pathname !== location.pathname;
        } catch (e) {
            return false;
        }
    };

    var prefetchUrl = function(url) {
        if (!url || prefetched.has(url) || !isInternal(url)) return;
        prefetched.add(url);

        var link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        link.as = 'document';
        document.head.appendChild(link);
    };

    var hoverTimer = null;

    document.addEventListener('mouseover', function(e) {
        var anchor = e.target.closest('a[href]');
        if (!anchor) return;
        var href = anchor.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;

        hoverTimer = setTimeout(function() {
            prefetchUrl(anchor.href);
        }, 65);
    }, { passive: true });

    document.addEventListener('mouseout', function(e) {
        if (hoverTimer) {
            clearTimeout(hoverTimer);
            hoverTimer = null;
        }
    }, { passive: true });

    document.addEventListener('touchstart', function(e) {
        var anchor = e.target.closest('a[href]');
        if (!anchor) return;
        var href = anchor.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;
        prefetchUrl(anchor.href);
    }, { passive: true });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPage, { once: true });
} else {
    bootPage();
}

/* ── Install-app card ("ثبّت BAC STORY على جهازك") ──
   Chrome / Edge / Samsung Internet / Opera (Android + desktop): shown only when the browser
   itself says the site can be installed (beforeinstallprompt), with a one-tap install button.
   Browsers that can only install from their own menu get a short how-to instead:
   iPhone/iPad Safari, iPhone/iPad Chrome/Edge/Firefox (iOS 16.4+), Firefox on Android,
   Safari on Mac (Sonoma+, "Add to Dock").
   Nothing is shown inside the installed app, in in-app browsers (Telegram, Instagram,
   Facebook…), on a visitor's first page, or for 24 hours after the visitor closes it. */
(function () {
    var DISMISS_KEY = 'bs_install_dismissed_ts_v1';
    var DISMISS_HOURS = 24;
    try {
        if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) return;
    } catch (e) {}

    function dismissedRecently() {
        try {
            var t = Number(localStorage.getItem(DISMISS_KEY));
            return !!t && Date.now() - t < DISMISS_HOURS * 36e5;
        } catch (e) { return false; }
    }
    function rememberDismiss() {
        try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {}
    }
    if (dismissedRecently()) return;

    // Not for brand-new visitors: wait until they have opened at least 2 pages
    var VIEWS_KEY = 'bs_install_views_v1';
    var views = 0;
    try {
        views = Number(localStorage.getItem(VIEWS_KEY) || 0) + 1;
        localStorage.setItem(VIEWS_KEY, String(views));
    } catch (e) {}
    if (views < 2) return;

    var ua = navigator.userAgent || '';
    // In-app browsers cannot install anything
    if (/fban|fbav|fb_iab|instagram|telegram|line\/|twitter|snapchat|tiktok|musical_ly|bytedancewebview|; wv\)/i.test(ua)) return;

    var card = null;
    var SHARE_ICON = '<i class="fas fa-arrow-up-from-bracket" aria-hidden="true"></i>';
    var ADD_ICON = '<i class="far fa-square-plus" aria-hidden="true"></i>';
    var MENU_ICON = '<i class="fas fa-ellipsis-vertical" aria-hidden="true"></i>';

    function showCard(opts) {
        if (card || dismissedRecently()) return null;
        // Never on top of the announcement popups: wait until they are closed
        if (document.querySelector('.bac2026-overlay')) {
            setTimeout(function () { showCard(opts); }, 2000);
            return null;
        }
        card = document.createElement('div');
        card.className = 'bs-install-card' + (opts.steps ? ' bs-install-card--guide' : '');
        card.setAttribute('role', 'dialog');
        card.setAttribute('aria-label', 'ثبّت BAC STORY على جهازك');
        var touch = window.matchMedia('(pointer: coarse)').matches;
        var html =
            '<div class="bs-install-head">' +
                '<img class="bs-install-icon" src="/app-icon-192.png?v=2d335c2bbd" alt="" width="40" height="40">' +
                '<p class="bs-install-title">ثبّت BAC STORY على جهازك</p>' +
                '<button type="button" class="bs-install-close" aria-label="إغلاق"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
            '</div>';
        if (opts.steps) {
            html += '<p class="bs-install-sub">' + opts.sub + '</p><ol class="bs-install-steps">';
            for (var i = 0; i < opts.steps.length; i++) {
                html += '<li><span class="bs-install-num">' + (i + 1) + '</span><span>' + opts.steps[i] + '</span></li>';
            }
            html += '</ol>';
        } else {
            html += '<div class="bs-install-row">' +
                '<p class="bs-install-sub">' + (touch ? 'وصول أسرع بلمسة من شاشة هاتفك' : 'افتح الموقع مباشرة من سطح مكتبك') + '</p>' +
                '<button type="button" class="bs-install-btn"><i class="fas fa-download" aria-hidden="true"></i><span>تثبيت</span></button>' +
            '</div>';
        }
        card.innerHTML = html;
        document.body.appendChild(card);
        requestAnimationFrame(function () { requestAnimationFrame(function () { card && card.classList.add('visible'); }); });
        card.querySelector('.bs-install-close').addEventListener('click', function () {
            rememberDismiss();
            hideCard();
        });
        return card;
    }

    function hideCard() {
        if (!card) return;
        var el = card;
        card = null;
        el.classList.remove('visible');
        setTimeout(function () { if (el.parentNode) el.remove(); }, 400);
    }

    // 1) Chrome, Edge, Samsung Internet, Opera: real one-tap install
    var deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
        setTimeout(function () {
            var el = showCard({});
            if (!el) return;
            el.querySelector('.bs-install-btn').addEventListener('click', function () {
                hideCard();
                if (!deferredPrompt) return;
                deferredPrompt.prompt();
                Promise.resolve(deferredPrompt.userChoice).then(function (choice) {
                    if (choice && choice.outcome === 'dismissed') rememberDismiss();
                }).catch(function () {});
                deferredPrompt = null;
            });
        }, 3000);
    });
    window.addEventListener('appinstalled', function () {
        deferredPrompt = null;
        hideCard();
    });

    // 2) Browsers that install only from their own menu: show a how-to
    var guide = null;
    var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var iosVer = (ua.match(/OS (\d+)_(\d+)/) || []);
    var iosMajor = Number(iosVer[1] || 0), iosMinor = Number(iosVer[2] || 0);
    if (isIOS && !iosMajor) { var v = ua.match(/Version\/(\d+)\.(\d+)/); if (v) { iosMajor = Number(v[1]); iosMinor = Number(v[2]); } }
    var otherIOSBrowser = /crios|fxios|edgios|opios|opt\//i.test(ua);

    if (isIOS && !otherIOSBrowser && /safari/i.test(ua)) {
        guide = {
            sub: 'أضفه إلى الشاشة الرئيسية في خطوتين:',
            steps: ['اضغط زر المشاركة ' + SHARE_ICON, 'اختر «إضافة إلى الشاشة الرئيسية» ' + ADD_ICON]
        };
    } else if (isIOS && otherIOSBrowser && (iosMajor > 16 || (iosMajor === 16 && iosMinor >= 4))) {
        guide = {
            sub: 'أضفه إلى الشاشة الرئيسية في خطوتين:',
            steps: ['اضغط زر المشاركة ' + SHARE_ICON + ' أو القائمة', 'اختر «إضافة إلى الشاشة الرئيسية» ' + ADD_ICON]
        };
    } else if (/android/i.test(ua) && /firefox\//i.test(ua)) {
        guide = {
            sub: 'أضفه إلى الشاشة الرئيسية في خطوتين:',
            steps: ['اضغط على القائمة ' + MENU_ICON, 'اختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية»']
        };
    } else if (!isIOS && /macintosh/i.test(ua) && /version\/(1[7-9]|[2-9]\d)\..*safari/i.test(ua) && !/chrome|chromium|crios|edg\/|opr\/|firefox/i.test(ua)) {
        guide = {
            sub: 'أضفه إلى شريط Dock في خطوتين:',
            steps: ['افتح قائمة «ملف» أو زر المشاركة ' + SHARE_ICON, 'اختر «إضافة إلى Dock»']
        };
    }
    if (guide) {
        var showGuide = function () { setTimeout(function () { showCard(guide); }, 3500); };
        if (document.readyState === 'complete') showGuide();
        else window.addEventListener('load', showGuide, { once: true });
    }
})();

/* ── Font Awesome safety net ──
   The site serves its own small copy of Font Awesome (fonts/fa/), built by
   scripts/build-fa-subset.py with only the icons the site uses: ~40 KB instead of ~300 KB
   from cdnjs. If a page uses an icon added after the last build, that icon would stay blank.
   This notices it in the visitor's browser and loads the full Font Awesome for that page,
   so an icon is never missing (that page is just slower). The console names the icon: run
   the script once and it is fixed for everyone. */
(function faSafetyNet() {
    var UTIL = /^fa-(solid|regular|brands|classic|sharp|fw|spin|spin-pulse|spin-reverse|pulse|beat|beat-fade|bounce|fade|flip|flip-both|flip-horizontal|flip-vertical|shake|stack|stack-1x|stack-2x|inverse|border|pull-left|pull-right|li|ul|2xs|xs|sm|lg|xl|2xl|\d+x|rotate-\d+|rotate-by|sr-only|sr-only-focusable)$/;
    var tries = 0;

    function loadFull(reason) {
        if (document.getElementById('fa-full')) return;
        console.warn('[BAC STORY] ' + reason + ' → loading the full Font Awesome. Fix: run scripts/build-fa-subset.py');
        var l = document.createElement('link');
        l.id = 'fa-full';
        l.rel = 'stylesheet';
        l.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
        document.head.appendChild(l);
    }

    function check() {
        var link = document.querySelector('link[href*="/fonts/fa/fa.css"]');
        if (!link) return;                         // page does not use our Font Awesome
        if (!link.sheet) {                         // not applied yet, or failed to download
            if (++tries < 3) setTimeout(check, 3000);
            else loadFull('fonts/fa/fa.css did not load');
            return;
        }
        var seen = {}, missing = [];
        var els = document.querySelectorAll('[class*="fa-"]');
        for (var i = 0; i < els.length; i++) {
            var cl = els[i].classList, name = null;
            for (var j = 0; j < cl.length; j++) {
                if (cl[j].lastIndexOf('fa-', 0) === 0 && !UTIL.test(cl[j])) { name = cl[j]; break; }
            }
            if (!name || seen[name]) continue;
            seen[name] = 1;
            var c = getComputedStyle(els[i], '::before').content;
            if (!c || c === 'none' || c === 'normal') missing.push(name);
        }
        if (missing.length) loadFull('Icons not in fonts/fa: ' + missing.join(', '));
    }

    function schedule() {
        setTimeout(function () {
            if ('requestIdleCallback' in window) window.requestIdleCallback(check, { timeout: 3000 });
            else check();
        }, 2000);
    }
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
})();

// ─── ANALYTICS EVENTS (dataLayer → Google Tag Manager → GA4) ────────────────
// One small block for the events that no other file sends: file downloads, ad clicks,
// searches, 404 pages and the visitor's stream. Everything is wrapped in try/catch so a
// tracking problem can never break a page. GTM needs one trigger per event name below.
(function () {
    function push(obj) {
        try {
            // GTM keeps every dataLayer value until it is overwritten, so link_area / link_url from the last
            // nav or footer click would leak into later events (e.g. advertise_click). Clear them unless the
            // event sets them itself.
            if (obj && obj.event !== 'nav_click' && obj.event !== 'footer_link_click') {
                ['link_area', 'link_url'].forEach(function (k) { if (!(k in obj)) obj[k] = undefined; });
            }
            (window.dataLayer = window.dataLayer || []).push(obj);
        } catch (e) {}
    }

    // Same stream names the grade calculator already sends as bac_stream.
    var STREAMS = { sci: 'science', math: 'math', matheleme: 'math', tech: 'tech', ge: 'management', lp: 'literature', le: 'languages',
                    science: 'science', management: 'management', literature: 'literature', languages: 'languages' };
    function streamFromPath() {
        var path = location.pathname, own = Object.prototype.hasOwnProperty;
        // /resources/<stream>/..., /bac-2026/<stream>/... and the hub pages /resources/<stream>.html, /bac-2026/<stream>.html
        var m = path.match(/^\/(?:resources|bac-2026)\/([a-z]+)(?:\/|\.html$|$)/);
        if (m && own.call(STREAMS, m[1])) return STREAMS[m[1]];
        // /topics/achbal-eloma/<subject>-<stream>.html or all2026-<stream>.html: the stream is the last word of the file name
        var f = path.match(/^\/topics\/achbal-eloma\/[^\/]*-([a-z]+)\.html$/);
        if (f) return own.call(STREAMS, f[1]) ? STREAMS[f[1]] : '';
        // /topics/<collection>/<stream>/... and /resources/books/<stream>/...: first path segment that is a stream name
        if (/^\/(?:topics|resources\/books)\//.test(path)) {
            var parts = path.split('/');
            for (var i = 2; i < parts.length; i++) { var seg = parts[i].replace(/\.html$/, ''); if (own.call(STREAMS, seg)) return STREAMS[seg]; }
        }
        return '';
    }
    var stream = streamFromPath();

    // bac_stream: only on pages that belong to a stream, and once per stream per browser session (it was 12% of all events).
    // GTM stores it as a user property, so repeating it on every page adds nothing to the user counts.
    if (stream) {
        var seenKey = 'bs_stream_seen_' + stream, seen = false;
        try { seen = sessionStorage.getItem(seenKey) === '1'; if (!seen) sessionStorage.setItem(seenKey, '1'); } catch (e) {}
        if (!seen) push({ event: 'bac_stream_detected', bac_stream: stream });
    }

    // page_not_found: the 404 page keeps the wrong address in the URL, so this tells us which links are broken.
    try {
        var can = document.querySelector('link[rel="canonical"]');
        if (can && /\/404\/?$/.test(can.getAttribute('href') || '')) {
            var nf = { event: 'page_not_found', page_path: location.pathname, page_referrer: document.referrer || '(direct)' };
            // 404.html first tries to send near-miss links (text glued on, cut short) to the real page.
            // Only count the visit as broken when that recovery did not redirect.
            var rec = window.__bs404Recover;
            if (rec && typeof rec.then === 'function') rec.then(function (moved) { if (!moved) push(nf); }, function () { push(nf); });
            else push(nf);
        }
    } catch (e) {}

    // file_download, advertise_click and advertise_contact: one listener on the document, so it also covers buttons built later.
    document.addEventListener('click', function (e) {
        try {
            var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!a) return;
            var href = a.getAttribute('href') || '';
            var text = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);

            if (a.classList.contains('ad-strip-cta') || a.classList.contains('ad-card-cta') || /^\/advertise(\/|\?|#|$)/.test(href)) {
                push({
                    event: 'advertise_click',
                    ad_location: a.classList.contains('ad-strip-cta') ? 'strip' : (a.classList.contains('ad-card-cta') ? 'card' : 'link'),
                    ad_target: href.slice(0, 160) + (a.getAttribute('data-ad-id') ? '#' + a.getAttribute('data-ad-id') : ''),
                    link_text: text,
                    page_path: location.pathname
                });
            }

            // advertise_contact: a click on a contact button of the advertise page (Telegram or email).
            // link_area says which button / package, so GA4 can show which offer gets asked about.
            if (a.hasAttribute('data-ad-contact')) {
                push({
                    event: 'advertise_contact',
                    link_area: 'advertise-' + a.getAttribute('data-ad-contact'),
                    link_url: href.slice(0, 200),
                    link_text: text,
                    page_path: location.pathname
                });
            }

            if (a.classList.contains('down-btn') || a.hasAttribute('download') || /[?&]export=download/.test(href) || /\.(pdf|docx?|pptx?|xlsx?|zip|rar)(\?|#|$)/i.test(href)) {
                push({
                    event: 'file_download',
                    file_url: href.slice(0, 200),
                    link_text: text,
                    page_path: location.pathname,
                    bac_stream: stream || undefined
                });
            }
        } catch (err) {}
    }, true);

    // search: sent once the visitor stops typing, with how many results they saw. If the search index is still
    // downloading (slow phone), the box shows the loader, so we wait for the real result before counting it:
    // otherwise those searches would be wrongly reported as "0 results".
    var searchTimer = null, lastTerm = '';
    function reportSearch(term, tries) {
        try {
            if (term === lastTerm) return;
            var box = document.getElementById('searchResults');
            if (box && box.querySelector('.fa-spinner')) {
                if (tries < 12) setTimeout(function () { reportSearch(term, tries + 1); }, 1000);
                return;
            }
            lastTerm = term;
            push({
                event: 'search',
                search_term: term.slice(0, 100),
                results_count: box ? box.querySelectorAll('.search-result-item').length : 0,
                bac_stream: stream || undefined
            });
        } catch (err) {}
    }
    document.addEventListener('input', function (e) {
        try {
            if (!e.target || e.target.id !== 'searchInput') return;
            clearTimeout(searchTimer);
            searchTimer = setTimeout(function () {
                var term = (e.target.value || '').trim().toLowerCase();
                if (term.length < 2) return;
                reportSearch(term, 0);
            }, 1500);
        } catch (err) {}
    }, true);

    // nav_click and footer_link_click: which navigation links people actually use.
    //   nav_click          navbar, its menus, the mobile drawer and the floating bottom bar
    //   footer_link_click  footer links (column, bottom row, socials, logo)
    // Both send link_text, link_url and link_area (where the link sits, e.g. "menu: المصادر",
    // "bottom_bar", "footer: الأدوات", "footer: bottom", "footer: social"), plus page_path.
    document.addEventListener('click', function (e) {
        try {
            var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!a) return;
            var clean = function (t) { return (t || '').replace(/\s+/g, ' ').trim().slice(0, 100); };
            var text = clean(a.getAttribute('aria-label') || a.textContent);
            var href = a.getAttribute('href') || '';
            var url = /^https?:/i.test(href) ? href.split('?')[0].slice(0, 150) : href.split('?')[0].split('#')[0];
            var area = '';
            if (a.closest('.mobile-bottom-bar')) {
                area = 'bottom_bar';
            } else if (a.closest('.navbar')) {
                var dd = a.closest('.dropdown');
                if (a.closest('.nav-brand')) area = 'logo';
                else if (dd) { var b = dd.querySelector('.dropdown-btn'); area = 'menu: ' + clean(b ? b.textContent : ''); }
                else if (a.closest('.mobile-menu-footer, .mobile-menu-socials')) area = 'menu_social';
                else area = 'top_link';
                push({ event: 'nav_click', link_text: text, link_url: url, link_area: area, page_path: location.pathname });
                return;
            } else if (a.closest('footer')) {
                var col = a.closest('.footer-section');
                if (col) { var h = col.querySelector('h4'); area = 'footer: ' + clean(h ? h.textContent : ''); }
                else if (a.closest('.footer-meta')) area = 'footer: bottom';
                else if (a.closest('.fv2-socials, .social-links')) area = 'footer: social';
                else if (a.classList.contains('footer-logo')) area = 'footer: logo';
                else area = 'footer: other';
                push({ event: 'footer_link_click', link_text: text, link_url: url, link_area: area, page_path: location.pathname });
                return;
            } else {
                return;
            }
            push({ event: 'nav_click', link_text: text, link_url: url, link_area: area, page_path: location.pathname });
        } catch (err) {}
    }, true);

    // rec_section_view and rec_card_click: the "recommended next" cards (.rec-section, written by scripts/build-related.py).
    //   rec_section_view  once per page, when at least half of the cards block is on screen (the denominator for click-through rate)
    //   rec_card_click    a click on one of the cards: where it was (rec_page_type), where it leads (rec_target, rec_target_type),
    //                     its place in the block (rec_position 1-4; 1 is the featured card)
    try {
        var recPage = (function () {
            var p = location.pathname;
            if (/^\/resources\/books\//.test(p)) return 'book';
            if (/^\/resources\//.test(p)) return 'resource';
            if (/^\/university\/speciality\//.test(p)) return 'speciality';
            if (/^\/(topics|bac-2026)\//.test(p)) return 'bac_topic';
            if (/^\/tools\//.test(p)) return 'tool';
            if (/^\/news/.test(p)) return 'news';
            if (/^\/plans\//.test(p)) return 'plan';
            if (/^\/oqba/.test(p)) return 'oqba';
            return 'other';
        })();
        var recTarget = function (h) {
            if (/^\/resources\/books/.test(h)) return 'books';
            if (/^\/resources/.test(h)) return 'resources';
            if (/^\/plans/.test(h)) return 'plans';
            if (/^\/topics\/excellence-topics/.test(h)) return 'excellence';
            if (/^\/bac-2026\/[^\/]+\/solutions\//.test(h)) return 'solution';
            if (/^\/(topics|bac-2026)/.test(h)) return 'bac_topic';
            if (/^\/simulation/.test(h)) return 'simulation';
            if (/^\/tools/.test(h)) return 'tool';
            if (/^\/university/.test(h)) return 'university';
            if (/^\/experiences/.test(h)) return 'experiences';
            if (/^\/news/.test(h)) return 'news';
            if (/^\/oqba/.test(h)) return 'oqba';
            return 'other';
        };
        var recBlock = document.querySelector('.rec-section');
        if (recBlock && 'IntersectionObserver' in window) {
            var recSeen = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (!en.isIntersecting) return;
                    recSeen.disconnect();
                    push({ event: 'rec_section_view', rec_page_type: recPage, page_path: location.pathname, bac_stream: stream || '(none)' });
                });
            }, { threshold: 0.5 });
            recSeen.observe(recBlock);
        }
        document.addEventListener('click', function (e) {
            try {
                var a = e.target && e.target.closest ? e.target.closest('a.rec-card') : null;
                if (!a) return;
                var cards = Array.prototype.slice.call(a.parentNode.querySelectorAll('a.rec-card'));
                var to = (a.getAttribute('href') || '').split('?')[0].split('#')[0].slice(0, 150);
                push({
                    event: 'rec_card_click',
                    rec_position: cards.indexOf(a) + 1,
                    rec_target: to,
                    rec_target_type: recTarget(to),
                    rec_page_type: recPage,
                    page_path: location.pathname,
                    bac_stream: stream || '(none)'
                });
            } catch (err) {}
        }, true);

        // cta_section_view and cta_card_click: the rotating CTA banner at the bottom of the page (#global-cta, injectGlobalCTA).
        //   Same parameters as the recommendation cards, so the two blocks can be compared page by page.
        //   cta_section_view  once per page, when at least half of the banner is on screen
        //   cta_card_click    a click on a banner card (rec_position = its place in the banner, 1-4)
        var ctaTries = 0;
        (function ctaWatch() {
            var ctaBlock = document.getElementById('global-cta');
            if (!ctaBlock) { if (++ctaTries < 20) setTimeout(ctaWatch, 500); return; }
            if (!('IntersectionObserver' in window)) return;
            var ctaSeen = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                    if (!en.isIntersecting) return;
                    ctaSeen.disconnect();
                    push({ event: 'cta_section_view', rec_page_type: recPage, page_path: location.pathname, bac_stream: stream || '(none)' });
                });
            }, { threshold: 0.5 });
            ctaSeen.observe(ctaBlock);
        })();
        document.addEventListener('click', function (e) {
            try {
                var a = e.target && e.target.closest ? e.target.closest('a.gcta-card') : null;
                if (!a) return;
                var cards = Array.prototype.slice.call(a.parentNode.querySelectorAll('a.gcta-card'));
                var to = (a.getAttribute('href') || '').split('?')[0].split('#')[0].slice(0, 150);
                push({
                    event: 'cta_card_click',
                    rec_position: cards.indexOf(a) + 1,
                    rec_target: to,
                    rec_target_type: recTarget(to),
                    rec_page_type: recPage,
                    page_path: location.pathname,
                    bac_stream: stream || '(none)'
                });
            } catch (err) {}
        }, true);
    } catch (e) {}

    // pdf_view and pdf_read: the study files open inside a Google Drive viewer (an iframe). As soon as a
    // student scrolls or taps inside it, the page loses focus and GA4 stops counting engagement time, so a
    // page read for 20 minutes shows as ~30 s. These two events measure the real use:
    //   pdf_view  once per file, when the viewer has loaded it (file_url, file_name, page_path, bac_stream)
    //   pdf_read  the seconds spent inside the viewer (focus in the iframe while the tab is visible), sent in
    //             time_spent_seconds when the student leaves or hides the tab; only from 5 s, capped at 3 h.
    try {
        var frames = Array.prototype.filter.call(document.getElementsByTagName('iframe'), function (f) {
            return /drive\.google\.com\//.test(f.getAttribute('src') || '');
        });
        if (frames.length) {
            var viewed = {}, pending = {}, active = null, since = 0;
            var fileUrl = function (f) { return (f.getAttribute('src') || '').slice(0, 200); };
            var fileName = function () {
                var t = document.querySelector('.pdf-switcher-tab.active') || document.querySelector('.modern-section-header h2, h1');
                return t ? (t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100) : '';
            };
            var stop = function () {
                if (!active) return;
                var key = active.url;
                pending[key] = pending[key] || { secs: 0, name: active.name };
                pending[key].secs += (Date.now() - since) / 1000;
                active = null;
            };
            var start = function (f) {
                if (active || document.visibilityState === 'hidden') return;
                active = { url: fileUrl(f), name: fileName() };
                since = Date.now();
            };
            var flush = function () {
                stop();
                Object.keys(pending).forEach(function (url) {
                    var secs = Math.min(Math.round(pending[url].secs), 10800);
                    if (secs >= 5) {
                        push({ event: 'pdf_read', file_url: url, file_name: pending[url].name, time_spent_seconds: secs,
                               page_path: location.pathname, bac_stream: stream || '(none)' });
                        delete pending[url];
                    }
                });
            };
            var markViewed = function (f) {
                var url = fileUrl(f);
                if (url && !viewed[url]) {
                    viewed[url] = 1;
                    push({ event: 'pdf_view', file_url: url, file_name: fileName(), page_path: location.pathname, bac_stream: stream || '(none)' });
                }
            };
            frames.forEach(function (f) {
                f.addEventListener('load', function () {
                    if (active && active.url !== fileUrl(f)) stop();   /* the file tab was switched */
                    markViewed(f);
                });
            });
            // A tap or scroll inside the viewer moves focus into the iframe, so the page gets "blur".
            // (If the viewer finished loading before this script ran, the first use also counts as the view.)
            window.addEventListener('blur', function () {
                setTimeout(function () {
                    var el = document.activeElement;
                    if (el && frames.indexOf(el) !== -1) { markViewed(el); start(el); }
                }, 0);
            });
            window.addEventListener('focus', stop);
            document.addEventListener('visibilitychange', function () {
                if (document.visibilityState === 'hidden') flush();
                else {
                    var el = document.activeElement;
                    if (el && frames.indexOf(el) !== -1 && !document.hasFocus()) start(el);
                }
            });
            window.addEventListener('pagehide', flush);
        }
    } catch (err) {}
})();

/* Microsoft Clarity (heatmaps and recordings): loaded once the page is idle so it never competes with first interaction. */
(function clarityLoader() {
    if (window.clarity || /[?&]noclarity=1/.test(location.search)) return;
    function load() {
        try {
            (function (c, l, a, r, i, t, y) {
                c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
                t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
                y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
            })(window, document, 'clarity', 'script', 'zvhm4x4lli');
        } catch (e) { }
    }
    function whenIdle() { ('requestIdleCallback' in window) ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2500); }
    if (document.readyState === 'complete') whenIdle(); else window.addEventListener('load', whenIdle);
})();
