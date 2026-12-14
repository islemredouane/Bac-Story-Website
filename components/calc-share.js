/* BAC STORY | share button for the calculators.
 * Same behaviour as the countdown page: opens the site's share card (script.js, window._openShareCard)
 * with a ready message; falls back to the native share sheet. The button is plain markup
 * (<button data-calc-share data-share-msg="..." data-share-sub="...">), so this file only wires clicks. */
(function () {
  'use strict';
  var wrapped = false;
  function pageUrl() {
    var c = document.querySelector('link[rel="canonical"]');
    return (c && c.href) || (location.origin + location.pathname);
  }
  function track(btn) {
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'calculator_page_share', link_name: btn.getAttribute('data-share-type') || 'calculator' }); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-calc-share]');
    if (!btn) return;
    var msg = btn.getAttribute('data-share-msg') || '', sub = btn.getAttribute('data-share-sub') || '', url = pageUrl();
    track(btn);
    /* Telegram's own share link puts the link above the text; send message + link as one text so it reads in order */
    if (!wrapped && typeof window.scShare === 'function') {
      wrapped = true;
      var base = window.scShare;
      window.scShare = function (type) {
        if (type === 'tg' && window.__calcShareMsg) {
          window.open('https://t.me/share/url?url=' + encodeURIComponent(window.__calcShareMsg + '\n' + url), '_blank', 'noopener');
          return;
        }
        return base.apply(this, arguments);
      };
    }
    window.__calcShareMsg = msg;
    if (typeof window._openShareCard === 'function') {
      window._openShareCard(msg, url);
      var head = document.querySelector('.share-card__hero-text strong');
      var s = document.getElementById('sc-subject');
      if (head) head.textContent = 'شارك الحاسبة';
      if (s && sub) s.textContent = sub;
    } else if (navigator.share) {
      navigator.share({ title: 'BAC STORY', text: msg, url: url }).catch(function () {});
    }
  });
})();
