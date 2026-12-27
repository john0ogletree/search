// Shows one actor or actress in person.html, built from data/cast.json,
// data/mcu.json and data/mcu-cast.json. The person is named in the address
// hash, for example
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
  var worksSection = document.getElementById('personWorksSection');
  var worksList = document.getElementById('personWorks');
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

  function showPerson(cast, films, works, mcuCast, key) {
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

    // Pages in data/works.json, by id and by title, so a listed other film
    // or TV title links to its page when the site has one.
    var workById = {};
    var workByTitle = {};
    works.forEach(function (work) {
      workById[String(work.id || '')] = work;
      workByTitle[slug(String(work.title || ''))] = work;
    });

    worksList.textContent = '';
    var withPage = works.filter(function (work) {
      return Array.isArray(work.cast) && work.cast.some(function (credit) {
        return credit && credit.id === key;
      });
    });
    withPage.forEach(function (work) {
      var item = document.createElement('li');
      item.className = 'person-item';
      var link = document.createElement('a');
      link.href = './work.html#' + encodeURIComponent(String(work.id || ''));
      link.textContent = String(work.title || '');
      item.appendChild(link);
      var year = document.createElement('span');
      year.className = 'person-item-year';
      year.textContent = ' (' + String(work.year || '') + ' · ' + String(work.kind || 'film') + ')';
      item.appendChild(year);
      worksList.appendChild(item);
    });
    worksSection.hidden = withPage.length === 0;

    mcuList.textContent = '';
    var mcu = films.filter(function (film) {
      var list = mcuCast && mcuCast[slug(String(film.title || ''))];
      return Array.isArray(list) && list.some(function (credit) {
        return credit && credit.id === key;
      });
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
    var list = Array.isArray(person.other) ? person.other : [];
    list.forEach(function (work) {
      var item = document.createElement('li');
      item.className = 'person-item';
      var page = workByTitle[slug(String(work.title || ''))];
      var title = document.createElement(page ? 'a' : 'span');
      if (page) {
        title.href = './work.html#' + encodeURIComponent(String(page.id || ''));
      } else {
        title.className = 'person-work';
      }
      title.textContent = workLabel(work);
      item.appendChild(title);
      otherList.appendChild(item);
    });
    otherSection.hidden = list.length === 0;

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
    var worksPromise = fetch('./data/works.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : []; })
      .catch(function () { return []; });
    var mcuCastPromise = fetch('./data/mcu-cast.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : {}; })
      .catch(function () { return {}; });
    Promise.all([castPromise, filmsPromise, worksPromise, mcuCastPromise])
      .then(function (results) {
        var now = '';
        try {
          now = decodeURIComponent(window.location.hash.slice(1));
        } catch (err) {}
        if (now !== key) return;
        var films = Array.isArray(results[1]) ? results[1].slice() : [];
        var works = Array.isArray(results[2]) ? results[2] : [];
        var mcuCast = results[3] && typeof results[3] === 'object' ? results[3] : {};
        showPerson(results[0], films, works, mcuCast, key);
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
