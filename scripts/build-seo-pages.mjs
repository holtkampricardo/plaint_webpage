/**
 * Generates SEO content pages for getplanit.app (static GitHub Pages).
 * Run: node scripts/build-seo-pages.mjs
 */
import { writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { CHROME } from './content-chrome.mjs';
import { pagesEn, blogIndexEn, toolsEn, miaDemoEn } from './seo-en.mjs';
import { pagesFr, blogIndexFr, toolsFr, miaDemoFr } from './seo-fr.mjs';
import { pagesDe, blogIndexDe, toolsDe, miaDemoDe } from './seo-de.mjs';
import { pagesPt, blogIndexPt, toolsPt, miaDemoPt } from './seo-pt.mjs';
import { pagesIt, blogIndexIt, toolsIt, miaDemoIt } from './seo-it.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const TODAY = '2026-08-06';
const BASE = 'https://www.getplanit.app';

function depthPrefix(slug) {
  const parts = slug.split('/').filter(Boolean);
  return parts.length ? '../'.repeat(parts.length) : './';
}

function shell({
  slug,
  title,
  description,
  h1,
  lede,
  eyebrow = 'Planit',
  bodyHtml,
  faq = [],
  related = [],
  schemaExtra = null,
  showWaitlist = true,
  toolScript = '',
  locales = {},
  miaDemo = null,
}) {
  const prefix = depthPrefix(slug);
  const url = slug ? `${BASE}/${slug}/` : `${BASE}/`;

  const faqSchema =
    faq.length > 0
      ? {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { '@id': `${BASE}/#website` },
      inLanguage: 'es-ES',
      dateModified: TODAY,
    },
  ];
  if (faqSchema) graph.push(faqSchema);
  if (schemaExtra) graph.push(schemaExtra);

  const faqHtml =
    faq.length > 0
      ? `<section class="faq-mini" id="page-faq" data-i18n-aria="faq-aria" aria-label="Preguntas frecuentes">
        <h2 data-i18n="faq-title">Preguntas frecuentes</h2>
        <div id="page-faq-list">
        ${faq
          .map(
            (f) => `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`
          )
          .join('\n')}
        </div>
      </section>`
      : '<div id="page-faq" hidden></div>';

  const relatedHtml =
    related.length > 0
      ? `<section id="page-related">
        <h2 data-i18n="related-title">Sigue explorando</h2>
        <div class="related-grid" id="page-related-grid">
          ${related
            .map(
              (r) =>
                `<a class="related-card" href="${prefix}${r.href}"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.desc)}</span></a>`
            )
            .join('\n')}
        </div>
      </section>`
      : '<div id="page-related" hidden></div>';

  const waitlistHtml = showWaitlist
    ? `<div class="content-cta" id="cta">
        <h2 data-i18n="cta-title">Apúntate a la lista de espera</h2>
        <p data-i18n="cta-sub">Planit llegará pronto a iOS y Android. Te avisamos cuando esté listo.</p>
        <form id="waitlist-form" class="waitlist-form" method="POST">
          <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true">
          <input type="hidden" name="product" value="Planit">
          <input type="hidden" name="terms_version" value="2026-07-23">
          <input type="hidden" name="privacy_accepted" id="privacy-accepted-field" value="no">
          <input type="hidden" name="marketing_consent" id="marketing-consent-field" value="no">
          <input type="hidden" name="consent_language" id="consent-language-field" value="es">
          <input type="hidden" name="landing_page" value="${slug || 'home'}">
          <div class="waitlist-row">
            <input type="email" name="email" id="waitlist-email" required data-i18n-placeholder="cta-email" placeholder="tu@email.com" autocomplete="email" class="waitlist-input">
            <button type="submit" class="btn-primary" data-i18n="cta-submit">Avísame</button>
          </div>
          <div class="form-check">
            <input type="checkbox" id="terms" required>
            <label for="terms" data-i18n-html="cta-terms">Acepto los <a href="${prefix}terminos/">Términos</a> y la <a href="${prefix}privacidad/">Privacidad</a>.</label>
          </div>
          <div class="form-check">
            <input type="checkbox" id="marketing">
            <label for="marketing" data-i18n="cta-marketing">Acepto recibir novedades sobre Planit.</label>
          </div>
          <p id="form-status" class="form-footnote hidden" role="status"></p>
        </form>
      </div>`
    : '';

  const crumbs = breadcrumb(slug, prefix, h1);

  const pageI18n = {
    prefix,
    chrome: CHROME,
    page: {
      es: { title, description, h1, lede, eyebrow, bodyHtml, faq, related },
      en: locales.en || null,
      fr: locales.fr || null,
      de: locales.de || null,
      pt: locales.pt || null,
      it: locales.it || null,
    },
    miaDemo: miaDemo || null,
  };

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="author" content="Buildit Labs">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="es-ES" href="${url}">
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta property="og:site_name" content="Planit">
  <meta property="og:locale" content="es_ES">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${BASE}/assets/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@getplanit">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${BASE}/assets/og-image.jpg">
  <meta name="theme-color" content="#ff033e">
  <link rel="icon" type="image/png" sizes="48x48" href="${prefix}assets/icon-48.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=Manrope:wght@400;700&family=Syne:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}index.css">
  <link rel="stylesheet" href="${prefix}content.css">
  <script type="application/ld+json">
  ${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}
  </script>
  <script type="application/json" id="page-i18n">${JSON.stringify(pageI18n).replace(/</g, '\\u003c')}</script>
</head>
<body class="content-body">
<header class="site-header is-scrolled">
  <div class="header-shell">
    <a href="${prefix}" class="site-logo-link" data-i18n-aria="logo-aria" aria-label="Planit — inicio">
      <img src="${prefix}assets/logo-white.png" alt="Planit" class="site-logo site-logo--on-brand" width="200" height="80">
    </a>
    <nav class="header-nav" data-i18n-aria="nav-aria" aria-label="Principal">
      <a href="${prefix}#features" data-i18n="nav-features">Funciones</a>
      <a href="${prefix}organizar-viaje-con-amigos/" data-i18n="nav-trip">Viaje</a>
      <a href="${prefix}mia-asistente-ia/" data-i18n="nav-mia">MIA</a>
      <a href="${prefix}soporte/" data-i18n="nav-support">Soporte</a>
      <a href="${prefix}privacidad/" data-i18n="nav-privacy">Privacidad</a>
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
      <a href="#cta" class="btn-primary btn-sm" data-i18n="btn-notify">Avísame</a>
      <button type="button" id="mobile-nav-toggle" class="mobile-nav-toggle" aria-expanded="false" aria-controls="mobile-nav" data-i18n-aria="menu" aria-label="Menú">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
    <nav id="mobile-nav" class="mobile-nav" data-i18n-aria="nav-mobile-aria" aria-label="Navegación móvil">
      <a href="${prefix}#features" data-i18n="nav-features">Funciones</a>
      <a href="${prefix}organizar-viaje-con-amigos/" data-i18n="nav-trip-long">Viaje con amigos</a>
      <a href="${prefix}dividir-gastos/" data-i18n="nav-expenses">Dividir gastos</a>
      <a href="${prefix}herramientas/quien-debe-a-quien/" data-i18n="nav-tools">Herramientas</a>
      <a href="${prefix}blog/" data-i18n="nav-guides">Guías</a>
      <a href="#cta" data-i18n="btn-notify">Avísame</a>
    </nav>
  </div>
</header>

<main class="content-main">
  <div class="container content-shell">
    ${crumbs}
    <header class="content-hero">
      <p class="eyebrow" id="page-eyebrow">${escapeHtml(eyebrow)}</p>
      <h1 id="page-h1">${escapeHtml(h1)}</h1>
      <p class="lede" id="page-lede">${escapeHtml(lede)}</p>
      <div class="content-actions">
        <a href="#cta" class="btn-primary" data-i18n="btn-notify-long">Avísame cuando esté disponible</a>
        <a href="${prefix}" class="btn-ghost" data-i18n="btn-see-app">Ver la app</a>
      </div>
    </header>

    <article class="prose">
      <div id="page-body">${bodyHtml}</div>
      ${faqHtml}
      ${relatedHtml}
    </article>

    ${waitlistHtml}
  </div>
</main>

<footer class="site-footer">
  <div class="container">
    <nav class="content-footer-links" data-i18n-aria="footer-aria" aria-label="SEO">
      <a href="${prefix}organizar-planes-con-amigos/" data-i18n="footer-plans">Organizar planes</a>
      <a href="${prefix}organizar-viaje-con-amigos/" data-i18n="footer-trip">Viaje</a>
      <a href="${prefix}organizar-despedida/" data-i18n="footer-farewell">Despedida</a>
      <a href="${prefix}organizar-quedada/" data-i18n="footer-meetup">Quedada</a>
      <a href="${prefix}organizar-finde/" data-i18n="footer-weekend">Finde</a>
      <a href="${prefix}dividir-gastos/" data-i18n="footer-expenses">Gastos</a>
      <a href="${prefix}encuestas-fechas/" data-i18n="footer-polls">Encuestas</a>
      <a href="${prefix}mia-asistente-ia/" data-i18n="footer-mia">MIA</a>
      <a href="${prefix}herramientas/quien-debe-a-quien/" data-i18n="footer-tools">Herramientas</a>
      <a href="${prefix}blog/" data-i18n="footer-guides">Guías</a>
      <a href="${prefix}soporte/" data-i18n="footer-support">Soporte</a>
      <a href="${prefix}privacidad/" data-i18n="footer-privacy">Privacidad</a>
      <a href="${prefix}terminos/" data-i18n="footer-terms">Términos</a>
      <a href="${prefix}aviso-legal/" data-i18n="footer-legal">Aviso Legal</a>
      <a href="${prefix}cookies/" data-i18n="footer-cookies">Cookies</a>
    </nav>
    <div class="footer-bottom">
      <div class="footer-brand">
        <img src="${prefix}assets/logo.png" alt="Planit" class="footer-logo" loading="lazy" width="713" height="281">
        <span>&copy; <span id="year"></span> Planit · Buildit Labs</span>
      </div>
    </div>
  </div>
</footer>

<script src="${prefix}site.js"></script>
<script src="${prefix}content.js"></script>
${toolScript}
</body>
</html>
`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function breadcrumb(slug, prefix, current) {
  const parts = [{ href: prefix, label: 'Inicio', key: 'crumb-home' }];
  const segs = slug.split('/').filter(Boolean);
  if (segs[0] === 'blog') parts.push({ href: `${prefix}blog/`, label: 'Guías', key: 'crumb-guides' });
  if (segs[0] === 'herramientas')
    parts.push({ href: `${prefix}herramientas/quien-debe-a-quien/`, label: 'Herramientas', key: 'crumb-tools' });
  return `<nav class="breadcrumbs" data-i18n-aria="crumb-aria" aria-label="Migas"><a href="${parts[0].href}" data-i18n="${parts[0].key}">${parts[0].label}</a>${
    parts.length > 1 ? ` · <a href="${parts[1].href}" data-i18n="${parts[1].key}">${parts[1].label}</a>` : ''
  } · <span id="page-crumb-current">${escapeHtml(current)}</span></nav>`;
}

function writePage(slug, html) {
  const dir = join(ROOT, slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  console.log('wrote', slug + '/index.html');
}

const commonRelated = [
  { href: 'organizar-viaje-con-amigos/', title: 'Organizar un viaje con amigos', desc: 'De la idea al itinerario sin caos' },
  { href: 'dividir-gastos/', title: 'Dividir gastos', desc: 'Quién pagó qué y cómo saldar' },
  { href: 'encuestas-fechas/', title: 'Encuestas de fechas', desc: 'Cuadrar el calendario del grupo' },
  { href: 'mia-asistente-ia/', title: 'MIA · asistente IA', desc: 'Monta el plan más rápido' },
];

const featureTruth = `
<div class="feature-truth">
  <p><strong>Qué hay hoy en Planit:</strong> planes, encuestas de fecha/lugar, actividades, gastos y saldos, invitaciones (código, enlace o QR), chat del plan, permisos, compartir plantilla, calendario, MIA y notificaciones en el dispositivo.</p>
</div>
`;

const pages = [
  {
    slug: 'soporte',
    title: 'Soporte Planit — Ayuda y contacto | getplanit.app',
    description:
      'Soporte de Planit: preguntas frecuentes sobre la app y la lista de espera. Contacto hello@getplanit.app · Buildit Labs.',
    h1: 'Soporte Planit',
    lede: '¿Dudas sobre la lista de espera o sobre qué hace la app? Aquí tienes respuestas claras y cómo contactarnos.',
    eyebrow: 'Ayuda',
    bodyHtml: `
${featureTruth}
<h2>Contacto</h2>
<p>Escríbenos a <a href="mailto:hello@getplanit.app">hello@getplanit.app</a>. Intentamos responder en un plazo razonable (objetivo interno: 48 h laborables).</p>
<h2>Estado del producto</h2>
<p>Planit está en desarrollo. La web es la lista de espera para el lanzamiento en <strong>iOS y Android</strong>. Aún no hay enlace de App Store / Google Play.</p>
<h2>Privacidad y términos</h2>
<ul>
<li><a href="../privacidad/">Política de privacidad</a></li>
<li><a href="../terminos/">Términos y condiciones</a></li>
<li><a href="../aviso-legal/">Aviso legal</a></li>
<li><a href="../cookies/">Política de cookies</a></li>
</ul>
<h2>Guías útiles</h2>
<ul>
<li><a href="../que-es-planit/">Qué es Planit</a></li>
<li><a href="../blog/como-organizar-viaje-con-amigos/">Organizar un viaje con amigos</a></li>
<li><a href="../mia-asistente-ia/">Cómo ayuda MIA</a></li>
</ul>
`,
    faq: [
      {
        q: '¿Cómo me apunto a la lista de espera?',
        a: 'En getplanit.app, sección «Avísame»: deja tu email y acepta términos y privacidad.',
      },
      {
        q: '¿Cuándo sale la app?',
        a: 'Cuando esté lista en App Store y Google Play. Te avisamos por email si estás en la lista.',
      },
      {
        q: '¿Cómo borro mis datos de la lista?',
        a: 'Escríbenos a hello@getplanit.app pidiendo la baja o la eliminación de tu email.',
      },
      {
        q: '¿La app es gratis?',
        a: 'Sí en el lanzamiento. Cualquier plan de pago futuro no bloqueará unirse a un plan, votar ni ver deudas.',
      },
    ],
    related: commonRelated,
  },
  {
    slug: 'organizar-despedida',
    title: 'Organizar una despedida con amigos | Planit',
    description:
      'Organiza una despedida de soltero/a con amigos: votad fechas y sitio, montad actividades, repartid gastos e invitad con QR. Planit.',
    h1: 'Organizar una despedida sin perderse en el grupo',
    lede: 'Fechas, sitio, plan del día y cuentas del Airbnb o la cena — fuera del hilo infinito de WhatsApp.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
${featureTruth}
<p>Una despedida es un plan de grupo con muchas decisiones. En Planit podéis:</p>
<ul>
<li><strong>Encuestas</strong> de fecha y lugar hasta cerrar</li>
<li><strong>Actividades</strong> del día (brunch, actividad, cena…)</li>
<li><strong>Gastos</strong> compartidos y saldos al final</li>
<li><strong>Invitar</strong> con enlace, código o QR</li>
<li><strong>Chat del plan</strong> para lo que no quepa en una encuesta</li>
<li>Opcional: pedir a <strong>MIA</strong> un borrador del plan y luego editarlo</li>
</ul>
<p>No vendemos packs ni reservas: organizáis vosotros; Planit centraliza el plan.</p>
`,
    faq: [
      {
        q: '¿Sirve para despedida de soltero y de soltera?',
        a: 'Sí. Es el mismo flujo: plan privado con tu grupo, votaciones, actividades y gastos.',
      },
    ],
    related: [
      { href: 'mia-asistente-ia/', title: 'Probar demo de MIA', desc: 'Borrador de plan en segundos' },
      { href: 'organizar-finde/', title: 'Organizar un finde', desc: 'Escapada corta' },
      ...commonRelated.slice(0, 2),
    ],
  },
  {
    slug: 'organizar-quedada',
    title: 'App para organizar quedadas con amigos | Planit',
    description:
      'Organiza quedadas con amigos: vota día y sitio, invita con enlace o QR y reparte gastos si los hay. Menos caos que otro grupo de WhatsApp.',
    h1: 'Organizar una quedada (de verdad)',
    lede: 'Un plan, las personas adecuadas, fecha y sitio cerrados. Sin otro grupo eterno.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
${featureTruth}
<p>Para una quedada típica en Planit:</p>
<ol>
<li>Creas el plan (o se lo pides a MIA).</li>
<li>Propones opciones de fecha/lugar y el grupo vota.</li>
<li>Cierras la decisión.</li>
<li>Si hay cena o entradas, registráis gastos y saldáis.</li>
</ol>
<p>Ideal para cenas, partidos, afterworks de amigos o «¿quedamos este finde?».</p>
`,
    faq: [
      {
        q: '¿Hace falta para quedar a tomar algo?',
        a: 'Si sois dos y ya estáis de acuerdo, no. Si sois muchos y nunca cerráis día, sí ayuda.',
      },
    ],
    related: commonRelated,
  },
  {
    slug: 'organizar-finde',
    title: 'Organizar un finde o puente con amigos | Planit',
    description:
      'Organiza un fin de semana o puente con amigos: encuestas de fechas, actividades, gastos del alojamiento e invitaciones. Planit.',
    h1: 'Organizar un finde o puente con amigos',
    lede: 'Cuadrad el puente, el sitio y el plan del sábado — y no dejéis las cuentas para el domingo por WhatsApp.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
${featureTruth}
<p>Un finde en grupo suele mezclar alojamiento, comidas y planes. En Planit eso vive junto:</p>
<ul>
<li>Encuesta de fechas del puente</li>
<li>Actividades por día</li>
<li>Gastos del piso/Airbnb y cenas</li>
<li>Invitación al resto con QR o enlace</li>
</ul>
<p>Prueba la <a href="../mia-asistente-ia/">demo de MIA</a> con «finde en la playa» — en la app crea un borrador con opciones para votar.</p>
`,
    faq: [],
    related: [
      { href: 'organizar-viaje-con-amigos/', title: 'Viaje más largo', desc: 'Misma lógica, más días' },
      { href: 'organizar-despedida/', title: 'Despedida', desc: 'Finde con más logística' },
      ...commonRelated.slice(1, 3),
    ],
  },
  {
    slug: 'mia-asistente-ia',
    title: 'MIA — Asistente IA de Planit | Demo',
    description:
      'MIA es el asistente de IA de Planit: te ayuda a crear un plan con encuestas de fecha/lugar, actividades y gastos. Prueba una demo ilustrativa en el navegador.',
    h1: 'MIA, el atajo para montar el plan',
    lede: 'En la app, MIA propone un borrador (plan, opciones para votar, actividades, gastos). Tú revisas y confirmas. Aquí tienes una demo ilustrativa.',
    eyebrow: 'Asistente IA',
    bodyHtml: `
${featureTruth}
<p><strong>Qué hace MIA en la app (de verdad):</strong></p>
<ul>
<li>Crear un plan nuevo con título y descripción</li>
<li>Proponer <strong>opciones de fecha y lugar</strong> para que el grupo vote (no cierra sola la decisión)</li>
<li>Sugerir <strong>actividades</strong> y <strong>gastos</strong> de ejemplo</li>
<li>Ayudar a editar un plan ya abierto (añadir actividad o gasto)</li>
<li>Dictado por voz (micrófono) cuando lo usas en el móvil</li>
</ul>
<p><strong>Qué no es:</strong> no reserva hoteles, no paga por ti, no organiza con desconocidos. Es un atajo; el grupo sigue decidiendo.</p>
<p>Abajo: <strong>demo en el navegador</strong> con respuestas de ejemplo (no llama a la IA real; en la app sí usa el modelo y tú confirmas las acciones).</p>

<div class="tool-panel mia-demo" id="mia-demo">
  <p class="mia-demo-note">Demo ilustrativa · sin envío a servidores</p>
  <div class="mia-chat" id="mia-chat" aria-live="polite"></div>
  <div class="mia-chips" id="mia-chips"></div>
  <div class="tool-row" style="grid-template-columns:1fr auto;margin-top:.75rem">
    <input id="mia-input" type="text" placeholder="Ej. Crea un plan de fin de semana en la playa" autocomplete="off">
    <button type="button" class="btn-primary" id="mia-send">Enviar</button>
  </div>
</div>
`,
    faq: [
      {
        q: '¿La demo es la misma IA que en la app?',
        a: 'No. Aquí ves ejemplos fijos para entender el flujo. En la app MIA genera propuestas reales y tú aceptas o editas antes de guardar.',
      },
      {
        q: '¿MIA decide la fecha sola?',
        a: 'No. Propone opciones de encuesta; el grupo vota y alguien cierra la decisión en Planit.',
      },
    ],
    related: [
      { href: 'organizar-finde/', title: 'Organizar un finde', desc: 'Caso típico con MIA' },
      { href: 'encuestas-fechas/', title: 'Encuestas', desc: 'Lo que el grupo vota después' },
      ...commonRelated.slice(0, 2),
    ],
    toolScript: `<script>
(function(){
  function getPack(){
    return (window.__PLANIT_MIA_PACK__) || null;
  }
  const chat=document.getElementById('mia-chat');
  const input=document.getElementById('mia-input');
  const chips=document.getElementById('mia-chips');
  const order=['playa','cumple','viaje'];
  function bubble(role,text){
    const d=document.createElement('div');
    d.className='mia-bubble mia-bubble--'+role;
    d.textContent=text;
    chat.appendChild(d);
    chat.scrollTop=chat.scrollHeight;
  }
  function show(key){
    const pack=getPack();
    if(!pack||!pack.demos||!pack.demos[key])return;
    const d=pack.demos[key];
    bubble('user',d.user);
    setTimeout(()=>{
      bubble('mia',d.reply);
      const acts=document.createElement('div');
      acts.className='mia-actions';
      acts.innerHTML='<strong>'+(pack.actionsLabel||'')+'</strong> '+d.actions.map(a=>'<span>'+a+'</span>').join(' ');
      chat.appendChild(acts);
    },400);
  }
  window.__PLANIT_MIA_RESET__=function(){
    const pack=getPack();
    if(!pack||!chat)return;
    chat.innerHTML='';
    const note=document.querySelector('.mia-demo-note');
    if(note) note.textContent=pack.note||'';
    if(input){ input.placeholder=pack.placeholder||''; }
    const send=document.getElementById('mia-send');
    if(send) send.textContent=pack.send||'Send';
    chips.innerHTML=order.map(k=>'<button type="button" class="mia-chip" data-k="'+k+'">'+(pack.chips&&pack.chips[k]?pack.chips[k]:k)+'</button>').join('');
    chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{chat.innerHTML='';show(b.dataset.k);});
    bubble('mia',pack.greeting||'');
  };
  document.getElementById('mia-send').onclick=()=>{
    const t=(input.value||'').toLowerCase();
    chat.innerHTML='';
    if(t.includes('cumple')||t.includes('cena')||t.includes('birthday')||t.includes('dinner')) show('cumple');
    else if(t.includes('viaje')||t.includes('encuesta')||t.includes('trip')||t.includes('poll')) show('viaje');
    else show('playa');
    input.value='';
  };
  if(getPack()) window.__PLANIT_MIA_RESET__();
  else document.addEventListener('planit:mia-ready',()=>window.__PLANIT_MIA_RESET__());
})();
</script>`,
  },
  {
    slug: 'que-es-planit',
    title: 'Qué es Planit — App para organizar planes con amigos',
    description:
      'Planit es la app para organizar planes privados con amigos: votar fechas y lugares, actividades, gastos compartidos, chat e IA (MIA). Sin marketplace ni desconocidos.',
    h1: 'Qué es Planit',
    lede: 'Planit es el sistema operativo del plan en grupo: sacas fechas, lugares, actividades y gastos del caos de WhatsApp y los dejas en un solo sitio.',
    eyebrow: 'Definición',
    bodyHtml: `
${featureTruth}
<p><strong>Planit</strong> es una app móvil (iOS y Android, en lanzamiento) de <strong>Buildit Labs</strong> para organizar <strong>planes privados con tu gente</strong>: viajes, quedadas, fiestas, cenas o despedidas.</p>
<p>No es una red para conocer gente ni un mapa de planes públicos. Es para <strong>tu pandilla</strong>: invitáis, votáis, organizáis y saldáis cuentas.</p>
<h2>Qué incluye (hoy en la app)</h2>
<ul>
<li>Encuestas de fecha y lugar con cierre de decisión</li>
<li>Actividades del plan</li>
<li>Gastos compartidos y liquidaciones («quién debe a quién»)</li>
<li>Invitaciones por código, enlace o QR</li>
<li>Chat del plan</li>
<li>Permisos / roles</li>
<li>Compartir plantilla de un plan</li>
<li>Exportar actividades al calendario del móvil</li>
<li>Asistente MIA (IA) para montar o editar el plan más rápido</li>
<li>Notificaciones en el dispositivo</li>
</ul>
`,
    faq: [
      {
        q: '¿Planit es gratis?',
        a: 'Sí en el lanzamiento. Habrá lista de espera y, más adelante, un posible plan de pago sin bloquear unirse, votar ni ver deudas.',
      },
      {
        q: '¿Sustituye a WhatsApp?',
        a: 'No. Es el sitio donde vive el plan. WhatsApp sigue siendo el puente para avisar al grupo.',
      },
    ],
    related: commonRelated,
  },
  {
    slug: 'organizar-planes-con-amigos',
    title: 'App para organizar planes con amigos | Planit',
    description:
      'Organiza planes con amigos sin hilos interminables: vota fechas y lugares, reparte gastos, invita con QR y ten todo el plan en un solo sitio. Lista de espera Planit.',
    h1: 'Organiza planes con amigos sin caos',
    lede: 'Cenas, fiestas, puentes o quedadas: deja de perseguir al grupo por el chat. Con Planit el plan tiene dueño, votaciones y cuentas claras.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
<p>Organizar un plan con amigos suele morir en el grupo de WhatsApp: fechas mezcladas con memes, nadie confirma y el que organiza se agota.</p>
<h2>Cómo lo resuelve Planit</h2>
<ol>
<li><strong>Creas el plan</strong> con título y lo que ya sepáis.</li>
<li><strong>Invitas</strong> con enlace, código o QR.</li>
<li><strong>Votáis</strong> fecha y lugar hasta cerrar la decisión.</li>
<li><strong>Añadís actividades y gastos</strong> mientras avanza el plan.</li>
</ol>
<h2>Ideal para</h2>
<ul>
<li>Quedadas y cenas en grupo</li>
<li>Fiestas y cumpleaños</li>
<li>Puentes y fines de semana</li>
<li>Cualquier plan donde haya que decidir y repartir</li>
</ul>
<p>Si lo que buscas es un <a href="../organizar-viaje-con-amigos/">viaje en grupo</a>, también encaja: mismo flujo, más profundidad en actividades y gastos.</p>
`,
    faq: [
      {
        q: '¿Hace falta que todos instalen la app?',
        a: 'Para participar en el plan sí. El enlace de invitación es la forma más rápida de meter al grupo.',
      },
      {
        q: '¿Sirve solo para viajes?',
        a: 'No. Sirve para cualquier plan con amigos: quedadas, fiestas, cenas o escapadas.',
      },
    ],
    related: commonRelated,
  },
  {
    slug: 'organizar-viaje-con-amigos',
    title: 'Cómo organizar un viaje con amigos | App Planit',
    description:
      'Organiza un viaje con amigos: votad destino y fechas, montad el itinerario, dividid gastos y saldad cuentas. Alternativa a WhatsApp + Excel. Planit.',
    h1: 'Organizar un viaje con amigos, de verdad',
    lede: 'Propón opciones, votad, cerrad fechas, añadid actividades y repartid el Airbnb sin drama. Todo fuera del hilo infinito.',
    eyebrow: 'Viajes en grupo',
    bodyHtml: `
<p>El  problema no es «buscar hoteles». Es <strong>cuadrar a 6–10 personas</strong>, no perder reservas en el chat y saber quién pagó qué al volver.</p>
<h2>Paso a paso con Planit</h2>
<ol>
<li>Crea el viaje y comparte el enlace al grupo.</li>
<li>Abrid encuestas de destino y fechas hasta cerrar.</li>
<li>Añadid actividades (vuelos, visitas, cenas) con responsables.</li>
<li>Registrad gastos compartidos y mirad saldos.</li>
<li>Saldad cuentas cuando acabéis.</li>
</ol>
<h2>Por qué no basta WhatsApp</h2>
<p>En el chat se mezclan memes, capturas de Booking y «yo el 15 no puedo». Planit separa <strong>decidir</strong>, <strong>organizar</strong> y <strong>pagar</strong>.</p>
<p>Guía larga: <a href="../blog/como-organizar-viaje-con-amigos/">cómo organizar un viaje con amigos paso a paso</a>.</p>
`,
    faq: [
      {
        q: '¿Planit reserva hoteles o vuelos?',
        a: 'No. Reserváis donde queráis; Planit centraliza el plan, las decisiones y los gastos del grupo.',
      },
      {
        q: '¿Puedo copiar un plan de otro viaje?',
        a: 'Sí: la idea de plantillas/compartir plan está pensada para reutilizar escapadas que funcionaron.',
      },
    ],
    related: [
      { href: 'blog/como-organizar-viaje-con-amigos/', title: 'Guía paso a paso', desc: 'Método completo para el viaje en grupo' },
      { href: 'dividir-gastos/', title: 'Dividir gastos del viaje', desc: 'Liquidar sin incomodidad' },
      { href: 'alternativa-a-tricount/', title: 'Más que Tricount', desc: 'Gastos + plan + votaciones' },
      { href: 'encuestas-fechas/', title: 'Cuadrar fechas', desc: 'Encuestas que cierran decisión' },
    ],
  },
  {
    slug: 'dividir-gastos',
    title: 'Dividir gastos entre amigos y en viajes | Planit',
    description:
      'App para dividir gastos de viaje y planes con amigos: registra quién pagó, ve saldos y salda cuentas. Alternativa a solo usar Tricount o Splitwise.',
    h1: 'Dividir gastos sin incomodidad',
    lede: 'Aloja, cenas, entradas y gasolina: registrad pagos, ved quién debe a quién y cerrad el plan con las cuentas claras.',
    eyebrow: 'Gastos compartidos',
    bodyHtml: `
<p>Las apps solo de gastos solucionan el dinero, pero no el plan. Planit une <strong>organización + liquidación</strong> en el mismo sitio donde ya estáis votando y quedando.</p>
<h2>Qué puedes hacer</h2>
<ul>
<li>Añadir gastos con pagador y participantes</li>
<li>Ver saldos («yo te debo / me deben»)</li>
<li>Saldar cuentas al final del viaje o de la quedada</li>
</ul>
<h2>Prueba gratis en la web</h2>
<p>Mientras llega la app, usa la <a href="../herramientas/quien-debe-a-quien/">calculadora quién debe a quién</a>.</p>
<table>
<thead><tr><th></th><th>Solo Tricount / Splitwise</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Dividir gastos</td><td>Sí</td><td>Sí</td></tr>
<tr><td>Votar fechas / lugar</td><td>No</td><td>Sí</td></tr>
<tr><td>Itinerario del plan</td><td>No</td><td>Sí</td></tr>
<tr><td>Chat del plan</td><td>No</td><td>Sí</td></tr>
</tbody>
</table>
`,
    faq: [
      {
        q: '¿Planit hace Bizum?',
        a: 'No gestiona pagos bancarios. Calcula saldos para que saldéis por Bizum, transferencia o como prefiráis.',
      },
      {
        q: '¿Es alternativa a Tricount?',
        a: 'Si solo necesitáis gastos, Tricount basta. Si también organizáis el viaje o la quedada, Planit evita otra app suelta.',
      },
    ],
    related: [
      { href: 'alternativa-a-tricount/', title: 'Alternativa a Tricount', desc: 'Cuándo tiene sentido Planit' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculadora web', desc: 'Saldos sin instalar nada' },
      { href: 'blog/como-repartir-gastos-viaje/', title: 'Guía de gastos', desc: 'Método justo en grupo' },
      { href: 'organizar-viaje-con-amigos/', title: 'Viaje con amigos', desc: 'El contexto completo' },
    ],
  },
  {
    slug: 'encuestas-fechas',
    title: 'Encuesta de fechas con amigos | Alternativa a Doodle — Planit',
    description:
      'Cuadra fechas con amigos sin otro Excel: encuestas de disponibilidad, cierre de decisión e invitación al plan. Alternativa a Doodle pensada para grupos reales.',
    h1: 'Encuestas de fechas que sí se cierran',
    lede: 'Proponed opciones, votad y dad por cerrada la fecha. Sin persecuciones en el grupo ni encuestas eternas.',
    eyebrow: 'Decidir juntos',
    bodyHtml: `
<p>Doodle sirve para votar. El problema empieza después: el plan sigue viviendo en WhatsApp. Planit mete la encuesta <strong>dentro del plan</strong> (lugar, actividades, gastos).</p>
<h2>Flujo</h2>
<ol>
<li>El organizador propone fechas (o lugares).</li>
<li>El grupo vota.</li>
<li>Se cierra la opción ganadora.</li>
<li>Seguís en el mismo plan con actividades y gastos.</li>
</ol>
<p>Herramienta web: <a href="../herramientas/encuesta-fechas/">generador de encuesta de fechas</a> para compartir por WhatsApp mientras llega la app.</p>
`,
    faq: [
      {
        q: '¿Es mejor que Doodle?',
        a: 'Para solo votar un slot, Doodle está bien. Si el voto es el inicio de un viaje o una fiesta, Planit evita saltar de herramienta.',
      },
    ],
    related: [
      { href: 'alternativa-a-doodle/', title: 'Alternativa a Doodle', desc: 'Comparativa clara' },
      { href: 'herramientas/encuesta-fechas/', title: 'Generador web', desc: 'Comparte opciones ya' },
      { href: 'blog/como-cuadrar-fechas-con-amigos/', title: 'Guía de fechas', desc: 'Trucos para que voten' },
      { href: 'organizar-planes-con-amigos/', title: 'Organizar planes', desc: 'Visión general' },
    ],
  },
  {
    slug: 'planit-vs-whatsapp',
    title: 'Planit vs WhatsApp para organizar planes con amigos',
    description:
      'WhatsApp es chat. Planit es donde vive el plan: votaciones, actividades y gastos. Comparativa para saber cuándo necesitas algo más que el grupo.',
    h1: 'WhatsApp coordina. Planit organiza.',
    lede: 'No sustituimos el chat: lo liberamos del trabajo sucio de cuadrar fechas, listas y deudas.',
    eyebrow: 'Comparativa',
    bodyHtml: `
<table>
<thead><tr><th></th><th>WhatsApp</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Conversación</td><td>Excelente</td><td>Chat del plan (acotado)</td></tr>
<tr><td>Votar fechas / lugar</td><td>Caótico</td><td>Encuestas con cierre</td></tr>
<tr><td>Quién debe a quién</td><td>Notas perdidas</td><td>Gastos y saldos</td></tr>
<tr><td>Estado del plan</td><td>Hay que preguntar</td><td>Visible para todos</td></tr>
<tr><td>Invitar al grupo</td><td>Añadir al chat</td><td>Enlace / QR al plan</td></tr>
</tbody>
</table>
<p>Usad WhatsApp para avisar («entra al plan»). Usad Planit para que el plan no se pierda en 200 mensajes.</p>
<p>Lee también: <a href="../blog/dejar-de-organizar-por-whatsapp/">dejar de organizar planes solo por WhatsApp</a>.</p>
`,
    faq: [
      {
        q: '¿Tengo que sacar a la gente de WhatsApp?',
        a: 'No. Planit convive: el chat sigue para lo social; el plan tiene su espacio.',
      },
    ],
    related: commonRelated,
  },
  {
    slug: 'alternativa-a-doodle',
    title: 'Alternativa a Doodle para quedar con amigos | Planit',
    description:
      'Buscas alternativa a Doodle para amigos: Planit une encuesta de fechas con el plan completo (lugar, gastos, actividades). Lista de espera.',
    h1: 'Alternativa a Doodle (para planes reales)',
    lede: 'Votar un hueco en el calendario es solo el principio. Planit sigue cuando hay que organizar el resto.',
    eyebrow: 'Comparativa',
    bodyHtml: `
<p><strong>Doodle</strong> brilla en disponibilidad. Se queda corto cuando el mismo grupo tiene que decidir sitio, repartir gastos o llevar un itinerario.</p>
<h2>Cuándo usar Planit</h2>
<ul>
<li>Viaje o escapada con amigos</li>
<li>Despedida / fiesta con varias decisiones</li>
<li>Quedadas recurrentes donde siempre organiza la misma persona</li>
</ul>
<h2>Cuándo quedarte en Doodle</h2>
<ul>
<li>Solo necesitáis un slot (reunión puntual, clase, junta)</li>
<li>No hay gastos ni itinerario compartido</li>
</ul>
`,
    faq: [
      {
        q: '¿Puedo hacer solo la encuesta?',
        a: 'Sí, pero el valor de Planit aparece cuando el plan sigue después del voto.',
      },
    ],
    related: [
      { href: 'encuestas-fechas/', title: 'Encuestas de fechas', desc: 'Cómo funcionan en Planit' },
      { href: 'herramientas/encuesta-fechas/', title: 'Generador web', desc: 'Mientras llega la app' },
      ...commonRelated.slice(0, 2),
    ],
  },
  {
    slug: 'alternativa-a-tricount',
    title: 'Alternativa a Tricount para viajes con amigos | Planit',
    description:
      'Alternativa a Tricount que también organiza el viaje: votaciones, actividades y gastos en una sola app. Planit para grupos de amigos.',
    h1: 'Alternativa a Tricount (con el plan incluido)',
    lede: 'Tricount reparte cuentas. Planit reparte cuentas y además cierra fechas, actividades e invitaciones del mismo viaje.',
    eyebrow: 'Comparativa',
    bodyHtml: `
<table>
<thead><tr><th></th><th>Tricount</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Gastos y saldos</td><td>Núcleo</td><td>Sí</td></tr>
<tr><td>Multimoneda</td><td>Fuerte</td><td>En evolución</td></tr>
<tr><td>Organizar el viaje</td><td>No</td><td>Sí</td></tr>
<tr><td>Encuestas</td><td>No</td><td>Sí</td></tr>
</tbody>
</table>
<p>Si ya usáis Tricount y solo queréis gastos, no hace falta cambiar. Si el dolor es «el viaje entero», Planit evita encadenar tres apps.</p>
`,
    faq: [
      {
        q: '¿Importa gastos desde Tricount?',
        a: 'En el lanzamiento no. Empezáis el plan en Planit o registráis gastos ahí durante el viaje.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Dividir gastos', desc: 'Detalle de la función' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculadora', desc: 'Prueba el reparto ya' },
      { href: 'organizar-viaje-con-amigos/', title: 'Viaje con amigos', desc: 'Caso completo' },
      { href: 'alternativa-a-doodle/', title: 'Alternativa a Doodle', desc: 'Lado de las fechas' },
    ],
  },
];

// Blog index + posts
const blogIndexBody = `
<p>Guías prácticas para organizar planes y viajes con amigos en España — sin postures de influencer.</p>
<div class="related-grid">
  <a class="related-card" href="./como-organizar-viaje-con-amigos/"><strong>Cómo organizar un viaje con amigos</strong><span>Paso a paso desde la idea hasta saldar</span></a>
  <a class="related-card" href="./como-repartir-gastos-viaje/"><strong>Cómo repartir gastos de un viaje</strong><span>Método justo y sin incomodidad</span></a>
  <a class="related-card" href="./como-cuadrar-fechas-con-amigos/"><strong>Cómo cuadrar fechas con amigos</strong><span>Para que la encuesta no muera</span></a>
  <a class="related-card" href="./dejar-de-organizar-por-whatsapp/"><strong>Dejar de organizar por WhatsApp</strong><span>Cuándo el chat ya no basta</span></a>
</div>
`;

const blogPosts = [
  {
    slug: 'blog/como-organizar-viaje-con-amigos',
    title: 'Cómo organizar un viaje con amigos paso a paso (2026) | Planit',
    description:
      'Guía para organizar un viaje en grupo: destino, fechas, presupuesto, reservas, itinerario y gastos. Método claro + cómo ayuda Planit.',
    h1: 'Cómo organizar un viaje con amigos paso a paso',
    lede: 'Un método simple para que el viaje salga: decidir, comprometerse, organizar y liquidar.',
    eyebrow: 'Guía · Viajes',
    bodyHtml: `
<p>Actualizado ${TODAY}. Pensado para grupos de amigos en España.</p>
<h2>1. Nombrad un organizador (o dos)</h2>
<p>Sin dueño del plan, nadie empuja. El organizador no paga todo: solo mantiene el hilo.</p>
<h2>2. Cerrad fechas antes que destino (o al revés, pero uno primero)</h2>
<p>Dos variables abiertas a la vez matan el plan. Usad una <a href="../../encuestas-fechas/">encuesta de fechas</a> con plazo.</p>
<h2>3. Presupuesto por persona</h2>
<p>Acordad un rango (alojamiento + comidas + ocio). Evita resentimientos a mitad de viaje.</p>
<h2>4. Un solo sitio para reservas y plan</h2>
<p>Capturas en WhatsApp se pierden. Centralizad enlaces, horarios y responsables.</p>
<h2>5. Gastos desde el día 1</h2>
<p>No esperéis al aeropuerto de vuelta. Registrad al momento y <a href="../../dividir-gastos/">saldad</a> al final.</p>
<h2>6. Día a día flexible</h2>
<p>Dejad huecos. El itinerario perfecto en papel es el primero que rompe el grupo.</p>
`,
    faq: [
      {
        q: '¿Cuántas personas es un buen tamaño?',
        a: '4–8 suele ser el punto dulce. Más de 10 exige roles y votaciones sí o sí.',
      },
    ],
  },
  {
    slug: 'blog/como-repartir-gastos-viaje',
    title: 'Cómo repartir gastos de un viaje con amigos | Planit',
    description:
      'Cómo dividir gastos de viaje en grupo de forma justa: qué compartir, cómo registrar y cómo liquidar sin incomodidad.',
    h1: 'Cómo repartir gastos de un viaje con amigos',
    lede: 'Reglas claras + registro continuo = cero drama al volver.',
    eyebrow: 'Guía · Gastos',
    bodyHtml: `
<h2>Acordad qué es compartido</h2>
<p>Airbnb sí, caprichos personales no (salvo que el grupo diga lo contrario).</p>
<h2>Una persona no tiene que adelantar todo</h2>
<p>Rotad pagos grandes o compensad al momento.</p>
<h2>Registrad en caliente</h2>
<p>Foto del ticket + importe el mismo día. La memoria colectiva es mala contable.</p>
<h2>Liquidación simple</h2>
<p>Al final, minimizad transferencias: A debe a B, C está a cero, etc. Probad la <a href="../../herramientas/quien-debe-a-quien/">calculadora</a>.</p>
`,
    faq: [],
  },
  {
    slug: 'blog/como-cuadrar-fechas-con-amigos',
    title: 'Cómo cuadrar fechas con amigos (sin morir en el intento)',
    description:
      'Trucos para que la encuesta de fechas funcione: plazos, pocas opciones y cierre. Alternativa práctica a Doodle eterno.',
    h1: 'Cómo cuadrar fechas con amigos',
    lede: 'Menos opciones, plazo claro y alguien que cierre. Así se vota de verdad.',
    eyebrow: 'Guía · Fechas',
    bodyHtml: `
<ul>
<li>Máximo 3–5 opciones</li>
<li>Plazo de voto (48–72 h)</li>
<li>El organizador cierra aunque no sea unánime</li>
<li>Después del voto, el plan sigue en el mismo sitio</li>
</ul>
<p><a href="../../herramientas/encuesta-fechas/">Genera una encuesta</a> o usa <a href="../../encuestas-fechas/">Planit</a> cuando esté disponible.</p>
`,
    faq: [],
  },
  {
    slug: 'blog/dejar-de-organizar-por-whatsapp',
    title: 'Dejar de organizar planes solo por WhatsApp',
    description:
      'Señales de que el grupo de WhatsApp ya no basta para organizar viajes o quedadas, y qué poner en su lugar.',
    h1: 'Dejar de organizar planes solo por WhatsApp',
    lede: 'El chat es perfecto para hablar. Es pésimo como base de datos del plan.',
    eyebrow: 'Guía · Hábitos',
    bodyHtml: `
<h2>Señales de alarma</h2>
<ul>
<li>Repreguntáis lo mismo cada semana</li>
<li>Las decisiones se pierden arriba del todo</li>
<li>Los gastos viven en notas sueltas</li>
<li>El organizador está quemado</li>
</ul>
<p>Comparativa: <a href="../../planit-vs-whatsapp/">Planit vs WhatsApp</a>.</p>
`,
    faq: [],
  },
];

function localesForSlug(slug) {
  return {
    en: pagesEn[slug] || null,
    fr: pagesFr[slug] || null,
    de: pagesDe[slug] || null,
    pt: pagesPt[slug] || null,
    it: pagesIt[slug] || null,
  };
}

function toolLocales(key) {
  return {
    en: toolsEn[key] || null,
    fr: toolsFr[key] || null,
    de: toolsDe[key] || null,
    pt: toolsPt[key] || null,
    it: toolsIt[key] || null,
  };
}

function main() {
  for (const p of pages) {
    const miaDemo =
      p.slug === 'mia-asistente-ia'
        ? {
            es: {
              note: 'Demo ilustrativa · sin envío a servidores',
              placeholder: 'Ej. Crea un plan de fin de semana en la playa',
              send: 'Enviar',
              greeting: '¡Hola! Soy MIA (demo). Elige una sugerencia o escribe algo parecido a lo que pedirías en la app.',
              actionsLabel: 'Acciones de ejemplo (en la app las confirmas):',
              chips: { playa: 'Finde en la playa', cumple: 'Cena de cumpleaños', viaje: 'Viaje con encuestas' },
              demos: {
                playa: {
                  user: 'Crea un plan de fin de semana en la playa',
                  reply:
                    '¡Hecho! Te propongo el plan «Finde en la playa». Dejo encuestas abiertas de fechas (15–17 ago / 22–24 ago) y lugar (Sitges / Valencia). Actividades de ejemplo: llegada y check-in, paella, paseo al atardecer. Puedes editarlo todo antes de invitar al grupo.',
                  actions: ['Crear plan', 'Encuesta fechas', 'Encuesta lugar', '3 actividades'],
                },
                cumple: {
                  user: 'Organiza una cena de cumpleaños',
                  reply:
                    'Te monto «Cena de cumpleaños» con opciones de día (vie/sáb) y de sitio (casa / restaurante centro). Añado actividad «Regalo conjunto» y un gasto ejemplo «Tarta» para que luego repartáis. El grupo vota; tú cierras.',
                  actions: ['Crear plan', 'Encuesta fechas', 'Encuesta lugar', 'Actividad', 'Gasto ejemplo'],
                },
                viaje: {
                  user: 'Planifica un viaje con encuestas de lugar y fecha',
                  reply:
                    'Creo «Viaje con amigos» sin fecha ni destino cerrados: varias opciones para votar lugar y rango de fechas, más 2–3 actividades vacías para que las rellenéis (visita, cena, tren). Así nadie impone: se decide en grupo.',
                  actions: ['Crear plan', 'Encuesta fechas', 'Encuesta lugar', 'Actividades'],
                },
              },
            },
            en: miaDemoEn,
            fr: miaDemoFr,
            de: miaDemoDe,
            pt: miaDemoPt,
            it: miaDemoIt,
          }
        : null;
    writePage(
      p.slug,
      shell({
        ...p,
        related: p.related || commonRelated,
        locales: localesForSlug(p.slug),
        miaDemo,
      })
    );
  }

  writePage(
    'blog',
    shell({
      slug: 'blog',
      title: 'Guías para organizar planes y viajes con amigos | Planit',
      description:
        'Blog Planit: cómo organizar viajes en grupo, repartir gastos, cuadrar fechas y dejar el caos de WhatsApp.',
      h1: 'Guías Planit',
      lede: 'Contenido práctico para el organizador del grupo.',
      eyebrow: 'Blog',
      bodyHtml: blogIndexBody,
      related: [],
      faq: [],
      locales: {
        en: blogIndexEn,
        fr: blogIndexFr,
        de: blogIndexDe,
        pt: blogIndexPt,
        it: blogIndexIt,
      },
    })
  );

  for (const p of blogPosts) {
    writePage(
      p.slug,
      shell({
        ...p,
        related: commonRelated,
        locales: localesForSlug(p.slug),
      })
    );
  }

  // Tools
  writePage(
    'herramientas/quien-debe-a-quien',
    shell({
      slug: 'herramientas/quien-debe-a-quien',
      title: 'Calculadora quién debe a quién — dividir gastos | Planit',
      description:
        'Calculadora gratis para ver quién debe a quién en un viaje o plan con amigos. Sin registro. Hecha por Planit.',
      h1: 'Quién debe a quién',
      lede: 'Añade lo que pagó cada persona. Te decimos los saldos y las transferencias mínimas.',
      eyebrow: 'Herramienta gratis',
      bodyHtml: `
<div class="tool-panel">
  <div id="people-list" class="tool-people"></div>
  <div class="tool-row">
    <div>
      <label for="person-name">Nombre</label>
      <input id="person-name" type="text" placeholder="Ana" autocomplete="off">
    </div>
    <div>
      <label for="person-paid">Pagó (€)</label>
      <input id="person-paid" type="number" min="0" step="0.01" placeholder="120">
    </div>
    <button type="button" class="btn-primary" id="add-person">Añadir</button>
  </div>
  <button type="button" class="btn-ghost" id="calc-balances" style="color:#111;border-color:rgba(17,24,39,.2)">Calcular</button>
  <pre class="tool-result" id="tool-result"></pre>
</div>
<p>¿Queréis esto dentro del viaje, con votaciones e itinerario? <a href="../../dividir-gastos/">Mirad cómo Planit divide gastos</a>.</p>
`,
      faq: [
        {
          q: '¿Guardáis estos datos?',
          a: 'No. Todo ocurre en tu navegador. No enviamos los importes a ningún servidor.',
        },
      ],
      related: [
        { href: 'dividir-gastos/', title: 'Dividir gastos en Planit', desc: 'La versión en la app' },
        { href: 'alternativa-a-tricount/', title: 'Vs Tricount', desc: 'Comparativa' },
      ],
      locales: toolLocales('herramientas/quien-debe-a-quien'),
      schemaExtra: {
        '@type': 'WebApplication',
        name: 'Calculadora quién debe a quién',
        url: `${BASE}/herramientas/quien-debe-a-quien/`,
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      },
      toolScript: `<script>
(function(){
  function bind(){
    const people=[];
    const list=document.getElementById('people-list');
    const result=document.getElementById('tool-result');
    const addBtn=document.getElementById('add-person');
    const calcBtn=document.getElementById('calc-balances');
    if(!list||!addBtn||!calcBtn) return;
    function render(){
      list.innerHTML=people.map((p,i)=>'<div class="tool-person"><strong>'+p.name+'</strong><span>'+p.paid.toFixed(2)+' €</span><button type="button" data-i="'+i+'" class="btn-ghost" style="color:#111;border-color:rgba(17,24,39,.2)">×</button></div>').join('');
      list.querySelectorAll('button[data-i]').forEach(btn=>btn.onclick=()=>{people.splice(+btn.dataset.i,1);render();});
    }
    addBtn.onclick=()=>{
      const name=(document.getElementById('person-name').value||'').trim();
      const paid=parseFloat(document.getElementById('person-paid').value);
      if(!name||!(paid>=0)) return;
      people.push({name,paid});
      document.getElementById('person-name').value='';
      document.getElementById('person-paid').value='';
      render();
    };
    calcBtn.onclick=()=>{
      if(people.length<2){result.textContent='Añade al menos 2 personas.';return;}
      const total=people.reduce((s,p)=>s+p.paid,0);
      const fair=total/people.length;
      const balances=people.map(p=>({name:p.name,bal: +(p.paid-fair).toFixed(2)}));
      const debtors=balances.filter(b=>b.bal<0).map(b=>({...b,bal:-b.bal})).sort((a,b)=>b.bal-a.bal);
      const creditors=balances.filter(b=>b.bal>0).sort((a,b)=>b.bal-a.bal);
      const transfers=[];
      let i=0,j=0;
      while(i<debtors.length&&j<creditors.length){
        const amt=Math.min(debtors[i].bal,creditors[j].bal);
        transfers.push(debtors[i].name+' → '+creditors[j].name+': '+amt.toFixed(2)+' €');
        debtors[i].bal=+(debtors[i].bal-amt).toFixed(2);
        creditors[j].bal=+(creditors[j].bal-amt).toFixed(2);
        if(debtors[i].bal<=0.009) i++;
        if(creditors[j].bal<=0.009) j++;
      }
      result.textContent='Total: '+total.toFixed(2)+' €\\nPor persona: '+fair.toFixed(2)+' €\\n\\n'+(transfers.join('\\n')||'Nadie debe nada.');
    };
  }
  bind();
  document.addEventListener('planit:langchange', bind);
})();
</script>`,
    })
  );

  writePage(
    'herramientas/encuesta-fechas',
    shell({
      slug: 'herramientas/encuesta-fechas',
      title: 'Generador de encuesta de fechas para amigos | Planit',
      description:
        'Crea un mensaje de encuesta de fechas para WhatsApp en segundos. Alternativa rápida a Doodle mientras llega Planit.',
      h1: 'Generador de encuesta de fechas',
      lede: 'Escribe el plan y las opciones. Copia un mensaje listo para el grupo.',
      eyebrow: 'Herramienta gratis',
      bodyHtml: `
<div class="tool-panel">
  <label for="poll-title">Nombre del plan</label>
  <input id="poll-title" type="text" placeholder="Puente en Valencia">
  <label for="poll-options">Opciones (una por línea)</label>
  <textarea id="poll-options" rows="5" placeholder="12–15 marzo&#10;19–22 marzo&#10;2–5 abril"></textarea>
  <label for="poll-deadline">Plazo para votar (opcional)</label>
  <input id="poll-deadline" type="text" placeholder="Viernes a las 20:00">
  <button type="button" class="btn-primary" id="build-poll">Generar mensaje</button>
  <pre class="tool-result" id="poll-result"></pre>
  <button type="button" class="btn-ghost" id="copy-poll" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copiar</button>
</div>
<p>Cuando Planit esté live, la encuesta vivirá <a href="../../encuestas-fechas/">dentro del plan</a> con cierre real — no solo un mensaje.</p>
`,
      faq: [],
      related: [
        { href: 'encuestas-fechas/', title: 'Encuestas en Planit', desc: 'Producto completo' },
        { href: 'alternativa-a-doodle/', title: 'Vs Doodle', desc: 'Comparativa' },
      ],
      locales: toolLocales('herramientas/encuesta-fechas'),
      schemaExtra: {
        '@type': 'WebApplication',
        name: 'Generador de encuesta de fechas',
        url: `${BASE}/herramientas/encuesta-fechas/`,
        applicationCategory: 'UtilitiesApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      },
      toolScript: `<script>
(function(){
  function bind(){
    const out=document.getElementById('poll-result');
    const build=document.getElementById('build-poll');
    const copy=document.getElementById('copy-poll');
    if(!out||!build) return;
    build.onclick=()=>{
      const title=(document.getElementById('poll-title').value||'el plan').trim();
      const opts=(document.getElementById('poll-options').value||'').split(/\\n/).map(s=>s.trim()).filter(Boolean);
      const dl=(document.getElementById('poll-deadline').value||'').trim();
      if(!opts.length){out.textContent='Añade al menos una opción.';return;}
      let msg='📅 Encuesta de fechas — '+title+'\\n\\nResponded con el número (o varios):\\n';
      opts.forEach((o,i)=>{msg+=(i+1)+') '+o+'\\n';});
      if(dl) msg+='\\n⏰ Cerramos votos: '+dl+'\\n';
      msg+='\\nCuando tengamos fecha, lo montamos en Planit (getplanit.app) para no perdernos en el chat 💬';
      out.textContent=msg;
    };
    if(copy) copy.onclick=async()=>{
      if(!out.textContent) return;
      try{await navigator.clipboard.writeText(out.textContent);}catch(e){}
    };
  }
  bind();
  document.addEventListener('planit:langchange', bind);
})();
</script>`,
    })
  );

  writePage(
    'herramientas/mensaje-whatsapp',
    shell({
      slug: 'herramientas/mensaje-whatsapp',
      title: 'Generador de mensaje WhatsApp para invitar al plan | Planit',
      description:
        'Crea un mensaje listo para WhatsApp e invita a tu grupo a organizar el plan en Planit (enlace, código o QR cuando tengáis la app).',
      h1: 'Mensaje WhatsApp para invitar al plan',
      lede: 'WhatsApp avisa. Planit organiza. Copia un texto claro para el grupo.',
      eyebrow: 'Herramienta gratis',
      bodyHtml: `
${featureTruth}
<p>En la app invitáis con <strong>enlace, código o QR</strong>. Mientras tanto, este generador te deja un mensaje limpio para el chat.</p>
<div class="tool-panel">
  <label for="wa-plan">Nombre del plan</label>
  <input id="wa-plan" type="text" placeholder="Puente en Valencia">
  <label for="wa-detail">Detalle opcional</label>
  <input id="wa-detail" type="text" placeholder="Votamos fechas ahí y repartimos gastos">
  <label for="wa-link">Enlace o código (si ya lo tienes)</label>
  <input id="wa-link" type="text" placeholder="https://… o código ABC123">
  <button type="button" class="btn-primary" id="wa-build">Generar mensaje</button>
  <pre class="tool-result" id="wa-result"></pre>
  <button type="button" class="btn-ghost" id="wa-copy" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copiar</button>
</div>
`,
      faq: [
        {
          q: '¿Esto envía el mensaje solo?',
          a: 'No. Solo genera el texto; lo pegas tú en WhatsApp. En la app, el share nativo hace el mismo trabajo con el enlace real del plan.',
        },
      ],
      related: [
        { href: 'planit-vs-whatsapp/', title: 'Planit vs WhatsApp', desc: 'Por qué no basta el chat' },
        { href: 'organizar-quedada/', title: 'Organizar quedada', desc: 'Caso de uso' },
      ],
      locales: toolLocales('herramientas/mensaje-whatsapp'),
      toolScript: `<script>
(function(){
  function bind(){
    const out=document.getElementById('wa-result');
    const build=document.getElementById('wa-build');
    const copy=document.getElementById('wa-copy');
    if(!out||!build) return;
    build.onclick=()=>{
      const plan=(document.getElementById('wa-plan').value||'nuestro plan').trim();
      const detail=(document.getElementById('wa-detail').value||'').trim();
      const link=(document.getElementById('wa-link').value||'').trim();
      let msg='Hola 👋 Estoy organizando «'+plan+'» en Planit para no liarnos en el grupo.';
      if(detail) msg+='\\n'+detail;
      msg+='\\n\\nAhí votamos fechas/lugar, vemos actividades y gastos en un solo sitio.';
      if(link) msg+='\\n\\nEnlace o código: '+link;
      else msg+='\\n\\nCuando tengamos el enlace/QR del plan os lo paso. Si queréis avisaros del lanzamiento: getplanit.app';
      out.textContent=msg;
    };
    if(copy) copy.onclick=async()=>{
      if(!out.textContent)return;
      try{await navigator.clipboard.writeText(out.textContent);}catch(e){}
    };
  }
  bind();
  document.addEventListener('planit:langchange', bind);
})();
</script>`,
    })
  );

  // Legal pages are built by scripts/build-legal-pages.mjs (static ES from legal.js)

  // sitemap
  const urls = [
    '',
    'que-es-planit/',
    'soporte/',
    'organizar-planes-con-amigos/',
    'organizar-viaje-con-amigos/',
    'organizar-despedida/',
    'organizar-quedada/',
    'organizar-finde/',
    'dividir-gastos/',
    'encuestas-fechas/',
    'mia-asistente-ia/',
    'planit-vs-whatsapp/',
    'alternativa-a-doodle/',
    'alternativa-a-tricount/',
    'herramientas/quien-debe-a-quien/',
    'herramientas/encuesta-fechas/',
    'herramientas/mensaje-whatsapp/',
    'blog/',
    'blog/como-organizar-viaje-con-amigos/',
    'blog/como-repartir-gastos-viaje/',
    'blog/como-cuadrar-fechas-con-amigos/',
    'blog/dejar-de-organizar-por-whatsapp/',
    'privacidad/',
    'terminos/',
    'aviso-legal/',
    'cookies/',
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${BASE}/${u}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u === '' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${u === '' ? '1.0' : u.startsWith('blog') || u.startsWith('herramientas') ? '0.7' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  writeFileSync(join(ROOT, 'sitemap.xml'), sitemap);
  console.log('wrote sitemap.xml');
}

main();
