// Build: node src/build.mjs
// Outputs
//   site/   full static HTML site (host anywhere; LOCAL=1 → dist/site with assets copied)
//   ghl/    one paste-ready "Custom Code" block per page for GoHighLevel (assets on jsDelivr CDN)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { business as B, img, video, vsl, reviews, vehicles, services, cities, homeFaqs, process as steps } from './data.mjs';
import { icons as I } from './icons.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CFG = {
  siteUrl: process.env.SITE_URL || `https://${B.domain}`,
  cdn: process.env.ASSET_CDN || 'https://cdn.jsdelivr.net/gh/systembasedhq-bit/3d@22072dd102ccbb81985ca25c91c01909dc1e3715/spartan-mobile-detailing/assets',
  webhook: process.env.GHL_WEBHOOK_URL || '',
};
const MAN = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/img/manifest.json'), 'utf8'));
const CSS = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8').replace(/\n\s*/g, '\n').trim();
const JS = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svc = Object.fromEntries(services.map((s) => [s.slug, s]));
const city = Object.fromEntries(cities.map((c) => [c.slug, c]));
const cityUrl = (c) => `/mobile-detailing-${c.slug}-fl`;
const svcUrl = (s) => `/${s.slug}`;
const ICON_FOR = { car: 'car', truck: 'truck', rv: 'rv', boat: 'boat', aircraft: 'plane', fleet: 'fleet' };

let A = ''; // asset base, set per build target

// ---------- small components ----------
// Every photo and clip may appear on the site exactly once. USE is on during the check pass.
let USE = null, PAGE = '';
function use(key) {
  if (!USE) return;
  if (USE.has(key)) throw new Error(`Duplicate media "${key}" on /${PAGE} (already used on /${USE.get(key)})`);
  USE.set(key, PAGE);
}
function pic(key, { sizes = '(max-width: 900px) 100vw, 50vw', eager = false, cls = '', alt, again = false } = {}) {
  const m = img[key];
  if (!m) throw new Error(`Unknown image key "${key}"`);
  if (!MAN[m.src]) throw new Error(`Image file missing for "${key}" (${m.src})`);
  if (!again) use(key);
  const [w, h] = MAN[m.src];
  const srcset = w > 800 ? `${A}/img/${m.src}-800.webp 800w, ${A}/img/${m.src}.webp ${w}w` : `${A}/img/${m.src}.webp ${w}w`;
  return `<img${cls ? ` class="${cls}"` : ''} src="${A}/img/${m.src}-800.webp" srcset="${srcset}" sizes="${sizes}" alt="${esc(alt || m.alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function vid(key, { cls = '', parallax = '', label } = {}) {
  const v = video[key]; use(`video:${key}`);
  return `<video${cls ? ` class="${cls}"` : ''} data-auto data-src="${A}/video/${v.src}" poster="${A}/video/${v.poster}" muted loop playsinline preload="none"${parallax ? ` data-parallax="${parallax}"` : ''} aria-label="${esc(label || v.label || '')}"></video>`;
}
const art = (icon) => `<div class="art">${I[icon] || I.sparkle}</div>`;
const stars = (r = 5) => `<span class="stars" aria-label="${r} out of 5 stars">${I.star.repeat(Math.floor(r))}${r % 1 ? I.starHalf : ''}</span>`;
const btnQuote = (label = 'Get a Free Quote', attrs = '', cls = 'btn btn-primary') => `<a href="/free-quote" class="${cls}" data-quote ${attrs}><b>${label}</b>${I.arrow}</a>`;
const btnCall = (cls = 'btn btn-ghost') => `<a href="${B.phoneHref}" class="${cls}">${I.phone}<b>${B.phone}</b></a>`;
const ratingPill = () => `<a class="rating-pill" href="/reviews"><span class="g">${I.google}</span><b>${B.rating}</b>${stars(B.rating)}<span class="muted">${B.reviewCount} Google reviews</span></a>`;
const initials = (n) => n.split(/\s+/).map((x) => x[0]).join('').slice(0, 2).toUpperCase();
const rcard = (r) => `<article class="rcard"><blockquote>“${esc(r.text)}”</blockquote><footer><span class="av">${initials(r.name)}</span><span><b>${esc(r.name)}</b><small>${I.google} Google review · ${r.year}</small></span></footer></article>`;
const faqBlock = (faqs) => `<div class="faq">${faqs.map(([q, a], i) => `<details data-reveal style="--d:${i * 0.05}s"${i === 0 ? ' open' : ''}><summary>${esc(q)}<i></i></summary><div class="ans">${esc(a)}</div></details>`).join('')}</div>`;
const sectionHead = (eyebrow, title, lead = '', center = false) => `<div class="sec-head${center ? ' center' : ''}"><span class="eyebrow" data-reveal>${eyebrow}</span><h2 class="h-lg" data-reveal style="--d:.05s">${title}</h2>${lead ? `<p class="lead" data-reveal style="--d:.1s">${lead}</p>` : ''}</div>`;
const gitem = (key, i = 0) => { const m = img[key]; return `<figure class="gitem" data-tags="${m.tags.join(' ')}" data-full="${A}/img/${m.src}.webp" data-reveal style="--d:${(i % 3) * 0.06}s">${pic(key, { sizes: '(max-width: 640px) 100vw, 33vw' })}<figcaption>${esc(m.alt)}</figcaption></figure>`; };

function crumbs(list) {
  return `<ol class="crumbs" aria-label="Breadcrumb">${list.map(([n, u], i) => `<li>${i < list.length - 1 ? `<a href="${u}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join('')}</ol>`;
}

// ---------- chrome: header / drawer / footer / modal ----------
function header(active) {
  const mega = services.map((s) => `<a href="${svcUrl(s)}"><span class="ic">${I[s.icon]}</span><span><b>${esc(s.name)}</b><span>${esc(s.short)}</span></span></a>`).join('');
  const areas = cities.map((c) => `<a href="${cityUrl(c)}"><span class="ic">${I.pin}</span><span><b>${esc(c.name)}</b><span>${esc(c.county)}</span></span></a>`).join('');
  const cur = (k) => (active === k ? ' aria-current="page"' : '');
  return `<header class="hdr"><div class="wrap">
<a class="brand" href="/" aria-label="${esc(B.name)} home"><img src="${A}/logo/spartan-logo-180.png" alt="${esc(B.name)} logo" width="52" height="49"><span><b>Spartan</b><small>Mobile Detailing</small></span></a>
<nav aria-label="Main"><ul class="nav">
<li><button data-menu aria-expanded="false">Services ${I.chev}</button><div class="mega">${mega}</div></li>
<li><button data-menu aria-expanded="false">Service Areas ${I.chev}</button><div class="mega" style="grid-template-columns:repeat(3,1fr)">${areas}</div></li>
<li><a href="/gallery"${cur('gallery')}>Our Work</a></li>
<li><a href="/reviews"${cur('reviews')}>Reviews</a></li>
<li><a href="/about"${cur('about')}>About</a></li>
</ul></nav>
<div class="hdr-cta"><a class="hdr-phone" href="${B.phoneHref}" aria-label="Call ${B.phone}">${I.phone}<span>${B.phone}</span></a>${btnQuote('Free Quote', '', 'btn btn-primary btn-sm')}<button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
</div></header>
<div class="drawer" role="dialog" aria-label="Menu">
<a href="/">Home</a><h4>Services</h4><div class="sub">${services.map((s) => `<a href="${svcUrl(s)}">${esc(s.name)}</a>`).join('')}</div>
<a href="/service-areas">Service Areas</a><a href="/gallery">Our Work</a><a href="/reviews">Reviews</a><a href="/about">About</a><a href="/free-quote">Free Quote</a>
<a href="${B.phoneHref}" class="btn btn-primary">${I.phone}<b>Call ${B.phone}</b></a></div>`;
}

function footer() {
  return `<footer class="ftr"><div class="wrap">
<div class="ftr-grid">
<div><a class="brand" href="/"><img src="${A}/logo/spartan-logo-180.png" alt="" width="52" height="49" loading="lazy"><span><b>Spartan</b><small>Mobile Detailing</small></span></a>
<p class="muted" style="margin-top:1rem;max-width:34ch;font-size:.93rem">Licensed &amp; insured mobile detailing for cars, trucks, RVs, boats, aircraft and commercial equipment across Gainesville and North Central Florida.</p>
<address class="nap"><strong>${esc(B.name)}</strong><br>${B.street}<br>${B.city}, ${B.region} ${B.zip}<br><a href="${B.phoneHref}">${B.phone}</a><br><a href="mailto:${B.email}">${B.email}</a></address>
<div class="social"><a href="${B.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.facebook}</a><a href="${B.googleSearch}" target="_blank" rel="noopener" aria-label="Google reviews">${I.google}</a><a href="${B.smsHref}" aria-label="Text us">${I.msg}</a></div></div>
<div><h4>Services</h4><ul>${services.map((s) => `<li><a href="${svcUrl(s)}">${esc(s.name)}</a></li>`).join('')}</ul></div>
<div><h4>Service Areas</h4><ul>${cities.map((c) => `<li><a href="${cityUrl(c)}">${esc(c.name)}, FL</a></li>`).join('')}</ul></div>
<div><h4>Company</h4><ul><li><a href="/about">About Spartan</a></li><li><a href="/gallery">Our Work</a></li><li><a href="/reviews">Reviews</a></li><li><a href="/services">All Services</a></li><li><a href="/service-areas">All Service Areas</a></li><li><a href="/free-quote">Free Quote</a></li></ul></div>
</div>
<div class="legal"><span>© <span data-year>2026</span> ${esc(B.name)} · ${B.city}, ${B.region}</span><span>Licensed &amp; Insured · Mobile service — we come to you</span></div>
</div></footer>
<div class="mbar">${btnCall('btn btn-ghost')}${btnQuote('Free Quote')}</div>`;
}

let FORM_N = 0;
function quoteForm({ inline = false, contactFirst = false, cls = '', source = '' } = {}) {
  const n = ++FORM_N;
  const vopts = vehicles.map((v) => `<label class="opt"><input type="radio" name="vehicle" value="${v.key}"><span>${I[ICON_FOR[v.key]]}${esc(v.label)}</span></label>`).join('');
  const sopts = services.map((s) => `<label class="opt pill"><input type="checkbox" name="services" value="${s.slug}"><span>${esc(s.name)}</span></label>`).join('');
  const sizes = ['Compact car', 'Sedan / small SUV', 'Full-size SUV / truck', 'Van / Sprinter', 'RV / trailer under 25 ft', 'RV / trailer 25–35 ft', 'RV / trailer 35 ft +', 'Boat under 20 ft', 'Boat 20 ft +', 'Aircraft', 'Commercial truck / trailer / equipment', 'Multiple vehicles'];
  const copts = cities.map((c) => `<option>${esc(c.name)}</option>`).join('');
  const contact = `<div class="qslide" data-title="Contact"${contactFirst ? ' data-capture="1"' : ''}><h4>${contactFirst ? 'Start with your details' : 'Where should we send your quote?'}</h4>
<div class="field"><label for="qn${n}">Full name</label><input id="qn${n}" name="full_name" autocomplete="name" required></div>
<div class="row2"><div class="field"><label for="qp${n}">Mobile phone</label><input id="qp${n}" type="tel" name="phone" autocomplete="tel" inputmode="tel" required placeholder="(352) 555-0123"></div>
<div class="field"><label for="qe${n}">Email${contactFirst ? '' : ' (optional)'}</label><input id="qe${n}" type="email" name="email" autocomplete="email"${contactFirst ? ' required' : ''}></div></div>
<label class="consent"><input type="checkbox" name="consent" value="yes"><span>I agree to receive calls and text messages from ${esc(B.name)} about my quote and appointment. Message &amp; data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.</span></label></div>`;
  const vehicle = `<fieldset class="qslide" data-title="Vehicle" data-need="vehicle" style="border:0;margin:0"><h4>What are we detailing<span data-fname></span>?</h4><div class="opt-grid">${vopts}</div></fieldset>`;
  const service = `<fieldset class="qslide" data-title="Services" data-need="service" style="border:0;margin:0"><h4>Which services do you need?</h4><div class="pill-grid">${sopts}</div></fieldset>`;
  const details = `<div class="qslide" data-title="Details"><h4>Tell us about it</h4>
<div class="field"><label for="qv${n}">Year, make &amp; model (or RV / boat length)</label><input id="qv${n}" name="vehicle_details" placeholder="e.g. 2022 Ford F-150 or 34 ft Class A"></div>
<div class="field"><label for="qs${n}">Size</label><select id="qs${n}" name="size"><option value="">Select size</option>${sizes.map((x) => `<option>${x}</option>`).join('')}</select></div>
<div class="range"><label class="sr" for="qc${n}">Condition</label><output>Normal daily use</output><input id="qc${n}" type="range" name="condition" min="1" max="5" step="1" value="2"><div class="scale"><span>Like new</span><span>Restoration</span></div></div></div>`;
  const location = `<div class="qslide" data-title="Location"><h4>Where &amp; when?</h4>
<div class="row2"><div class="field"><label for="qy${n}">City</label><select id="qy${n}" name="city"><option value="">Select city</option>${copts}<option>Other</option></select></div>
<div class="field"><label for="qd${n}">Preferred date</label><input id="qd${n}" type="date" name="date"></div></div>
<div class="field"><label for="qa${n}">Service address (optional)</label><input id="qa${n}" name="address" autocomplete="street-address" placeholder="Street address, business, RV resort or storage lot"></div>
<div class="field"><label for="qt${n}">Anything we should know? (optional)</label><textarea id="qt${n}" name="notes" placeholder="Stains, odors, oxidation, pet hair, fleet size, access notes…"></textarea></div></div>`;
  const done = `<div class="qslide qdone" data-title="Done"><div class="ok">${I.check}</div><h4>Request received<span data-fname></span>.</h4><p class="muted">Weslie will reach out shortly with your quote. Need it sooner? Call or text <a class="blue" href="${B.phoneHref}">${B.phone}</a>.</p></div>`;
  const order = contactFirst ? [contact, vehicle, service, details, location] : [vehicle, service, details, location, contact];
  return `<form class="qform${inline ? ' inline' : ''}${cls ? ' ' + cls : ''}" novalidate${contactFirst ? ' data-contact-first="1"' : ''}${source ? ` data-source="${esc(source)}"` : ''}>
<div class="qhead"><img src="${A}/logo/spartan-logo-180.png" alt="" width="58" height="55"><div><h3>Free Detailing Quote</h3><p>About 60 seconds · No obligation · We reply fast</p></div></div>
<div class="qprog"><i></i></div><div class="qstep-label">Step 1</div>
<div class="qviewport"><div class="qslides">
${order.join('\n')}
${done}
</div></div>
<p class="qmsg" role="alert"></p>
<div class="qnav"><button type="button" class="back" hidden>← Back</button><button type="button" class="btn btn-primary next"><b>Continue</b>${I.arrow}</button></div>
<div class="qtrust"><span>${I.badge}Licensed &amp; insured</span><span>${I.star}${B.rating} on Google</span><span>${I.van}We come to you</span></div>
</form>`;
}

function shell({ active, main, noauto = false, introOn = true }) {
  return `<div class="smd" data-webhook="${esc(CFG.webhook)}"${noauto ? ' data-noauto="1"' : ''}>
${introOn ? `<div class="intro" data-logo="${A}/logo/spartan-mobile-detailing-logo.png" aria-hidden="true"><div class="beam"></div><div class="streak"></div><div class="logo-stage"><div class="ring"></div><img src="${A}/logo/spartan-mobile-detailing-logo.webp" alt="" width="900" height="850"><div class="shine"></div></div><div class="tag">Mobile Detailing · Gainesville, FL</div><button class="skip">Skip ›</button></div>` : ''}
${header(active)}
<main>${main}</main>
${footer()}
<div class="qmodal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Free quote"><div class="scrim"></div><div class="qbox"><button class="x" aria-label="Close">${I.close}</button>${quoteForm({ source: 'Website quote pop-up' })}</div></div>
<div class="lb" role="dialog" aria-label="Photo viewer"><button class="x" aria-label="Close">${I.close}</button><button class="nav-b prev" aria-label="Previous">${I.left}</button><figure><img alt=""><p></p></figure><button class="nav-b next" aria-label="Next">${I.right}</button></div>
</div>`;
}

// ---------- shared sections ----------
function ctaBand(title = 'Ready for a <span class="blue">showroom</span> finish?', lead = 'Tell us what you drive and we will send a free, no-obligation quote. We come to you anywhere in Gainesville and North Central Florida.', attrs = '') {
  return `<section class="sec tight"><div class="wrap"><div class="cta-band" data-reveal="scale"><img class="bg" src="${A}/logo/spartan-mobile-detailing-logo.webp" alt="" loading="lazy"><span class="eyebrow">Free quote</span><h2 class="h-lg" style="margin-top:.8rem">${title}</h2><p class="lead">${lead}</p><div class="btn-row">${btnQuote('Get My Free Quote', attrs)}${btnCall()}</div></div></div></section>`;
}
function reviewsMarquee(list = reviews, title = 'What customers say') {
  const half = Math.ceil(list.length / 2);
  const a = list.slice(0, half), b = list.slice(half);
  const row = (arr, cls = '') => `<div class="rev-track ${cls}">${arr.concat(arr).map(rcard).join('')}</div>`;
  return `<section class="sec alt" id="reviews"><div class="wrap">${sectionHead('Google reviews', title)}
<div class="rev-sum" data-reveal><div class="big"><span data-count="${B.rating}">${B.rating}</span></div><div>${stars(B.rating)}<p class="muted" style="margin-top:.3rem">Average from <b style="color:#fff">${B.reviewCount}</b> Google reviews</p></div><div class="btn-row" style="margin-left:auto"><a class="btn btn-ghost btn-sm" href="/reviews"><b>Read reviews</b>${I.arrow}</a><a class="btn btn-ghost btn-sm" href="${B.googleSearch}" target="_blank" rel="noopener">${I.google}<b>On Google</b></a></div></div></div>
<div class="rev-track-wrap" data-reveal>${row(a)}${b.length ? row(b, 'r2') : ''}</div></section>`;
}
function areasSection() {
  return `<section class="sec"><div class="wrap areas"><div>${sectionHead('Service areas', 'We come to <span class="blue">you</span>', 'Based in west Gainesville and serving homes, businesses, RV resorts, storage lots and hangars across North Central Florida.')}
<div class="chips" data-reveal>${cities.map((c) => `<a class="chip" href="${cityUrl(c)}">${I.pin}${esc(c.name)}</a>`).join('')}</div>
<div class="btn-row" style="margin-top:2rem" data-reveal>${btnQuote('Check My Area')}</div></div>
<div class="map" data-reveal="clip"><iframe title="Spartan Mobile Detailing service area map" src="${B.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></section>`;
}
function processSection() {
  return `<section class="sec"><div class="wrap">${sectionHead('How it works', 'Four steps to a <span class="blue">spotless</span> ride', '', true)}
<div class="steps">${steps.map(([t, d], i) => `<div class="step" data-reveal style="--d:${i * 0.08}s"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`;
}
function servicesGrid(list = services, heading = true) {
  return `<section class="sec alt"><div class="wrap">${heading ? sectionHead('Services', 'Everything we do', 'Detailing services for every vehicle — and the paint, interior and protection work that keeps it looking new.') : ''}
<div class="grid g3">${list.map((s, i) => `<a class="scard" href="${svcUrl(s)}" data-reveal style="--d:${(i % 3) * 0.06}s"><span class="ic">${I[s.icon]}</span><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><span class="link-arrow">Learn more ${I.arrow}</span></a>`).join('')}</div></div></section>`;
}
function clip(k) {
  return `<div class="vids" data-reveal><figure class="vphone">${vid(k)}<figcaption>${esc(video[k].label)}</figcaption></figure></div>`;
}

// ---------- JSON-LD ----------
const bizId = `${CFG.siteUrl}/#business`;
function bizSchema() {
  return {
    '@context': 'https://schema.org', '@type': ['AutoWash', 'LocalBusiness'], '@id': bizId,
    name: B.name, alternateName: B.legalName, description: 'Licensed and insured mobile detailing for cars, trucks, RVs, boats, aircraft, commercial fleets and equipment in Gainesville, FL and North Central Florida.',
    url: CFG.siteUrl + '/', telephone: '+1-352-870-9282', email: B.email,
    image: `${CFG.cdn}/img/porsche-911-mobile-detail.webp`, logo: `${CFG.cdn}/logo/spartan-mobile-detailing-logo.png`,
    address: { '@type': 'PostalAddress', streetAddress: B.street, addressLocality: B.city, addressRegion: B.region, postalCode: B.zip, addressCountry: 'US' },
    areaServed: cities.map((c) => ({ '@type': 'City', name: `${c.name}, FL` })),
    sameAs: [B.facebook], priceRange: '$$',
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Mobile detailing services', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: CFG.siteUrl + svcUrl(s) } })) },
  };
}
const faqSchema = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbSchema = (list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: CFG.siteUrl + (u === '/' ? '/' : u) })) });
const ld = (objs) => objs.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');

// ---------- pages ----------
const pages = [];
function add(p) { pages.push(p); }

// HOME
function filmHero() {
  const W = video.vslWide, T = video.vslTall;
  use('video:vslWide'); use('video:vslTall');
  const cues = JSON.stringify(vsl.cues).replace(/'/g, '&#39;');
  return `<section class="vsl" data-vsl data-cues='${cues}' data-duration="${vsl.duration}" aria-label="${esc(B.name)} — film">
<div class="vsl-stage"><div class="vsl-pin">
<video class="vsl-video" muted playsinline preload="metadata" poster="${A}/video/${W.poster}" data-wide="${A}/video/${W.src}" data-tall="${A}/video/${T.src}" data-poster-wide="${A}/video/${W.poster}" data-poster-tall="${A}/video/${T.poster}" aria-label="Spartan Mobile Detailing at work: commercial trucks, RVs, boats, engine bays, paint correction, cars and interiors"></video>
<div class="vsl-grade" aria-hidden="true"></div><div class="vsl-bars" aria-hidden="true"><i></i><i></i></div>
<div class="vsl-cap" aria-hidden="true"><span class="n"></span><span class="k"></span><span class="h"></span></div>
<div class="vsl-ui"><div class="vsl-prog" aria-hidden="true"><i></i></div><button type="button" class="vsl-skip">Skip film <span aria-hidden="true">›</span></button><button type="button" class="vsl-play" hidden>${I.arrow}<b>Play film</b></button></div>
</div></div>
<div class="vsl-end"><div class="wrap vsl-grid">
<div class="vsl-brand">
<div class="vsl-logo" data-logo="${A}/logo/spartan-mobile-detailing-logo.png"><div class="ring"></div><img src="${A}/logo/spartan-mobile-detailing-logo.webp" alt="${esc(B.name)} logo" width="900" height="850" fetchpriority="high"><div class="shine"></div></div>
<span class="eyebrow">Gainesville, FL · Licensed &amp; insured</span>
<h1 class="h-xl"><span class="line"><span>Mobile detailing</span></span><span class="line"><span class="chrome">that comes to you</span></span></h1>
<p class="lead">Cars, trucks, RVs, boats, aircraft and commercial equipment — detailed at your home, business, storage lot or hangar across North Central Florida.</p>
<ul class="vsl-contact">
<li>${I.badge}<span><small>Owner</small><b>${esc(B.owner)} · ${esc(B.name)}</b></span></li>
<li>${I.phone}<span><small>Call or text</small><a href="${B.phoneHref}"><b>${B.phone}</b></a></span></li>
<li>${I.mail}<span><small>Email</small><a href="mailto:${B.email}"><b>${B.email}</b></a></span></li>
</ul>
<div class="vsl-meta">${ratingPill()}<button type="button" class="vsl-replay">${I.arrow}<b>Replay film</b></button></div>
</div>
<div class="vsl-form">${quoteForm({ contactFirst: true, cls: 'film', source: 'Home film quote' })}</div>
</div></div>
<span class="scroll-cue" aria-hidden="true"></span></section>`;
}

add({
  slug: '', name: 'Home', active: 'home', noauto: true, introOn: false,
  title: 'Spartan Mobile Detailing | Mobile Car, RV, Boat & Commercial Detailing in Gainesville, FL',
  description: 'Licensed & insured mobile detailing in Gainesville, FL. Cars, trucks, RVs, boats, aircraft, commercial fleets & equipment — interior detailing, paint correction, ceramic coating & more. 4.7★ on Google.',
  image: 'spartan-mobile-detailing-service-vans',
  schema: () => [bizSchema(), faqSchema(homeFaqs)],
  main: () => {
    const show = [
      ['mobile-car-detailing', 'vetteZ06'], ['rv-detailing', 'rvSuperC'], ['paint-correction', 'shelbyRed'], ['interior-detailing', 'bmwLeather'],
      ['ceramic-coating', 'shelbyGray'], ['boat-detailing', 'boatShearwater'],
    ];
    const com = svc['commercial-fleet-washing'];
    return `
${filmHero()}

<div class="trust" aria-label="Highlights"><div class="marquee">${Array(2).fill(['Licensed &amp; Insured', 'We Come To You', `${B.rating}★ Google Rating`, 'Cars &amp; Trucks', 'RVs &amp; Motorhomes', 'Boats', 'Aircraft', 'Commercial &amp; Equipment', 'Ceramic Coating', 'Paint Correction']).flat().map((t, i) => `<span>${[I.badge, I.van, I.star, I.car, I.rv, I.boat, I.plane, I.fleet, I.shield, I.polisher][i % 10]}${t}</span>`).join('')}</div></div>

<section class="sec"><div class="wrap">
<div class="split" style="margin-bottom:clamp(3rem,6vw,5rem)"><div>${sectionHead('Why Spartan', 'One detailer. <span class="blue">Every vehicle.</span>', 'Spartan Mobile Detailing is owner-operated by Weslie and a small, hard-working crew. Customers mention the same things again and again: on-time arrivals, a heads-up text before we pull up, clear communication, and work that is checked with you before we leave.')}
<div class="btn-row" data-reveal>${btnQuote('Start My Quote')}<a class="btn btn-ghost" href="/about"><b>About us</b></a></div></div>
<div class="stats" data-reveal><div class="stat"><b><span data-count="${B.rating}">0</span>★</b><span>Google rating</span></div><div class="stat"><b><span data-count="${B.reviewCount}">0</span></b><span>Google reviews</span></div><div class="stat"><b><span data-count="${vehicles.length}">0</span></b><span>Vehicle categories</span></div><div class="stat"><b><span data-count="${cities.length}">0</span></b><span>Communities served</span></div></div></div>
${sectionHead('What we detail', 'Pick your <span class="blue">ride</span>')}
<div class="vcards">${vehicles.map((v, i) => `<a class="vcard" href="${svcUrl(svc[v.service])}" data-reveal style="--d:${i * 0.06}s">${v.image ? pic(v.image, { sizes: '(max-width:620px) 50vw, 17vw' }) : art(ICON_FOR[v.key])}<div><h3>${v.label}</h3><p>Explore ${I.arrow}</p></div></a>`).join('')}</div>
</div></section>

<section class="sec alt"><div class="wrap">${sectionHead('Services', 'Detailing, done <span class="blue">right</span>', 'Scroll through our core services — every one performed on-site with professional equipment and products.')}
<div class="showcase"><div class="show-media" aria-hidden="true">${show.map(([s, k], i) => `<figure class="${i === 0 ? 'on' : ''}">${pic(k, { sizes: '50vw' })}<figcaption>${esc(img[k].alt)}</figcaption></figure>`).join('')}</div>
<div class="show-list">${show.map(([s, k], i) => { const x = svc[s]; return `<article class="show-item${i === 0 ? ' on' : ''}"><div class="thumb">${pic(k, { sizes: '100vw', again: true })}</div><span class="num">0${i + 1}</span><h3 class="h-md">${esc(x.name)}</h3><p>${esc(x.intro[0])}</p><a class="link-arrow" href="${svcUrl(x)}">${esc(x.name)} ${I.arrow}</a></article>`; }).join('')}</div></div>
<div class="chips" style="margin-top:2.5rem" data-reveal>${services.filter((s) => !show.find(([k]) => k === s.slug)).map((s) => `<a class="chip" href="${svcUrl(s)}">${I.sparkle}${esc(s.name)}</a>`).join('')}<a class="chip" href="/services">${I.arrow}All services</a></div>
</div></section>

<section class="sec commercial"><div class="wrap split"><div class="media wide" data-reveal="clip">${pic('commTrucks1', { sizes: '(max-width:900px) 100vw, 50vw' })}<span class="tag">Commercial</span></div>
<div>${sectionHead('Commercial &amp; equipment', 'Fleets, trucks &amp; <span class="blue">heavy equipment</span>', 'Work trucks, box trucks, semis, trailers and job-site equipment washed on site — at your yard, shop or job site, on a schedule that keeps your vehicles working.')}
<ul class="checks" data-reveal><li>${I.checkCircle}Fleet programs: weekly, bi-weekly or monthly</li><li>${I.checkCircle}Semis, trailers, box trucks &amp; service vans</li><li>${I.checkCircle}Equipment degreasing &amp; cab interiors</li><li>${I.checkCircle}Licensed &amp; insured for commercial sites</li></ul>
<div class="btn-row" style="margin-top:2rem" data-reveal>${btnQuote('Quote My Fleet', `data-vehicle="fleet" data-service="${com.slug}"`)}<a class="btn btn-ghost" href="${svcUrl(com)}"><b>Commercial washing</b></a></div></div></div></section>

<section class="sec alt"><div class="wrap spot"><div class="media" data-reveal="clip">${pic('rvOxidation', { sizes: '(max-width:900px) 100vw, 45vw' })}<span class="tag">50/50 test panel</span></div>
<div>${sectionHead('Project spotlight', 'Faded fiberglass, <span class="blue">brought back</span>', 'This Thor Windsport shows a 50/50 test spot: chalky, oxidized fiberglass beside a section we compounded and polished. Florida sun does this to every RV and boat — machine polishing and protection reverse it.')}
<ul class="checks" data-reveal><li>${I.checkCircle}Oxidation &amp; chalking removed by machine compounding</li><li>${I.checkCircle}Black streaks and water stripes buffed out</li><li>${I.checkCircle}Finished with wax, sealant or ceramic protection</li></ul>
<div class="btn-row" style="margin-top:2rem" data-reveal>${btnQuote('Quote My RV', 'data-vehicle="rv" data-service="rv-detailing"')}<a class="btn btn-ghost" href="/rv-detailing"><b>RV detailing</b></a></div></div></div></section>

<section class="sec equip"><div class="wrap">${sectionHead('Fully mobile', 'A detail shop <span class="blue">on wheels</span>', 'Every Spartan van rolls up stocked with a pressure washer, hoses, polishers, extractors and professional products — so the full job happens in your driveway, lot or hangar.', true)}
<div class="equip-grid"><div class="media e1" data-reveal="clip">${pic('vanRear', { sizes: '(max-width:900px) 100vw, 55vw' })}</div>
<div class="media e2" data-reveal="clip" style="--d:.08s">${pic('porscheVan', { sizes: '(max-width:900px) 100vw, 30vw' })}</div>
<div class="media e3" data-reveal="clip" style="--d:.16s">${pic('vetteConvVan', { sizes: '(max-width:900px) 100vw, 30vw' })}</div></div>
<div class="btn-row" style="justify-content:center;margin-top:2.2rem" data-reveal>${btnQuote('Book a Mobile Detail')}<a class="btn btn-ghost" href="/gallery"><b>See our work</b>${I.arrow}</a></div></div></section>

${processSection()}
${reviewsMarquee()}
${areasSection()}
<section class="sec alt"><div class="wrap">${sectionHead('FAQ', 'Questions, <span class="blue">answered</span>')}${faqBlock(homeFaqs)}</div></section>
${ctaBand()}`;
  },
});

// SERVICE PAGES
for (const s of services) {
  const rel = reviews.filter((r) => r.tags.some((t) => s.tags.includes(t)));
  const relReviews = (rel.length >= 3 ? rel : reviews).slice(0, 8);
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 6);
  const bc = [['Home', '/'], ['Services', '/services'], [s.name, svcUrl(s)]];
  add({
    slug: s.slug, name: s.name, active: 'services', title: s.title, description: s.description, image: s.hero ? img[s.hero].src : s.gallery[0] ? img[s.gallery[0]].src : 'spartan-fleet-vans',
    schema: () => [bizSchema(), { '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.description, provider: { '@id': bizId }, areaServed: cities.map((c) => ({ '@type': 'City', name: `${c.name}, FL` })), url: CFG.siteUrl + svcUrl(s) }, faqSchema(s.faqs), crumbSchema(bc)],
    main: () => `
<section class="phero${s.hero || s.heroVideo ? '' : ' pattern'}"><div class="hero-media">${s.hero ? pic(s.hero, { eager: true, sizes: '100vw' }).replace('<img ', '<img data-parallax="0.1" ') : s.heroVideo ? vid(s.heroVideo, { parallax: '0.1' }) : ''}</div>${s.hero || s.heroVideo ? '' : `<div class="bigicon">${I[s.icon]}</div>`}
<div class="wrap">${crumbs(bc)}<span class="eyebrow">${esc(B.name)} · Gainesville, FL</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem;max-width:18ch;font-size:clamp(2.5rem,6vw,5rem)">${esc(s.h1)}</h1><p class="lead">${esc(s.short)}</p>
<div class="btn-row" style="margin-top:1.8rem">${btnQuote('Get a Free Quote', `data-vehicle="${s.vehicle || ''}" data-service="${s.slug}"`)}${btnCall()}</div><div class="hero-badges">${ratingPill()}</div></div></section>

<section class="sec"><div class="wrap split"><div class="prose" data-reveal><span class="eyebrow">Overview</span><h2 class="h-md" style="margin:.8rem 0 1.2rem">${esc(s.name)} near you</h2>${s.intro.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
<div>${s.gallery[0] ? `<div class="media tall" data-reveal="clip">${pic(s.gallery[0], { sizes: '(max-width:900px) 100vw, 45vw' })}</div>` : s.video ? clip(s.video) : `<div class="media tall" data-reveal="clip" style="display:grid;place-items:center;background:radial-gradient(60% 50% at 50% 45%,rgba(31,169,233,.25),transparent 70%),linear-gradient(160deg,#0f1a26,#070a0e)"><img src="${A}/logo/spartan-mobile-detailing-logo.webp" alt="${esc(B.name)} — ${esc(s.name)}" width="900" height="850" loading="lazy" style="width:62%;height:auto;object-fit:contain;filter:drop-shadow(0 20px 50px rgba(31,169,233,.35))"></div>`}</div></div></section>

<section class="sec alt"><div class="wrap split rev"><div>${sectionHead("What's included", 'The Spartan <span class="blue">standard</span>')}<ul class="checks two" data-reveal>${s.included.map((x) => `<li>${I.checkCircle}${esc(x)}</li>`).join('')}</ul>
<h3 class="h-sm" style="margin:2rem 0 1rem" data-reveal>Popular add-ons</h3><div class="chips" data-reveal>${s.upgrades.map((u) => `<span class="chip">${I.sparkle}${esc(u)}</span>`).join('')}</div></div>
<div class="cta-band" data-reveal="scale" style="padding:2.2rem"><span class="eyebrow">Free quote</span><h3 class="h-md" style="margin:.7rem 0">Get your ${esc(s.name.toLowerCase())} price</h3><p class="muted" style="margin-bottom:1.4rem">Answer a few quick questions — we reply with an exact quote. No obligation.</p><div class="btn-row">${btnQuote('Start Quote', `data-vehicle="${s.vehicle || ''}" data-service="${s.slug}"`)}</div><ul class="checks" style="margin-top:1.6rem"><li>${I.badge}Licensed &amp; insured</li><li>${I.van}Fully mobile — we come to you</li><li>${I.star}${B.rating}★ from ${B.reviewCount} Google reviews</li></ul></div></div></section>

${s.gallery.length > 1 ? `<section class="sec"><div class="wrap">${sectionHead('Recent work', `${esc(s.name)} <span class="blue">results</span>`)}<div class="strip n${Math.min(s.gallery.length - 1, 3)}">${s.gallery.slice(1).map(gitem).join('')}</div></div></section>` : ''}
${s.video && s.gallery[0] ? `<section class="sec alt" style="overflow:hidden"><div class="wrap split"><div>${sectionHead('On the job', 'See it in <span class="blue">motion</span>', esc(video[s.video].label) + ' — a real clip from a Spartan job.')}</div>${clip(s.video)}</div></section>` : ''}
${processSection()}
${reviewsMarquee(relReviews, 'Customers love the results')}
<section class="sec"><div class="wrap">${sectionHead('FAQ', `${esc(s.name)} <span class="blue">questions</span>`)}${faqBlock(s.faqs)}</div></section>
<section class="sec alt"><div class="wrap">${sectionHead('Service areas', `${esc(s.name)} across North Central Florida`)}<div class="chips" data-reveal>${cities.map((c) => `<a class="chip" href="${cityUrl(c)}">${I.pin}${esc(s.name.split(' & ')[0].replace(/^Mobile /, ''))} in ${esc(c.name)}</a>`).join('')}</div></div></section>
${servicesGrid(others)}
${ctaBand(undefined, undefined, `data-vehicle="${s.vehicle || ''}" data-service="${s.slug}"`)}`,
  });
}

// CITY PAGES
for (const c of cities) {
  const bc = [['Home', '/'], ['Service Areas', '/service-areas'], [`${c.name}, FL`, cityUrl(c)]];
  const faqs = [
    [`Do you offer mobile detailing in ${c.name}, FL?`, `Yes. Spartan Mobile Detailing serves ${c.name} and ${c.county}. We come to your home, business, storage lot or RV site with a fully equipped detailing van.`],
    [`What can you detail in ${c.name}?`, 'Cars, SUVs, trucks, RVs and campers, boats, aircraft, commercial fleets and equipment — plus residential pressure washing.'],
    [`How do I book a detail in ${c.name}?`, `Request a free quote online or call/text ${B.phone}. We confirm your price, day and time, and send a heads-up when we are on the way.`],
    ['Are you licensed and insured?', 'Yes — Spartan Mobile Detailing is licensed and insured.'],
  ];
  add({
    slug: cityUrl(c).slice(1), name: `${c.name}, FL`, active: 'areas',
    title: `Mobile Detailing ${c.name}, FL | Spartan Detailing`,
    description: `Mobile car, truck, RV & boat detailing in ${c.name}, FL. We come to you. Licensed & insured, ${B.rating}★ on Google. Free quote: ${B.phone}.`,
    image: 'spartan-mobile-detailing-service-vans',
    schema: () => [bizSchema(), { '@context': 'https://schema.org', '@type': 'Service', name: `Mobile Detailing in ${c.name}, FL`, serviceType: 'Mobile vehicle detailing', provider: { '@id': bizId }, areaServed: { '@type': 'City', name: `${c.name}, FL` }, url: CFG.siteUrl + cityUrl(c) }, faqSchema(faqs), crumbSchema(bc)],
    main: () => `
<section class="phero pattern city"><div class="hero-media"></div><div class="bigicon">${I.pin}</div>
<div class="wrap">${crumbs(bc)}<span class="eyebrow">${esc(c.county)}</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem;font-size:clamp(2.5rem,6vw,5rem)">Mobile Detailing in <span class="chrome">${esc(c.name)}, FL</span></h1><p class="lead">${esc(c.intro)}</p>
<div class="btn-row" style="margin-top:1.8rem">${btnQuote(`Get a ${esc(c.name)} Quote`)}${btnCall()}</div><div class="hero-badges">${ratingPill()}</div></div></section>

<section class="sec"><div class="wrap split"><div class="prose" data-reveal><span class="eyebrow">Local service</span><h2 class="h-md" style="margin:.8rem 0 1.2rem">Detailing that comes to ${esc(c.name)}</h2><p>${esc(c.local)}</p><p>Every appointment includes the same Spartan standard: a careful hand wash, attention to the details most car washes skip, honest recommendations and a final walkthrough with you. We are licensed and insured, and we confirm everything — price, time and any access needs — before we arrive.</p>
<ul class="checks" style="margin-top:1.5rem"><li>${I.checkCircle}Cars, SUVs &amp; trucks detailed in your driveway</li><li>${I.checkCircle}RVs, fifth wheels &amp; campers on site</li><li>${I.checkCircle}Boats on the trailer, aircraft at the hangar</li><li>${I.checkCircle}Commercial fleet &amp; equipment washing for ${esc(c.name)} businesses</li></ul></div>
<div class="map" data-reveal="clip"><iframe title="Map of ${esc(c.name)}, FL" src="https://maps.google.com/maps?q=${encodeURIComponent(c.name + ', FL')}&z=12&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></section>

${servicesGrid(services, false).replace('<div class="wrap">', `<div class="wrap">${sectionHead('Services in ' + esc(c.name), `Our ${esc(c.name)} <span class="blue">services</span>`)}`)}
${reviewsMarquee(reviews.slice(0, 12), `Trusted by drivers near ${esc(c.name)}`)}
<section class="sec alt"><div class="wrap">${sectionHead('FAQ', `${esc(c.name)} detailing <span class="blue">FAQ</span>`)}${faqBlock(faqs)}</div></section>
<section class="sec tight"><div class="wrap">${sectionHead('Nearby', 'Also serving nearby')}<div class="chips" data-reveal>${c.nearby.map((n) => `<a class="chip" href="${cityUrl(city[n])}">${I.pin}Mobile detailing ${esc(city[n].name)}, FL</a>`).join('')}<a class="chip" href="/service-areas">${I.arrow}All service areas</a></div></div></section>
${ctaBand(`Detailing in <span class="blue">${esc(c.name)}</span>, without the drive`)}`,
  });
}

// HUBS
add({
  slug: 'services', name: 'Services', active: 'services',
  title: 'Detailing Services | Car, RV, Boat & Aircraft Detailing | Spartan Gainesville',
  description: 'All Spartan Mobile Detailing services in Gainesville, FL: car & truck detailing, interior & odor removal, paint correction, ceramic coating, RV, boat & aircraft detailing, commercial fleet & equipment washing and more.',
  image: 'corvette-z06-detail-spartan-van',
  schema: () => [bizSchema(), crumbSchema([['Home', '/'], ['Services', '/services']])],
  main: () => `<section class="phero"><div class="hero-media">${pic('vetteFrontVan', { eager: true, sizes: '100vw' }).replace('<img ', '<img data-parallax="0.1" ')}</div><div class="wrap">${crumbs([['Home', '/'], ['Services', '/services']])}<span class="eyebrow">Services</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem">Mobile detailing <span class="chrome">services</span></h1><p class="lead">Interior, exterior, paint and protection — for cars, trucks, RVs, boats, aircraft and commercial equipment. All performed on-site across Gainesville and North Central Florida.</p><div class="btn-row" style="margin-top:1.8rem">${btnQuote()}${btnCall()}</div></div></section>
${servicesGrid(services, false)}${processSection()}${reviewsMarquee()}${ctaBand()}`,
});
add({
  slug: 'service-areas', name: 'Service Areas', active: 'areas',
  title: 'Service Areas | Mobile Detailing Gainesville, Ocala, Alachua & North Central FL',
  description: 'Spartan Mobile Detailing serves Gainesville, Alachua, Newberry, High Springs, Archer, Micanopy, Hawthorne, Waldo, Melrose, Keystone Heights, Starke, Lake City, Ocala and Williston, FL.',
  image: 'fifth-wheel-rv-tandara',
  schema: () => [bizSchema(), crumbSchema([['Home', '/'], ['Service Areas', '/service-areas']])],
  main: () => `<section class="phero"><div class="hero-media">${pic('rvTandara', { eager: true, sizes: '100vw' }).replace('<img ', '<img data-parallax="0.1" ')}</div><div class="wrap">${crumbs([['Home', '/'], ['Service Areas', '/service-areas']])}<span class="eyebrow">Service areas</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem">Where we <span class="chrome">detail</span></h1><p class="lead">From our base in west Gainesville we cover Alachua County and the surrounding North Central Florida communities. Do not see your town? Ask — we may still be able to come to you.</p><div class="btn-row" style="margin-top:1.8rem">${btnQuote('Check My Area')}${btnCall()}</div></div></section>
<section class="sec"><div class="wrap"><div class="grid g3">${cities.map((c, i) => `<a class="scard" href="${cityUrl(c)}" data-reveal style="--d:${(i % 3) * 0.06}s"><span class="ic">${I.pin}</span><h3>${esc(c.name)}, FL</h3><p>${esc(c.intro)}</p><span class="link-arrow">Detailing in ${esc(c.name)} ${I.arrow}</span></a>`).join('')}</div></div></section>
${areasSection()}${ctaBand()}`,
});
let GALLERY = [];
add({
  slug: 'gallery', name: 'Our Work', active: 'gallery',
  title: 'Our Work | Detailing Gallery — Cars, Trucks, RVs & Boats | Spartan Mobile Detailing',
  description: 'Photos and video of real Spartan Mobile Detailing jobs around Gainesville, FL: classic cars, Corvettes, Mustangs, Teslas, Jeeps, motorcycles, Airstream and Sprinter camper vans, boats and more.',
  image: 'corvette-c3-classic-detail',
  schema: () => [bizSchema(), crumbSchema([['Home', '/'], ['Our Work', '/gallery']])],
  main: () => {
    const all = [['all', 'All'], ['cars', 'Cars & SUVs'], ['trucks', 'Trucks'], ['rv', 'RVs'], ['boats', 'Boats'], ['paint', 'Paint & Gloss'], ['interior', 'Interiors'], ['commercial', 'Commercial']];
    const filters = all.filter(([k]) => k === 'all' || GALLERY.some((g) => img[g].tags.includes(k)));
    return `<section class="phero"><div class="hero-media">${vid('hero', { parallax: '0.1' })}</div><div class="wrap">${crumbs([['Home', '/'], ['Our Work', '/gallery']])}<span class="eyebrow">Gallery</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem">Our <span class="chrome">work</span></h1><p class="lead">Real vehicles, real customers, detailed on-site around Gainesville. Every photo on this site is a Spartan job — tap any one to view it full size.</p></div></section>
<section class="sec"><div class="wrap"><div class="gal-filter" role="toolbar" aria-label="Filter photos">${filters.map(([k, l], i) => `<button data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>
<div class="masonry">${GALLERY.map(gitem).join('')}</div></div></section>
<section class="sec tight alt"><div class="wrap">${sectionHead('By service', 'More work, <span class="blue">by service</span>', 'Each service page shows its own recent jobs.')}<div class="chips" data-reveal>${services.map((s) => `<a class="chip" href="${svcUrl(s)}">${I[s.icon] || I.sparkle}${esc(s.name)}</a>`).join('')}</div></div></section>
${ctaBand()}`;
  },
});
add({
  slug: 'reviews', name: 'Reviews', active: 'reviews',
  title: `Reviews | ${B.rating}★ Google Rating | Spartan Mobile Detailing Gainesville`,
  description: `Read real Google reviews for Spartan Mobile Detailing in Gainesville, FL — ${B.rating} stars from ${B.reviewCount} reviews for car, truck, RV and boat detailing.`,
  image: 'spartan-mobile-detailing-service-vans',
  schema: () => [bizSchema(), crumbSchema([['Home', '/'], ['Reviews', '/reviews']])],
  main: () => `<section class="phero"><div class="hero-media">${pic('vansFront', { eager: true, sizes: '100vw' }).replace('<img ', '<img data-parallax="0.1" ')}</div><div class="wrap">${crumbs([['Home', '/'], ['Reviews', '/reviews']])}<span class="eyebrow">Google reviews</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem"><span class="chrome">${B.rating}★</span> from ${B.reviewCount} reviews</h1><p class="lead">Here is what Gainesville-area customers say about working with Weslie and the Spartan crew — quoted straight from Google.</p><div class="btn-row" style="margin-top:1.8rem"><a class="btn btn-primary" href="${B.googleSearch}" target="_blank" rel="noopener">${I.google}<b>See us on Google</b></a>${btnQuote('Get a Free Quote', '', 'btn btn-ghost')}</div></div></section>
<section class="sec"><div class="wrap"><div class="rgrid">${reviews.map((r) => `<div data-reveal>${rcard(r)}</div>`).join('')}</div></div></section>
${ctaBand('Join our <span class="blue">happy</span> customers')}`,
});
add({
  slug: 'about', name: 'About', active: 'about',
  title: 'About Spartan Mobile Detailing | Owner-Operated Detailer in Gainesville, FL',
  description: 'Meet Spartan Mobile Detailing — an owner-operated, licensed and insured mobile detailing company in Gainesville, FL serving cars, trucks, RVs, boats, aircraft and commercial equipment.',
  image: 'spartan-fleet-vans',
  schema: () => [bizSchema(), crumbSchema([['Home', '/'], ['About', '/about']])],
  main: () => `<section class="phero"><div class="hero-media">${pic('vans', { eager: true, sizes: '100vw' }).replace('<img ', '<img data-parallax="0.1" ')}</div><div class="wrap">${crumbs([['Home', '/'], ['About', '/about']])}<span class="eyebrow">About us</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem">The <span class="chrome">Spartan</span> standard</h1><p class="lead">Owner-operated. Licensed &amp; insured. Fully mobile. Built on doing the job right — and coming back if it is not.</p></div></section>
<section class="sec"><div class="wrap split"><div class="prose" data-reveal><span class="eyebrow">Our story</span><h2 class="h-md" style="margin:.8rem 0 1.2rem">Detailing with discipline</h2>
<p>Spartan Mobile Detailing is led by owner Weslie and based in west Gainesville. What started with cars and trucks grew into RVs, boats, aircraft and commercial equipment — because customers kept asking us to take care of everything they own.</p>
<p>The name says it: discipline, preparation and pride in the work. Our vans are fully stocked so the job gets done at your home, storage lot, RV resort or hangar — no drop-offs, no waiting rooms.</p>
<p>Read our reviews and you will see the same themes: on time, a heads-up before arrival, great communication, honest advice about your paint, and a willingness to come back the next day if something is not perfect.</p></div>
<div class="media tall" data-reveal="clip">${pic('escaladeVan', { sizes: '(max-width:900px) 100vw, 45vw' })}</div></div></section>
<section class="sec alt"><div class="wrap"><div class="grid g3">${[[I.badge, 'Licensed & insured', 'Fully licensed and insured to work at homes, businesses, RV resorts and airports.'], [I.van, 'We come to you', 'Equipped vans bring professional tools and products right to your vehicle.'], [I.msg, 'Clear communication', 'Quotes up front, confirmed appointments and a heads-up when we are on the way.']].map(([ic, t, d], i) => `<div class="scard" data-reveal style="--d:${i * 0.06}s"><span class="ic">${ic}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
${processSection()}${reviewsMarquee()}${ctaBand()}`,
});
add({
  slug: 'free-quote', name: 'Free Quote', active: 'quote', noauto: true,
  title: 'Free Detailing Quote | Spartan Mobile Detailing Gainesville, FL',
  description: `Get a free mobile detailing quote in about 60 seconds — cars, trucks, RVs, boats, aircraft and commercial equipment in Gainesville & North Central Florida. Or call/text ${B.phone}.`,
  image: 'spartan-detailing-van-services-gainesville',
  schema: () => [bizSchema(), crumbSchema([['Home', '/'], ['Free Quote', '/free-quote']])],
  main: () => `<section class="sec" style="padding-top:calc(var(--hdr) + 3rem)"><div class="wrap split" style="align-items:start"><div>${crumbs([['Home', '/'], ['Free Quote', '/free-quote']])}<span class="eyebrow">Free quote</span><h1 class="h-xl" style="margin:.9rem 0 1.2rem;font-size:clamp(2.6rem,6vw,5rem)">Get your <span class="chrome">price</span></h1><p class="lead">Answer a few quick questions and we will reply with an exact quote — usually the same day. Prefer to talk? Call or text anytime.</p>
<ul class="checks" style="margin:1.8rem 0"><li>${I.phone}<a href="${B.phoneHref}">${B.phone}</a></li><li>${I.mail}<a href="mailto:${B.email}">${B.email}</a></li><li>${I.pin}${B.street}, ${B.city}, ${B.region} ${B.zip} — mobile service area</li></ul>
<div class="hero-badges">${ratingPill()}</div><div class="map" style="margin-top:2rem;min-height:300px"><iframe title="Spartan Mobile Detailing location" src="${B.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div>
<div data-reveal="right">${quoteForm({ inline: true, source: 'Free quote page' })}</div></div></section>${reviewsMarquee(reviews.slice(0, 10))}`,
});

// Search-result lengths: titles ≤ 60 characters, descriptions ≤ 160 (Google truncates beyond that).
const SEO_OVERRIDE = {
 "": [
  "Mobile Detailing Gainesville FL | Spartan Mobile Detailing",
  "Licensed & insured mobile detailing in Gainesville, FL for cars, trucks, RVs, boats & commercial fleets. We come to you. 4.7★ on Google. Free quote."
 ],
 "services": [
  "Detailing Services Gainesville FL | Spartan Detailing",
  "Every Spartan service: car, truck, RV, boat & aircraft detailing, paint correction, ceramic coating and commercial fleet washing in Gainesville, FL."
 ],
 "service-areas": [
  "Service Areas | Mobile Detailing North Central Florida",
  "Mobile detailing in Gainesville, Alachua, Newberry, High Springs, Ocala, Lake City, Starke, Williston and more across North Central Florida."
 ],
 "gallery": [
  "Our Work | Detailing Photos Gainesville FL | Spartan",
  "Photos and video of real Spartan Mobile Detailing jobs around Gainesville, FL: cars, trucks, classics, motorcycles, RVs, camper vans and boats."
 ],
 "reviews": [
  "Reviews | 4.7★ on Google | Spartan Mobile Detailing",
  null
 ],
 "about": [
  "About Spartan Mobile Detailing | Gainesville, FL",
  "Spartan Mobile Detailing is an owner-operated, licensed and insured mobile detailer in Gainesville, FL for cars, RVs, boats, aircraft and fleets."
 ],
 "free-quote": [
  "Free Detailing Quote | Spartan Mobile Detailing",
  "Get a free mobile detailing quote in about 60 seconds for cars, trucks, RVs, boats, aircraft and fleets in Gainesville, FL. Or call (352) 870-9282."
 ]
};
for (const p of pages) {
  const o = SEO_OVERRIDE[p.slug]; if (o) { p.title = o[0]; if (o[1]) p.description = o[1]; }
  if (p.title.length > 60 || p.description.length > 160) console.warn(`SEO length: /${p.slug} title ${p.title.length}, description ${p.description.length}`);
}

// ---------- media check: every photo/clip used once; gallery gets everything else ----------
{
  USE = new Map();
  for (const p of pages) if (p.slug !== 'gallery') { PAGE = p.slug; p.main(); }
  GALLERY = Object.keys(img).filter((k) => !USE.has(k));
  PAGE = 'gallery'; pages.find((p) => p.slug === 'gallery').main();
  const unusedVideo = Object.keys(video).filter((k) => !USE.has(`video:${k}`));
  if (unusedVideo.length) console.warn('Unused videos:', unusedVideo.join(', '));
  console.log(`Media check passed: ${USE.size} unique photos/clips, no duplicates (${GALLERY.length} in the gallery).`);
  USE = null; FORM_N = 0;
}

// ---------- render ----------
function headTags(p) {
  const url = CFG.siteUrl + (p.slug ? `/${p.slug}` : '/');
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${url}">
<meta name="theme-color" content="#06080b"><meta name="robots" content="index,follow">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(B.name)}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${CFG.cdn}/img/${p.image}.webp"><meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="US-FL"><meta name="geo.placename" content="Gainesville">
<link rel="icon" type="image/png" href="${A}/logo/favicon-64.png">`;
}
function renderSite(p) {
  return `<!DOCTYPE html><html lang="en"><head>${headTags(p)}
${FONTS}<style>html{scroll-behavior:smooth;background:#06080b}body{margin:0}${CSS}</style>
${ld(p.schema())}</head><body>
${shell({ active: p.active, main: p.main(), noauto: p.noauto, introOn: p.introOn !== false })}
<script>${JS}</script></body></html>`;
}
function renderGhl(p) {
  return `<!-- ${B.name} — ${p.name} page. Paste into a GHL Custom Code element (full-width section, no padding). -->
${FONTS}<style>html{scroll-behavior:smooth}body{background:#06080b}${CSS}</style>
${ld(p.schema())}
${shell({ active: p.active, main: p.main(), noauto: p.noauto, introOn: p.introOn !== false })}
<script>${JS}</script>`;
}

function rmrf(d) { fs.rmSync(d, { recursive: true, force: true }); }
function copyDir(src, dst) { fs.mkdirSync(dst, { recursive: true }); for (const f of fs.readdirSync(src)) { const s = path.join(src, f), d = path.join(dst, f); fs.statSync(s).isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d); } }

// Output: ghl/ (paste-ready blocks) and site/ (full HTML pages), both loading assets from the CDN.
// LOCAL=1 → dist/site with assets copied, for offline preview.
const LOCAL = !!process.env.LOCAL;
const SITE = LOCAL ? path.join(ROOT, 'dist/site') : path.join(ROOT, 'site');
const GHL = path.join(ROOT, 'ghl');
rmrf(SITE); rmrf(GHL);
A = LOCAL ? '/assets' : CFG.cdn;
for (const p of pages) {
  const dir = path.join(SITE, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderSite(p));
}
if (LOCAL) copyDir(path.join(ROOT, 'assets'), path.join(SITE, 'assets'));
fs.writeFileSync(path.join(SITE, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${CFG.siteUrl}/sitemap.xml\n`);
fs.writeFileSync(path.join(SITE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${CFG.siteUrl}/${p.slug}</loc><changefreq>monthly</changefreq><priority>${p.slug === '' ? '1.0' : p.slug.startsWith('mobile-detailing-') ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);

// GHL blocks
A = CFG.cdn;
fs.mkdirSync(GHL, { recursive: true });
const rows = [];
pages.forEach((p, i) => {
  const file = `${String(i + 1).padStart(2, '0')}-${p.slug || 'home'}.html`;
  fs.writeFileSync(path.join(GHL, file), renderGhl(p));
  rows.push(`| ${i + 1} | ${p.name} | \`/${p.slug}\` | \`${file}\` | ${p.title} | ${p.description} |`);
});
fs.writeFileSync(path.join(GHL, 'SEO-SETTINGS.md'), `# GHL page list & SEO settings\n\nCreate one page per row in GHL (Sites → Websites), set the **path** exactly as shown (links between pages depend on it), paste the code file into a full-width Custom Code element, then copy the title and description into the page's **SEO Meta Data** settings.\n\nEach page's social share image is set in its own HTML (og:image).\n\n| # | Page | Path | Code file | SEO title | Meta description |\n|---|---|---|---|---|---|\n${rows.join('\n')}\n`);

// SEO copy sheet: every GHL SEO field per page, in the order of GHL's "SEO & AI search optimization" panel.
function keywordsFor(p) {
  const base = ['Spartan Mobile Detailing', 'mobile detailing Gainesville FL'];
  if (p.slug === '') return [...base, 'car detailing Gainesville', 'RV detailing Gainesville', 'boat detailing Gainesville', 'commercial fleet washing Gainesville', 'ceramic coating Gainesville', 'mobile detailing near me'];
  if (svc[p.slug]) { const n = svc[p.slug].name.split(' & ')[0].replace(/^Mobile /, ''); return [`${n} Gainesville FL`, `mobile ${n.toLowerCase()} Gainesville`, `${n.toLowerCase()} near me`, `${n.toLowerCase()} Ocala`, `${n.toLowerCase()} Alachua County`, ...base]; }
  const c = cities.find((x) => cityUrl(x).slice(1) === p.slug);
  if (c) return [`mobile detailing ${c.name} FL`, `car detailing ${c.name} FL`, `RV detailing ${c.name}`, `boat detailing ${c.name}`, `auto detailing ${c.county}`, 'Spartan Mobile Detailing'];
  const hub = { services: ['detailing services Gainesville FL', 'auto detailing services', 'RV and boat detailing'], 'service-areas': ['mobile detailing North Central Florida', 'mobile detailing Alachua County', 'mobile detailing Ocala'], gallery: ['detailing before and after Gainesville', 'car detailing photos', 'RV detailing photos'], reviews: ['Spartan Mobile Detailing reviews', 'best mobile detailing Gainesville', 'detailing reviews Gainesville FL'], about: ['about Spartan Mobile Detailing', 'owner operated detailer Gainesville', 'licensed insured mobile detailing'], 'free-quote': ['detailing quote Gainesville', 'free detailing estimate', 'mobile detailing price Gainesville'] };
  return [...(hub[p.slug] || []), ...base];
}
{
  const ce = (x) => esc(x);
  const field = (label, val, note = '') => `<div class="f"><div class="l">${label}${note ? `<small>${note}</small>` : ''}</div><div class="v"><code>${ce(val)}</code><button type="button">Copy</button></div></div>`;
  const cards = pages.map((p, i) => {
    const url = CFG.siteUrl + (p.slug ? `/${p.slug}` : '/');
    const file = `${String(i + 1).padStart(2, '0')}-${p.slug || 'home'}.html`;
    return `<section class="card" id="p${i + 1}" data-name="${ce((p.name + ' ' + p.slug).toLowerCase())}"><header><span class="n">${i + 1}</span><div><h2>${ce(p.name)}</h2><p>Path <b>${p.slug ? ce(p.slug) : '(set as the site home page)'}</b> · code file <b>${file}</b></p></div><label class="done"><input type="checkbox"> SEO saved &amp; published</label></header>
${field('Page path', p.slug || 'home', p.slug ? 'Page settings → path / slug' : 'any path; then set this page as the home page')}
${field('Content → Title', p.title, `${p.title.length} characters`)}
${field('Content → Description', p.description, `${p.description.length} characters`)}
${field('Keywords', keywordsFor(p).join(', '))}
${field('Author', B.name)}
${field('Images → Social image URL', `${CFG.cdn}/img/${p.image}.webp`)}
${field('Links & tags → Canonical URL', url)}
${field('Language', 'English (en)')}
<div class="f"><div class="l">Schema markup</div><div class="v note">Leave empty. The schema is already inside this page's code; adding it again here would duplicate it.</div></div></section>`;
  }).join('\n');
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Spartan — GHL SEO copy sheet</title><style>
body{margin:0;background:#0b0f14;color:#e9eef3;font:15px/1.5 -apple-system,Segoe UI,Inter,sans-serif}
.top{position:sticky;top:0;z-index:2;background:#06080b;border-bottom:1px solid #223;padding:14px 24px;display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.top h1{font-size:18px;margin:0;margin-right:auto}.top input{background:#10161d;border:1px solid #2a3542;color:#fff;border-radius:8px;padding:8px 12px;width:260px}
.top .prog{color:#1fa9e9;font-weight:600}
main{max-width:1000px;margin:0 auto;padding:24px}.intro{color:#98a4b1;margin:0 0 20px}
.card{background:#10161d;border:1px solid #1d2731;border-radius:14px;padding:18px 20px;margin:0 0 18px}.card.ok{border-color:#1fa9e9;opacity:.6}
header{display:flex;gap:14px;align-items:center;margin-bottom:10px}header h2{margin:0;font-size:19px}header p{margin:2px 0 0;color:#98a4b1;font-size:13px}
.n{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#1fa9e9;color:#001018;font-weight:700;flex:0 0 auto}
.done{margin-left:auto;font-size:13px;color:#98a4b1;white-space:nowrap;cursor:pointer}
.f{display:grid;grid-template-columns:230px 1fr;gap:12px;padding:9px 0;border-top:1px solid #1a222b}.l{font-weight:600;font-size:13px}.l small{display:block;font-weight:400;color:#6b7785}
.v{display:flex;gap:10px;align-items:flex-start}.v code{flex:1;font:13px/1.45 ui-monospace,Menlo,monospace;background:#0a0e13;border:1px solid #1d2731;border-radius:8px;padding:8px 10px;white-space:pre-wrap;word-break:break-word}
.v button{background:#1fa9e9;color:#001018;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer}.v button.c{background:#2ecc71}.note{color:#98a4b1;font-size:13px}
@media(max-width:700px){.f{grid-template-columns:1fr}}
</style></head><body><div class="top"><h1>Spartan Mobile Detailing — GHL SEO copy sheet</h1><span class="prog"></span><input type="search" placeholder="Find a page…"></div>
<main><p class="intro">For each page in GHL: open the page → <b>SEO &amp; AI search optimization</b> → paste each field below with its Copy button → save → <b>Publish</b>. Tick the box when done; ticks are remembered in this browser.</p>
${cards}</main><script>
document.addEventListener('click',function(e){var b=e.target.closest('.v button');if(!b)return;var t=b.previousElementSibling.textContent;
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(function(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();})
.finally(function(){b.textContent='Copied';b.classList.add('c');setTimeout(function(){b.textContent='Copy';b.classList.remove('c');},1200);});});
var boxes=[].slice.call(document.querySelectorAll('.done input')),K='smd_seo_done',saved={};try{saved=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
function prog(){var n=boxes.filter(function(x){return x.checked}).length;document.querySelector('.prog').textContent=n+' / '+boxes.length+' pages done';}
boxes.forEach(function(x){var c=x.closest('.card');x.checked=!!saved[c.id];c.classList.toggle('ok',x.checked);x.addEventListener('change',function(){saved[c.id]=x.checked;c.classList.toggle('ok',x.checked);try{localStorage.setItem(K,JSON.stringify(saved))}catch(e){}prog();});});prog();
document.querySelector('.top input').addEventListener('input',function(e){var q=e.target.value.toLowerCase();document.querySelectorAll('.card').forEach(function(c){c.style.display=!q||c.dataset.name.indexOf(q)>=0?'':'none';});});
</script></body></html>`;
  fs.writeFileSync(path.join(GHL, 'SEO-COPY-SHEET.html'), html);
}

// Single-file preview of the whole site (download + open in any browser; every page and link works).
{
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="${A}/logo/favicon-64.png">${FONTS}<style>html{scroll-behavior:smooth;background:#06080b}body{margin:0}${CSS}</style>`;
  const data = Object.fromEntries(pages.map((p) => [p.slug, { t: p.title, b: shell({ active: p.active, main: p.main(), noauto: p.noauto, introOn: p.introOn !== false }) }]));
  const safe = (x) => JSON.stringify(x).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--');
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(B.name)} — full site preview</title>
<style>html,body{margin:0;height:100%;background:#06080b}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style></head><body>
<iframe id="v" title="${esc(B.name)} site preview"></iframe>
<script>
var PAGES=${safe(data)},HEAD=${safe(head)},JS=${safe(JS)},v=document.getElementById('v');
function slugOf(h){return (h||'').replace(/^#?\\/?/,'').replace(/\\/$/,'');}
function render(){var s=slugOf(location.hash);if(!PAGES[s])s='';var p=PAGES[s];document.title=p.t;
 v.srcdoc='<!DOCTYPE html><html lang="en"><head>'+HEAD+'<title>'+p.t+'</title></head><body>'+p.b+'<scr'+'ipt>'+JS+'</scr'+'ipt></body></html>';}
v.addEventListener('load',function(){var d=v.contentDocument;if(!d)return;
 d.addEventListener('click',function(e){if(e.defaultPrevented)return;var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
  if(h.charAt(0)==='/'){e.preventDefault();var s=slugOf(h);if(slugOf(location.hash)===s)render();else location.hash='/'+s;}
  else if(/^https?:/.test(h)){e.preventDefault();window.open(h,'_blank','noopener');}});});
window.addEventListener('hashchange',render);render();
</script></body></html>`;
  fs.mkdirSync(path.join(ROOT, 'preview'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'preview', 'spartan-full-site.html'), html);
}
console.log(`Built ${pages.length} pages → ${path.relative(ROOT, SITE)}/ and ghl/`);
