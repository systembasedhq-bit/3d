// Builds every page of the Wreck & Refine site into ./site from data.mjs.
// Run: node wreck-refine/build.mjs
import { writeFileSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { biz, categories, projects, photos, faq, testimonial } from './data.mjs'
import { seo, schema, urlOf } from './seo.mjs'

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'site')
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
// Every photo has its pixel size in media/manifest.json (from tools/export.py); [w,h,mw,mh] where
// the last two are the phone-sized copy (<name>-m.webp), if one was made.
const MAN = JSON.parse(readFileSync(join(OUT, 'media', 'manifest.json'), 'utf8'))
const img = (n, alt, { sizes = '100vw', eager = false, pos = '', posM = '', cls = '' } = {}) => {
  const m = MAN[n]
  if (!m) throw new Error('no manifest entry for ' + n)
  const set = m[2] ? ` srcset="media/${n}-m.webp ${m[2]}w, media/${n}.webp ${m[0]}w" sizes="${sizes}"` : ''
  return `<img src="media/${n}.webp"${set} width="${m[0]}" height="${m[1]}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${pos ? ` style="--pos:${pos}${posM ? `;--pos-m:${posM}` : ''}"` : ''}${cls ? ` class="${cls}"` : ''}>`
}
const catOf = (slug) => categories.find((c) => c.slug === slug)
const photosIn = (slug) => Object.entries(photos).filter(([, p]) => p[2] === slug)
const projectsIn = (slug) => Object.entries(projects).filter(([, p]) => p.cat === slug)
const page = (c) => `${c.slug}.html`

// Short names for the "What we do" slide rail
const RAIL = { 'landscaping-cleanups': 'Cleanups & mulch', 'tree-work': 'Tree work', 'excavating-drainage-grading': 'Excavating & drainage', 'demolition-debris-junk-removal': 'Demo & junk', 'patios-pavers-retaining-walls': 'Patios & walls', 'concrete-stone-driveways': 'Driveways', 'property-maintenance': 'Power washing', 'snow-plowing': 'Snow plowing' }

// Short estimate form: the home hero card and the "watching" popup. Sends the same fields as the full form.
const quickForm = (source) => `
<form class="qf" data-source="${source}" novalidate>
  <div class="qf-row">
    <label><span>Name</span><input type="text" name="name" autocomplete="name" required></label>
    <label><span>Phone</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" required></label>
  </div>
  <label><span>What do you need?</span><select name="service" required><option value="">Pick a service</option>${categories.map((c) => `<optgroup label="${esc(c.name)}">${c.services.map(([id, n]) => `<option value="${id}">${esc(n)}</option>`).join('')}</optgroup>`).join('')}<optgroup label="Other"><option value="other">Something else, or a few things</option></optgroup></select></label>
  <label><span>Address or town</span><input type="text" name="address" autocomplete="street-address" placeholder="Where is the job?"></label>
  <button class="btn go" type="submit">Get my estimate <span class="arrow">→</span></button>
  <p class="qf-note">The owner gets back to you. Rather talk? <a href="tel:${biz.tel}">${biz.phone}</a></p>
</form>
<div class="qf-done" hidden>
  <b class="qf-done-t">Request sent.</b>
  <p class="qf-done-m"></p>
  <div class="qf-done-acts"><a class="btn go qf-sms" href="#">${I.sms}Text it to the owner</a><a class="btn ghost qf-more" href="estimate.html">Add details <span class="arrow">→</span></a></div>
</div>`

const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  form: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  flake: '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
  chev: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>',
  burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l3-3h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13"/><path d="M8 9h8M8 13h5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 4h14v12H1zM15 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
}

const catPic = (c, o = {}) => img(c.photo, c.photoAlt, { pos: c.pos, posM: c.posM, ...o })

const megaMenu = () => `<div class="mega" role="region" aria-label="Services">
  <div class="grid">${categories.map((c) => `
    <div class="cat"><a href="${page(c)}">${esc(c.name)}</a><ul>${c.services.map(([id, n]) => `<li><a href="${page(c)}#${id}">${esc(n)}</a></li>`).join('')}</ul></div>`).join('')}
  </div>
  <div class="all"><span>Every service we offer, on one page.</span><a href="services.html">All services <span class="arrow">→</span></a></div>
</div>`

function header(active) {
  const cur = (k) => (k === active ? ' aria-current="page"' : '')
  return `<a class="skip" href="#main">Skip to content</a>
<div class="strip">${I.flake}<span><strong>${biz.season} snow route enrollment is open.</strong><em> Residential and commercial.</em></span><a href="snow-plowing.html">Get on the list →</a></div>
<header class="top"><div class="in">
  <a class="brand" href="index.html" aria-label="Wreck & Refine home"><img src="media/wordmark.webp" alt="Wreck & Refine Landscaping LLC logo" width="1000" height="179"></a>
  <ul class="nav">
    <li><a href="index.html"${cur('home')}>Home</a></li>
    <li class="svc"><a href="services.html"${cur('services')}>Services</a><button class="chev" type="button" aria-expanded="false" aria-label="Show services menu">${I.chev}</button>${megaMenu()}</li>
    <li><a href="projects.html"${cur('projects')}>Projects & Gallery</a></li>
    <li><a href="contact.html"${cur('contact')}>Contact</a></li>
  </ul>
  <a class="call" href="tel:${biz.tel}">${I.phone}${biz.phone}</a>
  <a class="btn go" href="estimate.html">Get estimate</a>
  <button class="burger" type="button" data-menu aria-expanded="false" aria-label="Open menu">${I.burger}</button>
</div></header>
<nav class="drawer" aria-label="Menu">
  <div class="head"><a class="brand" href="index.html"><img src="media/wordmark.webp" alt="Wreck & Refine" width="1000" height="179"></a><button class="burger" style="display:grid" type="button" data-menu aria-label="Close menu">${I.x}</button></div>
  <ul>
    <li><a href="index.html">Home</a></li>
    <li><details><summary>Services</summary><ul>
      <li><a href="services.html"><b>All services</b><span>→</span></a></li>
      ${categories.map((c) => `<li><a href="${page(c)}"><b>${esc(c.name)}</b><span>→</span></a></li>`).join('')}
    </ul></details></li>
    <li><a href="projects.html">Projects & Gallery</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
  <div class="acts"><a class="btn go" href="estimate.html">Request an estimate</a><a class="btn ghost" href="tel:${biz.tel}">${I.phone}Call ${biz.phone}</a></div>
</nav>`
}

const closer = (title = 'Walk the property with the owner.', text = 'Tell us what the yard needs. The owner comes out, walks it with you and gives you a clear price.') => `
<section class="band close"><div class="wrap in">
  <div><h2>${title}</h2><p>${text}</p></div>
  <div class="ctas"><a class="btn dark" href="estimate.html">Request an estimate <span class="arrow">→</span></a><a class="btn line" href="tel:${biz.tel}">${I.phone}${biz.phone}</a></div>
</div></section>`

const footer = () => `
<footer class="foot">
  <div class="grid">
    <div><img class="logo" src="media/logo-full.webp" alt="Wreck & Refine Landscaping LLC. Wreck the mess. Refine the rest." width="1100" height="777" loading="lazy"><p style="color:var(--ink-dim);max-width:34ch">Owner-operated landscaping, hardscape and snow plowing for ${biz.area}.</p></div>
    <div><h4>Services</h4><ul>${categories.slice(0, 4).map((c) => `<li><a href="${page(c)}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    <div><h4>&nbsp;</h4><ul>${categories.slice(4).map((c) => `<li><a href="${page(c)}">${esc(c.name)}</a></li>`).join('')}<li><a href="services.html">All services</a></li></ul></div>
    <div><h4>Get in touch</h4><ul><li><a href="tel:${biz.tel}">${biz.phone}</a></li><li><a href="estimate.html">Request an estimate</a></li><li><a href="projects.html">Projects & Gallery</a></li><li><a href="contact.html">Contact</a></li></ul><p style="color:var(--ink-dim);font-size:14px;margin-top:12px">Serving ${biz.area}</p></div>
  </div>
  <div class="fine"><span>© 2026 ${biz.legal}</span><span>${biz.city}</span></div>
</footer>
<div class="bar"><a class="btn ghost" href="tel:${biz.tel}">${I.phone}Call</a><a class="btn go" href="estimate.html">Get estimate</a></div>
<script src="site.js"></script>`

function doc({ file, title, desc, active, body, search }) {
  const s = seo[file]
  if (!s) throw new Error('no SEO for ' + file)
  title = s.title; desc = s.desc
  const og = `media/og-${file.replace('.html', '')}.jpg`
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(search || 'A dark, bold website for a Rochester landscaping company with a services menu, project before-and-after sliders and an estimate request form. Heavy condensed capitals, black ground, bright green seam accents.')}">
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0c0d0b">
<meta name="keywords" content="${esc(s.kw.join(', '))}">
<link rel="canonical" href="${urlOf(file)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Wreck &amp; Refine Landscape">
<meta property="og:url" content="${urlOf(file)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(s.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema(file, (f) => f)).replace(/</g, '\\u003c')}</script>
<link rel="icon" href="media/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=DM+Sans:opsz,wght@9..40,400..700&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`
  writeFileSync(join(OUT, file), html)
  console.log('wrote', file, html.length)
}

// A before/after pair. Pairs shot from the same spot get the drag slider; the rest sit side by side.
// home page slideshow: before and afters where we have them, a job in steps where we don't (drainage, excavating)
const SHOW_GROUPS = [['lawns', 'Lawns'], ['mulch', 'Mulch & beds'], ['cleanups', 'Cleanups'], ['trees', 'Tree work'], ['demo', 'Demo & debris'], ['dig', 'Excavating & grading'], ['drain', 'Drainage'], ['walls', 'Walls & walks'], ['wash', 'Power washing']]
const SHOW = [
  ['lawns', { ba: 'lawn' }],
  ['lawns', { steps: [['ba-lawn2-b', 'Dead lawn'], ['grading-tractor', 'Stripped & graded'], ['seed-straw', 'Seed & straw'], ['lawn-striped', 'Refined']], title: 'A new lawn, start to finish', text: 'Burnt-out lawns stripped, graded, seeded and strawed, then mowed into stripes.', cat: 'excavating-drainage-grading' }],
  ['lawns', { ba: 'lawn2' }],
  ['mulch', { ba: 'commercial' }], ['mulch', { ba: 'bed' }], ['mulch', { ba: 'walkedge' }], ['mulch', { ba: 'maple' }], ['mulch', { ba: 'rock' }], ['mulch', { ba: 'patio' }], ['mulch', { ba: 'treering' }], ['mulch', { ba: 'stone' }], ['mulch', { ba: 'hedge' }],
  ['cleanups', { ba: 'leaves' }], ['cleanups', { ba: 'colonial' }], ['cleanups', { ba: 'shrub' }], ['cleanups', { ba: 'corner' }], ['cleanups', { ba: 'fall' }], ['cleanups', { ba: 'brush' }], ['cleanups', { ba: 'path' }],
  ['trees', { steps: [['tree-takedown', 'Cut in sections'], ['trunk-logs', 'Bucked into logs'], ['loader-tree', 'Hauled out']], title: 'Tree removals', text: 'Big trees taken down piece by piece from the bucket, bucked into logs and carried out.', cat: 'tree-work' }],
  ['trees', { ba: 'stump' }],
  ['trees', { steps: [['storm-shed', 'Storm damage'], ['spruce-down', 'Cut up and cleared']], title: 'Storm cleanup', text: 'Trees down after a storm, cut up and cleared off the property.', cat: 'tree-work' }],
  ['demo', { ba: 'island' }],
  ['demo', { plain: true, steps: [['shed-wreck', 'Storm-crushed shed'], ['foundation-debris', 'Debris dug out'], ['lot-cleared', 'Lot cleared']], title: 'Demo and debris, hauled off', text: 'Storm-crushed sheds, rotted debris along foundations and overgrown lots: torn out, loaded up and gone.', cat: 'demolition-debris-junk-removal' }],
  ['dig', { plain: true, steps: [['skid-pad', 'Cutting a pad'], ['skid-trench', 'Digging out'], ['dig-out', 'Along a building']], title: 'Skid steer work', text: 'Our own machines for digging out beds, pads and trenches, with the spoil hauled away.', cat: 'excavating-drainage-grading' }],
  ['dig', { steps: [['grading-tractor', 'Stripped'], ['graded-yard', 'Graded & topsoiled'], ['graded-side', 'Ready for seed']], title: 'Excavating and grading', text: 'Old turf and rubble dug out, the ground cut to grade so water runs away from the house, then topsoiled for seed.', cat: 'excavating-drainage-grading' }],
  ['drain', { steps: [['french-drain', 'Trench cut'], ['drain-trench-house', 'Along the foundation'], ['topsoil-strip', 'Topsoil back over it']], title: 'Drainage that works', text: 'French drains trenched through wet lawns and along foundations, then backfilled and topsoiled so you never see them.', cat: 'excavating-drainage-grading' }],
  ['walls', { ba: 'stonehouse' }], ['walls', { ba: 'wallbed' }], ['walls', { ba: 'walkwall' }],
  ['wash', { ba: 'pavers' }], ['wash', { ba: 'deck' }], ['wash', { ba: 'gutter' }],
]
const stepsBlock = ({ steps, title, text, cat: c, plain }) => {
  const cat = catOf(c)
  return `<figure class="figure steps" style="margin:0">
  <div class="stp" style="--n:${steps.length}">${steps.map(([slug, label], i) => `<a class="lb" href="media/${slug}.webp" data-cap="${esc(title)}: ${esc(label)}">${img(slug, `${title}, step ${i + 1}: ${label}`, { sizes: `(max-width: 600px) 50vw, ${Math.round(100 / steps.length)}vw` })}<span class="lab ${!plain && i === steps.length - 1 ? 'a' : 'b'}">${plain ? '' : String(i + 1).padStart(2, '0') + ' '}${esc(label)}</span></a>`).join('')}</div>
  <figcaption><div class="cap"><h3>${esc(title)}</h3><a href="${page(cat)}">${esc(cat.name)}</a></div><p>${esc(text)}</p></figcaption>
</figure>`
}
const townsBlock = (title = 'Where we work.', lead = `Owner-operated landscaping for homes and businesses across ${biz.area}.`) => `
<section class="band towns"><div class="wrap">
  <div class="head2"><div><h2>${esc(title)}</h2><p class="lede">${esc(lead)}</p></div><a class="lnk" href="estimate.html">Get an estimate <span class="arrow">→</span></a></div>
  <ul class="town-list">${biz.towns.map((t) => `<li>${esc(t)}<span>, NY</span></li>`).join('')}</ul>
  <p class="town-note">Landscaping, landscape rebuilds, tree work, excavating, drainage, grading, demolition, debris and junk removal, lawns, patios, retaining walls, driveways, power washing and snow plowing in ${biz.towns.slice(0, -1).join(', ')} and ${biz.towns.at(-1)}. Not on the list? Call ${biz.phone}; we cover all of Monroe County.</p>
</div></section>`
const reviewBlock = () => !testimonial.video ? '' : `
<section class="band review"><div class="wrap in">
  <div class="rv-copy">
    <p class="kick">Customer video</p>
    <h2>Hear it from ${esc(testimonial.name.split(' ')[0])}.</h2>
    ${testimonial.quote ? `<blockquote>“${esc(testimonial.quote)}”</blockquote>` : ''}
    <p class="rv-who"><b>${esc(testimonial.name)}</b><span>${esc(testimonial.role)}</span></p>
    <a class="btn go" href="estimate.html">Get your estimate <span class="arrow">→</span></a>
  </div>
  <div class="rv-vid"><video controls playsinline preload="none" poster="media/${testimonial.poster}" src="media/${testimonial.video}" aria-label="Video from ${esc(testimonial.name)}, a Wreck & Refine customer"></video></div>
</div></section>`
const showcase = () => {
  const n = SHOW.length, pad = (k) => String(k).padStart(2, '0')
  return `<div class="show" data-show>
  <div class="show-tabs" aria-label="Kinds of work">${SHOW_GROUPS.map(([g, label]) => `<button type="button" data-group="${g}" aria-pressed="${g === SHOW[0][0]}">${esc(label)}</button>`).join('')}</div>
  <div class="show-track" tabindex="0" aria-label="Before and after slideshow">${SHOW.map(([g, sl], k) => `
    <div class="show-slide" data-group="${g}" aria-label="${k + 1} of ${n}">${sl.ba ? baBlock(sl.ba, 50, '(max-width: 600px) 100vw, 1200px') : stepsBlock(sl)}</div>`).join('')}
  </div>
  <div class="show-nav"><button class="show-prev" type="button" aria-label="Previous slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="show-count" aria-live="polite">${pad(1)} / ${pad(n)}</span><button class="show-next" type="button" aria-label="Next slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
</div>`
}
const baBlock = (key, open = 50, sizes = '(max-width: 600px) 100vw, 50vw') => {
  const p = projects[key]
  const cat = catOf(p.cat)
  const cap = `<figcaption><div class="cap"><h3>${esc(p.title)}</h3><a href="${page(cat)}">${esc(cat.name)}</a></div><p>${esc(p.text)}</p></figcaption>`
  const [w, h] = MAN[`ba-${key}-a`]
  return `<figure class="figure" style="margin:0">
  <div class="ba" style="aspect-ratio:${w}/${h}">
    ${img(`ba-${key}-b`, `Before: ${p.title}`, { sizes })}
    ${img(`ba-${key}-a`, `After: ${p.title}`, { sizes, cls: 'after' })}
    <input type="range" min="0" max="100" value="${open}" aria-label="Drag to compare before and after: ${esc(p.title)}">
    <span class="seam"></span><span class="lab b">Wrecked</span><span class="lab a">Refined</span>
  </div>
  ${cap}
</figure>`
}

// Photo grid. Each photo opens full screen in the viewer (site.js); without JS the link opens the photo.
const galBlock = (list) => `<div class="gal">${list.map(([slug, [, cap]]) => `<figure><a class="lb ph" href="media/${slug}.webp" data-cap="${esc(cap)}">${img(slug, cap, { sizes: '(max-width: 600px) 50vw, (max-width: 860px) 50vw, 33vw' })}</a><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>`

const faqBlock = (title = 'Straight answers.') => `
<section class="band"><div class="wrap faq">
  <div><h2>${title}</h2><p class="lede" style="margin-top:16px">Still wondering about something? Call ${biz.phone}. The owner picks up.</p></div>
  <div>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>`

const winterBand = () => `
<section class="band winter"><div class="snow"></div><div class="wrap in">
  <div>
    <span class="pill">${I.flake.replace('class="flake"', 'class="flake" style="color:#0d1a24"')}${biz.season} enrollment open</span>
    <h2>Rochester winter is coming.</h2>
    <p class="lede" style="margin-top:16px">Need a driveway, lot or property kept clear this season? Residential and commercial, with seasonal and per-trip options.</p>
    <div class="opts"><div><b>Seasonal</b><span>On the route all winter</span></div><div><b>Per trip</b><span>Pay only for the trips you need</span></div></div>
    <div class="ctas" style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn go" href="estimate.html?s=seasonal-plowing">Request winter service</a><a class="btn ghost" href="snow-plowing.html">Snow plowing details</a></div>
  </div>
  <div class="pic">${img('plow-truck', 'Black pickup with a red Western plow pushing fresh snow off a driveway', { sizes: '(max-width: 860px) 100vw, 45vw', pos: '60% 50%' })}</div>
</div></section>`

/* ---------- Home ---------- */
doc({
  file: 'index.html',
  active: 'home',
  title: 'Wreck & Refine Landscape | Wreck the mess. Refine the rest. | Rochester, NY',
  desc: 'Owner-operated landscaping in Rochester, NY: cleanups, mulch, tree work, lawns, drainage, paver patios, retaining walls, driveways, property maintenance and snow plowing across Monroe County.',
  search: 'Home page of a Rochester landscaping company. A full-screen film of real jobs, a green seam sweeping wrecked yards into refined ones, with a short estimate form beside the headline, a pop-up estimate offer while the film plays, full-screen service panels, drag-to-compare before and after photos, a winter plowing band, answers and a call to action.',
  body: `
<section class="hero" data-src-land="media/hero-film.mp4" data-src-tall="media/hero-film-tall.mp4" data-poster-land="media/hero-poster.webp" data-poster-tall="media/hero-poster-tall.webp">
  <video muted loop playsinline autoplay preload="auto" aria-label="Real Wreck & Refine jobs: before and after"></video>
  <div class="grain"></div>
  <div class="badge" aria-hidden="true"><img src="media/emblem.webp" alt="" width="512" height="512"></div>
  <div class="in">
    <div class="copy">
      <h1><small class="loc">${esc(seo['index.html'].loc)}</small><span>Wreck the mess.</span><span class="g">Refine the rest.</span></h1>
      <p class="sub">Cleanups, mulch, tree work, excavating, drainage, demo and junk removal, patios, driveways, power washing and winter plowing for homes and businesses across ${biz.area}.</p>
      <div class="ctas"><a class="btn ghost" href="tel:${biz.tel}">${I.phone}${biz.phone}</a><a class="btn ghost" href="projects.html">See the work</a></div>
      <p class="real"><button class="pp" type="button" aria-label="Pause film"></button><span>Every clip is a real Wreck &amp; Refine job.</span></p>
    </div>
    <div class="qcard" id="quote">
      <div class="qhead"><img src="media/emblem.webp" alt="" width="52" height="52"><div><b>Get an estimate</b><span>Any service. The owner walks every job.</span></div></div>
      ${quickForm('Home page form')}
    </div>
  </div>
</section>

<section class="panels" aria-label="Services">
  <div class="panels-head band"><div class="wrap head2"><div><h2>What we do.</h2><p class="lede">From a weekend cleanup to a full landscape rebuild. Crews and equipment for jobs big and small, run by the owner.</p></div><a class="lnk" href="services.html">All services <span class="arrow">→</span></a></div></div>
  <nav class="rail" aria-label="Jump to a service">${categories.map((c, k) => `<button type="button" aria-label="Show ${esc(c.name)}"><span class="th"><img src="media/${c.photo}${(MAN[c.photo] || []).length > 2 ? '-m' : ''}.webp" alt="" width="60" height="60" loading="lazy" decoding="async" style="object-position:${c.posM || c.pos || '50% 50%'}"></span><b><i>${String(k + 1).padStart(2, '0')}</i>${esc(RAIL[c.slug] || c.name)}</b></button>`).join('')}</nav>
  ${categories.map((c) => `
  <article class="panel${c.winter ? ' cold' : ''}">
    <div class="bg">${catPic(c)}${c.video ? `<video class="pv" muted loop playsinline preload="none" aria-label="${esc(c.videoAlt)}" data-src-land="media/${c.video}.mp4" data-src-tall="media/${c.video}-tall.mp4" data-poster-land="media/${c.video}.webp" data-poster-tall="media/${c.video}-tall.webp"></video>` : ''}</div>
    <div class="in">
      <a class="name" href="${page(c)}"><h3>${esc(c.name)}</h3></a>
      <p>${esc(c.intro)}</p>
      <ul>${c.services.map(([id, n]) => `<li><a href="${page(c)}#${id}">${esc(n)}</a></li>`).join('')}</ul>
      <div class="ctas"><a class="btn go" href="${page(c)}">See ${esc(c.name.toLowerCase())} <span class="arrow">→</span></a><a class="btn ghost" href="estimate.html?s=${c.services[0][0]}">Get an estimate</a></div>
    </div>
  </article>`).join('')}
</section>

<section class="band mid"><div class="wrap">
  <div class="head2"><div><h2>Wrecked, then refined.</h2><p class="lede">Real jobs, start to finish. Swipe through, or pick a kind of work. On the before and afters, drag the green line.</p></div><a class="lnk" href="projects.html">All ${Object.keys(projects).length} projects <span class="arrow">→</span></a></div>
  ${showcase()}
</div></section>
${reviewBlock()}

<section class="band light"><div class="wrap how">
  <div class="photo">${img('rig', 'Wreck & Refine dump trailer, pickup and skid steer parked on a job', { sizes: '(max-width: 860px) 100vw, 45vw' })}</div>
  <div>
    <h2>How the work gets done.</h2>
    <p class="lede" style="margin-top:16px">Wreck & Refine is an owner-operated landscaping company serving Rochester, Webster, Penfield, Fairport, Pittsford and the rest of Monroe County. We take on the yards people keep putting off (overgrown beds, tired landscaping, properties that need a full reset) and we leave them clean.</p>
    <ul class="rules">
      <li>${I.user}<div><b>Owner-run</b><span>The owner walks your property, prices it and stands behind the work.</span></div></li>
      <li>${I.quote}<div><b>Clear quotes</b><span>We walk the property and tell you what it takes. No runaround.</span></div></li>
      <li>${I.truck}<div><b>It all gets hauled off</b><span>Debris goes with us. Beds blown out, walks swept.</span></div></li>
    </ul>
    <a class="btn ghost" href="projects.html">See the work <span class="arrow">→</span></a>
  </div>
</div></section>
${winterBand()}
${townsBlock()}
${faqBlock()}
${closer()}
<dialog class="qpop" aria-labelledby="qpop-t" tabindex="-1">
  <div class="qpop-pic">${img('bed-after', 'Front bed rebuilt in black mulch with boulders by Wreck & Refine', { sizes: '(max-width: 760px) 100vw, 420px', pos: '55% 60%' })}<div class="qpop-brand"><img src="media/emblem.webp" alt="" width="64" height="64"><p>Wreck the mess.<br><span>Refine the rest.</span></p></div></div>
  <div class="qpop-body">
    <button class="qpop-x" type="button" aria-label="Close">${I.x}</button>
    <p class="kick">Wreck &amp; Refine · ${biz.city}</p>
    <h2 id="qpop-t">Want this at your place?</h2>
    <p class="qpop-sub">Tell us what needs doing. Cleanups, trees, excavating, demo and junk removal, patios, driveways, power washing or plowing: the owner comes out and gives you a straight price.</p>
    ${quickForm('Home video popup')}
  </div>
</dialog>`,
})

/* ---------- All services ---------- */
doc({
  file: 'services.html',
  active: 'services',
  title: 'All services | Wreck & Refine Landscape, Rochester NY',
  desc: 'Every service from Wreck & Refine: landscaping and cleanups, lawns and drainage, patios and retaining walls, concrete and stone driveways, property maintenance and snow plowing.',
  body: `
<section class="phead solo"><div class="in"><div>
  <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Services</span></div>
  <h1>All services.</h1>
  <p class="lede">From a one-day cleanup to a new patio, drainage fix or winter on the plow route. Pick a category to see what is involved, or go straight to an estimate.</p>
  <a class="btn go" href="estimate.html">Request an estimate <span class="arrow">→</span></a>
</div></div></section>
<nav class="jump" aria-label="Service categories">${categories.map((c) => `<a href="#${c.slug}">${esc(c.name)}</a>`).join('')}</nav>
<section class="band"><div class="wrap cats">${categories.map((c) => `
  <article class="catcard" id="${c.slug}">
    <div class="ph">${catPic(c, { sizes: '(max-width: 860px) 100vw, 50vw' })}</div>
    <div class="bd">
      <h2><a href="${page(c)}">${esc(c.name)}</a></h2>
      <p style="margin:0;color:var(--ink-dim)">${esc(c.intro)}</p>
      <ul>${c.services.map(([id, n]) => `<li><a href="${page(c)}#${id}">${esc(n)}</a></li>`).join('')}</ul>
      <a class="lnk more" href="${page(c)}">${esc(c.name)} <span class="arrow">→</span></a>
    </div>
  </article>`).join('')}
</div></section>
${closer('Not sure what it needs?', 'Describe the problem. The owner will walk it with you and tell you what will fix it.')}`,
})

/* ---------- Category pages ---------- */
for (const c of categories) {
  const others = categories.filter((o) => o !== c)
  const pr = projectsIn(c.slug).sort((x, y) => (y[1].slide ? 1 : 0) - (x[1].slide ? 1 : 0))
  const lead = c.project ? [[c.project, projects[c.project]], ...pr.filter(([k]) => k !== c.project)] : pr
  const ph = photosIn(c.slug)
  const proj = pr.length || ph.length ? `
<section class="band mid"><div class="wrap">
  <div class="head2"><div><h2>From the job file.</h2><p class="lede">${lead.length ? 'Real before and afters from our jobs, then the finished work.' : 'Real photos from our jobs.'} Tap any photo to see it full screen.</p></div><a class="lnk" href="projects.html#${c.slug}">All ${esc(c.name.toLowerCase())} work <span class="arrow">→</span></a></div>
  ${lead.length ? `<div class="bas${lead.length === 1 ? ' solo-proj' : ''}">${lead.slice(0, 4).map(([k], i) => baBlock(k, 50, i === 0 && projects[k].slide ? '100vw' : undefined)).join('')}</div>` : ''}
  ${ph.length ? galBlock(ph.slice(0, 9)) : ''}
</div></section>` : ''
  doc({
    file: page(c),
    active: 'services',
    title: `${c.name} | Wreck & Refine Landscape, Rochester NY`,
    desc: `${c.name} in Rochester and Monroe County: ${c.services.map((s) => s[1].toLowerCase()).join(', ')}.`,
    body: `
<section class="phead full${c.winter ? ' cold' : ''}"><div class="bg">${catPic(c, { eager: true })}</div><div class="in">
  <div>
    <div class="crumb"><a href="index.html">Home</a><span>/</span><a href="services.html">Services</a><span>/</span><span>${esc(c.name)}</span></div>
    <h1>${esc(c.name)}.<small class="loc">${esc(seo[c.slug + '.html'].loc)}</small></h1>
    <p class="lede">${esc(c.intro)}</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn go" href="estimate.html?s=${c.services[0][0]}">${c.winter ? 'Request winter service' : 'Request an estimate'} <span class="arrow">→</span></a><a class="btn ghost" href="tel:${biz.tel}">${I.phone}${biz.phone}</a></div>
  </div>
</div></section>
<nav class="jump" aria-label="${esc(c.name)} services">${c.services.map(([id, n]) => `<a href="#${id}">${esc(n)}</a>`).join('')}</nav>
<section class="band"><div class="wrap">
  <div class="svcs">${c.services.map(([id, n, d]) => `
    <article id="${id}"><span class="stake" aria-hidden="true"></span><h3>${esc(n)}</h3><p>${esc(d)}</p><a href="estimate.html?s=${id}">Ask about ${esc(n.toLowerCase())} <span class="arrow">→</span></a></article>`).join('')}
  </div>
</div></section>
${c.winter ? winterBand() : proj}
${townsBlock(`${c.name} near you.`, `${c.name} for homes and businesses in Rochester, Webster, Penfield, Fairport, Pittsford and across Monroe County.`)}
<section class="band light"><div class="wrap">
  <div class="head2"><h2>Other services.</h2><a class="lnk" href="services.html">All services <span class="arrow">→</span></a></div>
  <div class="others">${others.map((o) => `<a href="${page(o)}"><b>${esc(o.name)}</b><span>${esc(o.short)}</span></a>`).join('')}</div>
</div></section>
${closer()}`,
  })
}

/* ---------- Projects ---------- */
{
  const slides = Object.entries(projects).filter(([, p]) => p.slide)
  const groups = categories.filter((c) => !c.winter).map((c) => [c, projectsIn(c.slug).filter(([, p]) => !p.slide), photosIn(c.slug)])
  doc({
    file: 'projects.html',
    active: 'projects',
    title: 'Projects & Gallery | Wreck & Refine Landscape, Rochester NY',
    desc: 'Before and after photos from Wreck & Refine jobs around Rochester, NY: cleanups, mulch and stone beds, tree work, lawns and grading, walkways and walls, concrete driveways and power washing.',
    search: 'Project gallery for a Rochester landscaping company: drag-to-compare before and after sliders, side-by-side before and after pairs and photo grids grouped by service, with a full-screen photo viewer.',
    body: `
<section class="phead solo"><div class="in"><div>
  <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Projects & Gallery</span></div>
  <h1>Projects & gallery.</h1>
  <p class="lede">${Object.keys(projects).length} before and afters and ${Object.keys(photos).length} photos from real jobs, grouped by the kind of work. Tap any photo to see it full screen.</p>
</div></div></section>
<nav class="jump" aria-label="Jump to a kind of work"><a href="#same-spot">Drag to compare</a>${groups.map(([c]) => `<a href="#${c.slug}">${esc(c.name)}</a>`).join('')}</nav>
<section class="band" id="same-spot"><div class="wrap">
  <div class="head2"><div><h2>Same spot. Drag the line.</h2><p class="lede">Shot from the same place before and after, lined up so you can wipe between them.</p></div></div>
  <div class="bas">${slides.map(([k], i) => baBlock(k, 50, i === 0 ? '100vw' : undefined)).join('')}</div>
</div></section>
${groups.map(([c, pr, ph], i) => `
<section class="band${i % 2 ? '' : ' mid'} group" id="${c.slug}"><div class="wrap">
  <div class="head2"><div><h2>${esc(c.name)}.</h2><p class="lede">${esc(c.short)}</p></div><a class="lnk" href="${page(c)}">About ${esc(c.name.toLowerCase())} <span class="arrow">→</span></a></div>
  ${pr.length ? `<div class="pairs">${pr.map(([k]) => baBlock(k)).join('')}</div>` : ''}
  ${ph.length ? galBlock(ph) : ''}
</div></section>`).join('')}
${closer('Your yard could be next.', 'Send a few details and the owner will be in touch to walk the property.')}`,
  })
}

const estSection = `<section class="band"><div class="wrap est">
  <div>
    <form id="estimate-form" novalidate>
      <div class="f2">
        <div><label for="name">Name <span class="req">*</span></label><input id="name" name="name" type="text" autocomplete="name" required></div>
        <div><label for="phone">Phone <span class="req">*</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
      </div>
      <div class="f2">
        <div><label for="email">Email <small>(optional)</small></label><input id="email" name="email" type="email" autocomplete="email"></div>
        <div><label for="property">Property type</label><select id="property" name="property"><option>Home</option><option>Business / commercial</option><option>Rental / multi-unit</option></select></div>
      </div>
      <div><label for="address">Property address <span class="req">*</span></label><input id="address" name="address" type="text" autocomplete="street-address" placeholder="Street, town" required></div>
      <fieldset>
        <legend class="lg">What do you need? <span class="req">*</span> <small style="font-weight:400;color:var(--ink-dim)">Pick all that apply</small></legend>
        ${categories.map((c) => `<div class="grp"><div class="lg">${esc(c.name)}</div><div class="chips">${c.services.map(([id, n]) => `<label><input type="checkbox" name="services" value="${id}" data-label="${esc(n)}"><span>${esc(n)}</span></label>`).join('')}</div></div>`).join('')}
        <p class="err" id="svc-err">Pick at least one service so we know what to look at.</p>
      </fieldset>
      <div class="f2">
        <div><label for="timing">When?</label><select id="timing" name="timing"><option>As soon as possible</option><option>In the next month</option><option>This season</option><option>Just planning ahead</option></select></div>
        <div><label for="contact">Best way to reach you</label><select id="contact" name="contact"><option>Call</option><option>Text</option><option>Email</option></select></div>
      </div>
      <div><label for="details">Anything we should know? <small>(optional)</small></label><textarea id="details" name="details" placeholder="Size of the area, what bugs you about it, gate codes, best times…"></textarea></div>
      <button class="btn go" type="submit" style="justify-self:start;min-width:220px">Send my request</button>
    </form>
    <div class="done" id="done" role="status">
      <h3 id="done-title">Request ready.</h3>
      <p id="done-msg"></p>
      <pre id="done-text"></pre>
      <div class="ctas"><a class="btn go" id="done-sms" href="#">${I.sms}Text it to the owner</a><button class="btn ghost" id="done-copy" type="button">Copy request</button><button class="btn ghost" id="done-edit" type="button">Edit</button></div>
      <p style="margin:16px 0 0;color:var(--ink-dim);font-size:14px">Or call ${biz.phone}.</p>
    </div>
  </div>
  <aside class="side">
    <h3>What happens next.</h3>
    <ol>
      <li><b>The owner reaches out</b><span>By call, text or email, whichever you picked.</span></li>
      <li><b>We walk the property</b><span>Together, so nothing gets missed.</span></li>
      <li><b>You get a clear quote</b><span>What it takes and what it costs. No runaround.</span></li>
      <li><b>We do the work and haul it off</b><span>Beds blown out, walks swept, debris gone.</span></li>
    </ol>
    <span style="color:var(--ink-dim);font-size:14px">Rather talk now?</span>
    <a class="ph" href="tel:${biz.tel}">${biz.phone}</a>
  </aside>
</div></section>`

/* ---------- Estimate ---------- */
doc({
  file: 'estimate.html',
  active: 'estimate',
  title: 'Request an estimate | Wreck & Refine Landscape, Rochester NY',
  desc: 'Request a landscaping, hardscape or snow plowing estimate from Wreck & Refine in Rochester, NY.',
  search: 'Estimate request form for a Rochester landscaping company: contact details, property address, service chips grouped by category, timing and notes, with a side panel explaining what happens next.',
  body: `
<section class="phead solo"><div class="in"><div>
  <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Request an estimate</span></div>
  <h1>Request an estimate.</h1>
  <p class="lede">Two minutes. Tell us where the property is and what it needs, and the owner will get back to you to set up a walk-through.</p>
</div></div></section>
${estSection}`,
})

/* ---------- Contact ---------- */
doc({
  file: 'contact.html',
  active: 'contact',
  title: 'Contact | Wreck & Refine Landscape, Rochester NY',
  desc: 'Call, text or request an estimate from Wreck & Refine Landscape in Rochester, NY. Serving Rochester and Monroe County.',
  body: `
<section class="phead solo"><div class="in"><div>
  <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Contact</span></div>
  <h1>Talk to the owner.</h1>
  <p class="lede">Wreck & Refine is owner-operated. Whichever way you reach out, you are talking to the owner, the person who stands behind the work.</p>
</div></div></section>
<section class="band"><div class="wrap">
  <div class="ways${biz.email ? ' w3' : ''}">
    <a href="tel:${biz.tel}">${I.phone}<b>Call</b><span>${biz.phone}</span></a>
    <a href="sms:${biz.tel}">${I.sms}<b>Text</b><span>${biz.phone}. Photos of the yard help.</span></a>
    ${biz.email ? `<a href="mailto:${biz.email}">${I.mail}<b>Email</b><span>${esc(biz.email)}</span></a>` : ''}
  </div>
</div></section>
<section class="band mid" id="estimate"><div class="wrap"><div class="head2"><div><h2>Or send an estimate request.</h2><p class="lede">Two minutes. The owner gets back to you to set up a walk-through.</p></div></div></div></section>
${estSection.replace('<section class="band">', '<section class="band mid" style="padding-top:0">')}
${townsBlock()}
${faqBlock('Before you call.')}
${closer()}`,
})
