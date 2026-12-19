// Wreck & Refine site behaviour. No dependencies.
// To send estimate requests straight into the CRM, set LEAD_ENDPOINT to a GoHighLevel
// Inbound Webhook URL (or Zapier / Make). On GHL pages it is set in window.WR_CONFIG.
// The form is sent as a simple form-encoded POST so no CORS preflight is needed.
const CFG = Object.assign({ LEAD_ENDPOINT: '' }, window.WR_CONFIG || {})
const LEAD_ENDPOINT = CFG.LEAD_ENDPOINT
const PHONE_SMS = '+15857275050'

{
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  // header height feeds the mega menu and sticky jump bar
  const top = $('.top')
  const root = document.documentElement.style
  const setTop = () => top && root.setProperty('--top-h', Math.max(0, top.getBoundingClientRect().bottom) + 'px')
  // fixed sizes for full-screen sections, so they do not grow while the notice strip scrolls away:
  // --top0 = header bottom with the page at the top (hero, page heads), --hdr-h = sticky header alone
  const setSizes = () => {
    if (!top) return
    root.setProperty('--hdr-h', top.offsetHeight + 'px')
    root.setProperty('--top0', top.getBoundingClientRect().bottom + scrollY + 'px')
    setTop()
  }
  setSizes()
  const topRO = new ResizeObserver(setSizes)
  if (top) topRO.observe(top)
  addEventListener('scroll', setTop, { passive: true })

  // services mega menu: link goes to All Services, chevron / hover opens the panel
  const svc = $('.svc')
  if (svc) {
    const btn = $('.chev', svc)
    let timer
    const open = (v) => { if (v) setTop(); svc.classList.toggle('open', v); btn.setAttribute('aria-expanded', v) }
    btn.addEventListener('click', () => open(!svc.classList.contains('open')))
    svc.addEventListener('mouseenter', () => { clearTimeout(timer); if (matchMedia('(hover:hover)').matches) open(true) })
    svc.addEventListener('mouseleave', () => { timer = setTimeout(() => open(false), 160) })
    $('.mega', svc).addEventListener('mouseenter', () => clearTimeout(timer))
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { open(false); document.body.classList.remove('menu-open') } })
    document.addEventListener('click', (e) => { if (!svc.contains(e.target)) open(false) })
    svc.addEventListener('focusout', (e) => { if (!svc.contains(e.relatedTarget)) open(false) })
  }

  // mobile drawer
  $$('[data-menu]').forEach((b) => b.addEventListener('click', () => {
    const on = document.body.classList.toggle('menu-open')
    $$('[data-menu]').forEach((x) => x.setAttribute('aria-expanded', on))
  }))
  $$('.drawer a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('menu-open')))

  // hero film: one cut for portrait screens, one for everything else. Plays muted, pausable.
  const hero = $('.hero')
  const film = hero && $('video', hero)
  if (hero) {
    const tall = matchMedia('(max-aspect-ratio: 4/5)').matches
    film.poster = hero.dataset[tall ? 'posterTall' : 'posterLand']
    film.src = hero.dataset[tall ? 'srcTall' : 'srcLand']
    const pp = $('.pp', hero)
    const icon = () => { pp.innerHTML = film.paused ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l14 8-14 8z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'; pp.setAttribute('aria-label', film.paused ? 'Play film' : 'Pause film') }
    pp.addEventListener('click', () => { film.paused ? film.play().catch(() => {}) : film.pause(); icon() })
    film.addEventListener('pause', icon)
    film.addEventListener('play', icon)
    if (reduce) { film.removeAttribute('autoplay'); film.pause() } else film.play().catch(() => {})
    icon()
  }

  // short estimate forms (home hero card + popup): same CRM payload fields as the full form
  const LEAD_KEY = 'wr-lead-sent'
  const leadSent = () => { try { return !!localStorage.getItem(LEAD_KEY) } catch { return false } }
  $$('form.qf').forEach((qf) => {
    const done = qf.nextElementSibling
    qf.addEventListener('submit', async (e) => {
      e.preventDefault()
      if (!qf.reportValidity()) return
      const f = qf.elements
      const service = f.service.selectedOptions[0].textContent, sid = f.service.value
      const data = { name: f.name.value.trim(), phone: f.phone.value.trim(), address: f.address.value.trim() }
      const text = [`Estimate request: ${data.name}`, `Phone: ${data.phone}`, `Service: ${service}`, data.address && `Where: ${data.address}`].filter(Boolean).join('\n')
      const btn = $('button[type=submit]', qf)
      let sent = false
      if (LEAD_ENDPOINT) {
        btn.disabled = true; btn.firstChild.textContent = 'Sending… '
        try {
          const [first_name, ...rest] = data.name.split(/\s+/)
          const body = new URLSearchParams({ ...data, first_name, last_name: rest.join(' '), email: '', property: '', timing: '', contact: '', details: '', services: service, source: qf.dataset.source || 'Website quick form', page: location.href })
          const res = await fetch(LEAD_ENDPOINT, { method: 'POST', mode: 'no-cors', body })
          sent = res.type === 'opaque' || res.ok
        } catch {}
        btn.disabled = false; btn.firstChild.textContent = 'Get my estimate '
      }
      $('.qf-done-t', done).textContent = sent ? 'Request sent.' : 'One tap to send it.'
      $('.qf-done-m', done).textContent = sent
        ? `Thanks, ${data.name.split(/\s+/)[0]}. The owner has it and will call you at ${data.phone}.`
        : 'Text it straight to the owner at (585) 727-5050. Your request is already written for you.'
      const sms = $('.qf-sms', done)
      sms.href = `sms:${PHONE_SMS}?&body=${encodeURIComponent(text)}`
      sms.hidden = sent
      $('.qf-more', done).href = (location.pathname.endsWith('.html') ? 'estimate.html' : '/estimate') + (sid && sid !== 'other' ? `?s=${sid}` : '')
      qf.hidden = true; done.hidden = false
      try { localStorage.setItem(LEAD_KEY, '1') } catch {}
    })
  })

  // popup: once the visitor has watched ~12s of the film (or after 25s on the page if it cannot play),
  // offer an estimate. Once per visit, never after a request is sent, never while the hero form is in use.
  const pop = $('.qpop')
  if (pop && typeof pop.showModal === 'function') {
    const SEEN = 'wr-qpop-seen'
    const seen = () => { try { return !!sessionStorage.getItem(SEEN) } catch { return false } }
    const heroForm = $('.hero form.qf')
    const busy = () => (heroForm && (heroForm.contains(document.activeElement) || [...heroForm.elements].some((el) => el.value && el.tagName !== 'BUTTON'))) || document.body.classList.contains('menu-open') || !!$('.lbx.on')
    let watched = 0, lastT = null, timer = null
    const open = () => {
      if (pop.open || seen() || leadSent() || document.hidden) return
      if (busy()) { clearTimeout(timer); timer = setTimeout(open, 8000); return }
      try { sessionStorage.setItem(SEEN, '1') } catch {}
      pop.showModal(); pop.classList.add('in'); pop.focus()
    }
    const close = () => { pop.classList.remove('in'); pop.close() }
    $('.qpop-x', pop).addEventListener('click', close)
    pop.addEventListener('click', (e) => { if (e.target === pop) close() })
    if (!seen() && !leadSent()) {
      if (film) film.addEventListener('timeupdate', () => {
        const t = film.currentTime
        if (lastT !== null && t > lastT && t - lastT < 1.5) watched += t - lastT
        lastT = t
        if (watched >= 12) open()
      })
      timer = setTimeout(() => { if (!film || film.paused) open() }, 25000)
    }
  }

  // "What we do" slide rail: stays on screen while the panels do, follows the panel in view,
  // and jumps to a panel on click. Panels stack (sticky), so their scroll positions are measured from the flow.
  const rail = $('.rail')
  if (rail) {
    const panels = $$('.panel'), head = $('.panels-head'), btns = $$('button', rail)
    const hdr = () => (top ? top.offsetHeight : 72)
    let tops = [], end = 0, cur = -1
    const measure = () => {
      let y = head.getBoundingClientRect().bottom + scrollY
      tops = panels.map((p) => { const t = y; y += p.offsetHeight; return t })
      end = y
    }
    const update = () => {
      const probe = scrollY + hdr() + innerHeight * 0.4
      rail.classList.toggle('show', probe >= tops[0] && scrollY + hdr() < end - innerHeight * 0.35)
      let i = 0
      tops.forEach((t, k) => { if (probe >= t) i = k })
      if (i === cur) return
      cur = i
      btns.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')))
      if (rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: btns[i].offsetLeft - (rail.clientWidth - btns[i].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
    }
    btns.forEach((b, k) => b.addEventListener('click', () => {
      measure()
      scrollTo({ top: tops[k] - hdr() + 2, behavior: reduce ? 'auto' : 'smooth' })
    }))
    measure(); update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', () => { measure(); cur = -1; update() })
    addEventListener('load', () => { measure(); update() })
  }

  // before / after: the range input drives the seam (keyboard and touch included)
  $$('.ba').forEach((ba) => {
    const r = $('input', ba)
    const set = () => ba.style.setProperty('--p', r.value + '%')
    r.addEventListener('input', set)
    set()
  })

  // cinematics: anything that starts below the fold waits off-stage (.pre) and plays when it scrolls in.
  // Things already on screen at load are left alone, so nothing flickers.
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target) }
    }), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' })
    const stage = (el) => { if (el.getBoundingClientRect().top > innerHeight * 0.9) { el.classList.add('pre'); io.observe(el) } }
    $$('.panel').forEach(stage)
    $$('.band .head2, .bas > .figure, .pairs > .figure, .gal figure, .svcs article, .catcard, .others a, .how > div, .winter .in > div, .faq > div').forEach((el) => { el.classList.add('rv'); stage(el) })
  }

  // panel background videos: load only when the panel comes into view, pick the cut for the screen shape,
  // pause when it leaves. Reduced-motion visitors keep the photo.
  const pvs = $$('.panel video.pv')
  if (pvs.length && 'IntersectionObserver' in window && !reduce) {
    const pio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) {
          const k = matchMedia('(max-aspect-ratio: 4/5)').matches ? 'Tall' : 'Land'
          v.poster = v.dataset['poster' + k]; v.src = v.dataset['src' + k]
        }
        const pr = v.play(); if (pr) pr.catch(() => {})
      } else v.pause()
    }), { threshold: 0.2 })
    pvs.forEach((v) => { v.addEventListener('playing', () => v.classList.add('on')); pio.observe(v) })
  }

  // home slideshow: tabs jump to a kind of work, arrows step through, the counter follows the swipe
  $$('[data-show]').forEach((sh) => {
    const tr = sh.querySelector('.show-track'), slides = [...sh.querySelectorAll('.show-slide')]
    const tabs = [...sh.querySelectorAll('.show-tabs button')], count = sh.querySelector('.show-count')
    const prev = sh.querySelector('.show-prev'), next = sh.querySelector('.show-next')
    const pad = (k) => String(k).padStart(2, '0')
    let cur = 0
    const step = () => (slides[1] ? slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left : 1)
    const show = (i) => { cur = i
      count.textContent = pad(i + 1) + ' / ' + pad(slides.length)
      prev.disabled = i === 0; next.disabled = i === slides.length - 1
      const g = slides[i].dataset.group
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.group === g)))
      const on = tabs.find((t) => t.dataset.group === g), row = on && on.parentElement
      if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: on.offsetLeft - row.offsetLeft - 20, behavior: 'smooth' })
    }
    const go = (i) => { i = Math.max(0, Math.min(slides.length - 1, i)); tr.scrollTo({ left: i * step(), behavior: reduce || Math.abs(i - cur) > 1 ? 'auto' : 'smooth' }); show(i) }
    prev.addEventListener('click', () => go(cur - 1)); next.addEventListener('click', () => go(cur + 1))
    tabs.forEach((t) => t.addEventListener('click', () => go(slides.findIndex((s) => s.dataset.group === t.dataset.group))))
    tr.addEventListener('keydown', (e) => { if (e.target.type === 'range') return
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1) } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1) } })
    let t
    tr.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => {
      const i = Math.round(tr.scrollLeft / step()); if (i !== cur && slides[i]) show(i) }, 80) }, { passive: true })
    show(0)
  })

  // full-screen photo viewer: every a.lb on the page, in page order; arrows, swipe, Esc
  const lbs = $$('a.lb')
  if (lbs.length) {
    const ico = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
    const box = document.createElement('div')
    box.className = 'lbx'
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-modal', 'true')
    box.setAttribute('aria-label', 'Photo viewer')
    box.innerHTML = `<figure><img alt=""></figure><div class="bot"><p></p><span></span></div>
      <button class="x" type="button" aria-label="Close">${ico('M6 6l12 12M18 6L6 18')}</button>
      <button class="pv" type="button" aria-label="Previous photo">${ico('M15 6l-6 6 6 6')}</button>
      <button class="nx" type="button" aria-label="Next photo">${ico('M9 6l6 6-6 6')}</button>`
    ;(document.getElementById('wr-site') || document.body).appendChild(box)
    const im = $('img', box), cap = $('p', box), cnt = $('span', box)
    let i = 0, back = null
    const show = (k) => {
      i = (k + lbs.length) % lbs.length
      const a = lbs[i]
      im.src = a.getAttribute('href')
      im.alt = a.dataset.cap || ''
      cap.textContent = a.dataset.cap || ''
      cnt.textContent = `${i + 1} / ${lbs.length}`
      new Image().src = lbs[(i + 1) % lbs.length].getAttribute('href')
    }
    const open = (k) => { back = document.activeElement; show(k); box.classList.add('on'); document.documentElement.style.overflow = 'hidden'; $('.x', box).focus() }
    const close = () => { box.classList.remove('on'); document.documentElement.style.overflow = ''; back?.focus() }
    lbs.forEach((a, k) => a.addEventListener('click', (e) => { e.preventDefault(); open(k) }))
    $('.x', box).addEventListener('click', close)
    $('.pv', box).addEventListener('click', () => show(i - 1))
    $('.nx', box).addEventListener('click', () => show(i + 1))
    box.addEventListener('click', (e) => { if (e.target === box || e.target.tagName === 'FIGURE') close() })
    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('on')) return
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') show(i - 1)
      else if (e.key === 'ArrowRight') show(i + 1)
    })
    let x0 = null
    box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX }, { passive: true })
    box.addEventListener('touchend', (e) => {
      if (x0 === null) return
      const dx = e.changedTouches[0].clientX - x0
      if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1))
      x0 = null
    })
  }

  // estimate form
  const form = $('#estimate-form')
  if (form) {
    const want = new URLSearchParams(location.search).get('s') || location.hash.slice(1)
    if (want) {
      const box = form.querySelector(`input[name=services][value="${CSS.escape(want)}"]`)
      if (box) box.checked = true
    }
    try {
      const saved = JSON.parse(localStorage.getItem('wr-estimate') || 'null')
      if (saved) for (const [k, val] of Object.entries(saved)) {
        const el = form.elements[k]
        if (el && !(el instanceof RadioNodeList) && el.type !== 'checkbox' && !el.value) el.value = val
      }
    } catch {}
    form.addEventListener('input', () => {
      try {
        const d = {}
        for (const k of ['name', 'phone', 'email', 'address', 'details']) d[k] = form.elements[k].value
        localStorage.setItem('wr-estimate', JSON.stringify(d))
      } catch {}
    })
    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const err = $('#svc-err')
      const services = $$('input[name=services]:checked', form).map((x) => x.dataset.label)
      err.classList.toggle('show', !services.length)
      if (!form.reportValidity() || !services.length) return
      const f = form.elements
      const data = {
        name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(),
        address: f.address.value.trim(), property: f.property.value, timing: f.timing.value,
        contact: f.contact.value, services, details: f.details.value.trim(),
      }
      const text = [
        `Estimate request: ${data.name}`,
        `Phone: ${data.phone}${data.email ? ' · ' + data.email : ''}`,
        `Property: ${data.address} (${data.property})`,
        `Services: ${services.join(', ')}`,
        `Timing: ${data.timing} · Prefers: ${data.contact}`,
        data.details && `Notes: ${data.details}`,
      ].filter(Boolean).join('\n')
      const done = $('#done'), btn = $('button[type=submit]', form)
      let sent = false
      if (LEAD_ENDPOINT) {
        btn.disabled = true; btn.textContent = 'Sending…'
        try {
          const [first_name, ...rest] = data.name.split(/\s+/)
          const body = new URLSearchParams({ ...data, first_name, last_name: rest.join(' '), services: services.join(', '), source: 'Website estimate form', page: location.href })
          const res = await fetch(LEAD_ENDPOINT, { method: 'POST', mode: 'no-cors', body })
          sent = res.type === 'opaque' || res.ok
        } catch {}
        btn.disabled = false; btn.textContent = 'Send my request'
      }
      $('#done-title').textContent = sent ? 'Request sent.' : 'One tap to send it.'
      $('#done-msg').textContent = sent
        ? 'The owner has your request and will reach out the way you asked. If it is urgent, call (585) 727-5050.'
        : 'Text this straight to the owner at (585) 727-5050 and you will hear back. Your request is filled in below.'
      $('#done-text').textContent = text
      $('#done-sms').href = `sms:${PHONE_SMS}?&body=${encodeURIComponent(text)}`
      $('#done-sms').hidden = sent
      done.classList.add('show')
      form.hidden = true
      done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      try { localStorage.removeItem('wr-estimate') } catch {}
    })
    $('#done-copy')?.addEventListener('click', async (e) => {
      try { await navigator.clipboard.writeText($('#done-text').textContent); e.target.textContent = 'Copied' } catch { e.target.textContent = 'Select the text to copy' }
    })
    $('#done-edit')?.addEventListener('click', () => { form.hidden = false; $('#done').classList.remove('show') })
  }
}
