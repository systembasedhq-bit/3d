// Single source of truth for the site: business facts, services, projects.
// Edit here, then run `node wreck-refine/build.mjs` to regenerate every page.

export const biz = {
  name: 'Wreck & Refine',
  legal: 'Wreck & Refine Landscape LLC',
  phone: '(585) 727-5050',
  tel: '+15857275050',
  city: 'Rochester, NY',
  area: 'Rochester and Monroe County',
  // business email for the Contact page's Email button; leave '' to hide the button
  email: '',
  // towns in Monroe County we name for local search (all inside "Rochester and Monroe County")
  towns: ['Rochester', 'Webster', 'Penfield', 'Fairport', 'Pittsford', 'Brighton', 'Irondequoit', 'Greece', 'Henrietta', 'Perinton', 'East Rochester', 'Gates', 'Chili', 'Spencerport', 'Hilton', 'Brockport', 'Honeoye Falls', 'Mendon', 'Rush', 'Scottsville'],
  season: 'Winter 2026–27',
}

export const categories = [
  {
    slug: 'landscaping-cleanups',
    name: 'Landscaping & Cleanups',
    short: 'Cleanups, mulch, edging, planting and brush.',
    intro:
      'The yard you keep putting off. We clear it out, cut clean edges, lay fresh mulch and leave the beds looking finished, with every bag of debris hauled away.',
    photo: 'bed-after',
    photoAlt: 'Front bed rebuilt in black mulch with boulders, clean curve along the walk',
    pos: '50% 60%',
    posM: '45% 50%',
    project: 'bed',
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
    short: 'Trimming, removals, stump grinding, storm cleanup and haul-off.',
    intro:
      'Limbs over the roof, trees that need to come down, a yard full of storm debris. We cut it back, take it down and haul every piece of it away.',
    photo: 'bucket-sunset',
    photoAlt: 'Bucket truck working on a tree removal at sundown',
    pos: '50% 40%',
    posM: '50% 45%',
    project: 'stump',
    services: [
      ['tree-trimming', 'Tree trimming and pruning', 'Limbs cut back off the house, roof, driveway and wires, and trees shaped so they grow in healthy.'],
      ['tree-removal', 'Tree removal', 'Dead, damaged or unwanted trees taken down in sections and cleaned up.'],
      ['storm-cleanup', 'Storm damage cleanup', 'Downed limbs and trees cleared after a storm so the property is usable again.'],
      ['stump-grinding', 'Stump grinding', 'Stumps ground below grade and the spot topsoiled so the lawn can fill back in.'],
      ['limb-haul-off', 'Limb and brush haul-off', 'Piles of limbs, brush and yard waste loaded up and hauled away.'],
    ],
  },
  {
    slug: 'excavating-drainage-grading',
    name: 'Excavating, Drainage & Grading',
    short: 'Excavating, grading, drains, topsoil and new lawns.',
    intro:
      'Machine work done right: digging out, cutting grade so water runs away from the house, drains where it pools, then topsoil and a lawn that lasts.',
    photo: 'lawn-striped',
    photoAlt: 'Renovated front lawn, thick and striped, in front of a split-level house',
    pos: '50% 60%',
    posM: '68% 50%',
    // looping background video on the home page panel (tools/panel-video.py)
    video: 'skid-panel',
    videoAlt: 'Skid steer grading a yard flat for a new lawn',
    project: 'lawn',
    services: [
      ['excavating', 'Excavating', 'Skid steer work: digging out old landscaping, beds, pads and trenches, and hauling the spoil away.'],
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
    slug: 'demolition-debris-junk-removal',
    name: 'Demolition, Debris & Junk Removal',
    short: 'Tear-outs, demo, debris and junk hauled off.',
    intro:
      'The wreck part. Old sheds, decks and fences torn down, storm debris and brush piles cleared, junk loaded up, and all of it hauled away so the property can start over.',
    photo: 'shed-wreck',
    photoAlt: 'Old shed crushed under storm-felled trees, waiting to be cut up and hauled off',
    pos: '50% 55%',
    posM: '45% 50%',
    project: 'island',
    services: [
      ['demolition', 'Shed, deck and fence demolition', 'Old sheds, decks, fences and playsets taken apart, loaded up and hauled off.'],
      ['debris-removal', 'Debris removal', 'Storm debris, brush piles, yard waste and construction leftovers cleared off the property.'],
      ['junk-removal', 'Junk removal', 'Old furniture, appliances and clutter cleared out of garages, basements, sheds and yards.'],
      ['land-clearing', 'Land and lot clearing', 'Overgrown lots and wooded edges cleared of brush, small trees and debris.'],
      ['tear-outs', 'Landscape tear-outs', 'Tired beds, shrubs, stone, timbers and old walks ripped out so the yard can be rebuilt.'],
    ],
  },
  {
    slug: 'patios-pavers-retaining-walls',
    name: 'Patios, Pavers & Retaining Walls',
    short: 'Paver patios, walkways, steps and walls.',
    intro:
      'Hardscape done in the right order: dig out, build and compact the base, then lay it straight. A patio or wall is only as good as what is under it.',
    photo: 'stonehouse-walk',
    photoAlt: 'Paver walk curving between block seat walls to the front steps of a stone house',
    pos: '50% 80%',
    posM: '40% 50%',
    project: 'wallbed',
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
    photo: 'concrete-drive',
    photoAlt: 'New concrete driveway with a decorative border at a new-build house',
    pos: '50% 62%',
    posM: '50% 50%',
    project: null,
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
    short: 'Power washing and gutter cleanouts.',
    intro:
      'The jobs that keep a property looking cared for between the big projects, handled by the same crew that does the landscaping.',
    photo: 'im-dirty',
    photoAlt: 'Power washer writing I am dirty into a grimy concrete walk',
    pos: '50% 52%',
    posM: '50% 50%',
    // looping background video on the home page panel (tools/panel-video.py)
    video: 'wash-panel',
    videoAlt: 'Surface cleaner power washing concrete walks along a house',
    project: 'deck',
    services: [
      ['power-washing', 'Power washing', 'Siding, decks, walks, patios and fences washed back to clean.'],
      ['gutter-cleanouts', 'Gutter cleanouts', 'Gutters and downspouts cleared out so water goes where it should.'],
    ],
  },
  {
    slug: 'snow-plowing',
    name: 'Snow Plowing',
    short: 'Seasonal plowing and shoveling add-ons.',
    intro:
      'Rochester winters, handled. Get on the route for the season or call us per trip, for homes and commercial lots.',
        winter: true,
    photo: 'plow-truck',
    photoAlt: 'Black pickup with a red Western plow pushing fresh snow off a driveway',
    pos: '50% 50%',
    posM: '57% 50%',
    project: null,
    services: [
      ['seasonal-plowing', 'Seasonal plowing', 'On the route all winter. Driveways and lots cleared after every qualifying snowfall.'],
      ['per-trip-plowing', 'Per-trip plowing', 'No season commitment: call us when you need a plow and pay per trip.'],
      ['shoveling-add-ons', 'Shoveling add-ons', 'Walks, steps and entries cleared by hand along with the plow.'],
    ],
  },
]

// Photos from the job files (Drive folder "Landscape photos-2").
// slug: [source photo, caption, category slug]. PLOW_WESTERN is the plow photo the client sent. tools/export.py turns each into media/<slug>.webp
// (+ media/<slug>-m.webp for phones). Order inside a category = order on the page.
export const photos = {
  // Landscaping & Cleanups
  'bed-after': ['IMG_1443', 'Front bed rebuilt: black mulch, boulders, clean curve along the walk', 'landscaping-cleanups'],
  'backyard-bed': ['IMG_1079', 'Backyard bed along a white fence, edged and planted', 'landscaping-cleanups'],
  'townhouse-mulch': ['IMG_1168', 'Fresh black mulch and boulders at a townhouse entry', 'landscaping-cleanups'],
  'porch-planting': ['IMG_1126', 'New porch bed: plantings, stone edge and solar lights', 'landscaping-cleanups'],
  'paver-edged-bed': ['IMG_0663', 'Mulch bed with a paver block border and red maple', 'landscaping-cleanups'],
  'storefront-bed': ['IMG_0924', 'Commercial storefront strip, replanted in stone', 'landscaping-cleanups'],
  'office-lawn-bed': ['IMG_1449', 'Office frontage: shrubs, mulch line and lawn', 'landscaping-cleanups'],
  'pool-deck-stone': ['IMG_0384', 'Bare dirt under a pool deck, finished in stone with edging', 'landscaping-cleanups'],
  'tree-ring-commercial': ['IMG_0233', 'Tree ring in black mulch on a commercial lawn', 'landscaping-cleanups'],
  'tree-ring-edged': ['IMG_0616', 'Tree ring with new edging and fresh mulch', 'landscaping-cleanups'],
  'colonial-beds': ['IMG_1165', 'Front beds and walk, mulched and edged', 'landscaping-cleanups'],
  'land-clearing': ['IMG_3250', 'Wooded lot cleared, stumps pulled', 'landscaping-cleanups'],
  'lot-cleared': ['IMG_0110', 'Overgrown lot opened back up', 'landscaping-cleanups'],
  // Tree Work
  'bucket-sunset': ['IMG_2452', 'Bucket truck on a removal at sundown', 'tree-work'],
  'bucket-truck': ['IMG_0770', 'Bucket truck set up for trimming over the driveway', 'tree-work'],
  'tree-takedown': ['IMG_0266', 'Big tree coming down in sections from the bucket', 'tree-work'],
  'climber-cut': ['IMG_0271', 'Cutting from the bucket, sawdust flying', 'tree-work'],
  'trunk-logs': ['IMG_0272', 'Trunk bucked into logs for haul-off', 'tree-work'],
  'spruce-down': ['IMG_0273', 'Downed spruces cut up and cleared', 'tree-work'],
  'loader-tree': ['IMG_0277', 'Loader carrying a tree out, root ball and all', 'tree-work'],
  'tree-topped': ['IMG_0274', 'Tree topped and limbed before the final cut', 'tree-work'],
  'storm-shed': ['IMG_0107', 'Storm damage: trees down across a shed', 'tree-work'],
  // Excavating, Drainage & Grading
  'lawn-striped': ['IMG_7989', 'Front lawn renovated: thick, green and striped', 'excavating-drainage-grading'],
  'graded-yard': ['IMG_0576', 'Backyard graded and topsoiled for new lawn', 'excavating-drainage-grading'],
  'grading-tractor': ['IMG_1042', 'Front yard stripped and graded', 'excavating-drainage-grading'],
  'graded-side': ['IMG_0572', 'Side yard graded smooth, ready for seed', 'excavating-drainage-grading'],
  'shed-wreck': ['IMG_0109-x2', 'Old shed crushed under storm-felled trees', 'demolition-debris-junk-removal'],
  'foundation-debris': ['IMG_0004', 'Old debris and rotted wood dug out along a foundation', 'demolition-debris-junk-removal'],
  'floor-tearout': ['IMG_1474', 'Old flooring torn out down to the subfloor and swept clean', 'demolition-debris-junk-removal'],
  'lot-cleared': ['IMG_3246', 'Wooded lot cleared of brush and debris', 'demolition-debris-junk-removal'],
  'skid-trench': ['IMG_1591', 'Skid steer digging out along a fence line', 'excavating-drainage-grading'],
  'skid-pad': ['IMG_1560', 'Skid steer cutting a pad into a backyard', 'excavating-drainage-grading'],
  'dig-out': ['IMG_1418', 'Digging out along a building for new work', 'excavating-drainage-grading'],
  'seed-straw': ['LAWN-STRAW', 'Graded front lawn seeded and strawed, sprinklers running', 'excavating-drainage-grading'],
  'french-drain': ['IMG_0904', 'French drain trench cut through a wet lawn', 'excavating-drainage-grading'],
  'drain-trench-house': ['IMG_0363', 'Drain trench dug along the foundation', 'excavating-drainage-grading'],
  'topsoil-strip': ['IMG_1605', 'Topsoil laid along the house, raked out', 'excavating-drainage-grading'],
  'island-topsoil': ['IMG_1416', 'Parking lot island filled with topsoil', 'excavating-drainage-grading'],
  // Patios, Pavers & Retaining Walls
  'walk-curve': ['IMG_1626', 'Curved front walk with a charcoal border', 'patios-pavers-retaining-walls'],
  'walk-finished': ['IMG_1537', 'Finished front walkway, beds tucked in along it', 'patios-pavers-retaining-walls'],
  'walk-border': ['IMG_1628', 'Walkway from the drive to the door', 'patios-pavers-retaining-walls'],
  'paver-walk-stone': ['80203756096__A36101D8-4C2C-4745-BB65-DC86596B7886', 'Paver walk with a dark border and fresh beds', 'patios-pavers-retaining-walls'],
  'stonehouse-walk': ['IMG_0752-x2', 'Paver walk and curved seat walls at a stone house', 'patios-pavers-retaining-walls'],
  'paver-patio': ['IMG_0383', 'Grey paver patio with seat wall, ready for dinner', 'patios-pavers-retaining-walls'],
  'seat-wall': ['IMG_1631', 'Block seat wall along a new porch, base compacted', 'patios-pavers-retaining-walls'],
  'porch-wall': ['IMG_0401', 'Block wall wrapping a new front porch', 'patios-pavers-retaining-walls'],
  'laying-pavers': ['IMG_0560', 'Laying large pavers at the front entry', 'patios-pavers-retaining-walls'],
  'screeding': ['IMG_1573', 'Screeding the bedding layer before the pavers go down', 'patios-pavers-retaining-walls'],
  'base-prep': ['IMG_0558', 'Base dug out and leveled along the house', 'patios-pavers-retaining-walls'],
  'paver-circle': ['IMG_0647', 'Paver landing and fresh bed at the back door', 'patios-pavers-retaining-walls'],
  'tan-walk': ['IMG_0690-1', 'Tan walkway along a stone house', 'patios-pavers-retaining-walls'],
  // Concrete & Stone Driveways
  'concrete-drive': ['IMG_0068', 'New concrete driveway with a decorative border', 'concrete-stone-driveways'],
  'concrete-drive-wide': ['IMG_0066', 'Driveway poured and finished to the street', 'concrete-stone-driveways'],
  'drive-stamped-border': ['IMG_0612', 'Driveway with a stamped border at a brick garage', 'concrete-stone-driveways'],
  'drive-slab': ['IMG_0613', 'Broom-finished slab meeting the stamped border', 'concrete-stone-driveways'],
  'stamped-walk-door': ['IMG_0666', 'Stamped concrete walk to the front door', 'concrete-stone-driveways'],
  'stamped-walk-curve': ['IMG_0667', 'Curved stamped concrete walkway', 'concrete-stone-driveways'],
  'stamped-patio': ['IMG_0668', 'Stamped and sealed slate-pattern walk', 'concrete-stone-driveways'],
  'stamped-tan': ['IMG_1410', 'Tan stamped walk and round step', 'concrete-stone-driveways'],
  'barn-slab': ['IMG_0662', 'Concrete slab poured in a pole barn', 'concrete-stone-driveways'],
  'forms-set': ['IMG_0261', 'Forms set on compacted stone before the pour', 'concrete-stone-driveways'],
  // Property Maintenance
  'im-dirty': ['IMG_1340', 'What a power washer finds on a walk', 'property-maintenance'],
  'drive-half-washed': ['IMG_0355', 'Driveway halfway through a wash', 'property-maintenance'],
  'drive-washed': ['IMG_0356', 'Driveway washed back to clean', 'property-maintenance'],
  'deck-washing': ['IMG_0583', 'Deck boards being washed', 'property-maintenance'],
  'smiley': ['IMG_1333', 'Proof the dirt is real', 'property-maintenance'],
  'walk-washed': ['IMG_0352', 'Front walk washed, beds mulched', 'property-maintenance'],
  'pavilion-wash': ['IMG_0577', 'Pavilion slab mid-wash', 'property-maintenance'],
  'patio-washed': ['IMG_1353', 'Concrete patio, washed', 'property-maintenance'],
  'mossy-gutter': ['IMG_1646', 'Gutters full and roof mossed over: next on the list', 'property-maintenance'],
  // Snow Plowing
  'plow-truck': ['PLOW_WESTERN', 'Plowing a driveway after fresh snow', 'snow-plowing'],
  // Crew
  'rig': ['IMG_0806', 'Dump trailer, pickup and skid steer on site', null],
}

// Before and after pairs. slide: true = shot from the same spot, aligned for the drag slider
// (tools/align.py). Otherwise shown side by side.
export const projects = {
  lawn: { title: 'Dead lawn → striped turf', cat: 'excavating-drainage-grading', text: 'A burnt-out front lawn, renovated into thick green turf. Same yard, same spot on the street.', before: 'IMG_6771', after: 'IMG_7989', slide: true },
  bed: { title: 'Overgrown bed → clean curve', cat: 'landscaping-cleanups', text: 'Weeds and tall grass pulled out of the front bed, edged in a clean curve and finished in black mulch with boulders.', before: 'IMG_1435', after: 'IMG_1443', slide: true },
  leaves: { title: 'Buried driveway → cleared', cat: 'landscaping-cleanups', text: 'A fall cleanup: a driveway under a foot of leaves, blown out and hauled off.', before: 'IMG_1490', after: 'IMG_2403', slide: true },
  commercial: { title: 'Weedy strip → mulch and boulders', cat: 'landscaping-cleanups', text: 'A weedy strip along a commercial building, cleared and finished in black mulch with boulders.', before: 'IMG_1421', after: 'IMG_1466', slide: true },
  colonial: { title: 'Front of the house, reset', cat: 'landscaping-cleanups', text: 'Overgrown conifers out, new plantings in and every bed refreshed across the whole front.', before: 'IMG_1269', after: 'IMG_1270', slide: true },
  stone: { title: 'Faded stone → fresh red stone', cat: 'landscaping-cleanups', text: 'Tired grey stone between the shrubs replaced with fresh red stone and a clean lawn edge.', before: 'IMG_0362', after: 'IMG_0361', slide: true },
  walkedge: { title: 'Messy edge → mulch strip', cat: 'landscaping-cleanups', text: 'Leaves and debris along the walk cleared out and finished as a crisp black mulch strip.', before: 'IMG_0408', after: 'IMG_0409', slide: true },
  maple: { title: 'Red maple bed refresh', cat: 'landscaping-cleanups', text: 'Faded mulch around a red maple, re-edged and topped with fresh black mulch.', before: 'IMG_0378', after: 'IMG_0379', fa: [0.35, 0.5] },
  birch: { title: 'Birch bed, re-mulched', cat: 'landscaping-cleanups', text: 'A weedy bed under a birch, cleaned out and finished behind a stone border.', before: 'IMG_0348', after: 'IMG_0349' },
  rock: { title: 'Weedy bed → river rock', cat: 'landscaping-cleanups', text: 'Weeds out around a Japanese maple, edging in and river rock down.', before: 'IMG_0370', after: 'IMG_0371', fa: [0.45, 0.6] },
  patio: { title: 'Dead grasses → river rock and mulch', cat: 'landscaping-cleanups', text: 'Dead ornamental grass by the patio cleared and rebuilt with river rock, boulders and black mulch.', before: 'IMG_0022', after: 'IMG_0172' },
  treering: { title: 'Tree ring, planted', cat: 'landscaping-cleanups', text: 'A weedy ring between two trees, cleaned up, planted and mulched.', before: 'IMG_0426', after: 'IMG_0427' },
  hedge: { title: 'Parking lot bed → boxwood hedge', cat: 'landscaping-cleanups', text: 'Weeds along a commercial building replaced with a boxwood hedge in fresh mulch.', before: 'IMG_0304', after: 'IMG_0309' },
  boxwood: { title: 'Overgrown shrubs → boxwoods', cat: 'landscaping-cleanups', text: 'Oversized conifers off the front of the house, new boxwoods in fresh mulch along the paver walk.', before: 'IMG_1267', after: 'IMG_1268' },
  ring: { title: 'Flagpole ring', cat: 'landscaping-cleanups', text: 'A loose stone ring reset tight and filled with black mulch.', before: 'IMG_0306', after: 'IMG_0307' },
  fall: { title: 'Fall cleanup', cat: 'landscaping-cleanups', text: 'A big lawn under leaves, cleared down to the grass.', before: 'IMG_1744', after: 'IMG_1753' },
  hillside: { title: 'Hillside leaf cleanup', cat: 'landscaping-cleanups', text: 'A leaf-covered slope blown clean and hauled off.', before: 'IMG_0366', after: 'IMG_0367' },
  brush: { title: 'Fence line brush clearing', cat: 'landscaping-cleanups', text: 'Brush and saplings cut out along a commercial fence line, down to bare ground.', before: 'IMG_0995', after: 'IMG_1015' },
  path: { title: 'Overgrowth → a walkable path', cat: 'landscaping-cleanups', text: 'Overgrowth cut back along a fence until there was a path again.', before: 'IMG_5480', after: 'IMG_5490' },
  wallbed: { title: 'Loose stones → stacked stone wall', cat: 'patios-pavers-retaining-walls', text: 'A tired island bed with a stump, rebuilt behind a stacked fieldstone wall with a new tree.', before: 'IMG_1265', after: 'IMG_1266', fa: [0.32, 0.6] },
  walkwall: { title: 'Driveway bed → stone wall', cat: 'patios-pavers-retaining-walls', text: 'Dead grasses and loose stone along the paver walk, rebuilt as a stacked stone wall bed.', before: 'IMG_1275', after: 'IMG_1276', fa: [0.35, 0.6] },
  stonehouse: { title: 'Bare front → wall and paver walk', cat: 'patios-pavers-retaining-walls', text: 'A stone house with a dirt front yard: block walls first, then a paver walk between them.', before: 'IMG_0405', after: 'IMG_0752-x2', fb: [0.5, 0.6], fa: [0.42, 0.75] },
  shrub: { title: 'Overgrown shrub → pulled out', cat: 'landscaping-cleanups', text: 'An overgrown shrub crowding the side of a house, cut out roots and all and the spot cleaned up.', before: 'IMG_0644', after: 'IMG_0645', slide: true },
  corner: { title: 'Overgrown corner → cut back', cat: 'landscaping-cleanups', text: 'A back corner swallowed by brush and vines, cut back to the ground and cleaned out.', before: 'IMG_0343', after: 'IMG_0344' },
  lawn2: { title: 'Brown lawn → new grass', cat: 'excavating-drainage-grading', text: 'Stripped, graded and reseeded. The same lawn a season later.', before: 'IMG_1039', after: 'IMG_1043' },
  island: { title: 'Rubble → topsoil', cat: 'demolition-debris-junk-removal', text: 'A parking lot island full of rubble, cleaned out and filled with topsoil.', before: 'IMG_1415', after: 'IMG_1416' },
  stump: { title: 'Stump ground out', cat: 'tree-work', text: 'Stumps ground below grade and the spots topsoiled back into the lawn.', before: 'IMG_0268', after: 'IMG_0269' },
  deck: { title: 'Deck stairs, washed', cat: 'property-maintenance', text: 'Grey, grimy stairs washed back to clean boards.', before: 'IMG_0479', after: 'IMG_0480' },
  pavers: { title: 'Paver patio, washed', cat: 'property-maintenance', text: 'Dark, stained pavers washed back to their real color.', before: 'IMG_0424', after: 'IMG_0425' },
  gutter: { title: 'Gutter face, washed', cat: 'property-maintenance', text: 'Black streaks off the gutter face and fascia.', before: 'IMG_0185', after: 'IMG_0186' },
}

// Only facts the business states on its own site.
export const faq = [
  ['Who actually shows up?', 'Our crews, with the owner running the job. Wreck & Refine is owner-operated: the owner walks the property with you, prices it and checks the work through to the cleanup.'],
  ['How do quotes work?', 'We walk the property with you and tell you plainly what it takes. No runaround.'],
  ['What happens to the debris?', 'It goes with us. Beds get blown out, walks get swept, and the property is left clean.'],
  ['Where do you work?', 'Homes and businesses across Rochester and Monroe County.'],
  ['Do you plow commercial lots?', 'Yes. Snow plowing is residential and commercial, with seasonal and per-trip options.'],
]

// Customer video on the home page. Leave video '' until the file is in site/media (e.g. 'review-jon.mp4' + 'review-jon.webp' poster).
export const testimonial = {
  name: 'Jon Schmitt',
  role: 'Customer',
  video: '',
  poster: '',
  quote: '',
}

