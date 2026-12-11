// Turns the built pages in ./site into GoHighLevel paste-ins: one Custom JS/HTML block per page.
// Run after tools/cdn.mjs (which writes ghl/cdn.json): node wreck-refine/ghl.mjs
// Every CSS/JS/photo/video URL points at jsDelivr, pinned to the commit of the shard branch holding it.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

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
  const config = file === 'estimate.html'
    ? `<script>
  /* Paste the GHL Inbound Webhook URL from the "Website estimate request" workflow between the quotes. */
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
console.log(rows.map((r) => `${r.path.padEnd(32)} ghl/${r.file} (${r.kb} KB)`).join('\n'))
