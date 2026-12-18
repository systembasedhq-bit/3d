/*
 * The System-Based studio: the teams every project moves through, and the studio log.
 *
 * The log is a record, not marketing. Every entry is work that shipped, with the date it
 * shipped (taken from the project's build history) or a figure from the client's own
 * accounts with its period. Add new entries at the top. Never back-date or invent one.
 *
 *   kind  'project' (a build that shipped) | 'service' (ongoing work, e.g. ads or care)
 *   team  one of the TEAMS ids
 *   client  a client id from clients.js, or 'sb' for System-Based itself
 */

export const TEAMS = [
  {
    id: 'vision',
    name: 'Vision Enhancing Team',
    short: 'Vision',
    line: 'Sharpens the idea before anything gets built.',
    body: 'Brand, offer and launch plan, plus the numbers that decide each step. Every project starts here, so the build answers the right question.',
    owns: ['Brand direction', 'Launch plans', 'Offers & positioning', 'Product development'],
  },
  {
    id: 'design',
    name: 'Design Team',
    short: 'Design',
    line: 'Makes the business look like the obvious choice.',
    body: 'Websites, cinematic films and mobile-first pages built from the client’s real work. No stock photos, and every page has one job.',
    owns: ['Websites', 'Cinematic films', 'Mobile-first pages', 'Brand assets'],
  },
  {
    id: 'integration',
    name: 'Integration Team',
    short: 'Integration',
    line: 'Connects every piece so nothing slips.',
    body: 'GoHighLevel, forms, AI replies, notifications, pipelines and custom software. A lead goes from the first click to a booked job without anyone copying it by hand.',
    owns: ['CRM & pipelines', 'Automations', 'AI responses', 'Custom software'],
  },
  {
    id: 'growth',
    name: 'Growth Team',
    short: 'Growth',
    line: 'Puts the system in front of the right people.',
    body: 'Meta ads, content and reporting read straight from the client’s own accounts, so every number on this page has a source.',
    owns: ['Meta ads', 'Content', 'Reporting'],
  },
]

export const LOG = [
  {
    date: '2026-12-18',
    client: 'sb',
    team: 'integration',
    kind: 'project',
    text: 'System-Based inquiry form made SMS-compliant: one opt-in per page, chat widget loaded once.',
  },
  {
    date: '2026-12-16',
    client: 'spartan',
    team: 'integration',
    kind: 'project',
    text: 'Quote forms read the GoHighLevel webhook at send time, so every lead lands.',
  },
  {
    date: '2026-12-16',
    client: 'spartan',
    team: 'design',
    kind: 'project',
    text: 'New home film opens on a real job, with boat and aircraft video cards.',
  },
  {
    date: '2026-12-16',
    client: 'wreck',
    team: 'design',
    kind: 'project',
    text: 'Home film rebuilt from the owner’s own job clips: tree work, stump pull, power washing, concrete.',
  },
  {
    date: '2026-12-16',
    client: 'wreck',
    team: 'integration',
    kind: 'project',
    text: 'Search setup on every page: titles, descriptions, share images and schema.',
  },
  {
    date: '2026-12-14',
    client: 'spartan',
    team: 'design',
    kind: 'project',
    text: 'Commercial & equipment page and new job photos, each used once across the site.',
  },
  {
    date: '2026-12-12',
    client: 'spartan',
    team: 'design',
    kind: 'project',
    text: '33-page website launched: 11 services, 15 city pages, reviews, gallery and quote.',
  },
  {
    date: '2026-12-11',
    client: 'wreck',
    team: 'design',
    kind: 'project',
    text: 'Real job photos at full quality, grouped by service, and a captioned video sales letter.',
  },
  {
    date: '2026-12-10',
    client: 'wreck',
    team: 'design',
    kind: 'project',
    text: 'Site redesign: before-and-after hero film, six service pages, projects and estimate.',
  },
  {
    date: '2026-11-23',
    client: 'faith',
    team: 'design',
    kind: 'project',
    text: '3D product system and a cinematic home for the store.',
  },
  {
    date: '2026-11-22',
    client: 'faith',
    team: 'vision',
    kind: 'project',
    text: 'Store rebuilt on the real product photos.',
  },
  {
    date: '2026-11-20',
    client: 'divine',
    team: 'growth',
    kind: 'service',
    text: 'Meta ads, Oct 20 – Nov 20: 26 Facebook leads at $35.80 each, from the Divine ad account.',
  },
  {
    date: '2026-11-21',
    client: 'roc',
    team: 'integration',
    kind: 'project',
    text: 'ROC Monument Designer opened as a working demo: families design the stone, ROC gets a production-ready proof.',
  },
].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
