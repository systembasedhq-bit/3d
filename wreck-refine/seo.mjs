// SEO for every page: what goes in GHL's "SEO & AI search optimization" panel.
// build.mjs writes these into each page's <head>; ghl.mjs copies them into ghl/SEO.md for pasting into GHL.
// Only facts the business states itself: no reviews, prices, hours or street address.
import { biz, categories, faq } from './data.mjs'

export const SITE = 'https://wreckandrefinelandscaping.com'
export const LOC = 'Rochester, NY'

// file -> SEO. og = photo slug used for the 1200x630 share image (tools/og.py makes media/og-<file>.jpg)
export const seo = {
  'index.html': {
    title: 'Landscaping in Rochester, NY | Wreck & Refine Landscape',
    desc: 'Owner-operated landscaping in Rochester, Webster, Penfield, Fairport and Pittsford, NY: cleanups, mulch, tree work, excavating, junk removal, patios and plowing.',
    kw: ['landscaping Rochester NY', 'landscaper Rochester NY', 'landscaping company Monroe County', 'yard cleanup Rochester NY', 'mulch installation Rochester NY', 'tree removal Rochester NY', 'paver patio Rochester NY', 'retaining walls Rochester NY', 'snow plowing Rochester NY', 'power washing Rochester NY', 'landscaping Webster NY', 'landscaping Penfield NY', 'landscaping Fairport NY', 'landscaping Pittsford NY', 'landscaping Greece NY', 'landscaping Irondequoit NY', 'landscape rebuild Rochester NY', 'landscaper near me'],
    og: 'bed-after', ogAlt: 'Wreck & Refine Landscape logo, slogan and phone number (585) 727-5050 over a finished front bed in Rochester, NY',
    loc: 'Landscaping · Rochester, NY',
  },
  'services.html': {
    title: 'Landscaping Services in Rochester, NY | Wreck & Refine',
    desc: 'Landscaping across Rochester and Monroe County: cleanups, mulch, tree work, excavating, drainage, demo and junk removal, patios, walls, driveways and snow.',
    kw: ['landscaping services Rochester NY', 'hardscaping Rochester NY', 'lawn and landscape services Monroe County', 'property maintenance Rochester NY', 'landscape contractor Rochester NY'],
    og: 'bed-after', ogAlt: 'Front bed rebuilt in black mulch with boulders',
  },
  'landscaping-cleanups.html': {
    title: 'Yard Cleanups & Mulch in Rochester, NY | Wreck & Refine',
    desc: 'Yard cleanups, mulch, edging, weeding, planting, shrub trimming and brush clearing in Rochester, Webster, Penfield, Fairport and Pittsford, NY.',
    kw: ['yard cleanup Rochester NY', 'spring cleanup Rochester NY', 'fall cleanup Rochester NY', 'mulch installation Rochester NY', 'bed edging Rochester NY', 'shrub trimming Rochester NY', 'brush clearing Rochester NY', 'landscaping Monroe County', 'yard cleanup Webster NY', 'mulch Penfield NY', 'fall cleanup Fairport NY', 'landscape cleanup Pittsford NY'],
  },
  'tree-work.html': {
    title: 'Tree Removal & Trimming in Rochester, NY | Wreck & Refine',
    desc: 'Tree removal, trimming, storm cleanup and stump grinding in Rochester, Webster, Irondequoit, Penfield and Greece, NY. Debris hauled off. (585) 727-5050.',
    kw: ['tree removal Rochester NY', 'tree trimming Rochester NY', 'tree service Rochester NY', 'stump grinding Rochester NY', 'storm damage cleanup Rochester NY', 'limb removal Monroe County', 'tree removal Webster NY', 'tree service Irondequoit NY', 'stump grinding Penfield NY', 'tree trimming Greece NY'],
  },
  'excavating-drainage-grading.html': {
    title: 'Excavating, Drainage & Grading in Rochester, NY',
    desc: 'Excavating, grading, french drains, catch basins, topsoil and new lawns in Rochester, Webster, Penfield, Henrietta and Pittsford, NY. (585) 727-5050.',
    kw: ['excavating Rochester NY', 'excavation contractor Rochester NY', 'yard grading Rochester NY', 'french drain installation Rochester NY', 'yard drainage Rochester NY', 'catch basin installation Monroe County', 'sod installation Rochester NY', 'hydroseeding Rochester NY', 'topsoil Rochester NY', 'excavating Webster NY', 'yard grading Webster NY', 'french drain Penfield NY', 'drainage contractor Monroe County', 'skid steer work Rochester NY'],
  },
  'demolition-debris-junk-removal.html': {
    title: 'Demolition, Debris & Junk Removal in Rochester, NY',
    desc: 'Shed, deck and fence demolition, debris and junk removal, lot clearing and landscape tear-outs in Rochester, Webster, Penfield and Greece, NY. Hauled away.',
    kw: ['junk removal Rochester NY', 'debris removal Rochester NY', 'shed demolition Rochester NY', 'deck removal Rochester NY', 'fence removal Rochester NY', 'yard debris removal Monroe County', 'storm debris cleanup Rochester NY', 'land clearing Rochester NY', 'lot clearing Monroe County', 'junk removal Webster NY', 'junk removal Penfield NY', 'debris removal Greece NY', 'landscape tear out Rochester NY'],
  },
  'patios-pavers-retaining-walls.html': {
    title: 'Paver Patios & Retaining Walls in Rochester, NY',
    desc: 'Paver patios, walkways, flagstone steps and retaining walls in Rochester, Webster, Fairport, Pittsford and Brighton, NY. Full landscape rebuilds.',
    kw: ['paver patio Rochester NY', 'retaining wall contractor Rochester NY', 'paver walkway Rochester NY', 'flagstone steps Rochester NY', 'hardscaping Rochester NY', 'polymeric sand Monroe County', 'paver patio Webster NY', 'retaining wall Fairport NY', 'paver walkway Pittsford NY', 'landscape rebuild Webster NY', 'hardscaping Brighton NY'],
  },
  'concrete-stone-driveways.html': {
    title: 'Concrete Driveways in Rochester, NY | Wreck & Refine',
    desc: 'Concrete driveways, sidewalks, slabs, gravel drives and stone pads in Rochester, Webster, Penfield, Greece and Henrietta, NY. (585) 727-5050.',
    kw: ['concrete driveway Rochester NY', 'concrete contractor Rochester NY', 'gravel driveway Rochester NY', 'concrete sidewalk Rochester NY', 'concrete slab Monroe County', 'stone driveway Rochester NY', 'concrete driveway Webster NY', 'driveway contractor Penfield NY', 'gravel driveway Greece NY'],
  },
  'property-maintenance.html': {
    title: 'Power Washing & Gutter Cleaning in Rochester, NY',
    desc: 'Power washing for siding, decks, walks, patios and fences, plus gutter cleanouts, in Rochester, Webster, Penfield, Fairport and Greece, NY.',
    kw: ['power washing Rochester NY', 'pressure washing Rochester NY', 'gutter cleaning Rochester NY', 'deck washing Rochester NY', 'paver cleaning Rochester NY', 'house washing Monroe County', 'power washing Webster NY', 'pressure washing Penfield NY', 'gutter cleaning Fairport NY'],
  },
  'snow-plowing.html': {
    title: 'Snow Plowing in Rochester, NY | Wreck & Refine',
    desc: 'Residential and commercial snow plowing in Rochester, Webster, Penfield, Irondequoit and Greece, NY. Seasonal or per trip. Call (585) 727-5050.',
    kw: ['snow plowing Rochester NY', 'snow removal Rochester NY', 'commercial snow plowing Rochester NY', 'residential snow plowing Monroe County', 'driveway plowing Rochester NY', 'seasonal snow plowing contract Rochester', 'snow plowing Webster NY', 'snow removal Penfield NY', 'snow plowing Irondequoit NY', 'snow plowing Greece NY'],
  },
  'projects.html': {
    title: 'Landscaping Before & After Photos | Rochester, NY',
    desc: 'Before and after photos from Wreck & Refine jobs around Rochester and Monroe County: landscape rebuilds, cleanups, mulch, tree work, lawns and walls.',
    kw: ['landscaping before and after Rochester NY', 'landscaping projects Rochester NY', 'paver walkway photos', 'yard cleanup before and after', 'Wreck & Refine projects', 'landscape rebuild before and after', 'Webster NY landscaping projects'],
    og: 'walk-finished', ogAlt: 'Finished paver walkway at a Rochester, NY home',
  },
  'estimate.html': {
    title: 'Get a Landscaping Estimate in Rochester, NY | Wreck & Refine',
    desc: 'Free landscaping estimate in Rochester, Webster, Penfield, Fairport, Pittsford and across Monroe County. Tree work, patios, driveways and plowing too.',
    kw: ['landscaping estimate Rochester NY', 'landscaping quote Rochester NY', 'hardscape estimate Monroe County', 'snow plowing quote Rochester NY'],
    og: 'concrete-drive', ogAlt: 'New concrete driveway poured by Wreck & Refine',
  },
  'contact.html': {
    title: 'Contact Wreck & Refine Landscape | Rochester, NY Landscaper',
    desc: 'Call, text or email Wreck & Refine, (585) 727-5050. Owner-operated landscaping for Rochester, Webster, Penfield, Fairport, Pittsford and Monroe County.',
    kw: ['Wreck & Refine Landscape', 'Wreck and Refine Landscaping', 'landscaper near me Rochester NY', 'contact landscaper Rochester NY', 'landscaper Webster NY', 'landscaping company Penfield NY', 'landscaper Fairport NY'],
    og: 'bucket-sunset', ogAlt: 'Wreck & Refine bucket truck at sundown',
  },
}
for (const c of categories) Object.assign(seo[c.slug + '.html'], { og: c.photo, ogAlt: c.photoAlt, loc: `${LOC} · Monroe County` })

export const pathOf = (file) => (file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, ''))
export const urlOf = (file) => SITE + pathOf(file)
const ID = SITE + '/#business'
const areaServed = [
  ...biz.towns.map((name) => ({ '@type': 'City', name: `${name}, NY`, containedInPlace: { '@type': 'AdministrativeArea', name: 'Monroe County, NY' } })),
  { '@type': 'AdministrativeArea', name: 'Monroe County, NY' },
]
const bizRef = (logo) => ({
  '@type': 'HomeAndConstructionBusiness',
  '@id': ID,
  name: biz.legal,
  url: SITE + '/',
  telephone: '+1-585-727-5050',
  logo,
  address: { '@type': 'PostalAddress', addressLocality: 'Rochester', addressRegion: 'NY', addressCountry: 'US' },
  areaServed,
})
const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', 'index.html'], ...items].map(([name, f], i) => ({ '@type': 'ListItem', position: i + 1, name, item: urlOf(f) })),
})

// JSON-LD for a page. img(f) returns an absolute URL for a media file (preview: relative, GHL: jsDelivr).
export function schema(file, img) {
  const s = seo[file], logo = img('media/emblem.webp'), image = img(`media/og-${file.replace('.html', '')}.jpg`)
  const graph = []
  if (file === 'index.html') {
    graph.push({ '@type': 'WebSite', '@id': SITE + '/#website', name: 'Wreck & Refine Landscape', alternateName: 'Wreck and Refine Landscaping', url: SITE + '/' })
    graph.push({
      ...bizRef(logo),
      alternateName: ['Wreck & Refine', 'Wreck and Refine Landscaping'],
      slogan: 'Wreck the mess. Refine the rest.',
      description: s.desc,
      image,
      knowsAbout: categories.flatMap((c) => c.services.map((x) => x[1])),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Landscaping, hardscape and snow plowing services',
        itemListElement: categories.map((c) => ({
          '@type': 'OfferCatalog',
          name: c.name,
          url: urlOf(c.slug + '.html'),
          itemListElement: c.services.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x[1] } })),
        })),
      },
    })
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    })
  } else {
    const c = categories.find((x) => x.slug + '.html' === file)
    if (c) {
      graph.push({
        '@type': 'Service',
        name: c.name,
        serviceType: c.services.map((x) => x[1]),
        description: c.intro,
        url: urlOf(file),
        image,
        provider: bizRef(logo),
        areaServed,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: c.name, itemListElement: c.services.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x[1], description: x[2] } })) },
      })
      graph.push(crumbs(['Services', 'services.html'], [c.name, file]))
    } else {
      const name = { 'services.html': 'Services', 'projects.html': 'Projects & Gallery', 'estimate.html': 'Request an estimate', 'contact.html': 'Contact' }[file]
      const type = { 'projects.html': 'CollectionPage', 'contact.html': 'ContactPage' }[file] || 'WebPage'
      graph.push({ '@type': type, name: s.title, description: s.desc, url: urlOf(file), about: bizRef(logo) })
      graph.push(crumbs([name, file]))
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
