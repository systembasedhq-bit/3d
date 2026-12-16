// Turns the built pages in ./site into GoHighLevel paste-ins: one Custom JS/HTML block per page.
// Run after tools/cdn.mjs (which writes ghl/cdn.json): node wreck-refine/ghl.mjs
// Every CSS/JS/photo/video URL points at jsDelivr, pinned to the commit of the shard branch holding it.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { seo, schema, urlOf } from './seo.mjs'
import { categories } from './data.mjs'
const HERE = dirname(fileURLToPath(import.meta.url))
const SITE = join(HERE, 'site'), OUT = join(HERE, 'ghl')
mkdirSync(OUT, { recursive: true })
const cdn = JSON.parse(readFileSync(join(OUT, 'cdn.json'), 'utf8'))
const where = {}
for (const s of cdn.shards) for (const f of s.files) where[f] = `https://cdn.jsdelivr.net/gh/${cdn.repo}@${s.commit}/`
const url = (f) => { if (!where[f]) throw new Error('not on jsDelivr: ' + f); return where[f] + f }

const pathOf = (file) => (file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, ''))
const rows = []

for (const file of readdirSync(SITE).filter((f) => f.endsWith('.html')).sort()) {
  const html = readFileSync(join(SITE, file), 'utf8')
  const title = html.match(/<title>([^<]*)<\/title>/)[1]
  const desc = html.match(/<meta name="description" content="([^"]*)"/)[1]
  let body = html.slice(html.indexOf('<body>') + 6, html.lastIndexOf('</body>'))
  body = body
    .replace('<script src="site.js"></script>', '')
    .replace(/href="index\.html(#[^"]*)?"/g, (_, h = '') => `href="/${h}"`)
    .replace(/href="([a-z0-9-]+)\.html([?#][^"]*)?"/g, (_, p, rest = '') => `href="/${p}${rest}"`)
    .replace(/(["\s,])media\/([\w.-]+)/g, (_, pre, f) => pre + url('media/' + f))
    .trim()
  const config = file === 'estimate.html' || file === 'index.html'
    ? `<script>
  /* Paste the GHL Inbound Webhook URL from the "Website estimate request" workflow between the quotes (the same URL on the home page and the estimate page). */
  window.WR_CONFIG = { LEAD_ENDPOINT: '' };
</script>
`
    : ''
  const snippet = `<!-- Wreck & Refine · ${title}
     GHL page path: ${pathOf(file)}   ·   Paste this whole block into ONE Custom JS/HTML element on that page. -->
${config}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=DM+Sans:opsz,wght@9..40,400..700&display=swap">
<link rel="stylesheet" href="${url('site.css')}">
<link rel="icon" href="${url('media/emblem.webp')}">
<style>html,body{margin:0!important;padding:0!important;background:#0c0d0b!important;height:auto!important;overflow-x:clip!important;overflow-y:visible!important}#wr-site{display:block}</style>
<div id="wr-site">
${body}
</div>
<script>
(function () {
  var root = document.getElementById('wr-site');
  if (!root || root.getAttribute('data-moved')) return;
  root.setAttribute('data-moved', '1');
  // find GHL's page wrapper (the body child that holds this element), lift the site out, hide the empty wrapper
  var host = root.parentElement;
  while (host && host.parentElement && host.parentElement !== document.body) host = host.parentElement;
  document.body.insertBefore(root, document.body.firstChild);
  if (host && host !== root && host.parentElement === document.body) host.style.display = 'none';
  var s = document.createElement('script');
  s.src = '${url('site.js')}';
  document.body.appendChild(s);
})();
</script>
`
  const name = file === 'index.html' ? 'home.html' : file
  writeFileSync(join(OUT, name), snippet)
  rows.push({ file: name, path: pathOf(file), title, desc, kb: Math.round(snippet.length / 1024) })
}

writeFileSync(join(OUT, 'pages.json'), JSON.stringify(rows, null, 2))

// SEO.md: one block per page, in the order of GHL's "SEO & AI search optimization" panel.
const order = ['index.html', 'services.html', ...readdirSync(SITE).filter((f) => f.endsWith('.html') && !['index.html', 'services.html', 'projects.html', 'estimate.html', 'contact.html'].includes(f) && seo[f]).sort((a, b) => Object.keys(seo).indexOf(a) - Object.keys(seo).indexOf(b)), 'projects.html', 'estimate.html', 'contact.html']
const unamp = (t) => t.replace(/&amp;/g, '&')
let md = `# Wreck & Refine: SEO for every page

In GHL, open each page in the builder, click the **SEO & AI search optimization** icon in the top toolbar, and fill each section with the values below. Copy exactly what is in each box.

Every page uses the same values for these two sections:
- **Author:** Wreck & Refine Landscape LLC
- **Language:** English (en-US)

Titles are 60 characters or fewer and descriptions are 160 or fewer, so Google shows them without cutting them off. Every one names Rochester, NY, and the service pages also name the main services, because those are the words people search with.

The **Schema markup** box takes the JSON under each page. It tells Google and AI search tools what the business is, what it does and where. If GHL asks for a full script tag instead of plain JSON, put \`<script type="application/ld+json">\` before it and \`</script>\` after it.

After every page is filled in and published:
1. In **Sites → Websites → (this website) → Settings**, turn on the **sitemap** and choose all 12 pages.
2. In [Google Search Console](https://search.google.com/search-console), add \`wreckandrefinelandscaping.com\` (GHL's domain settings show the DNS record to verify it), then submit \`https://wreckandrefinelandscaping.com/sitemap.xml\`.
3. In the Google Business Profile, set the website link to \`https://wreckandrefinelandscaping.com/\` and the services to match the service pages.

`
for (const f of order) {
  const s = seo[f], name = f === 'index.html' ? 'home.html' : f
  md += `---

## ${{ 'index.html': 'Home', 'services.html': 'All Services', 'projects.html': 'Projects & Gallery', 'estimate.html': 'Request an Estimate', 'contact.html': 'Contact' }[f] || categories.find((c) => c.slug + '.html' === f).name}  ·  page path \`${urlOf(f).replace('https://wreckandrefinelandscaping.com', '')}\`  ·  paste-in \`${name}\`

**Content → Title** (${s.title.length} characters)
\`\`\`
${s.title}
\`\`\`
**Content → Description** (${s.desc.length} characters)
\`\`\`
${s.desc}
\`\`\`
**Keywords**
\`\`\`
${s.kw.join(', ')}
\`\`\`
**Images → Social image URL** (1200×630)
\`\`\`
${url('media/og-' + f.replace('.html', '') + '.jpg')}
\`\`\`
Image alt text: \`${s.ogAlt}\`

**Links & tags → Canonical URL**
\`\`\`
${urlOf(f)}
\`\`\`
**Schema markup**
\`\`\`json
${JSON.stringify(schema(f, url), null, 2)}
\`\`\`

`
}
writeFileSync(join(OUT, 'SEO.md'), md.replace(/\*\*Images → Social image URL\*\* \(1200×630\)/g, '**Images → Social image** (1200×630: paste this URL, or upload the image file)'))
console.log('wrote ghl/SEO.md', Math.round(md.length / 1024) + ' KB')
console.log(rows.map((r) => `${r.path.padEnd(32)} ghl/${r.file} (${r.kb} KB)`).join('\n'))
