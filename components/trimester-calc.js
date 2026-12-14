/* BAC STORY | حاسبة معدل الفصل | المحرك + بطاقات المشاركة
 *
 * معدل المادة   = (التقويم المستمر + معدل الفروض + 2 × الاختبار) ÷ 4
 *                  (الفروض اختيارية: بدون فرض يصبح (التقويم + 2 × الاختبار) ÷ 3)
 * معدل الفصل    = مجموع (معدل المادة × المعامل) ÷ مجموع المعاملات
 *
 * The page HTML (tools/trimester-calculator/*.html) is rendered by the generator, so the subject
 * cards are real markup for search engines. This file reads that markup (data-key / data-coef /
 * data-dev / data-opt on each .tc-card), validates and calculates on "احسب المعدل" (same pattern and
 * error styles as the bac calculator), keeps grades in localStorage and builds the share cards.
 * html2canvas is loaded only after a successful calculation.
 */
(function (root) {
  'use strict';

  /* ── pure maths (also used by the Node test) ───────────────────────────── */
  function toNum(v) {
    if (v === '' || v == null) return NaN;
    return parseFloat(String(v).replace(',', '.'));
  }
  function r2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }

  function subjectAverage(cc, devoirs, ex) {
    if (!devoirs.length) return (cc + 2 * ex) / 3;
    var sum = 0, i;
    for (i = 0; i < devoirs.length; i++) sum += devoirs[i];
    var dAvg = sum / devoirs.length;
    return (cc + dAvg + 2 * ex) / 4;
  }

  /* items: [{avg, coef}] — each subject average is rounded to 2 decimals before the coefficient is applied */
  function trimesterAverage(items) {
    var pts = 0, coefs = 0, i;
    for (i = 0; i < items.length; i++) {
      pts += r2(items[i].avg) * items[i].coef;
      coefs += items[i].coef;
    }
    pts = r2(pts);
    return { points: pts, coefs: coefs, average: coefs > 0 ? r2(pts / coefs) : NaN };
  }

  var api = { toNum: toNum, r2: r2, subjectAverage: subjectAverage, trimesterAverage: trimesterAverage };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;
  root.TCCalc = api;

  /* ── DOM ───────────────────────────────────────────────────────────────── */
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn();
  }

  ready(function () {
    var app = document.getElementById('tcApp');
    if (!app) return;
    var stream = app.getAttribute('data-stream');
    var streamName = app.getAttribute('data-stream-name');
    var storeKey = 'bs_tc2_' + stream;
    var FIELDS = ['cc', 'd1', 'd2', 'ex'];
    var LABEL = { cc: 'التقويم', d1: 'الفرض', d2: 'الفرض الثاني', ex: 'الاختبار' };
    var $ = function (id) { return document.getElementById(id); };

    function devOf(el) { var n = parseInt(el.getAttribute('data-dev'), 10); return n === 1 || n === 2 ? n : 0; }
    var cards = [].slice.call(app.querySelectorAll('.tc-card')).map(function (el) {
      var ins = {}, wraps = {};
      [].slice.call(el.querySelectorAll('.tc-field')).forEach(function (w) {
        var f = w.getAttribute('data-f'); wraps[f] = w; ins[f] = w.querySelector('input');
      });
      return {
        el: el, key: el.getAttribute('data-key'), name: el.getAttribute('data-name'),
        coef: parseFloat(el.getAttribute('data-coef')), baseCoef: parseFloat(el.getAttribute('data-coef')),
        baseDev: devOf(el), dev: devOf(el),
        optional: el.getAttribute('data-opt') === '1', ins: ins, wraps: wraps,
        addBtn: el.querySelector('.tc-add-dev'), rmBtn: el.querySelector('.tc-rm'),
        coefBtn: el.querySelector('.tc-coef-btn'), coefTxt: el.querySelector('.tc-coef'), coefIn: el.querySelector('.tc-coef-in'),
        err: el.querySelector('.error-message')
      };
    });
    var firstIn = $('tcFirst'), lastIn = $('tcLast');
    var calc = { items: [], total: 0, res: null, rows: [] }, best = null, worst = null;

    function activeFields(c) { return c.dev === 2 ? ['cc', 'd1', 'd2', 'ex'] : c.dev === 1 ? ['cc', 'd1', 'ex'] : ['cc', 'ex']; }

    /* both homeworks are opt-in: 0, 1 or 2 are shown; a homework that is not added is not counted */
    function applyDevoirs(c) {
      c.wraps.d1.hidden = c.dev < 1;
      c.wraps.d2.hidden = c.dev < 2;
      c.addBtn.hidden = c.dev >= 2;
      c.addBtn.classList.toggle('wide', c.dev === 0);
      var lbl = c.dev === 0 ? 'إضافة فرض' : 'فرض ثانٍ';
      c.addBtn.querySelector('span').textContent = lbl;
      c.addBtn.setAttribute('aria-label', c.dev === 0 ? 'إضافة فرض' : 'إضافة فرض ثانٍ');
      if (c.dev < 2) c.ins.d2.value = '';
      if (c.dev < 1) c.ins.d1.value = '';
    }

    /* ── errors (same classes as the bac calculator: .error-message / .input-error / .card-error) ── */
    function clearCardError(c) {
      c.el.classList.remove('card-error');
      if (c.err) { c.err.classList.remove('visible'); c.err.innerHTML = ''; }
      FIELDS.forEach(function (f) { c.ins[f].classList.remove('input-error'); });
    }
    function showCardError(c, msg, bad) {
      c.el.classList.add('card-error');
      bad.forEach(function (i) { i.classList.add('input-error'); });
      if (c.err) { c.err.innerHTML = '<i class="fas fa-circle-exclamation"></i> ' + msg; c.err.classList.add('visible'); }
    }

    /* returns {status:'skip'|'ok'|'error', avg, msg, bad[]} */
    function readCard(c) {
      var fields = activeFields(c), vals = {}, empty = [], bad = [], i, f, inp, raw, n;
      for (i = 0; i < fields.length; i++) {
        f = fields[i]; inp = c.ins[f]; raw = inp.value;
        if (raw === '') { if (inp.validity && inp.validity.badInput) bad.push(inp); else empty.push(f); continue; }
        n = toNum(raw);
        if (isNaN(n) || n < 0 || n > 20) bad.push(inp); else vals[f] = n;
      }
      if (empty.length === fields.length && !bad.length) {
        if (c.optional) return { status: 'skip' };
        return { status: 'error', msg: 'الرجاء إدخال علامات هذه المادة', bad: fields.map(function (x) { return c.ins[x]; }) };
      }
      if (bad.length) return { status: 'error', msg: 'يجب أن تكون كل علامة بين 0 و 20', bad: bad };
      if (empty.length) {
        return { status: 'error', msg: 'أكمل: ' + empty.map(function (x) { return LABEL[x]; }).join('، '), bad: empty.map(function (x) { return c.ins[x]; }) };
      }
      var ds = []; if (c.dev >= 1) ds.push(vals.d1); if (c.dev === 2) ds.push(vals.d2);
      return { status: 'ok', avg: r2(subjectAverage(vals.cc, ds, vals.ex)) };
    }

    /* ── calculate ── */
    function calculate() {
      var items = [], rows = [], firstBad = null, total = 0;
      cards.forEach(function (c) {
        clearCardError(c);
        var r = readCard(c);
        if (r.status === 'error') {
          showCardError(c, r.msg, r.bad);
          if (!firstBad) firstBad = r.bad[0];
          return;
        }
        if (r.status === 'skip' || c.coef <= 0) return;
        total++;
        items.push({ avg: r.avg, coef: c.coef, card: c });
        rows.push({ name: c.name, coef: c.coef, avg: r.avg, ok: true });
      });
      if (firstBad) {
        var card = firstBad.closest('.tc-card');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { try { firstBad.focus({ preventScroll: true }); } catch (e) {} }, 350);
        return;
      }
      if (!items.length) return;
      calc = { items: items, total: total, res: trimesterAverage(items), rows: rows };
      best = worst = null;
      if (items.length > 1) {
        best = items.reduce(function (a, b) { return b.avg > a.avg ? b : a; });
        worst = items.reduce(function (a, b) { return b.avg < a.avg ? b : a; });
        if (best.avg === worst.avg) best = worst = null;
      }
      track();
      openShare('report');
    }

    /* ── saved grades ── */
    function save() {
      try {
        var d = { v: {}, dev: {}, coef: {}, fn: firstIn.value, ln: lastIn.value };
        cards.forEach(function (c) {
          var o = {}; FIELDS.forEach(function (f) { o[f] = c.ins[f].value; });
          d.v[c.key] = o; d.dev[c.key] = c.dev; if (c.coef !== c.baseCoef) d.coef[c.key] = c.coef;
        });
        localStorage.setItem(storeKey, JSON.stringify(d));
      } catch (e) {}
    }
    function load() {
      try {
        var d = JSON.parse(localStorage.getItem(storeKey) || 'null'); if (!d) return;
        cards.forEach(function (c) {
          var o = (d.v || {})[c.key] || {};
          FIELDS.forEach(function (f) { if (o[f] != null) c.ins[f].value = o[f]; });
          if (d.dev && (d.dev[c.key] === 0 || d.dev[c.key] === 1 || d.dev[c.key] === 2)) c.dev = d.dev[c.key];
          if (d.coef && d.coef[c.key] != null) setCoef(c, d.coef[c.key]);
        });
        firstIn.value = d.fn || ''; lastIn.value = d.ln || '';
      } catch (e) {}
    }
    function setCoef(c, v) {
      v = parseFloat(v); if (isNaN(v) || v < 0 || v > 30) return;
      c.coef = v; c.coefTxt.textContent = String(v); c.coefIn.value = String(v);
    }

    /* ── analytics (same event the bac calculator sends) ── */
    var tracked = false;
    function track() {
      if (tracked) return; tracked = true;
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_result', calc_type: 'trimester', bac_stream: stream }); } catch (e) {}
    }

    /* ── events ── */
    function cardOf(t) { var el = t.closest('.tc-card'); return el ? cards.filter(function (x) { return x.el === el; })[0] : null; }
    app.addEventListener('input', function (e) {
      var t = e.target, c = cardOf(t);
      if (t === firstIn || t === lastIn) { save(); return; }
      if (!c) return;
      if (t.classList.contains('tc-in')) {
        /* accept a decimal comma (12,5), Arabic comma and Arabic-Indic digits: normalise to 12.5 */
        var v = t.value.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
                       .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); })
                       .replace(/[,،٫]/g, '.').replace(/[^0-9.]/g, '');
        var dot = v.indexOf('.'); if (dot !== -1) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, '');
        if (v !== t.value) t.value = v;
      }
      if (t.classList.contains('tc-coef-in')) { if (t.value !== '') setCoef(c, t.value); }
      else clearCardError(c);
      save();
    });
    function endCoefEdit(c) { c.el.classList.remove('editing-coef'); c.coefIn.value = String(c.coef); }
    app.addEventListener('click', function (e) {
      var c = cardOf(e.target); if (!c) return;
      if (e.target.closest('.tc-add-dev')) { c.dev = Math.min(2, c.dev + 1); applyDevoirs(c); c.ins[c.dev === 2 ? 'd2' : 'd1'].focus(); save(); }
      else if (e.target.closest('.tc-rm')) {
        var which = e.target.closest('.tc-field').getAttribute('data-f');
        if (which === 'd1' && c.dev === 2) c.ins.d1.value = c.ins.d2.value;   /* removing the first keeps the second one's mark */
        c.dev = Math.max(0, c.dev - 1); applyDevoirs(c); clearCardError(c); save();
      }
      else if (e.target.closest('.tc-coef-btn')) { c.el.classList.add('editing-coef'); c.coefIn.focus(); c.coefIn.select(); }
    });
    app.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('tc-coef-in')) { var c = cardOf(e.target); if (c) endCoefEdit(c); } });
    app.addEventListener('keydown', function (e) {
      if (e.target.classList && e.target.classList.contains('tc-coef-in') && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); e.target.blur(); }
    });
    $('tcCalc').addEventListener('click', calculate);
    app.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('tc-in')) { e.preventDefault(); calculate(); }
    });
    function resetAll() {
      cards.forEach(function (c) {
        clearCardError(c);
        FIELDS.forEach(function (f) { c.ins[f].value = ''; });
        c.dev = c.baseDev; setCoef(c, c.baseCoef); applyDevoirs(c);
      });
      firstIn.value = ''; lastIn.value = '';
      tracked = false;
      try { localStorage.removeItem(storeKey); } catch (e) {}
      window.scrollTo({ top: app.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
    }
    $('tcReset').addEventListener('click', resetAll);

    /* ── share ───────────────────────────────────────────────────────────── */
    var overlay = $('tcOverlay'), tab = 'report', h2cPromise = null;
    function loadH2C() {
      if (window.html2canvas) return Promise.resolve();
      if (h2cPromise) return h2cPromise;
      h2cPromise = new Promise(function (res, rej) {
        var s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
        s.crossOrigin = 'anonymous'; s.onload = res; s.onerror = function () { h2cPromise = null; rej(); };
        document.head.appendChild(s);
      });
      return h2cPromise;
    }

    function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
    function fullName() { return [firstIn.value.trim(), lastIn.value.trim()].filter(Boolean).join(' '); }
    function topbar(sub) {
      return '<div class="bs-oeb-topbar"><div class="bs-oeb-topbar-glow"></div><div class="bs-oeb-brand-logo"><div class="bs-oeb-logo-text"><span class="bs-oeb-brand-name">BAC STORY</span><span class="bs-oeb-brand-tagline">' + sub + '</span></div></div>' +
        '<div class="bs-oeb-topbar-divider"><span class="bs-oeb-divider-line"></span><span class="bs-oeb-divider-dot">✦</span><span class="bs-oeb-divider-line"></span></div></div>';
    }
    function footer() {
      return '<div class="bs-oeb-footer-brand"><span class="bs-oeb-footer-line"></span><span class="bs-oeb-footer-link">bac-story.com</span><span class="bs-oeb-footer-line"></span></div>';
    }

    function buildReport() {
      var r = calc.res, partial = false;
      var meta = [['اللقب', esc(lastIn.value.trim() || '---')], ['الاسم', esc(firstIn.value.trim() || '---')], ['الشعبة', esc(streamName)], ['الموسم', '<bdi>2026 / 2027</bdi>']];
      var rows = calc.rows.map(function (x) {
        return '<tr class="' + (x.ok ? '' : 'na') + '"><td class="n">' + esc(x.name) + '</td><td>' + x.coef + '</td><td>' + (x.ok ? x.avg.toFixed(2) : '—') + '</td><td>' + (x.ok ? r2(x.avg * x.coef).toFixed(2) : '—') + '</td></tr>';
      }).join('');
      $('tcReportCard').innerHTML = topbar('كشف نقاط الفصل الأول') +
        '<div class="tc-rep-body"><div class="tc-rep-title">كشف نقاط الفصل الأول</div>' +
        '<div class="tc-rep-meta">' + meta.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
        '<table class="tc-rep-tbl"><thead><tr><th>المادة</th><th>المعامل</th><th>المعدل</th><th>المجموع</th></tr></thead><tbody>' + rows + '</tbody>' +
        '<tfoot><tr><td>المجموع</td><td>' + r.coefs + '</td><td></td><td>' + r.points.toFixed(2) + '</td></tr></tfoot></table>' +
        '<div class="tc-rep-avg"><span>' + (partial ? 'المعدل الجزئي للفصل' : 'معدل الفصل الأول') + '</span><div class="tc-rep-score"><b id="tcRepAvg">0.00</b><i>/ 20</i></div></div>' +
        (partial ? '<div class="tc-rep-note">محسوب على ' + calc.items.length + ' من ' + calc.total + ' مواد</div>' : '') +
        '</div>' + footer();
    }

    function buildModern() {
      var r = calc.res, circ = 2 * Math.PI * 62, off = circ * (1 - Math.min(1, r.average / 20));
      var nm = fullName();
      $('tcModernCard').innerHTML =
        '<div class="tc-mod-glow"></div>' +
        '<div class="tc-mod-brand"><span class="bs-oeb-brand-name">BAC STORY</span><span class="tc-mod-tag">منصة التميز في البكالوريا</span></div>' +
        '<div class="tc-mod-head"><div class="tc-mod-kicker">معدل الفصل الأول</div><div class="tc-mod-sub">' + esc(streamName) + (nm ? ' · ' + esc(nm) : '') + '</div></div>' +
        '<div class="tc-mod-ring"><svg viewBox="0 0 150 150" width="210" height="210" aria-hidden="true"><circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="11"/>' +
        '<circle cx="75" cy="75" r="62" fill="none" stroke="#ff6b35" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" transform="rotate(-90 75 75)"/></svg>' +
        '<div class="tc-mod-num"><b id="tcModAvg">0.00</b><span>من 20</span></div></div>' +
        '<div class="tc-mod-chips"><div><b>' + r.points.toFixed(2) + '</b><span>مجموع النقاط</span></div><div><b>' + r.coefs + '</b><span>مجموع المعاملات</span></div><div><b>' + calc.items.length + '</b><span>مواد محسوبة</span></div></div>' +
        '<div class="tc-mod-foot">bac-story.com' + '</div>';
    }

    function countUp(id, target) {
      var el = $(id); if (!el) return; var t0 = null, dur = 1100;
      function tick(ts) {
        if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(2); if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    function pill() {
      var p = $('tcPill'), b = $(tab === 'report' ? 'tcTabReport' : 'tcTabModern');
      if (!p || !b) return; var bar = b.parentElement, br = bar.getBoundingClientRect(), r = b.getBoundingClientRect();
      p.style.width = r.width + 'px'; p.style.left = (r.left - br.left) + 'px';
    }
    function showTab(t) {
      tab = t;
      $('tcTabReport').classList.toggle('active', t === 'report'); $('tcTabModern').classList.toggle('active', t === 'modern');
      $('tcWrapReport').style.display = t === 'report' ? 'flex' : 'none'; $('tcWrapModern').style.display = t === 'modern' ? 'flex' : 'none';
      pill(); overlay.scrollTo({ top: 0 });
      countUp(t === 'report' ? 'tcRepAvg' : 'tcModAvg', calc.res.average);
    }
    function openShare(t) {
      if (!calc.res) return;
      buildReport(); buildModern(); loadH2C().catch(function () {});
      overlay.style.display = 'flex'; document.body.style.overflow = 'hidden';
      showTab(t || 'report');
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_share_open', calc_type: 'trimester', bac_stream: stream }); } catch (e) {}
    }
    function closeShare() { overlay.style.display = 'none'; document.body.style.overflow = ''; }
    $('tcClose').addEventListener('click', closeShare);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeShare(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.style.display === 'flex') closeShare(); });
    $('tcTabReport').addEventListener('click', function () { showTab('report'); });
    $('tcTabModern').addEventListener('click', function () { showTab('modern'); });
    window.addEventListener('resize', function () { if (overlay.style.display === 'flex') pill(); });

    function capture(elId) {
      var el = $(elId);
      return loadH2C().then(function () { return document.fonts && document.fonts.ready; }).then(function () {
        var pad = 28;
        return window.html2canvas(el, { scale: 3, useCORS: true, backgroundColor: null, logging: false, x: -pad, y: -pad, width: el.offsetWidth + pad * 2, height: el.offsetHeight + pad * 2 });
      }).then(function (raw) {
        var sp = 60, out = document.createElement('canvas'); out.width = raw.width + sp * 2; out.height = raw.height + sp * 2;
        var ctx = out.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, out.width, out.height);
        ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 80; ctx.shadowOffsetY = 20; ctx.drawImage(raw, sp, sp);
        return out;
      });
    }
    function fileName(prefix) {
      var n = fullName().replace(/\s+/g, '-');
      return prefix + (n ? '-' + n : '') + '-bacstory.png';
    }
    function act(btn, busyHTML, fn) {
      var orig = btn.innerHTML; btn.classList.add('loading'); btn.disabled = true; btn.innerHTML = busyHTML;
      fn().catch(function () {}).then(function () { btn.classList.remove('loading'); btn.disabled = false; btn.innerHTML = orig; });
    }
    function download(canvas, name) { var a = document.createElement('a'); a.download = name; a.href = canvas.toDataURL('image/png', 1); a.click(); }
    function bind(btnId, elId, prefix, mode) {
      $(btnId).addEventListener('click', function () {
        var btn = this, name = fileName(prefix);
        try { (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_share', calc_type: 'trimester', bac_stream: stream, share_style: elId === 'tcReportCard' ? 'report' : 'modern', share_action: mode }); } catch (e) {}
        act(btn, '<i class="fas fa-spinner fa-spin"></i> جاري التحضير...', function () {
          return capture(elId).then(function (canvas) {
            if (mode === 'save') { download(canvas, name); return; }
            return new Promise(function (resolve) {
              canvas.toBlob(function (blob) {
                var file = new File([blob], name, { type: 'image/png' });
                var data = { files: [file], title: 'معدلي في الفصل الأول', text: 'شوف معدلي في الفصل الأول على BAC STORY' };
                if (navigator.canShare && navigator.canShare(data)) navigator.share(data).catch(function () {}).then(resolve);
                else { download(canvas, name); resolve(); }
              }, 'image/png');
            });
          });
        });
      });
    }
    bind('tcShareReport', 'tcReportCard', 'كشف-نقاط-الفصل-الأول', 'share');
    bind('tcSaveReport', 'tcReportCard', 'كشف-نقاط-الفصل-الأول', 'save');
    bind('tcShareModern', 'tcModernCard', 'معدل-الفصل-الأول', 'share');
    bind('tcSaveModern', 'tcModernCard', 'معدل-الفصل-الأول', 'save');

    /* start */
    load();
    cards.forEach(applyDevoirs);
  });
})(typeof window !== 'undefined' ? window : globalThis);
