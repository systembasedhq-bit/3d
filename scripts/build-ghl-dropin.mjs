#!/usr/bin/env node
/*
 * GHL drop-in: the whole website as ONE block of code for a GHL Custom JS/HTML element.
 * Nothing to host: the built files are committed to ghl/drop/ and served by jsDelivr
 * straight from the public GitHub repo.
 *
 *   npm run build:ghl-dropin -- --cdn https://cdn.jsdelivr.net/gh/<owner>/<repo>@<commit>/ghl/drop/
 *
 * Writes ghl/drop/ (assets) and ghl/drop/custom-code.html (the block to paste).
 * Commit ghl/drop first, then rebuild with --cdn pointing at that commit.
 */
import process from 'node:process'
import { build } from 'vite'
import { readFile, writeFile, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const outDir = resolve(root, 'ghl/drop')
const i = process.argv.indexOf('--cdn')
let cdn = i > -1 ? process.argv[i + 1] : 'https://cdn.jsdelivr.net/gh/OWNER/REPO@COMMIT/ghl/drop/'
if (!cdn.endsWith('/')) cdn += '/'
const keep = process.argv.includes('--snippet-only')

process.env.BRAND_RENDER = '1'
if (!keep) {
  await build({
    root,
    configFile: false, // only the website: no mockup tool, no brand studio
    publicDir: false,
    base: './',
    logLevel: 'warn',
    build: {
      outDir,
      emptyOutDir: true,
      rollupOptions: { input: { site: resolve(root, 'site/index.html') } },
    },
  })
}

const html = await readFile(resolve(outDir, keep ? 'site-index.html' : 'site/index.html'), 'utf8')
const head = html.slice(html.indexOf('<head>') + 6, html.indexOf('</head>'))
const bodyOpen = html.indexOf('<body')
const body = html.slice(html.indexOf('>', bodyOpen) + 1, html.indexOf('</body>'))
const abs = (s) => s.replaceAll('../assets/', cdn + 'assets/')
const tags = head.match(/<(link|script)\b[^>]*>(<\/script>)?/g) || []
const styles = tags.filter((t) => t.includes('stylesheet')).map(abs)
const preloads = tags.filter((t) => t.includes('modulepreload')).map(abs)
const module = tags.filter((t) => t.startsWith('<script')).map(abs)
const ver = (cdn.match(/@([0-9a-f]{7})/) || [])[1] || 'dev'
const markup = body
  .replace(/<script type="module"[\s\S]*?<\/script>/, '')
  .replace(/<!--[\s\S]*?-->[ \t]*\n?/g, '') // no build comments in the pasted block
  .trim()
  // non-ASCII as entities, so the block survives any editor or page encoding
  .replace(/[^\t\n\r\x20-\x7E]/g, (c) => `&#${c.codePointAt(0)};`)

const snippet = `<!--
  SYSTEM-BASED WEBSITE for GoHighLevel - v2 (${ver})
  Paste this whole block into ONE "Custom JS/HTML" element on a blank GHL page.
  Fill in the settings below whenever you have them; no rebuild needed.
-->
<script>
  // Fill these in when each one is real and tested. Leave blank otherwise: the site
  // then shows honest fallbacks (waitlist, "confirmed after scoping") instead of dead links.
  window.SB_CONFIG = {
    FORM_ENDPOINT: '',   // relay URL (recommended, see relay/worker.js) or a GHL Inbound Webhook URL
    FORM_MODE: 'auto',   // 'relay' | 'ghl' | 'auto' (decides from the URL)
    BOOKING_URL: '',     // GHL calendar booking link, shown after an inquiry is sent
    CONTACT_EMAIL: '',   // shown on the privacy and SMS pages, and if online sending isn't switched on yet
    PHONE: '+1 772-677-9221', // business line: Contact, footer, privacy and SMS pages. Blank hides it
    PORTRAIT_URL: '',    // Luke's photo for the founder section (an https image link). Blank = monogram
    SHOW_PROPOSED: false, // keep false until the owner approves prices in the catalog
    CHAT_WIDGET_ID: '6b1da8640101dca0e4764eb0', // GHL chat widget id. Loaded once by this block; do not paste the widget code too
    FORM_PHONE: false,   // keep false while the chat widget is on this page (GHL SMS compliance: one opt-in per page)
    MOCKUP_TOOL_URL: ''
  };
  // phones need a viewport tag; GHL pages normally have one, this adds it if not
  if (!document.querySelector('meta[name=viewport]')) {
    var vp = document.createElement('meta');
    vp.name = 'viewport';
    vp.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
    document.head.appendChild(vp);
  }
</script>
${styles.join('\n')}
${preloads.join('\n')}
<style>
  /* GHL paints the page background as its own fixed layer (white by default). It sits
     above <body>'s colour, so the site's dark background must sit on #sb-root itself,
     and GHL's layer is hidden. */
  #sb-root { background: #0a0a0b; min-height: 100vh; }
  #__nuxt .bgCover { display: none !important; }
</style>
<div id="sb-root" data-sb-version="2-${ver}" style="display:none">
${markup}
</div>
<script>
  (function () {
    // Runs once even if GHL re-executes custom code: put the site directly in <body>
    // and collapse GHL's own (now empty) page wrapper. Collapsing (not hiding) keeps
    // anything fixed on screen inside it, such as a chat widget, visible. Pixels and
    // other scripts GHL adds to <body> are left untouched.
    if (window.__sbMounted) return;
    if (document.querySelectorAll('#sb-root').length > 1)
      console.warn('System-Based: an older copy of the site code is also on this page. Delete it so only this block remains.');
    var root = document.getElementById('sb-root');
    if (!root) return;
    window.__sbMounted = true;
    var wrap = root;
    while (wrap.parentElement && wrap.parentElement !== document.body) wrap = wrap.parentElement;
    document.body.insertBefore(root, document.body.firstChild);
    if (wrap !== root)
      wrap.style.cssText += ';height:0!important;min-height:0!important;overflow:hidden!important;margin:0!important;padding:0!important;border:0!important';
    root.style.display = '';
    document.body.classList.add('intro');
    // GHL chat widget: loaded once, straight into <body>, so it is never inside the collapsed wrapper
    var cfg = window.SB_CONFIG || {};
    if (cfg.CHAT_WIDGET_ID && !document.querySelector('script[data-widget-id]')) {
      var w = document.createElement('script');
      w.src = 'https://widgets.leadconnectorhq.com/loader.js';
      w.setAttribute('data-resources-url', 'https://widgets.leadconnectorhq.com/chat-widget/loader.js');
      w.setAttribute('data-widget-id', cfg.CHAT_WIDGET_ID);
      document.body.appendChild(w);
    }
  })();
</script>
${module.join('\n')}
`
await writeFile(resolve(outDir, 'custom-code.html'), snippet)
await rm(resolve(outDir, 'site'), { recursive: true, force: true }).catch(() => {})
await writeFile(resolve(outDir, 'site-index.html'), html) // kept for --snippet-only rebuilds
console.log(
  `✓ ghl/drop/custom-code.html (${(snippet.length / 1024).toFixed(1)} KB) → assets from ${cdn}`,
)
