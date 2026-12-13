/* Bob & Co. (Bob & Co.) — site behaviour */

/* ===== Form delivery settings — fill ONE of these in before launch =====
   FORM_ENDPOINT: a form service URL (e.g. Formspree "https://formspree.io/f/xxxx").
                  Recommended: it emails each inquiry to the business and supports photo uploads.
   CONTACT_EMAIL: fallback — opens the visitor's email app with the message pre-filled
                  (photos can't be attached this way). */
var FORM_ENDPOINT = '';
var CONTACT_EMAIL = '';

(function () {
  document.documentElement.classList.remove('no-js');

  /* Mobile navigation */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  function setNavTop() {
    if (header) document.documentElement.style.setProperty('--nav-top', Math.max(0, header.getBoundingClientRect().bottom) + 'px');
  }
  function closeNav() {
    document.body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      setNavTop();
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) closeNav(); });
  }

  /* Services dropdown: Esc dismisses it without moving the pointer (WCAG 1.4.13) */
  document.querySelectorAll('.has-sub').forEach(function (li) {
    li.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { li.classList.add('sub-closed'); var a = li.querySelector('a'); if (a) a.focus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') li.classList.add('sub-closed'); });
    li.addEventListener('mouseleave', function () { li.classList.remove('sub-closed'); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) li.classList.remove('sub-closed'); });
  });

  /* Header shadow */
  function onScroll() {
    if (header) header.classList.toggle('scrolled', (window.scrollY || 0) > 50);
    if (document.body.classList.contains('nav-open')) setNavTop();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* Gallery filter */
  var filters = document.querySelectorAll('.filters button');
  if (filters.length) {
    var items = document.querySelectorAll('.g-item');
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-cat') === f); });
      });
    });
  }

  /* Services toggle (rooms / trades) */
  var toggle2 = document.querySelector('.svc-toggle');
  if (toggle2) {
    var tabs = toggle2.querySelectorAll('[role="tab"]');
    function selectTab(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      toggle2.classList.toggle('is-trades', tab.id === 'tab-trades');
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { selectTab(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(i + 1) % tabs.length], true); }
      });
    });
    if (location.hash === '#trades') selectTab(document.getElementById('tab-trades'));
  }

  /* Reviews: show all */
  var moreBtn = document.querySelector('[data-more-reviews]');
  var more = document.getElementById('more-reviews');
  if (moreBtn && more) {
    var label = moreBtn.textContent;
    moreBtn.addEventListener('click', function () {
      var open = more.hidden;
      more.hidden = !open;
      moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      moreBtn.textContent = open ? 'Show less' : label;
      if (!open) document.getElementById('reviews').scrollIntoView({ block: 'start' });
    });
  }

  /* Contact form */
  var form = document.getElementById('inquiry-form');
  if (!form) { yearFill(); return; }
  var card = form.closest('.quote-card');

  /* Pre-select a service from the link, e.g. contact.html#kitchens */
  var serviceMap = { kitchens: 'Kitchens', bathrooms: 'Bathrooms', basements: 'Basements', flooring: 'Flooring', 'garage-builds': 'Garage build', other: 'Something else' };
  function applyHash() {
    var h = (location.hash || '').slice(1);
    if (serviceMap[h]) { form.elements.service.value = serviceMap[h]; }
  }
  applyHash();
  window.addEventListener('hashchange', applyHash);

  var fileInput = form.querySelector('input[type="file"]');
  var fileList = form.querySelector('.file-list');
  var drop = form.querySelector('.upload');
  if (fileInput) fileInput.addEventListener('change', function () {
    fileList.innerHTML = '';
    Array.prototype.slice.call(fileInput.files || [], 0, 10).forEach(function (f) {
      var li = document.createElement('li'); li.textContent = f.name; fileList.appendChild(li);
    });
  });
  if (drop) {
    ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.add('drag'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.remove('drag'); }); });
  }

  function validate() {
    var ok = true, first = null;
    form.querySelectorAll('[required]').forEach(function (el) {
      var v = el.value.trim();
      var valid = v !== '';
      if (valid && el.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (valid && el.type === 'tel') valid = v.replace(/\D/g, '').length >= 10;
      el.closest('.field').classList.toggle('invalid', !valid);
      if (valid) el.removeAttribute('aria-invalid'); else el.setAttribute('aria-invalid', 'true');
      if (!valid) { ok = false; if (!first) first = el; }
    });
    if (first) first.focus();
    return ok;
  }
  form.querySelectorAll('[required]').forEach(function (el) {
    el.addEventListener('input', function () { el.closest('.field').classList.remove('invalid'); el.removeAttribute('aria-invalid'); });
  });

  function showDone(mode) {
    var name = (form.elements.name.value || '').trim().split(' ')[0];
    var out = card.querySelector('[data-first-name]');
    if (out) out.textContent = name ? ', ' + name : '';
    card.querySelectorAll('[data-msg]').forEach(function (m) { m.hidden = m.getAttribute('data-msg') !== mode; });
    card.classList.add('sent');
    card.scrollIntoView({ block: 'start' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    var btn = form.querySelector('button[type="submit"]');

    if (FORM_ENDPOINT) {
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); showDone('sent'); })
        .catch(function () { showDone('error'); })
        .finally(function () { btn.disabled = false; btn.textContent = 'Send My Project Details'; });
      return;
    }

    if (CONTACT_EMAIL) {
      var f = form.elements;
      var body = 'Name: ' + f.name.value + '\nEmail: ' + f.email.value + '\nPhone: ' + f.phone.value +
        '\nProject address: ' + f.address.value + '\nService: ' + f.service.value +
        '\nBest way to reach me: ' + f.contact_pref.value + '\n\nProject description:\n' + f.description.value;
      var href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Project inquiry — ' + f.service.value + ' — ' + f.name.value) + '&body=' + encodeURIComponent(body);
      window.location.href = href;
      showDone('mailto');
      return;
    }

    showDone('preview');
  });

  var again = card.querySelector('[data-reset]');
  if (again) again.addEventListener('click', function () { form.reset(); if (fileList) fileList.innerHTML = ''; card.classList.remove('sent'); });

  yearFill();
  function yearFill() { document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); }); }
})();
