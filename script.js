/* SR Solutions – shared script. Every block checks that its elements exist, so one file works on all pages. */
(function () {
  'use strict';

  // Change these two values if the client's number or email changes
  // (also search the .html files for the old number and email).
  var WHATSAPP = '919217976077';
  var EMAIL = 'srsolutions160@gmail.com';

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* Footer year */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Mobile menu */
  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');
  if (toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (!e.target.closest('.site-header')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
  }

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header tightens after scrolling */
  var header = $('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Fade, stagger and wipe in on scroll */
  $$('.stagger, .draw').forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (el, i) { el.style.setProperty('--i', i % 8); });
  });
  var reveals = $$('.reveal, .stagger, .wipe, .draw');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* Smooth, weighted scrolling (Lenis, in /vendor) */
  var lenis = null;
  if (!still && window.Lenis) {
    lenis = new window.Lenis({ autoRaf: true, anchors: { offset: -(header ? header.offsetHeight : 0) - 16 }, lerp: 0.09 });
  }

  /* Photos drift up and down inside their frames as the page scrolls */
  var movers = still ? [] : $$('[data-depth], .page-hero > img, .cta-band > img, .commitment > img');
  var spinner = still ? null : $('.budget');
  if (movers.length || spinner) {
    var ticking = false;
    var drift = function () {
      var vh = window.innerHeight;
      movers.forEach(function (im) {
        var box = im.parentNode.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) return;
        var progress = (box.top + box.height / 2 - vh / 2) / vh; // -1 .. 1 across the screen
        var depth = +(im.dataset.depth || 70);
        im.style.setProperty('--py', (progress * -depth).toFixed(1) + 'px');
      });
      if (spinner) {
        var b = spinner.getBoundingClientRect();
        spinner.style.setProperty('--rot', (((b.top + b.height / 2) - vh / 2) / vh * -10).toFixed(2) + 'deg');
      }
      ticking = false;
    };
    drift();
    var queue = function () { if (!ticking) { ticking = true; requestAnimationFrame(drift); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
  }

  /* Home: hero slideshow and occasion carousel (Swiper, in /vendor) */
  var calm = still;
  if (window.Swiper && $('[data-hero]')) {
    var hero = new Swiper('[data-hero]', {
      effect: 'fade', fadeEffect: { crossFade: true }, loop: true, speed: calm ? 0 : 900,
      autoplay: calm ? false : { delay: 5000, disableOnInteraction: false },
      pagination: { el: '[data-hero] .swiper-pagination', clickable: true },
      navigation: { prevEl: '[data-hero-prev]', nextEl: '[data-hero-next]' }
    });
    var pause = $('[data-pause]');
    if (calm) pause.hidden = true;
    pause.addEventListener('click', function () {
      var stop = !pause.classList.contains('paused');
      pause.classList.toggle('paused', stop);
      pause.setAttribute('aria-label', stop ? 'Play slideshow' : 'Pause slideshow');
      if (stop) hero.autoplay.stop(); else hero.autoplay.start();
    });
    new Swiper('[data-occasions]', {
      slidesPerView: 'auto', speed: calm ? 0 : 500,
      navigation: { prevEl: '[data-prev]', nextEl: '[data-next]' }
    });
  }

  /* Home: preview the visitor's name or logo on products. Nothing is uploaded. */
  var preview = $('[data-preview]');
  if (preview) {
    var stamps = $$('.stamp', preview);
    var nameInput = $('#brand-name');
    var logoInput = $('#brand-logo');
    var logoUrl = '';
    var showName = function () {
      var name = nameInput.value.trim() || 'YOUR LOGO';
      stamps.forEach(function (el) {
        el.textContent = name;
        var size = Math.min(6.5, el.dataset.w / (name.length * 0.7));
        el.style.fontSize = size + 'cqw';
        if (el.scrollWidth > el.clientWidth) el.style.fontSize = size * el.clientWidth / el.scrollWidth + 'cqw';
      });
    };
    showName();
    nameInput.addEventListener('input', showName);
    $('form', preview).addEventListener('submit', function (e) { e.preventDefault(); });
    logoInput.addEventListener('change', function () {
      var file = logoInput.files[0];
      if (!file || file.type.indexOf('image/') !== 0) return;
      if (logoUrl) URL.revokeObjectURL(logoUrl);
      logoUrl = URL.createObjectURL(file);
      nameInput.value = '';
      stamps.forEach(function (el) {
        var im = new Image();
        im.alt = 'Your logo';
        im.src = logoUrl;
        el.replaceChildren(im);
      });
      logoInput.value = '';
    });
  }

  /* Product filter. Link straight to a filter with products.html?filter=bags */
  var products = $('[data-products]');
  if (products) {
    var buttons = $$('[data-filter]', products);
    var items = $$('[data-cat]', products);
    var count = $('[data-count]', products);
    var applyFilter = function (name) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === name)); });
      items.forEach(function (el) { el.hidden = name !== 'all' && el.dataset.cat.split(' ').indexOf(name) < 0; });
      var n = $$('.product-card:not([hidden])', products).length;
      count.textContent = n + (n === 1 ? ' category' : ' categories');
    };
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        applyFilter(b.dataset.filter);
        var url = new URL(location.href);
        url.hash = '';
        if (b.dataset.filter === 'all') url.searchParams.delete('filter'); else url.searchParams.set('filter', b.dataset.filter);
        try { history.replaceState(null, '', url); } catch (err) { /* opened as a local file */ }
        var top = products.getBoundingClientRect().top + window.scrollY - $('.site-header').offsetHeight;
        if (window.scrollY > top) { if (lenis) lenis.scrollTo(top, { immediate: true }); else window.scrollTo({ top: top }); }
      });
    });
    var wanted = new URLSearchParams(location.search).get('filter');
    if (buttons.some(function (b) { return b.dataset.filter === wanted; })) applyFilter(wanted);
  }

  /* Gallery lightbox (without JavaScript the photo simply opens) */
  var photos = $$('[data-lightbox]');
  if (photos.length && window.HTMLDialogElement) {
    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', 'Product photo');
    box.innerHTML = '<img alt=""><div><p></p><button class="btn btn-white btn-small" type="button">Close</button></div>';
    document.body.appendChild(box);
    photos.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var thumb = $('img', a);
        $('img', box).src = a.href;
        $('img', box).alt = thumb.alt;
        $('p', box).textContent = $('span', a).textContent;
        box.showModal();
        if (lenis) lenis.stop();
      });
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('button')) box.close(); });
    box.addEventListener('close', function () { if (lenis) lenis.start(); });
  }

  /* Enquiry form: opens WhatsApp or the email app with the details filled in */
  var form = $('#enquiry-form');
  if (form) {
    form.noValidate = true;
    var product = new URLSearchParams(location.search).get('product');
    if (product) {
      $$('option', form.elements.Product).forEach(function (o) { if (o.value === product) o.selected = true; });
    }

    var problem = function (el) {
      var v = el.value.trim();
      if (el.name === 'Name' && !v) return 'Enter your name.';
      if (el.name === 'Product' && !v) return 'Choose a product or service.';
      if (el.name === 'Phone') {
        var digits = v.replace(/\D/g, '').length;
        if (!v) return 'Enter your phone number.';
        if (digits < 10 || digits > 15) return 'Enter a phone number with at least 10 digits.';
      }
      if (el.name === 'Email' && !el.validity.valid) return 'Enter an email like name@company.com, or leave it blank.';
      if (el.name === 'Quantity' && !el.validity.valid) return 'Enter a whole number, 1 or more.';
      return '';
    };
    var check = function (el) {
      var out = document.getElementById(el.id + '-error');
      if (!out) return true;
      var msg = problem(el);
      out.textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      return !msg;
    };
    var fields = $$('input, select, textarea', form);
    fields.forEach(function (el) {
      el.addEventListener('input', function () { if (el.hasAttribute('aria-invalid')) check(el); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = fields.filter(function (el) { return !check(el); });
      if (bad.length) { bad[0].focus(); return; }

      var lines = fields.filter(function (el) { return el.value.trim(); })
        .map(function (el) { return el.name + ': ' + el.value.trim(); });
      var text = 'Hi SR Solutions, I would like a quote.\n\n' + lines.join('\n');
      var mail = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quote request: ' + form.elements.Product.value) +
        '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
      var chat = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
      var status = $('[data-status]', form);

      if (e.submitter && e.submitter.value === 'email') {
        location.href = mail;
        status.innerHTML = 'Your email app should open now. If it does not, <a target="_blank" rel="noopener">send it on WhatsApp</a>.';
        $('a', status).href = chat;
      } else {
        var win = window.open(chat, '_blank');
        if (win) win.opener = null; else location.href = chat;
        status.innerHTML = 'WhatsApp should open now. Press send there to finish. If it does not open, <a>send it by email</a>.';
        $('a', status).href = mail;
      }
    });
  }
})();
