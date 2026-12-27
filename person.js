// Shows one actor or actress in person.html, built from data/cast.json and
// data/mcu.json. The person is named in the address hash, for example
// person.html#robert-downey-jr. No framework and no build step.
(function () {
  'use strict';

  var body = document.getElementById('personBody');
  var error = document.getElementById('personError');
  if (!body) return;

  var nameEl = document.getElementById('personName');
  var descEl = document.getElementById('personDesc');
  var mcuSection = document.getElementById('personMcuSection');
  var mcuList = document.getElementById('personMcu');
  var otherSection = document.getElementById('personOtherSection');
  var otherList = document.getElementById('personOther');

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

  function showPerson(cast, films, key) {
    var person = cast && cast[key];
    if (!person) {
      showError('This person is not in the cast list.');
      document.title = 'Cast member not found — jao.life';
      return;
    }
    var name = String(person.name || '');
    nameEl.textContent = name;
    descEl.textContent = String(person.description || '');
    descEl.hidden = !person.description;

    mcuList.textContent = '';
    var mcu = films.filter(function (film) {
      return Array.isArray(film.cast) && film.cast.indexOf(key) !== -1;
    });
    mcu.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    mcu.forEach(function (film) {
      var item = document.createElement('li');
      item.className = 'person-item';
      var link = document.createElement('a');
      link.href = './film.html#' + slug(String(film.title || ''));
      link.textContent = String(film.title || '');
      item.appendChild(link);
      var year = document.createElement('span');
      year.className = 'person-item-year';
      year.textContent = ' (' + String(film.year || '') + ' · ' + String(film.phase || '') + ')';
      item.appendChild(year);
      mcuList.appendChild(item);
    });
    mcuSection.hidden = mcu.length === 0;

    otherList.textContent = '';
    var works = Array.isArray(person.other) ? person.other : [];
    works.forEach(function (work) {
      var item = document.createElement('li');
      item.className = 'person-item';
      var title = document.createElement('span');
      title.className = 'person-work';
      title.textContent = workLabel(work);
      item.appendChild(title);
      otherList.appendChild(item);
    });
    otherSection.hidden = works.length === 0;

    error.hidden = true;
    body.hidden = false;
    document.title = name + ' — jao.life';
  }

  function load() {
    var key = '';
    try {
      key = decodeURIComponent(window.location.hash.slice(1));
    } catch (err) {}
    var castPromise = fetch('./data/cast.json', { cache: 'no-cache' }).then(function (response) {
      if (!response.ok) throw new Error('bad status ' + response.status);
      return response.json();
    });
    var filmsPromise = fetch('./data/mcu.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : []; })
      .catch(function () { return []; });
    Promise.all([castPromise, filmsPromise])
      .then(function (results) {
        var now = '';
        try {
          now = decodeURIComponent(window.location.hash.slice(1));
        } catch (err) {}
        if (now !== key) return;
        var films = Array.isArray(results[1]) ? results[1].slice() : [];
        showPerson(results[0], films, key);
      })
      .catch(function () {
        body.hidden = true;
        error.hidden = false;
        error.textContent = 'The cast list could not be loaded. Check your connection and try again.';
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
