#!/usr/bin/env node
/*
 * Browser acceptance tests for the website (desktop + phone). Run: npm run test:e2e
 * Optional: npm run test:e2e -- --out <dir>   (screenshots go there)
 *
 * Uses the dev server and a local mock relay, so nothing real is contacted.
 * Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
 */
import process from 'node:process'
import http from 'node:http'
import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createRequire } from 'node:module'
import { createServer } from 'vite'
import { SCENARIOS } from '../src/site/experience/scenarios.js'

const { chromium, devices } = createRequire(import.meta.url)('playwright')
const root = resolve(import.meta.dirname, '..')
const oi = process.argv.indexOf('--out')
const OUT = oi > -1 ? resolve(process.argv[oi + 1]) : resolve(root, 'test-results/site')
await mkdir(OUT, { recursive: true })

const results = []
const check = (id, name, pass, detail = '') => {
  results.push({ id, name, pass, detail })
  console.log(`${pass ? '✓' : '✗'} ${id} ${name}${detail ? ' · ' + detail : ''}`)
}

/* mock relay: CORS + JSON ack, records every request */
const received = []
const relay = http.createServer((req, res) => {
  const h = {
    'Access-Control-Allow-Origin': req.headers.origin || '*',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  }
  if (req.method === 'OPTIONS') return res.writeHead(204, h).end()
  let body = ''
  req.on('data', (c) => (body += c))
  req.on('end', () => {
    received.push(JSON.parse(body || '{}'))
    setTimeout(
      () => res.writeHead(200, { ...h, 'Content-Type': 'application/json' }).end('{"ok":true}'),
      300,
    )
  })
})
await new Promise((r) => relay.listen(5261, r))

process.env.BRAND_RENDER = '1'
const server = await createServer({
  root,
  logLevel: 'error',
  server: { port: 5262, strictPort: false },
})
await server.listen()
const URL_ = server.resolvedUrls.local[0] + 'site/'
const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
})

async function open(kind, cfg = {}, extra = {}) {
  const ctx =
    kind === 'phone'
      ? await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1, ...extra })
      : await browser.newContext({ viewport: { width: 1440, height: 900 }, ...extra })
  await ctx.addInitScript((c) => {
    window.SB_CONFIG = c
    try {
      sessionStorage.setItem('sb-intro', 'seen')
    } catch {
      // sandboxed demo frames have no storage
    }
  }, cfg)
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(URL_)
  await page.waitForTimeout(1200)
  return { ctx, page, errors }
}

// scroll so chapter i is the active one (re-measured, because the stage sticks as we scroll)
async function toBeat(page, i) {
  for (let k = 0; k < 4; k++) {
    await page.evaluate((i) => {
      const li = document.querySelectorAll('.chapter')[i]
      const st = document.getElementById('story-stage').getBoundingClientRect()
      const mobile = innerWidth < 960
      const trigger = mobile ? st.bottom + (innerHeight - st.bottom) * 0.3 : innerHeight * 0.55
      window.scrollBy({ top: li.getBoundingClientRect().top - trigger + 30, behavior: 'instant' })
    }, i)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(350)
}
const state = (page) =>
  page.evaluate(() => ({
    beat: +document.getElementById('story').dataset.beat,
    active: [...document.querySelectorAll('.chapter')].findIndex((c) =>
      c.classList.contains('active'),
    ),
    pill: document.querySelector('#lead-card .pill')?.textContent || null,
    owner: document.getElementById('owner-card').classList.contains('show'),
    kpiBooked: [...document.querySelectorAll('#owner-card .kpi div')]
      .map((d) => [d.querySelector('em').textContent, d.querySelector('strong').textContent])
      .find(([k]) => /booked|scheduled/i.test(k))?.[1],
    screen: document.getElementById('ph-screen').dataset.type,
  }))

for (const kind of ['desktop', 'phone']) {
  /* ---------- layout, copy hygiene, initial state ---------- */
  {
    const { ctx, page, errors } = await open(kind)
    const text = await page.evaluate(() => document.body.innerText)
    check('UX-12', `${kind}: no "Pressure Built" anywhere`, !/pressure built/i.test(text))
    const codes = text.match(/\b(CR|GR|BB|AO)(-\d\d)?\b/g)
    check(
      'UX-09',
      `${kind}: no internal system codes in visible text`,
      !codes,
      codes ? codes.join(',') : '',
    )
    const pressed = await page.$$eval('.need-card[aria-pressed="true"]', (e) => e.length)
    check('UX-01', `${kind}: no problem pre-selected on load`, pressed === 0)
    const anchors = await page.evaluate(() =>
      [
        'top',
        'find',
        'start',
        'how',
        'journey',
        'systems',
        'work',
        'packages',
        'projects',
        'luke',
        'faq',
        'inquiry',
      ].filter((id) => !document.getElementById(id)),
    )
    check('UX-20', `${kind}: legacy anchors present`, !anchors.length, anchors.join(','))
    const priced = await page.$$eval('#plans .fee strong', (els) => els.map((e) => e.textContent))
    check(
      'UX-10',
      `${kind}: unapproved prices hidden by default`,
      priced.every((t) => !/\$\d/.test(t)),
      priced.slice(0, 2).join(' | '),
    )
    await page.screenshot({ path: `${OUT}/${kind}-hero.png` })
    check('UX-19', `${kind}: no page errors`, !errors.length, errors.join(' | '))
    await ctx.close()
  }

  /* ---------- the four scenarios: forward, then backward ---------- */
  for (const sc of SCENARIOS) {
    const { ctx, page } = await open(kind)
    await page.evaluate(() =>
      document.getElementById('start').scrollIntoView({ behavior: 'instant' }),
    )
    await page.click(`[data-problem="${sc.id}"]`)
    await page.waitForTimeout(300)
    if (sc.id === 'response') await page.screenshot({ path: `${OUT}/${kind}-diagnostic.png` })
    let ok = true
    const log = []
    for (let i = 0; i < 8; i++) {
      await toBeat(page, i)
      const s = await state(page)
      const b = sc.beats[i]
      const want = b.lead ? sc.stages[b.lead.stage] : null
      const good =
        s.beat === i && s.active === i && (want ? s.pill === want : true) && s.owner === !!b.owner
      if (!good) ok = false
      log.push(`${i}:${s.pill || '-'}`)
      if (i === 0 || i === 2 || i === 4 || i === 5 || i === 7)
        await page.screenshot({ path: `${OUT}/${kind}-${sc.id}-beat${i}.png` })
    }
    check(
      `UX-0${['response', 'growth', 'brand', 'ops'].indexOf(sc.id) + 2}`,
      `${kind}: "${sc.id}" story syncs phone, card, owner view and copy`,
      ok,
      log.join(' '),
    )
    // backwards
    let back = true
    for (const i of [6, 4, 2, 0]) {
      await toBeat(page, i)
      const s = await state(page)
      const b = sc.beats[i]
      if (s.beat !== i || (b.lead && s.pill !== sc.stages[b.lead.stage]) || s.owner !== !!b.owner)
        back = false
      if (s.kpiBooked && +s.kpiBooked > 0 && (!b.lead || b.lead.stage < 3)) back = false
    }
    check('UX-06', `${kind}: "${sc.id}" reverses consistently when scrolling up`, back)
    await ctx.close()
  }

  /* ---------- inquiry: failure keeps data, success sends one record ---------- */
  {
    const { ctx, page } = await open(kind, {
      FORM_ENDPOINT: 'http://127.0.0.1:9/nothing',
      FORM_MODE: 'relay',
    })
    await page.evaluate(() =>
      document.getElementById('inquiry').scrollIntoView({ behavior: 'instant' }),
    )
    await page.fill('#f-name', 'Test Person')
    await page.fill('#f-email', 'test@example.com')
    await page.click('#inquiry-form button[type=submit]')
    await page.waitForTimeout(1500)
    const err = await page.textContent('#form-msg')
    const kept = await page.inputValue('#f-name')
    const done = await page.evaluate(() => !document.getElementById('inquiry-done').hidden)
    check(
      'UX-15',
      `${kind}: failed send shows an error, keeps the details, no false success`,
      /didn|try again/i.test(err) && kept === 'Test Person' && !done,
      err,
    )
    await ctx.close()
  }
  {
    received.length = 0
    const { ctx, page } = await open(kind, {
      FORM_ENDPOINT: 'http://127.0.0.1:5261/relay',
      FORM_MODE: 'relay',
    })
    await page.evaluate(() =>
      document.getElementById('start').scrollIntoView({ behavior: 'instant' }),
    )
    await page.click('[data-problem="response"]')
    await page.evaluate(() =>
      document.getElementById('packages').scrollIntoView({ behavior: 'instant' }),
    )
    await page.click('[data-accept="capture"]')
    await page.waitForTimeout(900)
    await page.fill('#f-name', 'Jordan Rivera')
    await page.fill('#f-email', 'jordan@example.com')
    await page.click('#inquiry-form button[type=submit]')
    await page.click('#inquiry-form button[type=submit]').catch(() => {})
    await page.waitForTimeout(1500)
    const r = received[0] || {}
    const ok =
      received.length === 1 &&
      r.sb_problem_id === 'response' &&
      r.sb_accepted_package === 'capture' &&
      r.sb_recommended_package === 'capture' &&
      r.first_name === 'Jordan' &&
      r.sb_intake_source === 'website_inquiry' &&
      /sb-inquiry/.test(r.tags)
    check(
      'UX-14',
      `${kind}: one inquiry record with the chosen problem and package (double click sends once)`,
      ok,
      `requests: ${received.length} ${received.map((x) => `${x.sb_intake_source}/${x.sb_request_id?.slice(0, 6)}/${x.sb_problem_id}/${x.sb_accepted_package}`).join(' ')}`,
    )
    await page.screenshot({ path: `${OUT}/${kind}-inquiry-done.png` })
    await ctx.close()
  }

}

/* ---------- reduced motion, widths, menu ---------- */
{
  const { ctx, page, errors } = await open('phone', {}, { reducedMotion: 'reduce' })
  await page.click('[data-problem="brand"]').catch(() => {})
  await toBeat(page, 4)
  const s = await state(page)
  check('UX-08', 'reduced motion: story still advances, no errors', s.beat === 4 && !errors.length)
  await ctx.close()
}
{
  const bad = []
  for (const w of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 800 : 900 } })
    await ctx.addInitScript(() => sessionStorage.setItem('sb-intro', 'seen'))
    const page = await ctx.newPage()
    await page.goto(URL_)
    await page.waitForTimeout(800)
    for (const id of ['work', 'find', 'start', 'how', 'systems', 'packages', 'luke', 'inquiry']) {
      await page.evaluate(
        (id) => document.getElementById(id).scrollIntoView({ behavior: 'instant' }),
        id,
      )
      const o = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      if (o > 0) bad.push(`${w}px #${id} +${o}`)
      if (o > 0 && process.env.DBG)
        console.log(
          await page.evaluate(() => {
            const W = innerWidth
            return [...document.querySelectorAll('body *')]
              .filter((el) => {
                const rc = el.getBoundingClientRect()
                return rc.right > W + 0.5 && rc.width > 0 && !el.closest('.ex-tabs')
              })
              .slice(0, 12)
              .map(
                (el) =>
                  el.tagName +
                  '#' +
                  el.id +
                  '.' +
                  String(el.className).slice(0, 40) +
                  ' r' +
                  Math.round(el.getBoundingClientRect().right - W),
              )
              .join(' | ')
          }),
        )
    }
    await ctx.close()
  }
  check('UX-19', 'no horizontal overflow at 320–1920px', !bad.length, bad.join(', '))
}
{
  const { ctx, page } = await open('phone')
  await page.click('.burger')
  await page.waitForTimeout(500)
  await page.click('#menu a[href="#systems"]')
  await page.waitForTimeout(900)
  const stuck = await page.evaluate(
    () =>
      document.body.classList.contains('menu-open') || document.body.classList.contains('locked'),
  )
  check('UX-18', 'phone menu opens, navigates and closes without locking the page', !stuck)
  await ctx.close()
}

/* ---------- Work & Systems Showcase ---------- */
for (const kind of ['desktop', 'phone']) {
  const { ctx, page, errors } = await open(kind)
  await page.evaluate(() => document.getElementById('work').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(2600)
  const work = await page.evaluate(() => ({
    names: [...document.querySelectorAll('#live-grid .live-card h3')].map((h) => h.textContent),
    links: [...document.querySelectorAll('#live-grid .live-info a.link')].map((a) => a.href),
    broken: [...document.querySelectorAll('#work img')]
      .filter((i) => i.complete && i.naturalWidth === 0)
      .map((i) => i.src),
  }))
  check(
    'UX-21',
    `${kind}: every live site is listed with a working link, Spartan first, no unpublished clients`,
    work.names[0] === 'Spartan Mobile Detailing' &&
      [
        'Divine Detailing',
        'Wreck & Refine',
        'Literally Painting',
        'Cayena Food Garden',
        'Faith Found',
      ].every((n) => work.names.includes(n)) &&
      work.links.some((l) => /machoneautomotive\.us/.test(l)) &&
      !work.names.some((n) => /hunters/i.test(n)) &&
      !work.broken.length,
    work.names.join(', ') + (work.broken.length ? ' · broken: ' + work.broken.join(' ') : ''),
  )
  // the moving previews actually load and play while on screen
  await page.waitForTimeout(1500)
  const moving = await page.evaluate(() =>
    [...document.querySelectorAll('#live-grid video')]
      .filter((v) => {
        const r = v.getBoundingClientRect()
        return r.bottom > 0 && r.top < innerHeight
      })
      .map((v) => ({ ready: v.readyState, paused: v.paused })),
  )
  check(
    'UX-22',
    `${kind}: live previews on screen load and play`,
    moving.length > 0 && moving.every((v) => v.ready >= 2 && !v.paused),
    JSON.stringify(moving),
  )
  // logos: every client plate is the same size, and the Faith Found / LICO logos load
  const logos = await page.evaluate(async () => {
    const plates = [...document.querySelectorAll('#live-grid .live-logo')].map((e) => {
      const r = e.getBoundingClientRect()
      return `${Math.round(r.width)}x${Math.round(r.height)}`
    })
    const srcs = [
      document.querySelector('#proj-faith .live-logo img')?.src,
      document.querySelector('#demo-grid .demo-poster img, #demo-grid .demo-logo img')?.src,
    ]
    const ok = await Promise.all(
      srcs.map((u) => (u ? fetch(u).then((r) => r.ok, () => false) : false)),
    )
    return { sizes: [...new Set(plates)], srcs: srcs.map((u) => (u || '').slice(0, 40)), ok }
  })
  check(
    'UX-22',
    `${kind}: logo plates share one size; Faith Found and LICO logos load`,
    logos.sizes.length === 1 && logos.ok.every(Boolean),
    JSON.stringify(logos),
  )
  // live view: the real site, framed in this page, desktop then phone width
  await page.click('#live-grid .btn[data-live="divine"]')
  await page.waitForTimeout(400)
  const lv = await page.evaluate(() => {
    const f = document.getElementById('demo-iframe')
    return {
      open: !document.getElementById('demo').hidden,
      kind: document.getElementById('demo-kind').textContent,
      src: f.getAttribute('src'),
      sandbox: f.getAttribute('sandbox'),
      openHref: document.getElementById('demo-open').href,
      device: document.getElementById('demo').dataset.device,
      focus: document.activeElement.id,
    }
  })
  await page.click('[data-device="desktop"]')
  const wide = await page.$eval('#demo-frame', (e) => e.getBoundingClientRect().width)
  await page.click('[data-device="phone"]')
  await page.waitForTimeout(700)
  const narrow = await page.$eval('#demo-frame', (e) => e.getBoundingClientRect().width)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  const lvAfter = await page.evaluate(() => ({
    hidden: document.getElementById('demo').hidden,
    src: document.getElementById('demo-iframe').getAttribute('src'),
    back: document.activeElement.matches('.btn[data-live="divine"]'),
  }))
  check(
    'UX-27',
    `${kind}: "Open it live" frames the real site with a device toggle, Escape closes and unloads it`,
    lv.open &&
      lv.kind === 'Live site' &&
      /divinedetailingestimate\.com/.test(lv.src) &&
      /allow-same-origin/.test(lv.sandbox) &&
      /divinedetailingestimate\.com/.test(lv.openHref) &&
      lv.device === (kind === 'phone' ? 'phone' : 'desktop') &&
      lv.focus === 'demo-close' &&
      (kind === 'phone' || narrow < wide * 0.5) &&
      lvAfter.hidden &&
      lvAfter.src === 'about:blank' &&
      lvAfter.back === true,
    JSON.stringify({ lv, wide, narrow, lvAfter }),
  )
  await page.evaluate(() => document.getElementById('work').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(600)

  // film: open from the wall, chapters, results, focus and Escape
  const opener = await page.$('#live-grid [data-film="divine"]')
  await opener.click()
  await page.waitForTimeout(1500)
  const f1 = await page.evaluate(() => ({
    open: !document.getElementById('film').hidden,
    ch: document.getElementById('film').dataset.ch,
    focus: document.activeElement.id,
    locked: getComputedStyle(document.documentElement).overflow === 'hidden',
  }))
  await page.screenshot({ path: `${OUT}/${kind}-film-logo.png` })
  await page.click('#film-chapters [data-ch="1"]')
  await page.waitForTimeout(2800)
  const web = await page.evaluate(() => ({
    ch: document.getElementById('film').dataset.ch,
    img: !!document.querySelector('.fw-screen img.on')?.naturalWidth,
  }))
  await page.screenshot({ path: `${OUT}/${kind}-film-web.png` })
  await page.click('#film-chapters [data-ch="3"]')
  await page.waitForTimeout(2200)
  const sys = await page.evaluate(() => ({
    ch: document.getElementById('film').dataset.ch,
    kpis: [...document.querySelectorAll('.fs-system .res-kpis strong')].map((s) => s.textContent),
    src: document.querySelector('.fs-system .res-src')?.textContent || '',
    paused: document.getElementById('film-pause').dataset.state,
  }))
  await page.screenshot({ path: `${OUT}/${kind}-film-system.png` })
  // focus stays inside the film
  for (let i = 0; i < 14; i++) await page.keyboard.press('Tab')
  const inside = await page.evaluate(() => !!document.activeElement.closest('#film'))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  const f2 = await page.evaluate(() => ({
    hidden: document.getElementById('film').hidden,
    back: document.activeElement.dataset?.film,
    locked: document.documentElement.classList.contains('film-open'),
  }))
  check(
    'UX-23',
    `${kind}: project film opens, plays its chapters, traps focus, Escape closes and returns focus`,
    f1.open &&
      f1.ch === '0' &&
      f1.focus === 'film-close' &&
      f1.locked &&
      web.ch === '1' &&
      web.img &&
      sys.ch === '3' &&
      inside &&
      f2.hidden &&
      f2.back === 'divine' &&
      !f2.locked,
    JSON.stringify({ f1, web, f2 }),
  )
  check(
    'UX-24',
    `${kind}: Divine results match the ad account exactly, with source and period`,
    sys.kpis.join('|') === '29.1K|685|26|$35.80|$1.36' && /Ad Manager/.test(sys.src),
    sys.kpis.join(' · '),
  )

  // "see how the system works" hands off to the walkthrough with the matching scenario
  await page.click('#live-grid [data-film="wreck"]')
  await page.waitForTimeout(600)
  await page.click('#film-chapters [data-ch="3"]')
  await page.waitForTimeout(900)
  await page.click('[data-film-how]')
  await page.waitForTimeout(1600)
  const how = await page.evaluate(() => ({
    hidden: document.getElementById('film').hidden,
    scenario: JSON.parse(sessionStorage.getItem('sb-scope-v2') || '{}').scenarioId,
  }))
  check(
    'UX-25',
    `${kind}: film hands off to the matching walkthrough`,
    how.hidden && how.scenario === 'ops',
    JSON.stringify(how),
  )
  const ow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  check(
    'UX-19',
    `${kind}: no page errors or overflow after the showcase`,
    !errors.length && ow <= 0,
    errors.join(' | '),
  )
  await ctx.close()
}
for (const kind of ['desktop', 'phone']) {
  // live demo: the real ROC designer runs sandboxed, closes cleanly
  const { ctx, page, errors } = await open(kind)
  await page.evaluate(() =>
    document.getElementById('demo-grid').scrollIntoView({ behavior: 'instant', block: 'center' }),
  )
  await page.waitForTimeout(500)
  const launch = await page.$('#demo-grid .btn[data-demo="roc"]')
  await launch.click()
  await page.waitForTimeout(3500)
  const d = await page.evaluate(() => {
    const f = document.getElementById('demo-iframe')
    return {
      open: !document.getElementById('demo').hidden,
      ready: document.getElementById('demo').classList.contains('ready'),
      sandbox: f.getAttribute('sandbox'),
      focus: document.activeElement.id,
    }
  })
  const text = await page
    .frameLocator('#demo-iframe')
    .locator('body')
    .innerText()
    .catch(() => '')
  await page.screenshot({ path: `${OUT}/${kind}-demo.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  const after = await page.evaluate(() => ({
    hidden: document.getElementById('demo').hidden,
    back: document.activeElement.dataset?.demo,
    unlocked: !document.documentElement.classList.contains('film-open'),
  }))
  check(
    'UX-26',
    `${kind}: live demo runs the ROC designer sandboxed (no same-origin), Escape closes and returns focus`,
    d.open &&
      d.ready &&
      !/allow-same-origin/.test(d.sandbox) &&
      d.focus === 'demo-close' &&
      /Granite & shape/.test(text) &&
      after.hidden &&
      after.back === 'roc' &&
      after.unlocked &&
      !errors.length,
    JSON.stringify({ d, after, errors: errors.slice(0, 2) }),
  )
  await ctx.close()
}
for (const kind of ['desktop', 'phone']) {
  const { ctx, page, errors } = await open(kind)
  const removed = await page.evaluate(() =>
    ['featured', 'studio', 'teams', 'log'].filter((id) => document.getElementById(id)),
  )
  await page.evaluate(() => document.getElementById('systems').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(400)
  await page.click('#config-toggle [data-view="projects"]')
  await page.waitForTimeout(300)
  const views = await page.evaluate(() => ({
    packages: !document.getElementById('view-packages').hidden,
    projects: !document.getElementById('view-projects').hidden,
    builds: document.querySelectorAll('#builds [data-project]').length,
    steps: [...document.querySelectorAll('.find-steps a')].map((a) => a.getAttribute('href')),
  }))
  await page.screenshot({ path: `${OUT}/${kind}-find-projects.png` })
  const code = await page.$eval('#builds [data-project]', (b) => b.dataset.project)
  await page.click('#builds [data-project]')
  await page.waitForTimeout(1200)
  const sent = await page.evaluate((code) => {
    const r = document.getElementById('inquiry').getBoundingClientRect()
    return {
      scope: JSON.parse(sessionStorage.getItem('sb-scope') || localStorage.getItem('sb-scope') || '{}'),
      nearForm: r.top < innerHeight && r.bottom > 0,
      code,
    }
  }, code)
  check(
    'UX-28',
    `${kind}: one guided section: problem → story → packages/build/projects → form`,
    !removed.length &&
      !views.packages &&
      views.projects &&
      views.builds > 0 &&
      views.steps.join(' ') === '#start #how #systems #inquiry' &&
      sent.nearForm,
    JSON.stringify({ removed, views, nearForm: sent.nearForm }),
  )
  const luke = await page.evaluate(() => ({
    title: document.getElementById('luke-title')?.textContent,
    values: document.querySelectorAll('#luke .values li').length,
    cred: /Business Operations/.test(document.querySelector('#luke .cred')?.textContent || ''),
  }))
  check(
    'UX-29',
    `${kind}: founder section with values and education`,
    !!luke.title && luke.values === 4 && luke.cred,
    JSON.stringify(luke),
  )
  // legal pages: footer link, and direct links carrier reviewers can open
  await page.click('footer [data-legal="sms"]')
  await page.waitForTimeout(700)
  const sms = await page.$eval('#sheet-body', (b) => b.innerText)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(600)
  await page.goto(URL_ + '#privacy')
  await page.waitForTimeout(1200)
  const priv = await page.evaluate(() => ({
    open: document.getElementById('sheet').classList.contains('open'),
    text: document.getElementById('sheet-body').innerText,
  }))
  check(
    'UX-30',
    `${kind}: SMS terms and privacy policy open from the footer and from #privacy`,
    /Reply STOP/.test(sms) &&
      /HELP/.test(sms) &&
      /Message and data rates may apply/i.test(sms) &&
      /frequency varies/i.test(sms) &&
      priv.open &&
      /do not sell/i.test(priv.text),
    '',
  )
  const phone = await page.evaluate(() => ({
    footer: document.querySelector('footer a.foot-phone')?.getAttribute('href'),
    contact: document.querySelector('#inquiry .inq-call a')?.textContent,
  }))
  check(
    'UX-31',
    `${kind}: business phone in Contact, footer and SMS terms`,
    phone.footer === 'tel:+17726779221' &&
      phone.contact === '(772) 677-9221' &&
      /\(772\) 677-9221/.test(sms),
    JSON.stringify(phone),
  )
  check('UX-19', `${kind}: no page errors in find, founder and legal`, !errors.length, errors.join(' | '))
  await ctx.close()
}
{
  // reduced motion: the film still works, as cuts
  const { ctx, page, errors } = await open('phone', {}, { reducedMotion: 'reduce' })
  await page.evaluate(() => document.getElementById('work').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(400)
  await page.click('#demo-grid [data-film="veterans"]')
  await page.waitForTimeout(4200)
  const r = await page.evaluate(() => ({
    reduced: document.getElementById('film').classList.contains('reduced'),
    ch: +document.getElementById('film').dataset.ch,
    still: [...document.querySelectorAll('#live-grid video')].every((v) => !v.hasAttribute('autoplay')),
  }))
  check(
    'UX-08',
    'reduced motion: previews hold still, film advances with cuts',
    r.reduced && r.ch >= 1 && r.still && !errors.length,
    JSON.stringify(r),
  )
  await ctx.close()
}

await browser.close()
await server.close()
relay.close()
const failed = results.filter((r) => !r.pass)
console.log(
  `\n${results.length - failed.length}/${results.length} checks passed · screenshots in ${OUT}`,
)
process.exit(failed.length ? 1 : 0)
