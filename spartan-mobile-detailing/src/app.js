/* Spartan Mobile Detailing — site interactions. Vanilla JS, no dependencies. */
(function () {
  'use strict';
  var root = document.querySelector('.smd');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  /* ---------- Full-bleed inside GoHighLevel ----------
     GHL wraps custom code in section/row/column containers with max-widths, padding,
     white backgrounds and sometimes overflow:hidden or transforms (which break sticky and
     fixed elements). Neutralise every wrapper between this block and <body>, then pin
     the block to the full viewport width. */
  (function fullBleed() {
    var html = document.documentElement, body = document.body;
    html.style.background = body.style.background = '#06080b';
    html.style.overflowX = 'hidden';
    body.style.margin = '0';
    for (var el = root.parentElement; el && el !== body && el !== html; el = el.parentElement) {
      var cs = getComputedStyle(el), s = el.style;
      s.setProperty('max-width', 'none', 'important');
      s.setProperty('width', '100%', 'important');
      s.setProperty('padding', '0', 'important');
      s.setProperty('margin-left', '0', 'important');
      s.setProperty('margin-right', '0', 'important');
      s.setProperty('margin-top', '0', 'important');
      s.setProperty('margin-bottom', '0', 'important');
      s.setProperty('background', 'transparent', 'important');
      s.setProperty('border', '0', 'important');
      s.setProperty('box-shadow', 'none', 'important');
      if (cs.overflow !== 'visible' || cs.overflowX !== 'visible' || cs.overflowY !== 'visible') s.setProperty('overflow', 'visible', 'important');
      if (cs.transform !== 'none') s.setProperty('transform', 'none', 'important');
      if (cs.filter !== 'none') s.setProperty('filter', 'none', 'important');
      if (cs.contain !== 'none' && cs.contain) s.setProperty('contain', 'none', 'important');
    }
    function fit() {
      root.style.marginLeft = ''; root.style.width = ''; root.style.maxWidth = '';
      var vw = html.clientWidth, left = root.getBoundingClientRect().left;
      if (Math.abs(left) > 0.5 || Math.abs(root.offsetWidth - vw) > 0.5) {
        root.style.maxWidth = 'none'; root.style.width = vw + 'px'; root.style.marginLeft = (-left) + 'px';
      }
    }
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
  })();

  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    sget: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    sset: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Cinematic logo intro ---------- */
  var intro = $('.intro');
  var hero = $('.hero');
  function revealHero() { if (hero) hero.classList.add('in'); }
  if (intro) {
    var shine = $('.shine', intro);
    if (shine) shine.style.setProperty('--logo-mask', 'url("' + intro.dataset.logo + '")');
    if (reduce || store.sget('smd_intro')) {
      intro.classList.add('gone'); revealHero();
    } else {
      store.sset('smd_intro', '1');
      document.documentElement.style.overflow = 'hidden';
      var done = false;
      var finish = function () {
        if (done) return; done = true;
        intro.classList.add('out');
        document.documentElement.style.overflow = '';
        setTimeout(revealHero, 250);
        setTimeout(function () { intro.classList.add('gone'); }, 1200);
      };
      intro.addEventListener('click', finish);
      setTimeout(finish, 3100);
    }
  } else { setTimeout(revealHero, 60); }

  /* ---------- Home film (VSL): work footage → logo → contact → quote ---------- */
  var film = $('[data-vsl]');
  if (film) (function (sec) {
    var v = $('.vsl-video', sec), cap = $('.vsl-cap', sec), cN = $('.n', cap), cK = $('.k', cap), cH = $('.h', cap),
      bar = $('.vsl-prog i', sec), skip = $('.vsl-skip', sec), play = $('.vsl-play', sec), replay = $('.vsl-replay', sec),
      logo = $('.vsl-logo', sec), cues = [], ci = -1, ended = false, timer = 0;
    try { cues = JSON.parse(sec.dataset.cues || '[]'); } catch (e) {}
    var lshine = logo && $('.shine', logo);
    if (lshine) lshine.style.setProperty('--logo-mask', 'url("' + logo.dataset.logo + '")');
    var tall = window.innerWidth / window.innerHeight < 0.85;
    v.poster = tall ? v.dataset.posterTall : v.dataset.posterWide;
    v.src = tall ? v.dataset.tall : v.dataset.wide;
    v.muted = true; v.playsInline = true;
    var pad = function (x) { return (x < 10 ? '0' : '') + x; };
    function cue(i) {
      if (i === ci) return; ci = i;
      cap.classList.remove('on'); clearTimeout(timer);
      if (i < 0 || ended) return;
      timer = setTimeout(function () {
        cN.textContent = pad(i + 1) + ' / ' + pad(cues.length); cK.textContent = cues[i].k; cH.textContent = cues[i].h;
        cap.classList.add('on');
      }, 140);
    }
    function toEnd() { try { if (v.duration) v.currentTime = Math.max(0, v.duration - 0.05); } catch (e) {} }
    function finale(instant) {
      if (ended) return; ended = true;
      v.pause(); cue(-1); cap.classList.remove('on');
      sec.classList.remove('playing'); sec.classList.add('done');
      if (instant) sec.classList.add('instant');
      skip.hidden = true; play.hidden = true;
      store.sset('smd_film', '1'); store.sset('smd_intro', '1');
      if (v.readyState >= 1) toEnd(); else v.addEventListener('loadedmetadata', toEnd, { once: true });
      window.removeEventListener('scroll', scrollSkip);
    }
    function start() {
      ended = false; ci = -1; sec.classList.remove('done', 'instant');
      try { v.currentTime = 0; } catch (e) {}
      skip.hidden = false; play.hidden = true;
      var p = v.play();
      sec.classList.add('playing');
      if (p && p.catch) p.catch(function () { sec.classList.remove('playing'); play.hidden = false; });
      window.addEventListener('scroll', scrollSkip, { passive: true });
    }
    // Scrolling down while the film plays moves straight to the logo + quote (no layout jump: content is already in place).
    function scrollSkip() { if (!ended && (window.scrollY || 0) > window.innerHeight * 0.22) finale(); }
    v.addEventListener('timeupdate', function () {
      var t = v.currentTime, d = v.duration || +sec.dataset.duration || 1, i = -1;
      for (var j = 0; j < cues.length; j++) if (t >= cues[j].t) i = j;
      cue(i);
      if (bar) bar.style.transform = 'scaleX(' + Math.min(t / d, 1).toFixed(4) + ')';
      if (t > d - 1.2) cap.classList.remove('on');
    });
    v.addEventListener('ended', function () { finale(); });
    skip.addEventListener('click', function () { finale(); });
    play.addEventListener('click', start);
    replay.addEventListener('click', function () {
      if ((window.scrollY || 0) > 10) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(start, (window.scrollY || 0) > 10 ? 450 : 0);
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
      if (ended) return;
      if (en[0].isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    }, { threshold: 0.35 }).observe(sec);
    if (reduce || store.sget('smd_film')) finale(true); else start();
  })(film);

  /* ---------- Header, drawer, mega menu ---------- */
  var hdr = $('.hdr'), mbar = $('.mbar'), lastY = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (hdr) {
      hdr.classList.toggle('solid', y > 40);
      hdr.classList.toggle('hide', y > 500 && y > lastY + 4 && !root.classList.contains('menu-open'));
      if (y < lastY - 4) hdr.classList.remove('hide');
    }
    if (mbar) mbar.classList.toggle('show', y > 420);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = $('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  });
  $$('.drawer a').forEach(function (a, i) {
    a.style.transitionDelay = (0.15 + i * 0.025) + 's';
    a.addEventListener('click', function () { root.classList.remove('menu-open'); document.documentElement.style.overflow = ''; });
  });
  $$('.nav [data-menu]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var li = btn.parentElement, open = !li.classList.contains('open');
      li.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', function (e) {
    $$('.nav li.open').forEach(function (li) { if (!li.contains(e.target)) li.classList.remove('open'); });
  });

  /* ---------- Scroll reveal ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else { $$('[data-reveal]').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- Parallax (hero media & tagged elements) ---------- */
  var px = $$('[data-parallax]');
  if (px.length && !reduce) {
    var ticking = false;
    var runPx = function () {
      var vh = window.innerHeight;
      px.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var speed = parseFloat(el.dataset.parallax) || 0.15;
        var off = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = 'translate3d(0,' + off.toFixed(1) + 'px,0) scale(1.08)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(runPx); } }, { passive: true });
    runPx();
  }

  /* ---------- Sticky showcase image swap ---------- */
  var figs = $$('.show-media figure'), items = $$('.show-item');
  if (figs.length && 'IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = items.indexOf(en.target);
        items.forEach(function (it, j) { it.classList.toggle('on', j === i); });
        figs.forEach(function (f, j) { f.classList.toggle('on', j === i); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.forEach(function (it) { sio.observe(it); });
  }

  /* ---------- Card spotlight follow ---------- */
  $$('.scard').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Count-up stats ---------- */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length, t0 = null;
        cio.unobserve(el);
        if (reduce) { el.textContent = end.toFixed(dec) + (el.dataset.suffix || ''); return; }
        var step = function (t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 4);
          el.textContent = (end * e).toFixed(dec) + (el.dataset.suffix || '');
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- Videos: play only while visible ---------- */
  var vids = $$('video[data-auto]');
  if (vids.length && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (!v.src && v.dataset.src) v.src = v.dataset.src;
          if (!reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        } else { v.pause(); }
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { v.muted = true; vio.observe(v); });
  }

  /* ---------- Gallery filter + lightbox ---------- */
  $$('.gal-filter').forEach(function (bar) {
    var scope = bar.parentElement;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', bar).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var f = b.dataset.filter;
      $$('.gitem', scope).forEach(function (g) {
        g.classList.toggle('hide', f !== 'all' && (' ' + g.dataset.tags + ' ').indexOf(' ' + f + ' ') < 0);
      });
    });
  });
  var lb = $('.lb');
  if (lb) {
    var lbImg = $('img', lb), lbCap = $('p', lb), list = [], idx = 0;
    var show = function (i) {
      idx = (i + list.length) % list.length;
      var g = list[idx], im = $('img', g);
      lbImg.src = g.dataset.full || im.currentSrc || im.src; lbImg.alt = im.alt; lbCap.textContent = im.alt;
    };
    root.addEventListener('click', function (e) {
      var g = e.target.closest('.gitem'); if (!g) return;
      list = $$('.gitem', g.parentElement).filter(function (x) { return !x.classList.contains('hide'); });
      show(list.indexOf(g)); lb.classList.add('open'); $('.x', lb).focus();
    });
    var closeLb = function () { lb.classList.remove('open'); };
    $('.x', lb).addEventListener('click', closeLb);
    $('.prev', lb).addEventListener('click', function () { show(idx - 1); });
    $('.next', lb).addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---------- Quote slider form ---------- */
  // Read at send time, so a webhook URL set by GHL's header/footer tracking code works whenever it loads.
  function hookUrl() { return (window.SMD_WEBHOOK_URL || root.dataset.webhook || '').trim(); }
  var CONDITION = ['Well kept — light clean', 'Normal daily use', 'Needs some love', 'Heavily soiled', 'Full restoration'];

  function savedContact() { try { return JSON.parse(store.get('smd_contact') || 'null') || {}; } catch (e) { return {}; } }
  function setFirstName(name) {
    var f = (name || '').trim().split(/\s+/)[0];
    $$('[data-fname]').forEach(function (el) { el.textContent = f ? ', ' + f : ''; });
  }
  setFirstName(savedContact().full_name);
  var leadSeq = 0;

  function initForm(form) {
    var slides = $$('.qslide', form), track = $('.qslides', form), bar = $('.qprog i', form),
      lbl = $('.qstep-label', form), back = $('.back', form), next = $('.next', form), msg = $('.qmsg', form),
      total = slides.length - 1, cur = 0, // last slide = success
      leadId = 'smd-' + Date.now().toString(36) + '-' + (++leadSeq) + Math.random().toString(36).slice(2, 7), captured = false;
    var range = $('input[type=range]', form), out = $('.range output', form);
    function setRange() {
      if (!range) return;
      var v = +range.value; range.style.setProperty('--p', ((v - 1) / 4 * 100) + '%');
      out.textContent = CONDITION[v - 1];
    }
    if (range) { range.addEventListener('input', setRange); setRange(); }
    function go(i) {
      cur = Math.max(0, Math.min(i, total));
      track.style.transform = 'translateX(' + (-100 * cur) + '%)';
      var vp = track.parentElement, sh = slides[cur].offsetHeight; if (vp) vp.style.height = sh ? sh + 'px' : '';
      if (bar) bar.style.width = (cur >= total ? 100 : ((cur + 1) / total) * 100) + '%';
      if (lbl) lbl.textContent = cur >= total ? 'Sent' : 'Step ' + (cur + 1) + ' of ' + total + ' — ' + slides[cur].dataset.title;
      if (back) back.hidden = cur === 0 || cur >= total;
      if (next) { next.hidden = cur >= total; next.querySelector('b').textContent = cur === total - 1 ? 'Get My Free Quote' : 'Continue'; }
      slides.forEach(function (s, j) { s.setAttribute('aria-hidden', j !== cur); s.inert = j !== cur; });
      if (msg) msg.textContent = '';
      var first = slides[cur].querySelector('input:not([type=hidden]),select,textarea');
      if (first && form.closest('.qmodal.open') && window.innerWidth > 640) setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
    }
    function valid() {
      var s = slides[cur], ok = true;
      if (s.dataset.need === 'vehicle' && !$('input[name=vehicle]:checked', form)) { msg.textContent = 'Choose what we are detailing.'; ok = false; }
      if (s.dataset.need === 'service' && !$('input[name=services]:checked', form)) { msg.textContent = 'Pick at least one service.'; ok = false; }
      $$('[required]', s).forEach(function (f) {
        var bad = !f.value.trim() ||
          (f.type === 'email' && f.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) ||
          (f.type === 'tel' && f.value.replace(/\D/g, '').length < 10) ||
          (f.type === 'checkbox' && !f.checked);
        var wrap = f.closest('.field'); if (wrap) wrap.classList.toggle('err', bad);
        if (bad) { ok = false; if (msg) msg.textContent = f.type === 'checkbox' ? 'Please agree so we can text or call you with your quote.' : 'Please complete the highlighted fields.'; }
      });
      return ok;
    }
    form.addEventListener('input', function (e) {
      var w = e.target.closest && e.target.closest('.field.err'); if (w) w.classList.remove('err');
      if (msg && !$('.field.err', slides[cur])) msg.textContent = '';
    });
    window.addEventListener('resize', function () { var vp = track.parentElement, sh = slides[cur].offsetHeight; if (vp) vp.style.height = sh ? sh + 'px' : ''; });
    // auto-advance after choosing a vehicle (slider feel)
    $$('input[name=vehicle]', form).forEach(function (r) {
      r.addEventListener('change', function () { if (slides[cur].dataset.need === 'vehicle') setTimeout(function () { go(cur + 1); }, 320); });
    });
    var phone = $('input[type=tel]', form);
    if (phone) phone.addEventListener('input', function () {
      var d = phone.value.replace(/\D/g, '').slice(0, 11); if (d.length === 11 && d[0] === '1') d = d.slice(1);
      phone.value = d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6, 10) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d;
    });
    if (back) back.addEventListener('click', function () { go(cur - 1); });
    if (next) next.addEventListener('click', function () {
      if (!valid()) return;
      if (slides[cur].dataset.title === 'Contact') remember();
      if (cur === total - 1) submit();
      else {
        if (slides[cur].dataset.capture && !captured) { captured = true; send(payload('contact_captured')).catch(function () {}); }
        go(cur + 1);
      }
    });
    function remember() {
      var c = { full_name: fieldVal('full_name'), phone: fieldVal('phone'), email: fieldVal('email') };
      store.set('smd_contact', JSON.stringify(c)); setFirstName(c.full_name);
    }
    function fieldVal(n) { var f = form.elements[n]; return f ? (f.value || '').trim() : ''; }
    form.prefill = function () {
      var c = savedContact();
      ['full_name', 'phone', 'email'].forEach(function (n) { var f = form.elements[n]; if (f && !f.value && c[n]) f.value = c[n]; });
    };
    form.prefill();
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.type !== 'checkbox') { e.preventDefault(); next && next.click(); }
    });
    form.preset = function (vehicle, service) {
      if (vehicle) { var r = $('input[name=vehicle][value="' + vehicle + '"]', form); if (r) r.checked = true; }
      if (service) { var c = $('input[name=services][value="' + service + '"]', form); if (c) c.checked = true; }
      go(vehicle ? 1 : 0);
    };
    function payload(stage) {
      var fd = new FormData(form), data = {};
      fd.forEach(function (v, k) { data[k] = data[k] ? data[k] + ', ' + v : v; });
      var nm = (data.full_name || '').trim().split(/\s+/);
      var params = new URLSearchParams(location.search);
      return {
        stage: stage, lead_id: leadId,
        first_name: nm[0] || '', last_name: nm.slice(1).join(' '), full_name: (data.full_name || '').trim(),
        phone: data.phone || '', email: (data.email || '').trim(),
        vehicle_type: data.vehicle || '', services: data.services || '',
        vehicle_details: data.vehicle_details || '', vehicle_size: data.size || '',
        condition: stage === 'contact_captured' ? '' : CONDITION[(+data.condition || 2) - 1], city: data.city || '', address: data.address || '',
        preferred_date: data.date || '', notes: data.notes || '',
        sms_consent: data.consent ? 'yes' : 'no', source: form.dataset.source || 'Website quote slider', page_url: location.href, page_title: document.title,
        utm_source: params.get('utm_source') || '', utm_medium: params.get('utm_medium') || '', utm_campaign: params.get('utm_campaign') || '',
        submitted_at: new Date().toISOString()
      };
    }
    function send(p) {
      var url = hookUrl();
      if (!url) { console.warn('[Spartan] No webhook URL set — lead NOT sent. Payload:', p); return Promise.resolve(); }
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p), keepalive: true })
        .then(function (r) { if (!r.ok) throw new Error(r.status); console.info('[Spartan] Lead sent (' + p.stage + ')'); })
        .catch(function () {
          // CORS fallback: a simple form-encoded request the browser always allows
          return fetch(url, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(p), keepalive: true })
            .then(function () { console.info('[Spartan] Lead sent via fallback (' + p.stage + ')'); })
            .catch(function (e) { console.warn('[Spartan] Lead send failed', e); });
        });
    }
    function submit() {
      var p = payload('quote_completed');
      next.disabled = true; next.querySelector('b').textContent = 'Sending…';
      send(p).then(function () {
        store.set('smd_quote_sent', '1'); go(total); next.disabled = false;
        try { (window.dataLayer = window.dataLayer || []).push({ event: 'generate_lead', form: p.source, vehicle: p.vehicle_type }); } catch (e) {}
        try { if (window.fbq) window.fbq('track', 'Lead'); } catch (e) {}
      }).catch(function () {
        next.disabled = false; next.querySelector('b').textContent = 'Get My Free Quote';
        msg.textContent = 'Something went wrong. Please call or text (352) 870-9282.';
      });
    }
    go(0);
    return form;
  }
  var forms = $$('.qform').map(initForm);

  // Modal
  var modal = $('.qmodal'), mform = modal && $('.qform', modal), lastFocus = null;
  function openQuote(vehicle, service) {
    var inl0 = $('.qform.inline');
    if (!modal || inl0) { var inl = inl0; if (inl) { inl.scrollIntoView({ behavior: 'smooth', block: 'center' }); inl.preset && inl.preset(vehicle, service); } return; }
    lastFocus = document.activeElement;
    if (mform.prefill) mform.prefill();
    if (vehicle || service) mform.preset(vehicle, service);
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { var x = $('.x', modal); x && x.focus({ preventScroll: true }); }, 50);
  }
  function closeQuote() {
    if (!modal) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    store.set('smd_quote_dismissed', String(Date.now()));
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  window.SMDQuote = { open: openQuote, close: closeQuote };
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-quote]'); if (!t) return;
    e.preventDefault(); openQuote(t.dataset.vehicle, t.dataset.service);
  });
  if (modal) {
    $('.x', modal).addEventListener('click', closeQuote);
    $('.scrim', modal).addEventListener('click', closeQuote);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeQuote(); });
    // Auto pop-up for new visitors: after 9s or 40% scroll, not more than once every 3 days.
    var dismissed = +store.get('smd_quote_dismissed') || 0;
    var allowAuto = !root.dataset.noauto && !store.get('smd_quote_sent') && Date.now() - dismissed > 3 * 864e5;
    if (allowAuto) {
      var fired = false, fire = function () {
        if (fired || root.classList.contains('menu-open') || (lb && lb.classList.contains('open'))) return;
        fired = true; window.removeEventListener('scroll', onDepth); openQuote();
      };
      var onDepth = function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        if (h > 0 && window.scrollY / h > 0.4) fire();
      };
      setTimeout(fire, 9000);
      window.addEventListener('scroll', onDepth, { passive: true });
    }
  }

  // Footer year
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
