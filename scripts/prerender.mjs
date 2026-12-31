import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { applyMeta, insertPage } from './page-html.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const ssrDist = join(root, 'dist-ssr');

// Lazy page per route, so its chunks can be preloaded instead of found only after the entry runs.
const PAGE_SOURCES = {
  '/': 'src/pages/Home.tsx',
  '/about': 'src/pages/About.tsx',
  '/projects': 'src/pages/Projects.tsx',
  '/contact': 'src/pages/Contact.tsx',
  '/404': 'src/pages/NotFound.tsx',
};

const pageSource = (path) =>
  PAGE_SOURCES[path] ?? (path.startsWith('/projects/') ? 'src/pages/ProjectDetail.tsx' : null);

// The page chunk plus every chunk it statically imports, minus what the entry already loads.
const collectChunks = (manifest, source, entryFiles) => {
  // A page that other pages also import (NotFound) is keyed by its chunk name, not its source path.
  const name = source.split('/').pop().replace(/\.tsx$/, '');
  const key = manifest[source]
    ? source
    : Object.keys(manifest).find((k) => manifest[k].name === name && manifest[k].isDynamicEntry);
  const files = new Set();
  const visit = (id) => {
    const chunk = manifest[id];
    if (!chunk || files.has(chunk.file)) return;
    files.add(chunk.file);
    for (const dep of chunk.imports ?? []) visit(dep);
  };
  if (key) visit(key);
  return [...files].filter((file) => !entryFiles.has(file));
};

const preloadTags = (files) =>
  files.map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`).join('\n  ');

const main = async () => {
  if (process.env.VERCEL_ENV === 'production' && !process.env.VITE_FORMSPREE_FORM_ID?.trim()) {
    throw new Error('VITE_FORMSPREE_FORM_ID is not set, so the live site would have no contact form');
  }

  const manifestPath = join(dist, '.vite', 'manifest.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const entry = Object.values(manifest).find((chunk) => chunk.isEntry);
  if (!entry) throw new Error('No entry chunk in the Vite manifest');
  const entryFiles = new Set([entry.file, ...(entry.imports ?? []).map((key) => manifest[key].file)]);

  const { render, ROUTES, SITE_ORIGIN } = await import(
    pathToFileURL(join(ssrDist, 'entry-server.js')).href
  );

  const template = await readFile(join(dist, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Expected an empty <div id="root"></div> in the built template');
  }

  for (const route of ROUTES) {
    if (!route.file) continue;

    const markup = await render(route.path);
    const source = pageSource(route.path);
    const chunks = source ? collectChunks(manifest, source, entryFiles) : [];
    if (source && chunks.length === 0) throw new Error(`No chunks found for ${source}`);

    const html = insertPage(applyMeta(template, route, SITE_ORIGIN), markup, preloadTags(chunks));

    const target = join(dist, route.file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html, 'utf8');

    const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
    console.log(`  prerendered ${route.path.padEnd(10)} -> dist/${route.file} (${kb} kB)`);
  }

  const indexable = ROUTES.filter((r) => r.file && !r.noindex);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexable.map(
      (r) => `  <url><loc>${SITE_ORIGIN}${r.path === '/' ? '/' : r.path}</loc></url>`
    ),
    '</urlset>',
    '',
  ].join(String.fromCharCode(10));
  await writeFile(join(dist, 'sitemap.xml'), sitemap, 'utf8');
  console.log(`  sitemap    -> dist/sitemap.xml (${indexable.length} urls)`);

  await rm(ssrDist, { recursive: true, force: true });
  // Build metadata only; keep it out of the deployed site.
  await rm(join(dist, '.vite'), { recursive: true, force: true });
};

main().catch((error) => {
  console.error('\nPrerender failed:\n', error);
  process.exit(1);
});
