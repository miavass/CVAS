/* ==========================================================================
   CVAS — site behaviour
   --------------------------------------------------------------------------
   No framework, no build step, no dependencies. Each init function checks
   whether its target element exists, so this one file is safe to load on
   every page.

   Content lives in assets/js/data.js — edit that, not this.
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.CVAS_DATA;
  if (!DATA) { return; }

  /* --- helpers ---------------------------------------------------------- */

  function escapeHtml(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Escapes text, then highlights [PLACEHOLDERS] so unfinished content is
     obvious on the page instead of reading as real copy. */
  function copy(value) {
    return escapeHtml(value).replace(
      /\[([^\]]+)\]/g,
      function (_match, inner) { return '<span class="todo">[' + inner + ']</span>'; }
    );
  }

  function linkList(links, fallback) {
    if (!links || !links.length) { return copy(fallback || ''); }
    return links.map(function (link) {
      if (!link.href) { return copy(link.label); }
      return '<a href="' + escapeHtml(link.href) + '">' + escapeHtml(link.label) + '</a>';
    }).join(' · ');
  }

  function chip(label, pressed) {
    return '<button type="button" class="chip" aria-pressed="' + (pressed ? 'true' : 'false') +
      '" data-value="' + escapeHtml(label) + '">' + escapeHtml(label) + '</button>';
  }

  /* --- RSVP links ------------------------------------------------------- */

  function initRsvp() {
    var targets = document.querySelectorAll('[data-rsvp]');
    for (var i = 0; i < targets.length; i++) {
      targets[i].setAttribute('href', DATA.rsvpUrl);
    }
  }

  /* --- The symposium: one template, one year at a time ------------------ */

  function initSymposium() {
    var chipHost = document.getElementById('year-chips');
    var panel = document.getElementById('year-panel');
    if (!chipHost || !panel) { return; }

    var years = DATA.years || [];
    if (!years.length) { return; }

    /* Open on the most recent year, or on ?year=2024 if that is in the URL. */
    var requested = (window.location.search.match(/[?&]year=(\d{4})/) || [])[1];
    var current = requested && find(requested) ? requested : years[years.length - 1].year;

    function find(yearValue) {
      for (var i = 0; i < years.length; i++) {
        if (years[i].year === yearValue) { return years[i]; }
      }
      return null;
    }

    function renderChips() {
      chipHost.innerHTML = years.map(function (entry) {
        return chip(entry.year, entry.year === current);
      }).join('');
    }

    function renderPanel() {
      var y = find(current);
      if (!y) { return; }

      panel.innerHTML = [
        '<div class="grid grid--split">',
        '  <div>',
        '    <h2>' + copy(y.heading) + '</h2>',
        '    <p class="lede">' + copy(y.mission) + '</p>',
        '    <p>' + copy(y.context) + '</p>',
        '  </div>',
        '  <aside class="card card--flag">',
        '    <p class="label">At a glance</p>',
        '    <p><strong style="font-family: var(--display); font-size: 30px; font-weight: 600; color: var(--deep);">' + copy(y.attendance) + '</strong><br>attendees</p>',
        '    <p><strong>Audience:</strong> ' + copy(y.audience) + '</p>',
        '    <p><strong>Outcomes:</strong> ' + copy(y.outcomes) + '</p>',
        '  </aside>',
        '</div>',

        '<h3 style="margin-top: 48px;">Programme</h3>',
        '<div class="programme">',
        (y.programme || []).map(function (item) {
          return [
            '<div class="programme__item">',
            '  <p class="label label--accent">' + copy(item.kind) + '</p>',
            '  <h3>' + copy(item.title) + '</h3>',
            '  <p>' + copy(item.note) + '</p>',
            '</div>'
          ].join('');
        }).join(''),
        '</div>',

        '<div class="grid grid--3" style="margin-top: 48px;">',
        '  <div class="card"><p class="label">What we changed</p><p>' + copy(y.changed) + '</p></div>',
        '  <div class="card"><p class="label">Challenges</p><p>' + copy(y.challenges) + '</p></div>',
        '  <div class="card"><p class="label">Strengths we kept</p><p>' + copy(y.strengths) + '</p></div>',
        '</div>',

        '<div class="grid grid--3" style="margin-top: 48px; border-top: 2px solid var(--ink); padding-top: 28px;">',
        '  <div><h3 style="font-size: 1.4rem;">Institutions and stakeholders</h3><p>' + copy(y.institutions) + '</p></div>',
        '  <div><h3 style="font-size: 1.4rem;">Funding</h3><p>' + copy(y.funding) + '</p></div>',
        '  <div><h3 style="font-size: 1.4rem;">Archive</h3><p>' + linkList(y.archive) + '</p></div>',
        '</div>'
      ].join('\n');
    }

    chipHost.addEventListener('click', function (event) {
      var button = event.target.closest('.chip');
      if (!button) { return; }
      current = button.getAttribute('data-value');
      renderChips();
      renderPanel();
      panel.focus();
    });

    renderChips();
    renderPanel();
  }

  /* --- Partner directory ------------------------------------------------ */

  function initPartners() {
    var fieldHost = document.getElementById('field-chips');
    var yearHost = document.getElementById('partner-year-chips');
    var list = document.getElementById('partner-list');
    var count = document.getElementById('partner-count');
    if (!fieldHost || !yearHost || !list) { return; }

    var people = DATA.partners || [];
    var ALL_FIELDS = 'All fields';
    var ALL_YEARS = 'All years';
    var state = { field: ALL_FIELDS, year: ALL_YEARS };

    var fields = [ALL_FIELDS];
    var years = [ALL_YEARS];
    people.forEach(function (person) {
      if (fields.indexOf(person.field) < 0) { fields.push(person.field); }
      (person.years || []).forEach(function (y) {
        if (years.indexOf(y) < 0) { years.push(y); }
      });
    });
    years = [ALL_YEARS].concat(years.slice(1).sort());

    function matching() {
      return people.filter(function (person) {
        var okField = state.field === ALL_FIELDS || person.field === state.field;
        var okYear = state.year === ALL_YEARS || (person.years || []).indexOf(state.year) >= 0;
        return okField && okYear;
      });
    }

    function render() {
      fieldHost.innerHTML = fields.map(function (f) { return chip(f, f === state.field); }).join('');
      yearHost.innerHTML = years.map(function (y) { return chip(y, y === state.year); }).join('');

      var shown = matching();
      if (count) {
        count.textContent = 'Showing ' + shown.length + ' of ' + people.length + ' partners';
      }

      if (!shown.length) {
        list.innerHTML = '<p class="lede">No partners match that combination yet.</p>';
        return;
      }

      list.innerHTML = shown.map(function (person) {
        return [
          '<article class="person">',
          '  <div class="person__id">',
          '    <h2>' + escapeHtml(person.name) + '</h2>',
          '    <p class="person__meta">' + escapeHtml(person.field) + ' · ' + escapeHtml((person.years || []).join(', ')) + '</p>',
          '    <p>Contact: ' + copy(person.contact) + '</p>',
          '  </div>',
          '  <div class="person__body">',
          '    <p>' + copy(person.bio) + '</p>',
          '    <p>' + linkList(person.links, '[ADD MATERIALS]') + '</p>',
          '  </div>',
          '</article>'
        ].join('');
      }).join('');
    }

    function wire(host, key) {
      host.addEventListener('click', function (event) {
        var button = event.target.closest('.chip');
        if (!button) { return; }
        state[key] = button.getAttribute('data-value');
        render();
      });
    }

    wire(fieldHost, 'field');
    wire(yearHost, 'year');
    render();
  }

  /* --- Resources -------------------------------------------------------- */

  function initResources() {
    var host = document.getElementById('resource-groups');
    if (!host) { return; }

    host.innerHTML = (DATA.resources || []).map(function (group) {
      return [
        '<section style="margin-bottom: 40px;">',
        '  <h2 style="font-size: 1.6rem; margin-bottom: 16px;">' + escapeHtml(group.topic) + '</h2>',
        '  <div class="resources">',
        (group.items || []).map(function (item) {
          return '<a href="' + escapeHtml(item.href) + '"><strong>' + escapeHtml(item.title) +
            '</strong><span>' + escapeHtml(item.meta) + '</span></a>';
        }).join(''),
        '  </div>',
        '</section>'
      ].join('');
    }).join('');
  }

  /* --- go --------------------------------------------------------------- */

  function start() {
    initRsvp();
    initSymposium();
    initPartners();
    initResources();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}());
