/**
 * i18n for static legal pages (/terminos/, /privacidad/, /aviso-legal/, /cookies/).
 * Uses localStorage planit-lang + LEGAL_TEXTS from legal.js.
 */
(function () {
  const SUPPORTED = ['es', 'en', 'fr', 'de', 'pt', 'it'];
  const packEl = document.getElementById('legal-page-i18n');
  if (!packEl || typeof LEGAL_TEXTS === 'undefined') {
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

  const docKey = pack.docKey;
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

  function docFor(lang) {
    const packLang = LEGAL_TEXTS[lang] || LEGAL_TEXTS.en || LEGAL_TEXTS.es;
    return packLang && packLang[docKey];
  }

  function linkify(html) {
    return String(html)
      .replace(
        /<span class="modal-link" data-type="privacy">([^<]+)<\/span>/g,
        '<a href="' + prefix + 'privacidad/">$1</a>'
      )
      .replace(
        /<span class="modal-link" data-type="terms">([^<]+)<\/span>/g,
        '<a href="' + prefix + 'terminos/">$1</a>'
      )
      .replace(
        /<span class="modal-link" data-type="legal">([^<]+)<\/span>/g,
        '<a href="' + prefix + 'aviso-legal/">$1</a>'
      )
      .replace(
        /<span class="modal-link" data-type="cookies">([^<]+)<\/span>/g,
        '<a href="' + prefix + 'cookies/">$1</a>'
      );
  }

  function applyChrome(lang) {
    const c = chromeFor(lang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (c[key] != null) el.textContent = c[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (c[key] != null) el.setAttribute('aria-label', c[key]);
    });
  }

  function applyDoc(lang) {
    const doc = docFor(lang);
    if (!doc) return;
    const titleEl = document.getElementById('legal-title');
    const bodyEl = document.getElementById('legal-body');
    const crumb = document.getElementById('legal-crumb');
    if (titleEl) titleEl.textContent = doc.title;
    if (bodyEl) bodyEl.innerHTML = linkify(doc.content);
    if (crumb) crumb.textContent = doc.title;
    document.title = doc.title + ' | Planit (getplanit.app)';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', doc.title + ' — Planit / getplanit.app. Buildit Labs.');
  }

  function setLegalLanguage(lang) {
    const resolved = SUPPORTED.includes(lang) ? lang : 'en';
    localStorage.setItem('planit-lang', resolved);
    document.documentElement.lang = resolved;
    applyChrome(resolved);
    applyDoc(resolved);
    const sw = document.getElementById('content-lang-switcher');
    if (sw) sw.value = resolved;
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setLegalLanguage(resolveLang());

  const sw = document.getElementById('content-lang-switcher');
  if (sw) sw.addEventListener('change', (e) => setLegalLanguage(e.target.value));
})();
