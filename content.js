/**
 * i18n + helpers for SEO / content pages.
 * Reads #page-i18n JSON. Uses localStorage planit-lang (same as home).
 * Non-ES languages: chrome + full article body in that language (fallback EN).
 */
(function () {
  const SUPPORTED = ['es', 'en', 'fr', 'de', 'pt', 'it'];
  const packEl = document.getElementById('page-i18n');
  if (!packEl) {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    return;
  }

  let pack;
  try {
    pack = JSON.parse(packEl.textContent);
  } catch {
    return;
  }

  const prefix = pack.prefix || '../';

  function resolveLang() {
    const saved = localStorage.getItem('planit-lang');
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || 'es').toLowerCase();
    const short = nav.slice(0, 2);
    return SUPPORTED.includes(short) ? short : 'en';
  }

  function chromeFor(lang) {
    return (pack.chrome && (pack.chrome[lang] || pack.chrome.en || pack.chrome.es)) || {};
  }

  function pageContent(lang) {
    if (!pack.page) return null;
    return pack.page[lang] || pack.page.en || pack.page.es || null;
  }

  function applyChrome(lang) {
    const c = chromeFor(lang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (c[key] != null) el.textContent = c[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (c[key] != null) el.innerHTML = String(c[key]).replace(/__PREFIX__/g, prefix);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (c[key] != null) el.setAttribute('placeholder', c[key]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (c[key] != null) el.setAttribute('aria-label', c[key]);
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderFaq(list) {
    const wrap = document.getElementById('page-faq');
    const listEl = document.getElementById('page-faq-list');
    if (!wrap) return;
    if (!list || !list.length) {
      wrap.hidden = true;
      if (listEl) listEl.innerHTML = '';
      return;
    }
    wrap.hidden = false;
    if (!listEl) return;
    listEl.innerHTML = list
      .map(
        (f) =>
          `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`
      )
      .join('');
  }

  function renderRelated(list) {
    const wrap = document.getElementById('page-related');
    const grid = document.getElementById('page-related-grid');
    if (!wrap) return;
    if (!list || !list.length) {
      wrap.hidden = true;
      if (grid) grid.innerHTML = '';
      return;
    }
    wrap.hidden = false;
    if (!grid) return;
    grid.innerHTML = list
      .map(
        (r) =>
          `<a class="related-card" href="${prefix}${r.href}"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.desc)}</span></a>`
      )
      .join('');
  }

  function applyPage(lang) {
    const content = pageContent(lang);
    if (!content) return;

    const h1 = document.getElementById('page-h1');
    const lede = document.getElementById('page-lede');
    const eyebrow = document.getElementById('page-eyebrow');
    const body = document.getElementById('page-body');
    const crumb = document.getElementById('page-crumb-current');

    if (h1 && content.h1) h1.textContent = content.h1;
    if (lede && content.lede) lede.textContent = content.lede;
    if (eyebrow && content.eyebrow) eyebrow.textContent = content.eyebrow;
    if (crumb && content.h1) crumb.textContent = content.h1;
    if (body && content.bodyHtml) body.innerHTML = content.bodyHtml;

    if (content.title) document.title = content.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && content.description) metaDesc.setAttribute('content', content.description);

    renderFaq(content.faq || []);
    renderRelated(content.related || []);
  }

  function applyMia(lang) {
    if (!pack.miaDemo) return;
    const demo = pack.miaDemo[lang] || pack.miaDemo.en || pack.miaDemo.es;
    if (!demo) return;
    window.__PLANIT_MIA_PACK__ = demo;
    if (typeof window.__PLANIT_MIA_RESET__ === 'function') {
      window.__PLANIT_MIA_RESET__();
    } else {
      document.dispatchEvent(new CustomEvent('planit:mia-ready'));
    }
  }

  function setContentLanguage(lang) {
    const resolved = SUPPORTED.includes(lang) ? lang : 'en';
    localStorage.setItem('planit-lang', resolved);
    document.documentElement.lang = resolved;

    applyChrome(resolved);
    applyPage(resolved);
    applyMia(resolved);
    document.dispatchEvent(new CustomEvent('planit:langchange'));

    const consent = document.getElementById('consent-language-field');
    if (consent) consent.value = resolved;

    const sw = document.getElementById('content-lang-switcher');
    if (sw) sw.value = resolved;

    const homeSw = document.getElementById('language-switcher');
    if (homeSw) homeSw.value = resolved;
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const initial = resolveLang();
  setContentLanguage(initial);

  const sw = document.getElementById('content-lang-switcher');
  if (sw) {
    sw.addEventListener('change', (e) => setContentLanguage(e.target.value));
  }

  // Avoid double-binding waitlist: site.js handles it when present.
})();
