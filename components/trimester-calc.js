/* BAC STORY | حاسبة معدل الفصل | المحرك + بطاقات المشاركة
 *
 * معدل المادة   = (التقويم المستمر + معدل الفروض + 2 × الاختبار) ÷ 4
 * معدل الفصل    = مجموع (معدل المادة × المعامل) ÷ مجموع المعاملات
 *
 * The page HTML (components/…/tools/trimester-calculator/*.html) is rendered by the generator,
 * so the subject cards are real markup for search engines. This file only reads that markup
 * (data-key / data-coef / data-dev / data-opt on each .tc-card) and adds the live calculation,
 * saved grades, and the share cards. html2canvas is loaded only when someone opens the share view.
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
    var storeKey = 'bs_tc1_' + stream;
    var $ = function (id) { return document.getElementById(id); };

    /* cards */
    var cards = [].slice.call(app.querySelectorAll('.tc-card')).map(function (el) {
      var ins = {};
      [].slice.call(el.querySelectorAll('.tc-in')).forEach(function (i) { ins[i.getAttribute('data-f')] = i; });
      return {
        el: el,
        key: el.getAttribute('data-key'),
        name: el.getAttribute('data-name'),
        coef: parseFloat(el.getAttribute('data-coef')),
        baseCoef: parseFloat(el.getAttribute('data-coef')),
        dev: parseInt(el.getAttribute('data-dev'), 10) || 1,
        optional: el.getAttribute('data-opt') === '1',
        tz: el.getAttribute('data-tz') === '1',
        ins: ins,
        coefIn: el.querySelector('.tc-coef-in'),
        coefTxt: el.querySelector('.tc-coef'),
        avgEl: el.querySelector('.tc-subj-avg b'),
        devBtn: el.querySelector('.tc-devoir-toggle'),
        msg: el.querySelector('.tc-card-msg')
      };
    });
    var tzToggle = $('tcTzToggle');
    var firstIn = $('tcFirst'), lastIn = $('tcLast');
    var calc = { items: [], pending: 0, total: 0, res: null };

    function tzOn() { return !tzToggle || tzToggle.checked; }
    function activeFields(c) { return c.dev === 2 ? ['cc', 'd1', 'd2', 'ex'] : ['cc', 'd1', 'ex']; }

    function applyDevoirs(c) {
      var d2 = c.ins.d2;
      if (d2) {
        d2.closest('.tc-field').hidden = c.dev !== 2;
        if (c.dev !== 2) d2.value = '';
      }
      c.el.querySelector('.tc-fields').setAttribute('data-n', String(c.dev === 2 ? 4 : 3));
      if (c.devBtn) c.devBtn.innerHTML = c.dev === 2
        ? '<i class="fas fa-minus" aria-hidden="true"></i> حذف الفرض الثاني'
        : '<i class="fas fa-plus" aria-hidden="true"></i> إضافة فرض ثانٍ';
    }

    /* ── read one card ── */
    function readCard(c) {
      var vals = {}, filled = 0, bad = false, fields = activeFields(c);
      fields.forEach(function (f) {
        var inp = c.ins[f], raw = inp.value, n;
        inp.classList.remove('input-error');
        if (raw === '') return;
        filled++;
        n = toNum(raw);
        if (isNaN(n) || n < 0 || n > 20) { bad = true; inp.classList.add('input-error'); return; }
        vals[f] = n;
      });
      var status = bad ? 'error' : filled === 0 ? 'empty' : filled < fields.length ? 'partial' : 'ok';
      var avg = NaN;
      if (status === 'ok') {
        var ds = [vals.d1]; if (c.dev === 2) ds.push(vals.d2);
        avg = r2(subjectAverage(vals.cc, ds, vals.ex));
      }
      return { status: status, avg: avg };
    }

    var best = null, worst = null;
    function recalc() {
      var items = [], pending = 0, total = 0, rows = [];
      cards.forEach(function (c) {
        if (c.tz && !tzOn()) { c.el.hidden = true; return; }
        c.el.hidden = false;
        var r = readCard(c);
        c.state = r;
        c.el.classList.toggle('is-done', r.status === 'ok');
        c.el.classList.toggle('card-error', r.status === 'error');
        if (c.avgEl) c.avgEl.textContent = r.status === 'ok' ? r.avg.toFixed(2) : '—';
        if (c.msg) c.msg.textContent = r.status === 'error' ? 'كل علامة يجب أن تكون بين 0 و 20'
          : r.status === 'partial' ? 'أكمل بقية الحقول لحساب معدل المادة' : '';
        if (c.coef <= 0) return;
        if (r.status === 'empty' && c.optional) return;           /* exempt / not studied: ignored */
        total++;
        if (r.status === 'ok') { items.push({ avg: r.avg, coef: c.coef, card: c }); rows.push({ name: c.name, coef: c.coef, avg: r.avg, ok: true }); }
        else { pending++; rows.push({ name: c.name, coef: c.coef, avg: NaN, ok: false }); }
      });
      var res = items.length ? trimesterAverage(items) : null;
      calc = { items: items, pending: pending, total: total, res: res, rows: rows };
      best = worst = null;
      if (items.length > 1) {
        best = items.reduce(function (a, b) { return b.avg > a.avg ? b : a; });
        worst = items.reduce(function (a, b) { return b.avg < a.avg ? b : a; });
        if (best.avg === worst.avg) best = worst = null;
      }
      render();
      save();
      track();
    }

    /* ── result panel ── */
    var avgEl = $('tcAvg'), msgEl = $('tcMsg'), barEl = $('tcBar'), ptsEl = $('tcPts'), coefEl = $('tcCoefs'), cntEl = $('tcCount');
    var dockAvg = $('tcDockAvg'), bestEl = $('tcBest'), worstEl = $('tcWorst'), shareBtn = $('tcShare'), panel = $('tcResult');
    function render() {
      var r = calc.res;
      panel.classList.toggle('has-result', !!r);
      avgEl.textContent = r ? r.average.toFixed(2) : '--.--';
      if (dockAvg) dockAvg.textContent = avgEl.textContent;
      ptsEl.textContent = r ? r.points.toFixed(2) : '0';
      coefEl.textContent = r ? String(r.coefs) : '0';
      cntEl.textContent = calc.items.length + ' / ' + calc.total;
      barEl.style.width = r ? Math.min(100, r.average / 20 * 100) + '%' : '0%';
      barEl.classList.toggle('low', !!r && r.average < 10);
      if (!r) msgEl.textContent = 'أدخل علامات مادة واحدة على الأقل لتظهر نتيجتك مباشرة';
      else if (calc.pending > 0) msgEl.textContent = 'معدل جزئي محسوب على ' + calc.items.length + ' من ' + calc.total + ' مواد. أكمل بقية المواد للحصول على معدلك الفصلي الكامل.';
      else msgEl.textContent = r.average >= 10 ? 'معدلك الفصلي فوق 10/20' : 'معدلك الفصلي تحت 10/20، راجع المواد الأقل علامة';
      bestEl.textContent = best ? best.card.name + ' (' + best.avg.toFixed(2) + ')' : '—';
      worstEl.textContent = worst ? worst.card.name + ' (' + worst.avg.toFixed(2) + ')' : '—';
      shareBtn.disabled = !r;
    }

    /* ── saved grades ── */
    function save() {
      try {
        var d = { v: {}, dev: {}, coef: {}, tz: tzToggle ? tzToggle.checked : false, fn: firstIn.value, ln: lastIn.value };
        cards.forEach(function (c) {
          var o = {}; ['cc', 'd1', 'd2', 'ex'].forEach(function (f) { if (c.ins[f]) o[f] = c.ins[f].value; });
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
          ['cc', 'd1', 'd2', 'ex'].forEach(function (f) { if (c.ins[f] && o[f] != null) c.ins[f].value = o[f]; });
          if (d.dev && (d.dev[c.key] === 1 || d.dev[c.key] === 2)) c.dev = d.dev[c.key];
          if (d.coef && d.coef[c.key] != null) setCoef(c, d.coef[c.key]);
        });
        if (tzToggle) tzToggle.checked = !!d.tz;
        firstIn.value = d.fn || ''; lastIn.value = d.ln || '';
      } catch (e) {}
    }
    function setCoef(c, v) {
      v = parseFloat(v); if (isNaN(v) || v < 0 || v > 30) return;
      c.coef = v; c.coefTxt.textContent = String(v); if (c.coefIn) c.coefIn.value = String(v);
    }

    /* ── analytics (same event the bac calculator sends) ── */
    var tracked = false, tTimer = null;
    function track() {
      if (tracked || !calc.res) return;
      clearTimeout(tTimer);
      tTimer = setTimeout(function () {
        if (tracked) return; tracked = true;
        try { (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_result', calc_type: 'trimester', bac_stream: stream }); } catch (e) {}
      }, 2500);
    }

    /* ── events ── */
    app.addEventListener('input', function (e) {
      var t = e.target;
      if (t.classList.contains('tc-in')) recalc();
      else if (t.classList.contains('tc-coef-in')) {
        var c = cards.filter(function (x) { return x.coefIn === t; })[0];
        if (c && t.value !== '') { setCoef(c, t.value); recalc(); }
      } else if (t === firstIn || t === lastIn) save();
    });
    app.addEventListener('click', function (e) {
      var b = e.target.closest('.tc-devoir-toggle');
      if (b) {
        var c = cards.filter(function (x) { return x.devBtn === b; })[0];
        c.dev = c.dev === 2 ? 1 : 2; applyDevoirs(c); recalc();
      }
    });
    if (tzToggle) tzToggle.addEventListener('change', recalc);
    var editBtn = $('tcEditCoef');
    if (editBtn) editBtn.addEventListener('click', function () {
      var on = !app.classList.contains('edit-coef');
      app.classList.toggle('edit-coef', on);
      editBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      editBtn.innerHTML = on ? '<i class="fas fa-check" aria-hidden="true"></i> تم تعديل المعاملات' : '<i class="fas fa-pen-to-square" aria-hidden="true"></i> عدّل المعاملات';
    });
    $('tcReset').addEventListener('click', function () {
      cards.forEach(function (c) {
        Object.keys(c.ins).forEach(function (f) { c.ins[f].value = ''; });
        c.dev = parseInt(c.el.getAttribute('data-dev'), 10) || 1; setCoef(c, c.baseCoef); applyDevoirs(c);
      });
      if (tzToggle) tzToggle.checked = false;
      tracked = false;
      try { localStorage.removeItem(storeKey); } catch (e) {}
      recalc();
      window.scrollTo({ top: app.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
    });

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
    shareBtn.addEventListener('pointerenter', loadH2C, { once: true });
    shareBtn.addEventListener('focus', loadH2C, { once: true });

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
      var r = calc.res, partial = calc.pending > 0;
      var meta = [['اللقب', esc(lastIn.value.trim() || '---')], ['الاسم', esc(firstIn.value.trim() || '---')], ['الشعبة', esc(streamName)], ['الموسم', '<bdi>2026 / 2027</bdi>']];
      var rows = calc.rows.map(function (x) {
        return '<tr class="' + (x.ok ? '' : 'na') + '"><td class="n">' + esc(x.name) + '</td><td>' + x.coef + '</td><td>' + (x.ok ? x.avg.toFixed(2) : '—') + '</td><td>' + (x.ok ? r2(x.avg * x.coef).toFixed(2) : '—') + '</td></tr>';
      }).join('');
      $('tcReportCard').innerHTML = topbar('كشف نقاط الفصل الأول') +
        '<div class="tc-rep-body"><div class="tc-rep-title">كشف نقاط الفصل الأول</div>' +
        '<div class="tc-rep-meta">' + meta.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
        '<table class="tc-rep-tbl"><thead><tr><th>المادة</th><th>المعامل</th><th>المعدل</th><th>المجموع</th></tr></thead><tbody>' + rows + '</tbody>' +
        '<tfoot><tr><td>المجموع</td><td>' + r.coefs + '</td><td></td><td>' + r.points.toFixed(2) + '</td></tr></tfoot></table>' +
        '<div class="tc-rep-avg"><span>' + (partial ? 'المعدل الجزئي للفصل' : 'معدل الفصل الأول') + '</span><b id="tcRepAvg">0.00</b><i>/ 20</i></div>' +
        (partial ? '<div class="tc-rep-note">محسوب على ' + calc.items.length + ' من ' + calc.total + ' مواد</div>' : '') +
        '<div class="tc-rep-note">حساب تقديري غير رسمي</div></div>' + footer();
    }

    function buildModern() {
      var r = calc.res, circ = 2 * Math.PI * 62, off = circ * (1 - Math.min(1, r.average / 20));
      var nm = fullName();
      $('tcModernCard').innerHTML =
        '<div class="tc-mod-glow"></div>' +
        '<div class="tc-mod-brand"><span class="bs-oeb-brand-name">BAC STORY</span><span class="tc-mod-tag">منصة التميز في البكالوريا</span></div>' +
        '<div class="tc-mod-head"><div class="tc-mod-kicker">معدل الفصل الأول</div><div class="tc-mod-sub">' + esc(streamName) + (nm ? ' · ' + esc(nm) : '') + '</div></div>' +
        '<div class="tc-mod-ring"><svg viewBox="0 0 150 150" width="210" height="210" aria-hidden="true"><circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="11"/>' +
        '<circle cx="75" cy="75" r="62" fill="none" stroke="#ff8a5c" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" transform="rotate(-90 75 75)"/></svg>' +
        '<div class="tc-mod-num"><b id="tcModAvg">0.00</b><span>من 20</span></div></div>' +
        '<div class="tc-mod-chips"><div><b>' + r.points.toFixed(2) + '</b><span>مجموع النقاط</span></div><div><b>' + r.coefs + '</b><span>مجموع المعاملات</span></div><div><b>' + calc.items.length + '</b><span>مواد محسوبة</span></div></div>' +
        (best ? '<div class="tc-mod-bw"><div class="up"><span>الأقوى</span><b>' + esc(best.card.name) + ' · ' + best.avg.toFixed(2) + '</b></div><div class="dn"><span>الأضعف</span><b>' + esc(worst.card.name) + ' · ' + worst.avg.toFixed(2) + '</b></div></div>' : '') +
        '<div class="tc-mod-foot">bac-story.com' + (calc.pending > 0 ? ' · معدل جزئي' : '') + '</div>';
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
    function openShare() {
      if (!calc.res) return;
      buildReport(); buildModern(); loadH2C().catch(function () {});
      overlay.style.display = 'flex'; document.body.style.overflow = 'hidden';
      showTab('report');
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_share_open', calc_type: 'trimester', bac_stream: stream }); } catch (e) {}
    }
    function closeShare() { overlay.style.display = 'none'; document.body.style.overflow = ''; }
    shareBtn.addEventListener('click', openShare);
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
    recalc();
  });
})(typeof window !== 'undefined' ? window : globalThis);
