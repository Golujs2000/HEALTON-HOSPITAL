import fs from 'node:fs';
import path from 'node:path';
import { BASE_URL, DEPT_SEO, ROUTE_SEO } from '../src/utils/seo.js';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');
const OG_IMAGE = `${BASE_URL}/images/hospital-front.jpg`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildPageHtml({ lang, title, description, canonicalUrl, enUrl, hiUrl, breadcrumbJsonLd }) {
  let html = template;

  html = html.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:locale" content="${lang === 'hi' ? 'hi_IN' : 'en_IN'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(OG_IMAGE)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />\n    <link rel="alternate" hreflang="hi" href="${escapeHtml(hiUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}" />`
  );

  if (breadcrumbJsonLd) {
    const scriptTag = `\n    <script type="application/ld+json" data-seo-id="breadcrumb">${JSON.stringify(
      breadcrumbJsonLd
    )}</script>`;
    html = html.replace('</head>', `${scriptTag}\n  </head>`);
  }

  return html;
}

const entries = [];

// Standard public routes
for (const [pageKey, route] of Object.entries(ROUTE_SEO)) {
  if (route.noindex) continue;
  for (const lang of ['en', 'hi']) {
    const enPath = route.path;
    const hiPath = route.path === '/' ? '/hi' : `/hi${route.path}`;
    const currentPath = lang === 'hi' ? hiPath : enPath;
    const copy = route[lang];

    const breadcrumbJsonLd =
      pageKey === 'home'
        ? null
        : {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: lang === 'hi' ? 'होम' : 'Home',
                item: `${BASE_URL}${lang === 'hi' ? '/hi' : '/'}`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: copy.title.split('|')[0].trim(),
                item: `${BASE_URL}${currentPath}`,
              },
            ],
          };

    entries.push({
      outPath: currentPath === '/' ? 'index.html' : path.join(currentPath.slice(1), 'index.html'),
      lang,
      title: copy.title,
      description: copy.description,
      canonicalUrl: `${BASE_URL}${currentPath}`,
      enUrl: `${BASE_URL}${enPath}`,
      hiUrl: `${BASE_URL}${hiPath}`,
      breadcrumbJsonLd,
    });
  }
}

// Department routes
for (const [deptId, deptCopy] of Object.entries(DEPT_SEO)) {
  const enPath = `/department/${deptId}`;
  const hiPath = `/hi/department/${deptId}`;
  for (const lang of ['en', 'hi']) {
    const currentPath = lang === 'hi' ? hiPath : enPath;
    const copy = deptCopy[lang];
    const breadcrumbJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: lang === 'hi' ? 'होम' : 'Home',
          item: `${BASE_URL}${lang === 'hi' ? '/hi' : '/'}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: lang === 'hi' ? 'विभाग एवं इलाज' : 'Specialities & Treatments',
          item: `${BASE_URL}${lang === 'hi' ? '/hi/department-treatment' : '/department-treatment'}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: copy.title.split('|')[0].trim(),
          item: `${BASE_URL}${currentPath}`,
        },
      ],
    };

    entries.push({
      outPath: path.join(currentPath.slice(1), 'index.html'),
      lang,
      title: copy.title,
      description: copy.description,
      canonicalUrl: `${BASE_URL}${currentPath}`,
      enUrl: `${BASE_URL}${enPath}`,
      hiUrl: `${BASE_URL}${hiPath}`,
      breadcrumbJsonLd,
    });
  }
}

for (const entry of entries) {
  const fullOut = path.join(distDir, entry.outPath);
  fs.mkdirSync(path.dirname(fullOut), { recursive: true });
  fs.writeFileSync(fullOut, buildPageHtml(entry), 'utf-8');
}

console.log(`SEO prerender complete: generated ${entries.length} bilingual route HTML files.`);
