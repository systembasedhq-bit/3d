// Single source of truth for the site: business facts, services, projects.
// Edit here, then run `node wreck-refine/build.mjs` to regenerate every page.

export const biz = {
  name: 'Wreck & Refine',
  legal: 'Wreck & Refine Landscape LLC',
  phone: '(585) 727-5050',
  tel: '+15857275050',
  city: 'Rochester, NY',
  area: 'Rochester and Monroe County',
  season: 'Winter 2026–27',
}

export const categories = [
  {
    slug: 'landscaping-cleanups',
    name: 'Landscaping & Cleanups',
    short: 'Cleanups, mulch, edging, planting and brush.',
    intro:
      'The yard you keep putting off. We clear it out, cut clean edges, lay fresh mulch and leave the beds looking finished, with every bag of debris hauled away.',
    photo: 'mulchbed',
    photoAlt: 'Fresh black mulch bed with stepping pavers along a white fence and hydrangeas',
    project: 'wall',
    services: [
      ['spring-fall-cleanups', 'Spring and fall cleanups', 'Leaves, sticks and winter debris cleared from beds and lawn, perennials cut back and everything hauled off the property.'],
      ['mulch', 'Mulch', 'Beds weeded and edged first, then fresh mulch laid at an even depth so it looks right and holds moisture.'],
      ['bed-edging', 'Bed edging', 'A crisp cut line between lawn and bed so mulch stays put and the whole yard reads clean from the street.'],
      ['weeding', 'Weeding', 'Beds pulled clean, roots included, before anything new goes down.'],
      ['planting', 'Planting', 'Shrubs, perennials and flowers placed and planted where they will actually do well.'],
      ['shrub-trimming', 'Shrub trimming', 'Overgrown shrubs and hedges shaped back to size and off the house, walks and windows.'],
      ['brush-clearing', 'Brush clearing', 'Vines, saplings and overgrowth cut out and hauled away to take back a corner of the property.'],
    ],
  },
  {
    slug: 'tree-work',
    name: 'Tree Work',
    short: 'Trimming, removals, storm cleanup and haul-off.',
    intro:
      'Limbs over the roof, trees that need to come down, a yard full of storm debris. We cut it back, take it down and haul every piece of it away.',
    photo: 'trees',
    photoAlt: 'Dense green tree canopy along a property line',
    project: null,
    services: [
      ['tree-trimming', 'Tree trimming and pruning', 'Limbs cut back off the house, roof, driveway and wires, and trees shaped so they grow in healthy.'],
      ['tree-removal', 'Tree removal', 'Dead, damaged or unwanted trees taken down in sections and cleaned up.'],
      ['storm-cleanup', 'Storm damage cleanup', 'Downed limbs and trees cleared after a storm so the property is usable again.'],
      ['limb-haul-off', 'Limb and brush haul-off', 'Piles of limbs, brush and yard waste loaded up and hauled away.'],
    ],
  },
  {
    slug: 'lawns-grading-drainage',
    name: 'Lawns, Grading & Drainage',
    short: 'Sod, seed, topsoil, grading and drains.',
    intro:
      'Bare patches, soggy corners and water heading for the foundation. We fix the ground first, then put a lawn on it that lasts.',
    photo: 'lawn',
    photoAlt: 'Back lawn with fall trees and a shed',
    project: 'wall',
    services: [
      ['sod', 'Sod', 'Ground cleared, graded and rolled, then sod laid tight for a finished lawn on day one.'],
      ['hydroseeding', 'Hydroseeding', 'Seed, mulch and fertilizer sprayed on together in one pass. Good value for larger areas.'],
      ['seed-and-straw', 'Seed and straw', 'The straightforward way to fill bare and thin spots: soil prepped, seeded and covered with straw.'],
      ['topsoil', 'Topsoil', 'Topsoil brought in to fill low spots and build a proper base for new lawn or beds.'],
      ['grading', 'Grading', 'The ground reshaped so water runs away from the house instead of toward it.'],
      ['french-drains', 'French drains', 'A gravel trench with perforated pipe that collects water from wet spots and carries it away.'],
      ['catch-basins', 'Catch basins', 'Drain boxes set at low points to catch surface water and send it underground.'],
    ],
  },
  {
    slug: 'patios-pavers-retaining-walls',
    name: 'Patios, Pavers & Retaining Walls',
    short: 'Paver patios, walkways, steps and walls.',
    intro:
      'Hardscape done in the right order: dig out, build and compact the base, then lay it straight. A patio or wall is only as good as what is under it.',
    photo: 'path-after',
    photoAlt: 'Stone walkway with square stepping pavers between a house and a wood fence',
    project: 'sideyard',
    services: [
      ['paver-patios-walkways', 'Paver patios and walkways', 'Excavated, base built and compacted, pavers laid to line and locked in with edging.'],
      ['flagstone-steps', 'Flagstone steps', 'Natural stone steps set solid so a slope is easy and safe to walk.'],
      ['retaining-walls', 'Retaining walls', 'Block or stone walls that hold back soil and turn a slope into usable flat ground.'],
      ['polymeric-sand', 'Polymeric sand', 'Joint sand that hardens in place to lock pavers and keep weeds out. Also used to refresh an older patio.'],
    ],
  },
  {
    slug: 'concrete-stone-driveways',
    name: 'Concrete & Stone Driveways',
    short: 'Concrete drives, walks, slabs, gravel and stone pads.',
    intro:
      'Driveways, walks and pads built on a base that is compacted properly, so they stay flat and drain the way they should.',
    photo: null,
    figure: 'section',
    project: 'fence',
    services: [
      ['concrete-driveways', 'Concrete driveways', 'Formed, poured and finished on a compacted stone base.'],
      ['sidewalks-slabs', 'Sidewalks and slabs', 'Front walks, side paths and pads for sheds, grills and equipment.'],
      ['gravel-driveways', 'Gravel driveways', 'New gravel drives, or a worn one regraded and topped up so it sheds water again.'],
      ['stone-pads', 'Stone pads', 'Compacted stone bases for sheds, hot tubs, trailers and extra parking.'],
    ],
  },
  {
    slug: 'property-maintenance',
    name: 'Property Maintenance',
    short: 'Power washing, gutters and mailboxes.',
    intro:
      'The jobs that keep a property looking cared for between the big projects, handled by the same crew that does the landscaping.',
    photo: 'deck',
    photoAlt: 'Clean grey deck stairs leading down into a garden',
    project: null,
    services: [
      ['power-washing', 'Power washing', 'Siding, decks, walks, patios and fences washed back to clean.'],
      ['gutter-cleanouts', 'Gutter cleanouts', 'Gutters and downspouts cleared out so water goes where it should.'],
      ['mailbox-installs', 'Mailbox installs', 'Posts set straight and solid with the new box mounted to the right height.'],
    ],
  },
  {
    slug: 'snow-plowing',
    name: 'Snow Plowing',
    short: 'Seasonal plowing and shoveling add-ons.',
    intro:
      'Rochester winters, handled. Get on the route for the season or call us per storm, for homes and commercial lots.',
    photo: 'plow',
    photoAlt: 'Black pickup truck with a red plow blade in fresh snow',
    project: null,
    winter: true,
    services: [
      ['seasonal-plowing', 'Seasonal plowing', 'On the route all winter. Driveways and lots cleared after every qualifying snowfall.'],
      ['per-storm-plowing', 'Per-storm plowing', 'No season commitment: pay for the storms you need us for.'],
      ['shoveling-add-ons', 'Shoveling add-ons', 'Walks, steps and entries cleared by hand along with the plow.'],
    ],
  },
]

// Real jobs from the client's site. Before/after pairs share their framing.
export const projects = {
  sideyard: {
    title: 'Side yard → stone path',
    tag: 'Landscape remodel',
    text: 'Weeds and ruts between the house and fence, cleared and rebuilt as a decorative stone walkway with stepping pavers.',
    before: 'sideyard-before',
    after: 'sideyard-after',
    wide: true,
  },
  fence: {
    title: 'Fence line → river rock bed',
    tag: 'Stone & edging',
    text: 'An overgrown strip along the pool fence, cleared out and rebuilt with river rock, a raised border and a paver path.',
    before: 'fence-before',
    after: 'fence-after',
  },
  wall: {
    title: 'Siding strip → mulch bed',
    tag: 'Beds & mulch',
    text: 'A patchy strip along the siding turned into a clean black mulch bed with shrubs and a sharp lawn edge.',
    before: 'wall-before',
    after: 'wall-after',
  },
}

export const gallery = [
  ['frontbed', 'Front bed: fresh mulch, stone accents', 'Landscaping & Cleanups'],
  ['mulchbed', 'Garden edge: clean mulch line and pavers', 'Landscaping & Cleanups'],
  ['path-after', 'Side yard stone path, finished', 'Patios, Pavers & Retaining Walls'],
  ['deck', 'Deck stairs, washed', 'Property Maintenance'],
  ['lawn', 'Back lawn, fall', 'Lawns, Grading & Drainage'],
  ['fence-after', 'River rock bed and paver path by the pool', 'Landscaping & Cleanups'],
]

// Only facts the business states on its own site.
export const faq = [
  ['Who actually shows up?', 'The owner. Wreck & Refine is owner-operated and the owner is on every job, so you deal with the person doing the work from the first walk-through to the cleanup.'],
  ['How do quotes work?', 'We walk the property with you and tell you plainly what it takes. No runaround.'],
  ['What happens to the debris?', 'It goes with us. Beds get blown out, walks get swept, and the property is left clean.'],
  ['Where do you work?', 'Homes and businesses across Rochester and Monroe County.'],
  ['Do you plow commercial lots?', 'Yes. Snow plowing is residential and commercial, with seasonal and per-storm options.'],
]
