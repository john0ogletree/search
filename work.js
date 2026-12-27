// Shows one film or TV title outside the MCU lineup in work.html, built from
// data/works.json, with its cast and their other films and TV from
// data/cast.json. The title is named in the address hash by its id, for
// example work.html#oppenheimer. No framework and no build step.
(function () {
  'use strict';

  var body = document.getElementById('workBody');
  var error = document.getElementById('workError');
  if (!body) return;

  var kickerEl = document.getElementById('workKicker');
  var titleEl = document.getElementById('workTitle');
  var metaEl = document.getElementById('workMeta');
  var descEl = document.getElementById('workDesc');
  var factsEl = document.getElementById('workFacts');
  var castEl = document.getElementById('workCast');
  var castListEl = document.getElementById('workCastList');

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function showError(message) {
    body.hidden = true;
    error.hidden = false;
    error.textContent = message;
    var link = document.createElement('a');
    link.href = './';
    link.textContent = 'Search the MCU film lineup';
    error.appendChild(document.createTextNode(' '));
    error.appendChild(link);
  }

  function workLabel(work) {
    var label = String(work.title || '');
    var year = String(work.year || '');
    var kind = String(work.kind || '');
    if (year && kind) return label + ' (' + year + ', ' + kind + ')';
    if (year) return label + ' (' + year + ')';
    if (kind) return label + ' (' + kind + ')';
    return label;
  }

  function showCast(work, key) {
    if (!castEl || !castListEl) return;
    castEl.hidden = true;
    castListEl.textContent = '';
    if (!Array.isArray(work.cast) || !work.cast.length) return;
    fetch('./data/cast.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('bad status ' + response.status);
        return response.json();
      })
      .then(function (cast) {
        // The visitor may have moved to another title while this loaded.
        var now = '';
        try {
          now = decodeURIComponent(window.location.hash.slice(1));
        } catch (err) {}
        if (now !== key) return;
        var fragment = document.createDocumentFragment();
        work.cast.forEach(function (credit) {
          var person = cast && cast[credit && credit.id];
          if (!person) return;
          var item = document.createElement('li');
          item.className = 'film-cast-item';

          var name = document.createElement('a');
          name.className = 'film-cast-name';
          name.href = './person.html#' + encodeURIComponent(credit.id);
          name.textContent = String(person.name || '');
          item.appendChild(name);

          if (credit.role) {
            var role = document.createElement('span');
            role.className = 'film-cast-role';
            role.textContent = 'Plays ' + String(credit.role);
            item.appendChild(role);
          }

          var works = Array.isArray(person.other) ? person.other : [];
          var line = document.createElement('span');
          line.className = 'film-cast-other';
          line.textContent = works.length
            ? 'Other films and TV: ' + works.map(workLabel).join(', ')
            : 'No other films or TV listed.';
          item.appendChild(line);

          fragment.appendChild(item);
        });
        if (!fragment.childNodes.length) return;
        castListEl.appendChild(fragment);
        castEl.hidden = false;
      })
      .catch(function () {});
  }

  function showWork(works, key) {
    var work = null;
    for (var i = 0; i < works.length; i++) {
      if (String(works[i].id || '') === key || slug(String(works[i].title || '')) === key) {
        work = works[i];
        break;
      }
    }
    if (!work) {
      if (castEl) castEl.hidden = true;
      showError('This title is not in the list.');
      document.title = 'Title not found — jao.life';
      return;
    }
    var title = String(work.title || '');
    var year = String(work.year || '');
    var kind = String(work.kind || 'film');
    var director = String(work.director || '');
    var runtime = String(work.runtime || '');

    kickerEl.textContent = kind === 'TV' ? 'Other TV' : 'Other film';
    titleEl.textContent = title;
    var meta = year;
    if (director) meta += ' · Directed by ' + director;
    if (runtime) meta += ' · ' + runtime;
    metaEl.textContent = meta;
    descEl.textContent = String(work.description || '');
    descEl.hidden = !work.description;
    var text = title + ' is a ' + year + ' ' + kind;
    if (director) text += ' directed by ' + director;
    text += '. It is not in the MCU film lineup, but it is listed in the other work of some MCU cast members.';
    factsEl.textContent = text;

    error.hidden = true;
    body.hidden = false;
    document.title = title + ' (' + year + ') — jao.life';
    showCast(work, key);
  }

  function load() {
    var key = '';
    try {
      key = decodeURIComponent(window.location.hash.slice(1));
    } catch (err) {}
    fetch('./data/works.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('bad status ' + response.status);
        return response.json();
      })
      .then(function (data) {
        var now = '';
        try {
          now = decodeURIComponent(window.location.hash.slice(1));
        } catch (err) {}
        if (now !== key) return;
        showWork(Array.isArray(data) ? data : [], key);
      })
      .catch(function () {
        if (castEl) castEl.hidden = true;
        body.hidden = true;
        error.hidden = false;
        error.textContent = 'The list could not be loaded. Check your connection and try again.';
      });
  }

  window.addEventListener('hashchange', load);
  load();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
