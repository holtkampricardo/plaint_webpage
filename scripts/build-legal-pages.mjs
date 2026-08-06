/**
 * Build static legal pages (ES canonical) + i18n runtime via legal.js.
 * Run: node scripts/build-legal-pages.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';
import { CHROME } from './content-chrome.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const BASE = 'https://www.getplanit.app';

const src = readFileSync(join(ROOT, 'legal.js'), 'utf8');
const ctx = {};
vm.runInNewContext(src + '\nthis.LEGAL_TEXTS = LEGAL_TEXTS;', ctx);
const LEGAL = ctx.LEGAL_TEXTS;
const es = LEGAL.es;

function linkify(html) {
  return html
    .replace(
      /<span class="modal-link" data-type="privacy">([^<]+)<\/span>/g,
      '<a href="../privacidad/">$1</a>'
    )
    .replace(
      /<span class="modal-link" data-type="terms">([^<]+)<\/span>/g,
      '<a href="../terminos/">$1</a>'
    )
    .replace(
      /<span class="modal-link" data-type="legal">([^<]+)<\/span>/g,
      '<a href="../aviso-legal/">$1</a>'
    )
    .replace(
      /<span class="modal-link" data-type="cookies">([^<]+)<\/span>/g,
      '<a href="../cookies/">$1</a>'
    );
}

const pages = [
  { slug: 'privacidad', key: 'privacy', nav: 'Privacidad' },
  { slug: 'terminos', key: 'terms', nav: 'Términos' },
  { slug: 'aviso-legal', key: 'legal', nav: 'Aviso Legal' },
  { slug: 'cookies', key: 'cookies', nav: 'Cookies' },
];

function pageHtml(slug, navLabel, block, docKey) {
  const title = `${block.title} | Planit (getplanit.app)`;
  const desc = `${block.title} de Planit / getplanit.app. Buildit Labs.`;
  const pack = {
    prefix: '../',
    docKey,
    chrome: CHROME,
  };

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${BASE}/${slug}/">
  <meta property="og:title" content="${title}">
  <meta property="og:url" content="${BASE}/${slug}/">
  <meta property="og:image" content="${BASE}/assets/og-image.jpg">
  <meta name="theme-color" content="#ff033e">
  <link rel="icon" type="image/png" sizes="48x48" href="../assets/icon-48.png">
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;700&family=Syne:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../index.css">
  <link rel="stylesheet" href="../content.css">
  <script type="application/json" id="legal-page-i18n">${JSON.stringify(pack).replace(/</g, '\\u003c')}</script>
</head>
<body class="content-body">
<header class="site-header is-scrolled">
  <div class="header-shell">
    <a href="../" class="site-logo-link" data-i18n-aria="logo-aria" aria-label="Planit — inicio">
      <img src="../assets/logo-white.png" alt="Planit" class="site-logo site-logo--on-brand" width="200" height="80">
    </a>
    <nav class="header-nav" data-i18n-aria="footer-aria" aria-label="Legal">
      <a href="../" data-i18n="crumb-home">Inicio</a>
      <a href="../soporte/" data-i18n="nav-support">Soporte</a>
      <a href="../privacidad/" data-i18n="footer-privacy">Privacidad</a>
      <a href="../terminos/" data-i18n="footer-terms">Términos</a>
      <a href="../aviso-legal/" data-i18n="footer-legal">Aviso Legal</a>
      <a href="../cookies/" data-i18n="footer-cookies">Cookies</a>
    </nav>
    <div class="header-actions">
      <select id="content-lang-switcher" class="lang-select" data-i18n-aria="lang-aria" aria-label="Idioma">
        <option value="en">English</option>
        <option value="es">Español</option>
        <option value="fr">Français</option>
        <option value="de">Deutsch</option>
        <option value="pt">Português</option>
        <option value="it">Italiano</option>
      </select>
      <a href="../#cta" class="btn-primary btn-sm" data-i18n="btn-notify">Avísame</a>
    </div>
  </div>
</header>
<main class="content-main">
  <div class="container content-shell">
    <nav class="breadcrumbs" data-i18n-aria="crumb-aria" aria-label="Migas">
      <a href="../" data-i18n="crumb-home">Inicio</a> · <span id="legal-crumb">${navLabel}</span>
    </nav>
    <article class="legal-doc prose">
      <h1 id="legal-title">${block.title}</h1>
      <div id="legal-body">${linkify(block.content)}</div>
    </article>
    <nav class="content-footer-links" style="margin-top:1.75rem" data-i18n-aria="footer-aria" aria-label="Documentos legales">
      <a href="../privacidad/" data-i18n="footer-privacy">Privacidad</a>
      <a href="../terminos/" data-i18n="footer-terms">Términos</a>
      <a href="../aviso-legal/" data-i18n="footer-legal">Aviso Legal</a>
      <a href="../cookies/" data-i18n="footer-cookies">Cookies</a>
      <a href="../soporte/" data-i18n="footer-support">Soporte</a>
      <a href="../" data-i18n="crumb-home">Inicio</a>
    </nav>
  </div>
</main>
<footer class="site-footer">
  <div class="container">
    <div class="footer-bottom">
      <div class="footer-brand">
        <img src="../assets/logo.png" alt="Planit" class="footer-logo" width="713" height="281" loading="lazy">
        <span>&copy; <span id="year"></span> Planit · Buildit Labs · <a href="mailto:hello@getplanit.app">hello@getplanit.app</a></span>
      </div>
    </div>
  </div>
</footer>
<script src="../legal.js"></script>
<script src="../legal-page.js"></script>
</body>
</html>
`;
}

for (const p of pages) {
  const block = es[p.key];
  if (!block) throw new Error('Missing ' + p.key);
  mkdirSync(join(ROOT, p.slug), { recursive: true });
  writeFileSync(join(ROOT, p.slug, 'index.html'), pageHtml(p.slug, p.nav, block, p.key));
  console.log('wrote', p.slug + '/');
}
