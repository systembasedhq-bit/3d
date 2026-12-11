// Builds every page of the Wreck & Refine site into ./site from data.mjs.
// Run: node wreck-refine/build.mjs
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { biz, categories, projects, gallery, faq } from './data.mjs'

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'site')
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const img = (n, alt, attrs = '') => `<img src="media/${n}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" ${attrs}>`
const page = (c) => `${c.slug}.html`

// Hero film cuts (from the film renderer). t/dur in seconds; wipe = seam sweeps wrecked -> refined.
const FILM = {
  land: [
    { t: 0, dur: 4.4, title: 'Side yard → stone path', wipe: true },
    { t: 4.4, dur: 4.4, title: 'Fence line and siding strip → stone and mulch beds', wipe: true },
    { t: 8.8, dur: 3.2, title: 'Front bed → fresh mulch and stone', wipe: false },
    { t: 12, dur: 3.2, title: 'Garden edge → clean mulch line', wipe: false },
  ],
  tall: [
    { t: 0, dur: 4.4, title: 'Fence line → river rock bed', wipe: true },
    { t: 4.4, dur: 4.4, title: 'Siding strip → mulch bed and shrubs', wipe: true },
    { t: 8.8, dur: 3.2, title: 'Front bed → fresh mulch and stone', wipe: false },
    { t: 12, dur: 4.4, title: 'Side yard → stone path', wipe: true },
  ],
}

const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  form: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  flake: '<svg class="flake" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>',
  chev: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>',
  burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l3-3h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13"/><path d="M8 9h8M8 13h5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 4h14v12H1zM15 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
}

// Cross-section of a driveway build: why the base matters. Drawn, not photographed.
let secN = 0
function section(w = 500, h = 400, labels = true) {
  const id = 'xs' + ++secN
  const g = h * 0.18, slab = h * 0.16, base = h * 0.24
  const y1 = g, y2 = y1 + slab, y3 = y2 + base
  let s = 7
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  // one 180px tile of stone and soil, repeated across the width
  let stones = '', soil = ''
  for (let i = 0; i < 70; i++) stones += `<ellipse cx="${(rnd() * 180).toFixed(0)}" cy="${(4 + rnd() * (base - 8)).toFixed(0)}" rx="${(3 + rnd() * 5).toFixed(0)}" ry="${(2 + rnd() * 3).toFixed(0)}" fill="${rnd() > 0.5 ? '#8f8a7d' : '#6e6a5f'}"/>`
  for (let i = 0; i < 40; i++) soil += `<circle cx="${(rnd() * 180).toFixed(0)}" cy="${(rnd() * 120).toFixed(0)}" r="${(0.8 + rnd() * 1.6).toFixed(1)}" fill="#4a3a2a"/>`
  const lx = w - 16
  const lab = (y, t) => labels ? `<text x="${lx}" y="${y}" text-anchor="end" font-family="DM Sans,system-ui,sans-serif" font-size="${Math.max(14, w * 0.032)}" font-weight="600" fill="#f2f2ee" paint-order="stroke" stroke="#0c0d0b" stroke-width="4">${t}</text>` : ''
  return `<svg class="xsec" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cross-section of a driveway: concrete slab over a compacted stone base over prepared subgrade">
<defs><pattern id="${id}s" width="180" height="${base}" patternUnits="userSpaceOnUse" y="${y2}"><rect width="180" height="${base}" fill="#3b3a35"/>${stones}</pattern><pattern id="${id}d" width="180" height="120" patternUnits="userSpaceOnUse" y="${y3}"><rect width="180" height="120" fill="#2e241a"/>${soil}</pattern></defs>
<rect width="${w}" height="${h}" fill="#1a1c17"/>
<rect y="${y3}" width="${w}" height="${h - y3}" fill="url(#${id}d)"/>
<rect y="${y2}" width="${w}" height="${base}" fill="url(#${id}s)"/>
<rect y="${y1}" width="${w}" height="${slab}" fill="#c9c6bb"/><rect y="${y1}" width="${w}" height="3" fill="#e8e6df"/>
<line x1="0" y1="${y1 - 1}" x2="${w}" y2="${y1 - 1}" stroke="#5fd03f" stroke-width="3"/>
${lab(y1 + slab / 2 + 6, 'Concrete slab')}${lab(y2 + base / 2 + 6, 'Compacted stone base')}${lab(y3 + (h - y3) / 2 + 6, 'Graded subgrade')}
</svg>`
}
const catPic = (c, w, h, labels) => (c.photo ? img(c.photo, c.photoAlt) : section(w, h, labels))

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
  <a class="brand" href="index.html" aria-label="Wreck & Refine home"><img src="media/wordmark.webp" alt="Wreck & Refine Landscape LLC, Rochester NY" width="477" height="89"></a>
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
  <div class="head"><a class="brand" href="index.html"><img src="media/wordmark.webp" alt="Wreck & Refine" width="150"></a><button class="burger" style="display:grid" type="button" data-menu aria-label="Close menu">${I.x}</button></div>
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
    <div><img class="em" src="media/emblem.webp" alt="Wreck & Refine emblem" width="88" height="88" loading="lazy"><p class="tag">Wreck the mess.<br>Refine the rest.</p><p style="color:var(--ink-dim);max-width:34ch">Owner-operated landscaping, hardscape and snow plowing for ${biz.area}.</p></div>
    <div><h4>Services</h4><ul>${categories.slice(0, 4).map((c) => `<li><a href="${page(c)}">${esc(c.name)}</a></li>`).join('')}</ul></div>
    <div><h4>&nbsp;</h4><ul>${categories.slice(4).map((c) => `<li><a href="${page(c)}">${esc(c.name)}</a></li>`).join('')}<li><a href="services.html">All services</a></li></ul></div>
    <div><h4>Get in touch</h4><ul><li><a href="tel:${biz.tel}">${biz.phone}</a></li><li><a href="estimate.html">Request an estimate</a></li><li><a href="projects.html">Projects & Gallery</a></li><li><a href="contact.html">Contact</a></li></ul><p style="color:var(--ink-dim);font-size:14px;margin-top:12px">Serving ${biz.area}</p></div>
  </div>
  <div class="fine"><span>© 2026 ${biz.legal}</span><span>${biz.city}</span></div>
</footer>
<div class="bar"><a class="btn ghost" href="tel:${biz.tel}">${I.phone}Call</a><a class="btn go" href="estimate.html">Get estimate</a></div>
<script src="site.js"></script>`

function doc({ file, title, desc, active, body, search }) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(search || 'A dark, bold website for a Rochester landscaping company with a services menu, project before-and-after sliders and an estimate request form. Heavy condensed capitals, black ground, bright green seam accents.')}">
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0c0d0b">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="media/hero-poster.webp">
<link rel="icon" href="media/emblem.webp">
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

const baBlock = (key, open = 50) => {
  const p = projects[key]
  return `<figure class="figure${p.wide ? ' wide' : ''}" style="margin:0">
  <div class="ba">
    <img src="media/${p.before}.webp" alt="Before: ${esc(p.title)}" loading="lazy">
    <img class="after" src="media/${p.after}.webp" alt="After: ${esc(p.title)}" loading="lazy">
    <input type="range" min="0" max="100" value="${open}" aria-label="Drag to compare before and after: ${esc(p.title)}">
    <span class="seam"></span><span class="lab b">Wrecked</span><span class="lab a">Refined</span>
  </div>
  <figcaption><div class="cap"><h3>${esc(p.title)}</h3><span>${esc(p.tag)}</span></div><p>${esc(p.text)}</p></figcaption>
</figure>`
}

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
    <p class="lede" style="margin-top:16px">Need a driveway, lot or property kept clear this season? Residential and commercial, with seasonal and per-storm options.</p>
    <div class="opts"><div><b>Seasonal</b><span>On the route all winter</span></div><div><b>Per storm</b><span>Pay for the storms you need</span></div></div>
    <div class="ctas" style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn go" href="estimate.html?s=seasonal-plowing">Request winter service</a><a class="btn ghost" href="snow-plowing.html">Snow plowing details</a></div>
  </div>
  <div class="pic">${img('plow', 'Black pickup truck with a red plow blade in fresh snow')}</div>
</div></section>`

/* ---------- Home ---------- */
doc({
  file: 'index.html',
  active: 'home',
  title: 'Wreck & Refine Landscape | Wreck the mess. Refine the rest. | Rochester, NY',
  desc: 'Owner-operated landscaping in Rochester, NY: cleanups, mulch, tree work, lawns, drainage, paver patios, retaining walls, driveways, property maintenance and snow plowing across Monroe County.',
  search: 'Home page of a Rochester landscaping company. A full-screen film shows real yards being transformed as a green seam sweeps across them, followed by a services index, drag-to-compare before and after photos, a winter plowing band, answers and an estimate call to action.',
  body: `
<section class="hero" data-land='${JSON.stringify(FILM.land)}' data-tall='${JSON.stringify(FILM.tall)}' data-src-land="media/hero-film.mp4" data-src-tall="media/hero-film-tall.mp4" data-poster-land="media/hero-poster.webp" data-poster-tall="media/hero-poster-tall.webp">
  <video muted loop playsinline autoplay preload="auto" aria-hidden="true"></video>
  <div class="grain"></div>
  <div class="in">
    <div>
      <h1><span>Wreck the mess.</span><span class="g">Refine the rest.</span></h1>
      <p class="sub">Cleanups, mulch, stone, patios, lawns, drainage, driveways and winter plowing for homes and businesses across ${biz.area}.</p>
      <div class="ctas"><a class="btn go" href="estimate.html">Request an estimate <span class="arrow">→</span></a><a class="btn ghost" href="projects.html">See the work</a></div>
    </div>
    <div class="reel" aria-live="off">
      <div class="row"><span class="state"><i></i><b>Wrecked</b></span><button class="pp" type="button" aria-label="Pause film"></button></div>
      <div class="t">Side yard → stone path</div>
      <div class="ticks"></div>
    </div>
  </div>
</section>

<section class="vsl" id="watch" data-land="media/vsl.mp4" data-tall="media/vsl-tall.mp4" data-poster-land="media/vsl-poster.webp" data-poster-tall="media/vsl-poster-tall.webp">
  <div class="in">
    <div class="copy">
      <h2>Wreck the mess. <span class="g">Refine the rest.</span></h2>
      <p class="lede">One minute on how we work, told with real yards from real jobs. Watch the mess come out and the finished property go in.</p>
      <div class="ctas"><a class="btn go" href="estimate.html">Request an estimate <span class="arrow">→</span></a><a class="btn ghost" href="tel:${biz.tel}">${I.phone}${biz.phone}</a></div>
    </div>
    <div class="player">
      <video playsinline preload="none" aria-label="Wreck & Refine: Wreck the mess. Refine the rest. One-minute video"></video>
      <button class="play" type="button" aria-label="Play the one-minute video"><span class="disc"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l12 7-12 7z"/></svg></span><span class="lbl">Watch the 1-minute video</span></button>
      <button class="fs" type="button" aria-label="Watch full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
    </div>
  </div>
</section>

<section class="panels" aria-label="Services">
  <div class="panels-head band"><div class="wrap head2"><div><h2>What we do.</h2><p class="lede">${categories.length} kinds of work, one crew, the owner on every job.</p></div><a class="lnk" href="services.html">All services <span class="arrow">→</span></a></div></div>
  ${categories.map((c) => `
  <article class="panel${c.winter ? ' cold' : ''}">
    <div class="bg">${catPic(c, 1280, 800, false)}</div>
    <div class="in">
      <a class="name" href="${page(c)}"><h3>${esc(c.name)}</h3></a>
      <p>${esc(c.intro)}</p>
      <ul>${c.services.map(([id, n]) => `<li><a href="${page(c)}#${id}">${esc(n)}</a></li>`).join('')}</ul>
      <div class="ctas"><a class="btn go" href="${page(c)}">See ${esc(c.name.toLowerCase())} <span class="arrow">→</span></a><a class="btn ghost" href="estimate.html?s=${c.services[0][0]}">Get an estimate</a></div>
    </div>
  </article>`).join('')}
</section>

<section class="band mid"><div class="wrap">
  <div class="head2"><div><h2>Wrecked, then refined.</h2><p class="lede">Real jobs, same spot, same angle. Drag the green line.</p></div><a class="lnk" href="projects.html">More projects <span class="arrow">→</span></a></div>
  <div class="bas">${baBlock('sideyard', 42)}${baBlock('fence')}${baBlock('wall')}</div>
</div></section>

<section class="band light"><div class="wrap how">
  <div class="photo">${img('mulchbed', 'Finished mulch bed with pavers beside a white fence and hydrangeas')}</div>
  <div>
    <h2>How the work gets done.</h2>
    <p class="lede" style="margin-top:16px">Wreck & Refine is a Rochester landscaping company, and the owner is on every job. We take on the yards people keep putting off (overgrown beds, tired landscaping, properties that need a full reset) and we leave them clean.</p>
    <ul class="rules">
      <li>${I.user}<div><b>The owner is on site</b><span>You deal with the person doing the work, start to finish.</span></div></li>
      <li>${I.quote}<div><b>Clear quotes</b><span>We walk the property and tell you what it takes. No runaround.</span></div></li>
      <li>${I.truck}<div><b>It all gets hauled off</b><span>Debris goes with us. Beds blown out, walks swept.</span></div></li>
    </ul>
    <a class="btn ghost" href="projects.html">See the work <span class="arrow">→</span></a>
  </div>
</div></section>
${winterBand()}
${faqBlock()}
${closer()}`,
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
    <div class="ph${c.photo ? '' : ' fig'}">${catPic(c, 800, 350, true)}</div>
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
  const proj = c.project ? `
<section class="band mid"><div class="wrap">
  <div class="head2"><div><h2>From the job file.</h2><p class="lede">A real before and after. Drag the green line.</p></div><a class="lnk" href="projects.html">All projects <span class="arrow">→</span></a></div>
  <div class="bas solo-proj">${baBlock(c.project)}</div>
</div></section>` : ''
  doc({
    file: page(c),
    active: 'services',
    title: `${c.name} | Wreck & Refine Landscape, Rochester NY`,
    desc: `${c.name} in Rochester and Monroe County: ${c.services.map((s) => s[1].toLowerCase()).join(', ')}.`,
    body: `
<section class="phead full${c.winter ? ' cold' : ''}"><div class="bg">${catPic(c, 1280, 800, false)}</div><div class="in">
  <div>
    <div class="crumb"><a href="index.html">Home</a><span>/</span><a href="services.html">Services</a><span>/</span><span>${esc(c.name)}</span></div>
    <h1>${esc(c.name)}.</h1>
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
<section class="band light"><div class="wrap">
  <div class="head2"><h2>Other services.</h2><a class="lnk" href="services.html">All services <span class="arrow">→</span></a></div>
  <div class="others">${others.map((o) => `<a href="${page(o)}"><b>${esc(o.name)}</b><span>${esc(o.short)}</span></a>`).join('')}</div>
</div></section>
${closer()}`,
  })
}

/* ---------- Projects ---------- */
doc({
  file: 'projects.html',
  active: 'projects',
  title: 'Projects & Gallery | Wreck & Refine Landscape, Rochester NY',
  desc: 'Before and after landscaping projects from Wreck & Refine in Rochester, NY: stone paths, river rock beds, mulch beds and more.',
  body: `
<section class="phead solo"><div class="in"><div>
  <div class="crumb"><a href="index.html">Home</a><span>/</span><span>Projects & Gallery</span></div>
  <h1>Projects & gallery.</h1>
  <p class="lede">Same spot, same angle, before and after. Drag the green line across each one.</p>
</div></div></section>
<section class="band"><div class="wrap">
  <div class="bas" style="margin-top:0">${baBlock('sideyard', 40)}${baBlock('fence')}${baBlock('wall')}</div>
</div></section>
<section class="band mid"><div class="wrap">
  <div class="head2"><div><h2>Finished work.</h2><p class="lede">More from recent jobs.</p></div></div>
  <div class="gal">${gallery.map(([n, t, cat]) => `<figure><div class="ph">${img(n, t)}</div><figcaption>${esc(t)}<span>${esc(cat)}</span></figcaption></figure>`).join('')}</div>
</div></section>
${closer('Your yard could be next.', 'Send a few details and the owner will be in touch to walk the property.')}`,
})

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
<section class="band"><div class="wrap est">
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
</div></section>`,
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
  <p class="lede">Wreck & Refine is owner-operated. Whichever way you reach out, you are talking to the person who will be on your job.</p>
</div></div></section>
<section class="band"><div class="wrap">
  <div class="ways">
    <a href="tel:${biz.tel}">${I.phone}<b>Call</b><span>${biz.phone}</span></a>
    <a href="sms:${biz.tel}">${I.sms}<b>Text</b><span>${biz.phone}. Photos of the yard help.</span></a>
    <a href="estimate.html">${I.form}<b>Estimate form</b><span>Two minutes, then we set up a walk-through.</span></a>
  </div>
  <p class="lede" style="margin-top:32px">Serving homes and businesses across ${biz.area}.</p>
</div></section>
${faqBlock('Before you call.')}
${closer()}`,
})
