// Replacements are functions because `$` in a replacement string is a special code.
const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setMeta = (html, attr, name, value) => {
  const pattern = new RegExp(`(<meta\\s+${attr}="${name}"[^>]*?content=")[^"]*(")`, 'i');
  if (!pattern.test(html)) throw new Error(`No <meta ${attr}="${name}"> in the template`);
  return html.replace(pattern, (_, before, after) => before + escapeAttr(value) + after);
};

export const applyMeta = (html, route, origin) => {
  const url = `${origin}${route.path === '/' ? '/' : route.path}`;
  const shareTitle = route.shareTitle ?? route.title;

  let out = html.replace(/<title>[^<]*<\/title>/i, () => `<title>${escapeHtml(route.title)}</title>`);
  out = setMeta(out, 'name', 'description', route.description);
  out = setMeta(out, 'property', 'og:title', shareTitle);
  out = setMeta(out, 'property', 'og:description', route.description);
  out = setMeta(out, 'property', 'og:url', url);
  out = setMeta(out, 'name', 'twitter:title', shareTitle);
  out = setMeta(out, 'name', 'twitter:description', route.description);

  if (route.noindex) {
    out = out.replace(/\s*<link\s+rel="canonical"[^>]*>/i, '');
    out = setMeta(out, 'name', 'robots', 'noindex, follow');
  } else {
    out = out.replace(
      /(<link\s+rel="canonical"[^>]*?href=")[^"]*(")/i,
      (_, before, after) => before + escapeAttr(url) + after
    );
  }

  if (route.jsonLd) {
    out = out.replace(
      /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/i,
      (_, before, after) => `${before}\n${JSON.stringify(route.jsonLd, null, 2)}\n  ${after}`
    );
  } else {
    out = out.replace(
      /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      ''
    );
  }

  return out;
};

export const insertPage = (html, markup, headTags) =>
  html
    .replace('</head>', () => `  ${headTags}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
