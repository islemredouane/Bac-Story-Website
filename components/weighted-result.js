/* BAC STORY | result view of the weighted-average calculators.
 *
 * Same pattern as the trimester calculator: the result opens in the share overlay as a modern card
 * (ring and stat chips) with Share / Save buttons, instead of a block under the form.
 * The page calls WCResult.show('13.67') after it has validated and calculated; everything else
 * (stream name and the marks entered) is read from the page, so the six pages stay identical.
 * html2canvas is loaded only when the overlay opens. */
(function () {
  'use strict';
  var overlay, card, h2cPromise, tracked = false;
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }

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

  function build() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.id = 'wcOverlay'; overlay.className = 'bs-reveal-overlay'; overlay.style.display = 'none';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true'); overlay.setAttribute('aria-label', 'نتيجة المعدل الموزون');
    overlay.innerHTML =
      '<div class="bs-reveal-shell">' +
        '<div class="bs-tab-row"><button type="button" class="bs-reveal-close bs-reveal-close--inline" id="wcClose" aria-label="إغلاق">✕</button></div>' +
        '<div class="rc-wrap rc-only">' +
          '<div class="rc-mod" id="wcCard"></div>' +
          '<div class="bs-oeb-actions">' +
            '<button type="button" class="bs-dl-btn" id="wcShare"><i class="fas fa-share-alt"></i> مشاركة</button>' +
            '<button type="button" class="bs-dl-btn bs-dl-secondary" id="wcSave"><i class="fas fa-download"></i> حفظ</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    card = $('wcCard');
    $('wcClose').addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.style.display === 'flex') close(); });
    bind('wcShare', 'share'); bind('wcSave', 'save');
  }
  function close() { overlay.style.display = 'none'; document.body.style.overflow = ''; }

  /* everything shown on the card comes from the page itself */
  function readPage() {
    var h2 = document.querySelector('.calculator-header h2');
    var sub = h2 ? h2.textContent.replace(/^\s*المعدل الموزون\s*[—-]\s*/, '').trim() : '';
    var chips = [].slice.call(document.querySelectorAll('#wc-inputs .subject-card')).map(function (c) {
      var n = c.querySelector('.subject-name'), i = c.querySelector('input'), v = i ? parseFloat(i.value) : NaN;
      return n && !isNaN(v) ? { l: n.textContent.trim(), v: v.toFixed(2) } : null;
    }).filter(Boolean);
    return { sub: sub, chips: chips };
  }

  function render(avg, d) {
    var circ = 2 * Math.PI * 62, off = circ * (1 - Math.max(0, Math.min(20, avg)) / 20);
    var n = d.chips.length;
    card.innerHTML =
      '<div class="rc-mod-glow"></div>' +
      '<div class="rc-mod-brand"><span class="bs-oeb-brand-name">BAC STORY</span><span class="rc-mod-tag">منصة التميز في البكالوريا</span></div>' +
      '<div class="rc-mod-head"><div class="rc-mod-kicker">المعدل الموزون</div><div class="rc-mod-sub">' + esc(d.sub) + '</div></div>' +
      '<div class="rc-mod-ring"><svg viewBox="0 0 150 150" width="210" height="210" aria-hidden="true"><circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="11"/>' +
      '<circle cx="75" cy="75" r="62" fill="none" stroke="#ff6b35" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '" transform="rotate(-90 75 75)"/></svg>' +
      '<div class="rc-mod-num"><b id="wcAvg">0.00</b><span>من 20</span></div></div>' +
      (n ? '<div class="rc-mod-chips rc-' + n + '">' + d.chips.map(function (c) { return '<div><b>' + c.v + '</b><span>' + esc(c.l) + '</span></div>'; }).join('') + '</div>' : '') +
      '<div class="rc-mod-foot">bac-story.com</div>';
  }

  function countUp(target) {
    var el = $('wcAvg'); if (!el) return; var t0 = null, dur = 1100;
    function tick(ts) {
      if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(2); if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function track(ev, extra) {
    try { var o = { event: ev, calc_type: 'weighted', calculator: 'weighted', weighted_field: location.pathname.split('/').pop() }; for (var k in extra) o[k] = extra[k]; (window.dataLayer = window.dataLayer || []).push(o); } catch (e) {}
  }

  function show(avgStr) {
    var avg = parseFloat(avgStr); if (isNaN(avg)) return;
    build(); render(avg, readPage());
    loadH2C().catch(function () {});
    overlay.style.display = 'flex'; document.body.style.overflow = 'hidden'; overlay.scrollTo({ top: 0 });
    countUp(avg);
    if (!tracked) { tracked = true; track('calculator_result'); }
    track('calculator_share_open');
  }

  function capture() {
    return loadH2C().then(function () { return document.fonts && document.fonts.ready; }).then(function () {
      var pad = 28;
      return window.html2canvas(card, { scale: 3, useCORS: true, backgroundColor: null, logging: false, x: -pad, y: -pad, width: card.offsetWidth + pad * 2, height: card.offsetHeight + pad * 2 });
    }).then(function (raw) {
      var sp = 60, out = document.createElement('canvas'); out.width = raw.width + sp * 2; out.height = raw.height + sp * 2;
      var ctx = out.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, out.width, out.height);
      ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 80; ctx.shadowOffsetY = 20; ctx.drawImage(raw, sp, sp);
      return out;
    });
  }
  function download(canvas, name) { var a = document.createElement('a'); a.download = name; a.href = canvas.toDataURL('image/png', 1); a.click(); }
  function bind(id, mode) {
    $(id).addEventListener('click', function () {
      var btn = this, orig = btn.innerHTML, name = 'المعدل-الموزون-bacstory.png';
      track('calculator_share', { share_action: mode });
      btn.classList.add('loading'); btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحضير...';
      capture().then(function (canvas) {
        if (mode === 'save') { download(canvas, name); return; }
        return new Promise(function (resolve) {
          canvas.toBlob(function (blob) {
            var file = new File([blob], name, { type: 'image/png' });
            var data = { files: [file], title: 'معدلي الموزون', text: 'شوف معدلي الموزون على BAC STORY' };
            if (navigator.canShare && navigator.canShare(data)) navigator.share(data).catch(function () {}).then(resolve);
            else { download(canvas, name); resolve(); }
          }, 'image/png');
        });
      }).catch(function () {}).then(function () { btn.classList.remove('loading'); btn.disabled = false; btn.innerHTML = orig; });
    });
  }

  window.WCResult = { show: show };
})();
