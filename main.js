/* Sujittra Pankaraket — portfolio. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------ *
   * Language (TH / EN)
   * ------------------------------------------------------------------ */
  var DESC = {
    th: 'พอร์ตโฟลิโอของสุจิตรา ปานการะเกตุ — Product Owner, Product Analyst และ Product Manager ในกรุงเทพฯ ผลงานด้านระบบ CRM, DMS, POS, ระบบรับรองห้องปฏิบัติการ และระบบอัตโนมัติคลังสินค้า ตั้งแต่ TOR จนถึง go-live',
    en: 'Portfolio of Sujittra Pankaraket — Product Owner, Product Analyst and Product Manager in Bangkok. CRM, DMS, POS, laboratory accreditation and warehouse automation: from TOR to go-live.'
  };
  $$('img[data-alt-th]').forEach(function (img) { img.dataset.altEn = img.getAttribute('alt') || ''; });

  function setLang(l, persist) {
    root.dataset.lang = l;
    root.lang = l;
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', DESC[l]);
    $$('img[data-alt-th]').forEach(function (img) { img.alt = l === 'th' ? img.dataset.altTh : img.dataset.altEn; });
    if (persist) { try { localStorage.setItem('lang', l); } catch (e) { /* ignore */ } }
    measure();
    place();
    if (typeof lbRefresh === 'function') lbRefresh();
  }

  var langBtn = $('#langBtn');
  langBtn.addEventListener('click', function () {
    setLang(root.dataset.lang === 'th' ? 'en' : 'th', true);
  });

  /* ------------------------------------------------------------------ *
   * Mobile menu
   * ------------------------------------------------------------------ */
  var menuBtn = $('#menuBtn');
  var menu = $('#menu');
  function toggleMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }
  menuBtn.addEventListener('click', function () { toggleMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { toggleMenu(false); menuBtn.focus(); } });

  /* ------------------------------------------------------------------ *
   * Scroll-spy for the nav pill
   * ------------------------------------------------------------------ */
  var spyLinks = $$('[data-spy]');
  var spyTicking = false;
  function spyUpdate() {
    spyTicking = false;
    var line = window.innerHeight * 0.4, active = '';
    spyLinks.forEach(function (a) {
      var s = document.getElementById(a.dataset.spy);
      if (!s) return;
      var r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) active = a.dataset.spy;
    });
    spyLinks.forEach(function (a) { a.classList.toggle('is-active', a.dataset.spy === active); });
  }
  window.addEventListener('scroll', function () { if (!spyTicking) { spyTicking = true; requestAnimationFrame(spyUpdate); } }, { passive: true });
  spyUpdate();

  /* ------------------------------------------------------------------ *
   * Reveal on scroll (blur + rise)
   * ------------------------------------------------------------------ */
  var rvs = $$('.rv');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }

  /* ------------------------------------------------------------------ *
   * Hero scroll story: the sky frame folds into a header band
   * ------------------------------------------------------------------ */
  var story = $('.story');
  var frame = $('#frame');
  var copy1 = $('#heroCopy');
  var copy2 = $('#heroCopy2');
  var card = $('#heroCard');
  var grass = $('#grass');
  var hint = $('#scrollHint');
  var veil = $('#heroVeil');
  var bfly = $('#bfly'), bv = null, bDur = 0, bState = 0; // 0 idle, 1 loading, 2 ready, -1 unsupported

  function bflySrc() {
    var ua = navigator.userAgent;
    var ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var safari = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
    if (ios || safari) return 'assets/video/butterflies.mov';
    var t = document.createElement('video');
    return t.canPlayType && t.canPlayType('video/webm; codecs="vp9"') ? 'assets/video/butterflies.webm' : '';
  }
  function bflyLoad() {
    if (bState !== 0 || !bfly || reduce.matches) return;
    var c = navigator.connection;
    var src = bflySrc();
    if (!src || (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')))) { bState = -1; return; }
    bState = 1;
    bv = document.createElement('video');
    bv.muted = true; bv.defaultMuted = true; bv.playsInline = true; bv.preload = 'auto';
    bv.setAttribute('muted', ''); bv.setAttribute('playsinline', ''); bv.setAttribute('aria-hidden', 'true'); bv.tabIndex = -1;
    bv.disablePictureInPicture = true;
    bv.addEventListener('loadedmetadata', function () { bDur = bv.duration || 0; });
    bv.addEventListener('canplay', function () { bState = 2; if (storyOn) apply(cur); }, { once: true });
    bv.addEventListener('error', function () { bState = -1; bfly.remove(); });
    bv.src = src;
    bfly.appendChild(bv);
  }
  function bflyUpdate(p) {
    if (!bfly) return;
    var o = clamp((p - 0.01) / 0.14, 0, 1) * (1 - clamp((p - 0.72) / 0.22, 0, 1));
    bfly.style.opacity = o.toFixed(3);
    bfly.style.visibility = o > 0.01 ? 'visible' : 'hidden';
    bfly.style.transform = 'translateY(' + (30 - p * 52).toFixed(2) + '%) scale(' + (1 + p * 0.12).toFixed(3) + ')';
    if (p > 0.005 && bState === 0) bflyLoad();
    if (bState === 2 && bDur && o > 0.01 && !bv.seeking) {
      var t = clamp(p / 0.9, 0, 1) * (bDur - 0.05);
      if (Math.abs(bv.currentTime - t) > 0.025) bv.currentTime = t;
    }
  }
  window.addEventListener('load', function () { if (!reduce.matches) setTimeout(function () { if ('requestIdleCallback' in window) requestIdleCallback(bflyLoad, { timeout: 2500 }); else bflyLoad(); }, 1800); });
  var sky = $('.sky', frame);

  var storyOn = false;
  var M = { vh: 0, vw: 0, full: 0, compact: 0, D: 0, top: 0 };
  var cur = 0;       // smoothed progress
  var raf = 0;

  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function measure() {
    if (!storyOn) return;
    var vh = window.innerHeight, vw = window.innerWidth;
    M.vh = vh; M.vw = vw;
    M.full = Math.max(620, vh - 24);
    M.compact = vw < 640 ? 236 : clamp(Math.round(vh * 0.34), 260, 340);
    // scroll distance == height the frame loses, so the content below follows the frame with no blank band
    M.D = Math.round(M.full - M.compact);
    root.style.setProperty('--compact', M.compact + 'px');
    story.style.height = (M.D + M.compact + 12) + 'px';
    story.style.minHeight = '0';
    M.top = story.getBoundingClientRect().top + window.scrollY;
  }

  function apply(p) {
    var e = ease(p);
    // frame height follows the real scroll 1:1 (not the eased value) so nothing drifts away from it
    frame.style.setProperty('--fh', (M.full + (M.compact - M.full) * target()).toFixed(1) + 'px');

    var t1 = clamp(p / 0.28, 0, 1);
    copy1.style.opacity = String(1 - t1);
    copy1.style.filter = 'blur(' + (t1 * 14).toFixed(1) + 'px)';
    copy1.style.transform = 'translateY(' + (-t1 * 70).toFixed(1) + 'px)';
    copy1.style.visibility = t1 >= 1 ? 'hidden' : 'visible';

    var t2 = clamp((p - 0.52) / 0.38, 0, 1);
    copy2.style.opacity = String(t2);
    copy2.style.filter = 'blur(' + ((1 - t2) * 12).toFixed(1) + 'px)';
    copy2.style.transform = 'translateY(calc(-50% + ' + ((1 - t2) * 26).toFixed(1) + 'px))';
    copy2.setAttribute('aria-hidden', t2 > 0.5 ? 'false' : 'true');

    if (card) {
      var tc = clamp(p / 0.22, 0, 1);
      card.style.transform = 'translateX(-50%) translateY(' + (-tc * M.full * 0.2).toFixed(1) + 'px) scale(' + (1 - tc * 0.03).toFixed(3) + ')';
      card.style.opacity = String(Math.pow(1 - tc, 1.6));
      card.style.filter = 'blur(' + (tc * 8).toFixed(1) + 'px)';
      var bd = tc > 0.001 ? 'none' : '';
      card.style.backdropFilter = bd; card.style.webkitBackdropFilter = bd;
      card.style.visibility = tc >= 1 ? 'hidden' : 'visible';
    }
    var tg = clamp(p / 0.55, 0, 1);
    grass.style.transform = 'translateY(' + (tg * 3).toFixed(2) + '%)';
    grass.style.opacity = String(1 - Math.pow(tg, 1.15));
    sky.style.transform = 'translateY(' + (-p * 3).toFixed(2) + '%)';
    hint.style.opacity = String(1 - clamp(p / 0.08, 0, 1));
    if (veil) veil.style.opacity = String(Math.max(1 - t1, 0.7 * t2));
    bflyUpdate(p);
  }

  function target() { return clamp((window.scrollY - M.top) / M.D, 0, 1); }

  function tick() {
    raf = 0;
    var t = target();
    var d = t - cur;
    if (Math.abs(d) < 0.0006 || (t === 0 && cur < 0.03)) { cur = t; apply(cur); return; }
    cur += d * 0.14;
    apply(cur);
    raf = requestAnimationFrame(tick);
  }
  function place() { if (storyOn && !raf) raf = requestAnimationFrame(tick); }

  function enableStory() {
    if (storyOn || reduce.matches) return;
    storyOn = true;
    root.classList.add('js-story');
    measure();
    cur = target();
    apply(cur);
  }
  function disableStory() {
    if (!storyOn) return;
    storyOn = false;
    root.classList.remove('js-story');
    story.style.height = '';
    story.style.minHeight = '';
    frame.style.removeProperty('--fh');
    [copy1, copy2, card, grass, sky, hint, veil, bfly].forEach(function (el) { if (el) { el.removeAttribute('style'); } });
  }

  window.addEventListener('scroll', place, { passive: true });
  var lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener('resize', function () {
    var w = window.innerWidth, h = window.innerHeight;
    // ignore small vertical changes (mobile browser chrome showing/hiding)
    if (w === lastW && Math.abs(h - lastH) < 120) return;
    lastW = w; lastH = h;
    measure(); cur = target(); apply(cur);
  });
  window.addEventListener('load', function () { measure(); place(); });
  if (reduce.addEventListener) {
    reduce.addEventListener('change', function () { reduce.matches ? disableStory() : enableStory(); });
  }
  enableStory();

  /* ------------------------------------------------------------------ *
   * Tabs (How I work) with auto-play progress
   * ------------------------------------------------------------------ */
  var split = $('#tabs');
  var tabs = $$('.tab', split);
  var panels = $$('.tabpanel', split);
  var demos = $$('.demo', split);
  var bar = $('.tab-bar', split);
  var barFill = document.createElement('i');
  bar.appendChild(barFill);
  var DUR = 7;
  var idx = 0;
  var auto = split.hasAttribute('data-autoplay') && !reduce.matches;
  var visible = false;

  bar.style.setProperty('--dur', DUR + 's');

  function layoutBar() {
    var t = tabs[idx];
    bar.style.width = t.offsetWidth + 'px';
    bar.style.transform = 'translateX(' + t.offsetLeft + 'px)';
  }
  function runBar() {
    bar.classList.remove('run');
    if (auto && visible) {
      void bar.offsetWidth; // restart animation
      bar.classList.add('run');
    }
  }
  function select(i, focus) {
    idx = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, n) {
      var on = n === idx;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p, n) { p.hidden = n !== idx; p.classList.toggle('is-active', n === idx); });
    demos.forEach(function (d, n) { d.classList.toggle('is-active', n === idx); });
    if (focus) tabs[idx].focus();
    layoutBar();
    runBar();
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { auto = false; select(n); });
    t.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); auto = false; select(idx + 1, true); }
      else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); auto = false; select(idx - 1, true); }
      else if (k === 'Home') { e.preventDefault(); auto = false; select(0, true); }
      else if (k === 'End') { e.preventDefault(); auto = false; select(tabs.length - 1, true); }
    });
  });
  barFill.addEventListener('animationend', function () { if (auto) select(idx + 1); });
  window.addEventListener('resize', layoutBar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutBar);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      runBar();
    }, { threshold: 0.35 }).observe(split);
  } else { visible = true; }
  select(0);


  /* ------------------------------------------------------------------ *
   * Other works: filter
   * ------------------------------------------------------------------ */
  var fbtns = $$('.fbtn');
  var cards = $$('.oc');
  var live = $('#ow-live');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.f, n = 0;
      fbtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      cards.forEach(function (c) {
        var show = f === 'all' || c.dataset.cat.split(' ').indexOf(f) > -1;
        c.hidden = !show;
        if (show) { n++; c.classList.add('in'); }
      });
      if (live) live.textContent = (root.dataset.lang === 'th' ? 'แสดง ' + n + ' รายการ' : 'Showing ' + n + ' items');
    });
  });

  /* ------------------------------------------------------------------ *
   * Lightbox
   * ------------------------------------------------------------------ */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount');
  var lbPrev = $('#lbPrev'), lbNext = $('#lbNext'), lbClose = $('#lbClose');
  var lbItems = [], lbIdx = 0, lbOpener = null;

  function lbText(a) { return root.dataset.lang === 'th' ? (a.dataset.th || a.dataset.en || '') : (a.dataset.en || a.dataset.th || ''); }
  function lbSrc(a) { return (root.dataset.lang === 'th' && a.dataset.hrefTh) || a.getAttribute('href'); }
  function lbShow(i) {
    lbIdx = (i + lbItems.length) % lbItems.length;
    var a = lbItems[lbIdx];
    var t = lbText(a);
    lbImg.src = lbSrc(a);
    lb.classList.toggle('lb-wide', a.hasAttribute('data-wide'));
    var fig = lbImg.parentNode; if (fig) { fig.scrollLeft = 0; fig.scrollTop = 0; }
    lbImg.alt = t;
    lbCap.textContent = t;
    lbCount.textContent = (lbIdx + 1) + ' / ' + lbItems.length;
    [1, -1].forEach(function (d) {
      var n = lbItems[(lbIdx + d + lbItems.length) % lbItems.length];
      if (n && n !== a) { var p = new Image(); p.src = lbSrc(n); }
    });
  }
  function lbOpen(g, anchor, opener) {
    lbItems = $$('a.lb[data-g="' + g + '"]');
    if (!lbItems.length) return;
    lbOpener = opener || anchor || document.activeElement;
    var multi = lbItems.length > 1;
    lbPrev.hidden = lbNext.hidden = !multi;
    lb.hidden = false;
    document.body.classList.add('lb-open');
    lbShow(anchor ? lbItems.indexOf(anchor) : 0);
    lbClose.focus();
  }
  function lbShut() {
    if (lb.hidden) return;
    lb.hidden = true;
    lbImg.removeAttribute('src');
    document.body.classList.remove('lb-open');
    if (lbOpener && lbOpener.focus) lbOpener.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a.lb') : null;
    if (a && a.dataset.g) { e.preventDefault(); lbOpen(a.dataset.g, a, a); return; }
    var o = e.target.closest ? e.target.closest('[data-open-g]') : null;
    if (o) { e.preventDefault(); lbOpen(o.dataset.openG, null, o); }
  });
  window.lbRefresh = function () { if (!lb.hidden) lbShow(lbIdx); };
  lbClose.addEventListener('click', lbShut);
  lbPrev.addEventListener('click', function () { lbShow(lbIdx - 1); });
  lbNext.addEventListener('click', function () { lbShow(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-fig')) lbShut(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); lbShut(); }
    else if (e.key === 'ArrowRight' && lbItems.length > 1) { e.preventDefault(); lbShow(lbIdx + 1); }
    else if (e.key === 'ArrowLeft' && lbItems.length > 1) { e.preventDefault(); lbShow(lbIdx - 1); }
    else if (e.key === 'Tab') {
      var f = [lbClose, lbPrev, lbNext].filter(function (b) { return !b.hidden; });
      var i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null || lbItems.length < 2) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });


  /* ------------------------------------------------------------------ *
   * Resume preview: inline PDF where the browser can embed it, rendered page image otherwise
   * ------------------------------------------------------------------ */
  var rm = $('#rm');
  if (rm) {
    var rmPanel = $('#rmPanel'), rmClose = $('#rmClose'), rmFrame = $('#rmFrame'), rmPages = $('#rmPages'), rmImg = $('#rmImg');
    var rmDown = $('#rmDownload'), rmNew = $('#rmNew');
    var rmOpener = null, rmInerted = [];
    var rmPdf = rmDown.getAttribute('href');
    var rmIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var rmInline = !rmIOS && navigator.pdfViewerEnabled === true;

    function rmOpen(opener) {
      rmOpener = opener || document.activeElement;
      if (rmInline) {
        if (!rmFrame.getAttribute('src')) rmFrame.src = rmPdf + '#toolbar=0&navpanes=0&view=FitH';
        rmFrame.hidden = false; rmPages.hidden = true;
      } else {
        if (!rmImg.getAttribute('src')) rmImg.src = 'assets/resume/resume-page-1.webp';
        rmPages.hidden = false; rmFrame.hidden = true;
      }
      rm.hidden = false;
      document.body.classList.add('rm-open');
      rmInerted = Array.prototype.filter.call(document.body.children, function (el) { return el !== rm && el.tagName !== 'SCRIPT' && !el.hasAttribute('inert'); });
      rmInerted.forEach(function (el) { el.setAttribute('inert', ''); });
      rmClose.focus();
    }
    function rmShut() {
      if (rm.hidden) return;
      rm.hidden = true;
      document.body.classList.remove('rm-open');
      rmInerted.forEach(function (el) { el.removeAttribute('inert'); });
      rmInerted = [];
      if (rmOpener && rmOpener.focus) rmOpener.focus();
    }
    document.addEventListener('click', function (e) {
      var o = e.target.closest ? e.target.closest('[data-resume-open]') : null;
      if (o) { e.preventDefault(); rmOpen(o); }
    });
    rmClose.addEventListener('click', rmShut);
    rm.addEventListener('click', function (e) { if (e.target === rm) rmShut(); });
    document.addEventListener('keydown', function (e) {
      if (rm.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); rmShut(); }
      else if (e.key === 'Tab') {
        var f = [rmDown, rmNew, rmClose];
        var i = f.indexOf(document.activeElement);
        if (i === -1) { e.preventDefault(); f[0].focus(); return; }
        if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
  }


  /* ------------------------------------------------------------------ *
   * Case studies: switch (Agricultural Trading System / CRM & DMS / Online Laboratory Accreditation System) and expand / collapse
   * ------------------------------------------------------------------ */
  var caseEl = $('#case');
  if (caseEl) {
    var cTabs = $$('.case-switch [role="tab"]', caseEl);
    var cPanels = $$('.case-panel', caseEl);
    var cMores = $$('.case-more', caseEl);
    var cBtns = $$('.case-btn', caseEl);
    var cOpen = false;
    var cNames = { agri: 'agri', tmk: 'agri', crm: 'crm', lab: 'lab' };

    function cSetOpen(open, instant) {
      cOpen = open;
      if (instant) caseEl.classList.add('no-anim');
      caseEl.dataset.open = open ? 'true' : 'false';
      cMores.forEach(function (m) { if (open) m.removeAttribute('inert'); else m.setAttribute('inert', ''); });
      cBtns.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
      if (instant) { void caseEl.offsetHeight; caseEl.classList.remove('no-anim'); }
    }
    function cSelect(name, focus) {
      name = cNames[name] || 'agri';
      caseEl.dataset.active = name;
      cTabs.forEach(function (t) {
        var on = t.dataset.case === name;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      cPanels.forEach(function (p) { p.hidden = p.dataset.case !== name; });
    }
    function cScrollTop() {
      caseEl.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    }
    function cToggle() {
      var open = !cOpen;
      cSetOpen(open, false);
      if (!open) {
        var r = caseEl.getBoundingClientRect();
        if (r.top < 0 || r.top > 120) cScrollTop();
      }
    }
    cSetOpen(false, true);
    cSelect(caseEl.dataset.active || 'agri', false);

    cBtns.forEach(function (b) { b.addEventListener('click', cToggle); });
    cTabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        cSelect(t.dataset.case, false);
        try { history.replaceState(null, '', '#case-' + t.dataset.case); } catch (e) { /* ignore */ }
      });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (e.key === 'Home') d = -99; else if (e.key === 'End') d = 99;
        if (!d) return;
        e.preventDefault();
        var n = clamp(d === -99 ? 0 : d === 99 ? cTabs.length - 1 : (i + d + cTabs.length) % cTabs.length, 0, cTabs.length - 1);
        cSelect(cTabs[n].dataset.case, true);
        try { history.replaceState(null, '', '#case-' + cTabs[n].dataset.case); } catch (er) { /* ignore */ }
      });
    });

    function cFromHash(scroll) {
      var m = /^#case-(agri|tmk|crm|lab)$/.exec(location.hash);
      if (!m) return false;
      cSelect(m[1], false);
      cSetOpen(true, !scroll);
      if (scroll) cScrollTop();
      else setTimeout(cScrollTop, 350);
      return true;
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#case-"]') : null;
      if (!a) return;
      var m = /^#case-(agri|tmk|crm|lab)$/.exec(a.getAttribute('href'));
      if (!m) return;
      e.preventDefault();
      try { history.pushState(null, '', a.getAttribute('href')); } catch (er) { /* ignore */ }
      cFromHash(true);
    });
    window.addEventListener('hashchange', function () { cFromHash(true); });
    if (/^#case-(agri|tmk|crm|lab)$/.test(location.hash)) window.addEventListener('load', function () { cFromHash(false); });
  }

  /* ------------------------------------------------------------------ *
   * Init
   * ------------------------------------------------------------------ */
  setLang(root.dataset.lang === 'th' ? 'th' : 'en', false);
  window.__ready = true;
})();
