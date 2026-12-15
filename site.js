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

  // hero film: pick the cut for the screen shape, keep the caption in step with the seam
  const hero = $('.hero')
  if (hero) {
    const v = $('video', hero)
    const tall = matchMedia('(max-aspect-ratio: 4/5)').matches
    const cut = JSON.parse(hero.dataset[tall ? 'tall' : 'land'])
    v.poster = hero.dataset[tall ? 'posterTall' : 'posterLand']
    v.src = hero.dataset[tall ? 'srcTall' : 'srcLand']
    const state = $('.state', hero), label = $('.state b', hero), title = $('.reel .t', hero)
    const ticks = $('.ticks', hero)
    ticks.innerHTML = cut.map(() => '<span><b></b></span>').join('')
    const bars = $$('b', ticks)
    const WIPE_MID = 1.9 // seconds into a scene when the seam is half way
    let last = -1
    const tick = () => {
      const t = v.currentTime || 0
      let i = cut.length - 1
      for (let k = 0; k < cut.length; k++) if (t >= cut[k].t && t < cut[k].t + cut[k].dur) { i = k; break }
      const s = cut[i], lt = t - s.t
      const refined = !s.wipe || lt > WIPE_MID
      if (i !== last) { title.textContent = s.title; last = i }
      state.classList.toggle('on', refined)
      label.textContent = refined ? 'Refined' : 'Wrecked'
      bars.forEach((b, k) => { b.style.width = k < i ? '100%' : k > i ? '0' : Math.min(100, (lt / s.dur) * 100) + '%' })
      if (!v.paused) requestAnimationFrame(tick)
    }
    v.addEventListener('play', () => requestAnimationFrame(tick))
    v.addEventListener('seeked', tick)
    const pp = $('.pp', hero)
    const icon = () => { pp.innerHTML = v.paused ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l14 8-14 8z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'; pp.setAttribute('aria-label', v.paused ? 'Play film' : 'Pause film') }
    pp.addEventListener('click', () => { v.paused ? v.play().catch(() => {}) : v.pause(); icon() })
    v.addEventListener('pause', icon)
    v.addEventListener('play', icon)
    if (reduce) { v.removeAttribute('autoplay'); v.pause() } else v.play().catch(() => {})
    icon(); tick()
  }


  // VSL: poster + play button; the vertical cut on phones, widescreen elsewhere
  // VSL: full-screen, silent with burned-in captions, so it plays muted whenever it is on screen
  // and pauses when it leaves. Portrait screens get the 9:16 cut.
  const vs = $('.vsl')
  if (vs) {
    const vid = $('video', vs), tallQ = matchMedia('(max-aspect-ratio: 4/5)')
    let userPaused = false
    vid.muted = true; vid.playsInline = true
    const pick = () => {
      const t = tallQ.matches, src = vs.dataset[t ? 'tall' : 'land']
      const poster = vs.dataset[t ? 'posterTall' : 'posterLand']
      vid.poster = poster; vs.style.backgroundImage = `url(${poster})`
      if (vid.dataset.src !== src) {
        const at = vid.currentTime || 0, was = !vid.paused
        vid.dataset.src = src; vid.src = src
        if (at) vid.currentTime = at
        if (was) vid.play().catch(() => {})
      }
    }
    pick(); tallQ.addEventListener?.('change', pick)
    const play = () => vid.play().catch(() => {})
    vid.addEventListener('play', () => vs.classList.add('playing'))
    vid.addEventListener('pause', () => vs.classList.remove('playing'))
    vid.addEventListener('timeupdate', () => vid.duration && vs.style.setProperty('--t', (vid.currentTime / vid.duration) * 100 + '%'))
    const pp = $('.vpp', vs)
    pp.addEventListener('click', () => {
      if (vid.paused) { userPaused = false; play() } else { userPaused = true; vid.pause() }
    })
    vid.addEventListener('play', () => pp.setAttribute('aria-label', 'Pause video'))
    vid.addEventListener('pause', () => pp.setAttribute('aria-label', 'Play video'))
    vid.addEventListener('click', () => pp.click())
    $('.vre', vs).addEventListener('click', () => { userPaused = false; vid.currentTime = 0; play() })
    $('.vfs', vs).addEventListener('click', () => {
      userPaused = false; play()
      const el = vs.requestFullscreen ? vs : vs.webkitRequestFullscreen ? vs : null
      try {
        if (document.fullscreenElement) document.exitFullscreen()
        else if (el) (el.requestFullscreen || el.webkitRequestFullscreen).call(el)
        else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen()
      } catch {}
    })
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !userPaused && !reduce) play()
        else if (!e.isIntersecting) vid.pause()
      }, { threshold: 0.4 }).observe(vs)
    }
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
