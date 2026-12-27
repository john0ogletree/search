// Shows one film's page in film.html, built from data/mcu.json. The film is
// named in the address hash, for example film.html#iron-man. No framework and
// no build step.
(function () {
  'use strict';

  var body = document.getElementById('filmBody');
  var error = document.getElementById('filmError');
  if (!body) return;

  var orderEl = document.getElementById('filmOrder');
  var titleEl = document.getElementById('filmTitle');
  var metaEl = document.getElementById('filmMeta');
  var descEl = document.getElementById('filmDesc');
  var factsEl = document.getElementById('filmFacts');

  var SAGA_BY_PHASE = {
    'Phase One': 'The Infinity Saga',
    'Phase Two': 'The Infinity Saga',
    'Phase Three': 'The Infinity Saga',
    'Phase Four': 'The Multiverse Saga',
    'Phase Five': 'The Multiverse Saga',
    'Phase Six': 'The Multiverse Saga'
  };

  // The same anchor ids that the search results link to.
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

  function showFilm(films, total) {
    var key = '';
    try {
      key = decodeURIComponent(window.location.hash.slice(1));
    } catch (err) {}
    var film = null;
    if (key) {
      for (var i = 0; i < films.length; i++) {
        if (slug(String(films[i].title || '')) === key) {
          film = films[i];
          break;
        }
      }
    }
    if (!film) {
      showError('This film is not in the MCU lineup.');
      document.title = 'Film not found — jao.life';
      return;
    }
    var title = String(film.title || '');
    var year = String(film.year || '');
    var phase = String(film.phase || '');
    var saga = String(film.saga || SAGA_BY_PHASE[phase] || 'Marvel Cinematic Universe');
    var director = String(film.director || '');
    var order = String(film.order || '');

    orderEl.textContent = 'Film ' + order + ' of ' + total + ' in release order';
    titleEl.textContent = title;
    metaEl.textContent = year + ' · ' + phase + ' · ' + saga + ' · Directed by ' + director;
    descEl.textContent = String(film.description || '');
    descEl.hidden = !film.description;
    var text = title + ' is a ' + year + ' Marvel Cinematic Universe film in ' + phase + ' of ' + saga
      + '. It is film ' + order + ' of ' + total + ' in release order, directed by ' + director + '.';
    if (film.review) text += ' It has a review on review.jao.life.';
    factsEl.textContent = text;

    error.hidden = true;
    body.hidden = false;
    document.title = title + ' (' + year + ') — jao.life';
  }

  function load() {
    fetch('./data/mcu.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('bad status ' + response.status);
        return response.json();
      })
      .then(function (data) {
        var films = Array.isArray(data) ? data.slice() : [];
        films.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
        showFilm(films, films.length);
      })
      .catch(function () {
        body.hidden = true;
        error.hidden = false;
        error.textContent = 'The film list could not be loaded. Check your connection and try again.';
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
