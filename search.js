// Searches the MCU film lineup from data/mcu.json, the other work pages from
// data/works.json and the songs from data/music.json, with cast names and
// roles from the small index data/cast-search.json. The page loads these files
// once and searches them in the browser: no request leaves the site, and there
// are no cookies. MCU films that match show under their saga and phase
// headings, in release order, other work pages show under "Other films and
// TV", and songs show under "Music".
(function () {
  'use strict';

  var input = document.getElementById('searchInput');
  var clearBtn = document.getElementById('searchClear');
  var keyHint = document.getElementById('searchKey');
  var hint = document.getElementById('searchHint');
  var status = document.getElementById('searchStatus');
  var mcuBox = document.getElementById('searchMcu');
  var empty = document.getElementById('searchEmpty');
  if (!input || !mcuBox) return;

  var MAX = 50;
  var FILM_URL = 'https://search.jao.life/film.html#';
  var WORK_URL = 'https://search.jao.life/work.html#';
  var MUSIC_URL = 'https://search.jao.life/music.html#';
  var SAGA_BY_PHASE = {
    'Phase One': 'The Infinity Saga',
    'Phase Two': 'The Infinity Saga',
    'Phase Three': 'The Infinity Saga',
    'Phase Four': 'The Multiverse Saga',
    'Phase Five': 'The Multiverse Saga',
    'Phase Six': 'The Multiverse Saga'
  };
  var items = null;
  var workItems = null;
  var musicItems = null;
  var loading = false;
  var failed = false;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function splitWords(query) {
    return query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(function (word) {
      return word.length > 0;
    });
  }

  // True when the word starts a word in the text, so "cache" starts "cached".
  function atWordStart(text, at) {
    return at === 0 || !/[\p{L}\p{N}]/u.test(text.charAt(at - 1));
  }

  // The same anchor ids that film.html uses for its film pages.
  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function load() {
    if (items || loading) return;
    loading = true;
    failed = false;
    var filmsPromise = fetch('./data/mcu.json', { cache: 'no-cache' }).then(function (response) {
      if (!response.ok) throw new Error('bad status ' + response.status);
      return response.json();
    });
    // The cast index and the work list are small; when they fail, the film
    // search still works.
    var castPromise = fetch('./data/cast-search.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : {}; })
      .catch(function () { return {}; });
    var worksPromise = fetch('./data/works.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : []; })
      .catch(function () { return []; });
    var musicPromise = fetch('./data/music.json', { cache: 'no-cache' })
      .then(function (response) { return response.ok ? response.json() : []; })
      .catch(function () { return []; });
    Promise.all([filmsPromise, worksPromise, castPromise, musicPromise])
      .then(function (results) {
        var films = Array.isArray(results[0]) ? results[0] : [];
        var works = Array.isArray(results[1]) ? results[1] : [];
        var castText = results[2] && typeof results[2] === 'object' ? results[2] : {};
        var music = Array.isArray(results[3]) ? results[3] : [];
        items = films.map(function (film) {
          var title = String(film.title || '');
          var year = String(film.year || '');
          var phase = String(film.phase || '');
          var saga = String(film.saga || SAGA_BY_PHASE[phase] || 'Marvel Cinematic Universe');
          var text = 'MCU film ' + title + ' ' + year + ' ' + saga + ' ' + phase + ' '
            + String(film.description || '') + ' directed by ' + film.director
            + ' Marvel Cinematic Universe movie number '
            + film.order + ' of ' + films.length + ' in release order';
          if (!film.list) text += ' added to complete the MCU lineup';
          if (film.review) text += ' with a review on review.jao.life';
          var cast = castText[slug(title)];
          if (typeof cast === 'string' && cast) text += ' Cast: ' + cast;
          var name = title + ' (' + year + ')';
          return {
            title: name,
            site: 'MCU',
            url: FILM_URL + slug(title),
            text: text,
            order: typeof film.order === 'number' ? film.order : null,
            phase: phase,
            saga: saga,
            lowerTitle: name.toLowerCase(),
            lowerSite: 'mcu',
            lowerText: text.toLowerCase(),
            hay: (name + ' MCU ' + text).toLowerCase()
          };
        });
        workItems = works.map(function (work) {
          var title = String(work.title || '');
          var year = String(work.year || '');
          var kind = String(work.kind || 'film');
          var director = String(work.director || '');
          var runtime = String(work.runtime || '');
          var site = kind === 'TV' ? 'Other TV' : 'Other film';
          var text = site + ' ' + title + ' ' + year + ' ' + kind + ' '
            + String(work.description || '') + ' directed by ' + director
            + ' runtime ' + runtime + ' other work page outside the MCU film lineup';
          var cast = castText[String(work.id || '')];
          if (typeof cast === 'string' && cast) text += ' Cast: ' + cast;
          var name = title + ' (' + year + ')';
          return {
            title: name,
            site: site,
            url: WORK_URL + encodeURIComponent(String(work.id || '')),
            text: text,
            work: true,
            year: parseInt(year, 10) || 0,
            order: null,
            phase: '',
            saga: '',
            lowerTitle: name.toLowerCase(),
            lowerSite: site.toLowerCase(),
            lowerText: text.toLowerCase(),
            hay: (name + ' ' + site + ' ' + text).toLowerCase()
          };
        });
        musicItems = music.map(function (song) {
          var title = String(song.title || '');
          var year = String(song.year || '');
          var artist = String(song.artist || '');
          var album = String(song.album || '');
          var runtime = String(song.runtime || '');
          var site = 'Music';
          var text = site + ' ' + title + ' ' + year + ' song by ' + artist
            + (album ? ' from the album ' + album : '')
            + (runtime ? ' runtime ' + runtime : '')
            + ' ' + String(song.description || '') + ' music page';
          var name = title + ' (' + year + ')';
          return {
            title: name,
            site: site,
            url: MUSIC_URL + encodeURIComponent(String(song.id || '')),
            text: text,
            music: true,
            work: false,
            year: parseInt(year, 10) || 0,
            order: null,
            phase: '',
            saga: '',
            lowerTitle: name.toLowerCase(),
            lowerSite: site.toLowerCase(),
            lowerText: text.toLowerCase(),
            hay: (name + ' ' + site + ' ' + text).toLowerCase()
          };
        });
        loading = false;
        if (input.value.trim()) search();
      })
      .catch(function () {
        loading = false;
        failed = true;
        if (input.value.trim()) search();
      });
  }

  function setUrl(query) {
    try {
      if (!window.history || !history.replaceState) return;
      var url = query ? '?q=' + encodeURIComponent(query) : window.location.pathname;
      history.replaceState(null, '', url);
    } catch (error) {}
  }

  function appendHighlighted(box, piece, words) {
    var lower = piece.toLowerCase();
    var ranges = [];
    words.forEach(function (word) {
      var from = 0;
      var at;
      while ((at = lower.indexOf(word, from)) !== -1) {
        ranges.push([at, at + word.length]);
        from = at + word.length;
      }
    });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function (range) {
      var last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else merged.push([range[0], range[1]]);
    });
    var cursor = 0;
    merged.forEach(function (range) {
      if (range[0] > cursor) box.appendChild(document.createTextNode(piece.slice(cursor, range[0])));
      var mark = document.createElement('mark');
      mark.textContent = piece.slice(range[0], range[1]);
      box.appendChild(mark);
      cursor = range[1];
    });
    if (cursor < piece.length) box.appendChild(document.createTextNode(piece.slice(cursor)));
  }

  function appendSnippet(box, text, words) {
    var lower = text.toLowerCase();
    var at = -1;
    for (var i = 0; i < words.length; i++) {
      var pos = lower.indexOf(words[i]);
      if (pos !== -1 && (at === -1 || pos < at)) at = pos;
    }
    if (at === -1) at = 0;
    var start = Math.max(0, at - 70);
    var end = Math.min(text.length, start + 220);
    if (end - start < 220) start = Math.max(0, end - 220);
    var piece = text.slice(start, end);
    if (start > 0) box.appendChild(document.createTextNode('… '));
    appendHighlighted(box, piece, words);
    if (end < text.length) box.appendChild(document.createTextNode(' …'));
  }

  function showIdle() {
    mcuBox.textContent = '';
    mcuBox.hidden = true;
    status.textContent = '';
    empty.hidden = true;
    hint.hidden = false;
  }

  function search() {
    var query = input.value.trim();
    var words = splitWords(query);

    clearBtn.hidden = query.length === 0;
    keyHint.hidden = !(finePointer && query.length === 0);
    setUrl(query);

    if (!words.length) {
      showIdle();
      return;
    }
    hint.hidden = true;

    if (!items) {
      load();
      if (failed) {
        mcuBox.textContent = '';
        mcuBox.hidden = true;
        empty.hidden = true;
        status.textContent = 'The film list could not be loaded. Check your connection and try again.';
      } else {
        status.textContent = 'Loading…';
      }
      return;
    }

    var list = items;
    if (workItems && workItems.length) list = list.concat(workItems);
    if (musicItems && musicItems.length) list = list.concat(musicItems);
    var hits = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var ok = true;
      var score = 0;
      for (var j = 0; j < words.length; j++) {
        var word = words[j];
        if (item.hay.indexOf(word) === -1) {
          ok = false;
          break;
        }
        var titleAt = item.lowerTitle.indexOf(word);
        if (titleAt !== -1) score += atWordStart(item.lowerTitle, titleAt) ? 12 : 6;
        if (item.lowerSite.indexOf(word) !== -1) score += 16;
        var at = item.lowerText.indexOf(word);
        if (at !== -1) score += atWordStart(item.lowerText, at) ? 3 : 2;
      }
      if (ok) {
        hits.push({ item: item, score: score });
      }
    }
    hits.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      // Films with the same score stay in release order.
      if (a.item.order !== null && b.item.order !== null && a.item.order !== b.item.order) {
        return a.item.order - b.item.order;
      }
      return a.item.title.localeCompare(b.item.title);
    });

    mcuBox.textContent = '';
    if (!hits.length) {
      mcuBox.hidden = true;
      status.textContent = '';
      empty.hidden = false;
      empty.textContent = 'No results for “' + query + '”. Try a film or TV title, an actor, a role, a year, a director, a phase, a saga, a song, an artist or an album.';
      return;
    }
    empty.hidden = true;
    status.textContent = hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + query + '”'
      + (hits.length > MAX ? ', showing the first ' + MAX : '');

    var mcuHits = [];
    var workHits = [];
    var musicHits = [];
    hits.slice(0, MAX).forEach(function (hit) {
      if (hit.item.music) musicHits.push(hit);
      else if (hit.item.work) workHits.push(hit);
      else mcuHits.push(hit);
    });
    var fragment = document.createDocumentFragment();
    if (mcuHits.length) fragment.appendChild(buildMcuGroups(mcuHits, words));
    if (workHits.length) fragment.appendChild(buildWorkGroup(workHits, words, 'Other films and TV'));
    if (musicHits.length) fragment.appendChild(buildWorkGroup(musicHits, words, 'Music'));
    mcuBox.appendChild(fragment);
    mcuBox.hidden = false;
  }

  function buildRow(hit, words) {
    var row = document.createElement('li');
    row.className = 'search-result';
    var card = document.createElement('a');
    card.className = 'search-result-card';
    card.href = hit.item.url;

    var title = document.createElement('span');
    title.className = 'search-result-title';
    title.textContent = hit.item.title;

    var site = document.createElement('span');
    site.className = 'search-result-site';
    site.textContent = hit.item.site;

    var snippet = document.createElement('span');
    snippet.className = 'search-result-snippet';
    appendSnippet(snippet, hit.item.text, words);

    card.appendChild(title);
    card.appendChild(site);
    card.appendChild(snippet);
    row.appendChild(card);
    return row;
  }

  // Other work pages or songs in one group, best match first and then by year.
  function buildWorkGroup(groupHits, words, headingText) {
    var section = document.createElement('section');
    section.className = 'search-saga';
    var heading = document.createElement('h2');
    heading.className = 'search-saga-title';
    heading.textContent = headingText;
    section.appendChild(heading);
    var block = document.createElement('div');
    block.className = 'search-phase';
    var rows = document.createElement('ul');
    rows.className = 'search-results search-group-results';
    groupHits.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (a.item.year !== b.item.year) return a.item.year - b.item.year;
      return a.item.title.localeCompare(b.item.title);
    });
    groupHits.forEach(function (hit) {
      rows.appendChild(buildRow(hit, words));
    });
    block.appendChild(rows);
    section.appendChild(block);
    return section;
  }

  // One group per saga, one block per phase, films in release order inside.
  function buildMcuGroups(mcuHits, words) {
    var sagas = [];
    mcuHits.forEach(function (hit) {
      var sagaName = hit.item.saga || 'MCU';
      var phaseName = hit.item.phase || '';
      var saga = null;
      var i;
      for (i = 0; i < sagas.length; i++) if (sagas[i].name === sagaName) saga = sagas[i];
      if (!saga) {
        saga = { name: sagaName, order: hit.item.order, phases: [] };
        sagas.push(saga);
      }
      var phase = null;
      for (i = 0; i < saga.phases.length; i++) if (saga.phases[i].name === phaseName) phase = saga.phases[i];
      if (!phase) {
        phase = { name: phaseName, order: hit.item.order, hits: [] };
        saga.phases.push(phase);
      }
      phase.hits.push(hit);
    });
    sagas.sort(function (a, b) { return a.order - b.order; });

    var fragment = document.createDocumentFragment();
    sagas.forEach(function (saga) {
      var section = document.createElement('section');
      section.className = 'search-saga';
      var heading = document.createElement('h2');
      heading.className = 'search-saga-title';
      heading.textContent = saga.name;
      section.appendChild(heading);
      saga.phases.sort(function (a, b) { return a.order - b.order; });
      saga.phases.forEach(function (phase) {
        var block = document.createElement('div');
        block.className = 'search-phase';
        if (phase.name) {
          var sub = document.createElement('h3');
          sub.className = 'search-phase-title';
          sub.textContent = phase.name;
          block.appendChild(sub);
        }
        var rows = document.createElement('ul');
        rows.className = 'search-results search-group-results';
        phase.hits.sort(function (a, b) { return a.item.order - b.item.order; });
        phase.hits.forEach(function (hit) {
          rows.appendChild(buildRow(hit, words));
        });
        block.appendChild(rows);
        section.appendChild(block);
      });
      fragment.appendChild(section);
    });
    return fragment;
  }

  input.addEventListener('input', search);

  clearBtn.addEventListener('click', function () {
    input.value = '';
    search();
    input.focus();
  });

  // The "/" key jumps to the search box, like on many other sites. It does
  // nothing while the visitor types in a field or holds a modifier key.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.activeElement === input) {
      if (input.value) {
        input.value = '';
        search();
      }
      return;
    }
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    var target = event.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
    event.preventDefault();
    input.focus();
  });

  keyHint.hidden = !finePointer;
  load();

  var start = '';
  try {
    start = new URLSearchParams(window.location.search).get('q') || '';
  } catch (error) {}
  if (start.trim()) {
    input.value = start;
    search();
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
