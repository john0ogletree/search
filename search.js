// Searches the catalog of films, TV and music in data/catalog.json and shows
// each title with links to IMDb, streaming search, Wikipedia and trailers.
// The page loads the catalog once and filters it in the browser: no request
// leaves the site, and there are no cookies.
(function () {
  'use strict';

  var input = document.getElementById('searchInput');
  var clearBtn = document.getElementById('searchClear');
  var keyHint = document.getElementById('searchKey');
  var hint = document.getElementById('searchHint');
  var status = document.getElementById('searchStatus');
  var listBox = document.getElementById('catalogList');
  var empty = document.getElementById('searchEmpty');
  var pager = document.getElementById('searchPager');
  var pagePrev = document.getElementById('pagePrev');
  var pageNext = document.getElementById('pageNext');
  var pageInfo = document.getElementById('pageInfo');
  if (!input || !listBox) return;

  var PAGE_SIZE = 16;
  var entries = null;
  var loading = false;
  var failed = false;
  var page = 1;
  var pageCount = 1;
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

  function prepare(entry) {
    var title = String(entry.title || '');
    var year = String(entry.year || '');
    var category = String(entry.category || '');
    var meta = String(entry.meta || '');
    var name = title + (year ? ' (' + year + ')' : '');
    return {
      title: title,
      name: name,
      year: year,
      category: category,
      meta: meta,
      kind: String(entry.kind || '').toLowerCase(),
      image: String(entry.image || ''),
      order: typeof entry.order === 'number' ? entry.order : null,
      links: Array.isArray(entry.links) ? entry.links : [],
      lowerTitle: title.toLowerCase(),
      lowerName: name.toLowerCase(),
      lowerCategory: category.toLowerCase(),
      lowerMeta: meta.toLowerCase(),
      lowerKind: String(entry.kind || '').toLowerCase(),
      hay: [name, category, meta, String(entry.kind || '')].join(' ').toLowerCase()
    };
  }

  function groupOf(item) {
    if (item.category === 'MCU film') return 'mcu';
    if (item.category === 'Music') return 'music';
    return 'other';
  }

  function load() {
    if (entries || loading) return;
    loading = true;
    failed = false;
    status.textContent = 'Loading…';
    fetch('./data/catalog.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('bad status ' + response.status);
        return response.json();
      })
      .then(function (data) {
        entries = (Array.isArray(data) ? data : []).map(prepare);
        loading = false;
        render();
      })
      .catch(function () {
        loading = false;
        failed = true;
        listBox.textContent = '';
        listBox.hidden = true;
        empty.hidden = true;
        if (pager) pager.hidden = true;
        status.textContent = 'The catalog could not be loaded. Check your connection and try again.';
      });
  }

  function setUrl(query) {
    try {
      if (!window.history || !history.replaceState) return;
      var url = query ? '?q=' + encodeURIComponent(query) : window.location.pathname;
      history.replaceState(null, '', url);
    } catch (error) {}
  }

  function buildCard(hit) {
    var item = hit.item;
    var card = document.createElement('li');
    card.className = 'search-result-card';
    if (item.kind) card.setAttribute('data-kind', item.kind);

    if (item.image) {
      var poster = document.createElement('img');
      poster.className = 'search-result-poster';
      poster.src = './' + item.image;
      poster.alt = '';
      poster.loading = 'lazy';
      poster.decoding = 'async';
      card.appendChild(poster);
    }

    var site = document.createElement('span');
    site.className = 'search-result-site';
    site.textContent = item.category;
    card.appendChild(site);

    var title = document.createElement('span');
    title.className = 'search-result-title';
    title.textContent = item.name;
    card.appendChild(title);

    if (item.meta) {
      var meta = document.createElement('span');
      meta.className = 'search-result-snippet';
      meta.textContent = item.meta;
      card.appendChild(meta);
    }

    var links = document.createElement('span');
    links.className = 'film-cast-other';
    item.links.forEach(function (link, i) {
      if (i > 0) links.appendChild(document.createTextNode(' '));
      var a = document.createElement('a');
      a.className = 'film-cast-name';
      a.href = String(link.url || '#');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = String(link.name || 'Link');
      links.appendChild(a);
    });
    if (item.links.length) card.appendChild(links);
    return card;
  }

  function render() {
    var query = input.value.trim();
    var words = splitWords(query);

    clearBtn.hidden = query.length === 0;
    keyHint.hidden = !(finePointer && query.length === 0);
    hint.hidden = query.length > 0;
    setUrl(query);

    if (!entries) return;

    var hits = [];
    for (var i = 0; i < entries.length; i++) {
      var item = entries[i];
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
        var metaAt = item.lowerMeta.indexOf(word);
        if (metaAt !== -1) score += atWordStart(item.lowerMeta, metaAt) ? 4 : 2;
        if (item.lowerCategory.indexOf(word) !== -1) score += 3;
        if (item.lowerKind.indexOf(word) !== -1) score += 1;
      }
      if (ok) hits.push({ item: item, score: score });
    }

    if (words.length) {
      status.textContent = hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + query + '”';
    } else {
      status.textContent = hits.length + ' titles';
    }

    if (!hits.length) {
      listBox.textContent = '';
      listBox.hidden = true;
      empty.hidden = false;
      empty.textContent = 'No results for “' + query + '”. Try a title, a year, a director, an artist or an album.';
      if (pager) pager.hidden = true;
      return;
    }
    empty.hidden = true;

    var byScore = function (a, b) { return b.score - a.score; };
    var byOrder = function (a, b) {
      if (a.item.order !== null && b.item.order !== null) return a.item.order - b.item.order;
      return 0;
    };
    var byYear = function (a, b) {
      if (a.item.year !== b.item.year) return a.item.year < b.item.year ? -1 : 1;
      return a.item.name.localeCompare(b.item.name);
    };
    var groupRank = { mcu: 0, other: 1, music: 2 };
    var ordered = hits.slice().sort(function (a, b) {
      var keyA = groupOf(a.item);
      var keyB = groupOf(b.item);
      if (groupRank[keyA] !== groupRank[keyB]) return groupRank[keyA] - groupRank[keyB];
      var diff = byScore(a, b);
      if (diff !== 0) return diff;
      if (keyA === 'mcu') return byOrder(a, b) || byYear(a, b);
      return byYear(a, b);
    });

    pageCount = Math.max(1, Math.ceil(ordered.length / PAGE_SIZE));
    if (page > pageCount) page = pageCount;
    var start = (page - 1) * PAGE_SIZE;
    var shown = ordered.slice(start, start + PAGE_SIZE);

    var rows = document.createElement('ul');
    rows.className = 'search-results';
    shown.forEach(function (hit) {
      rows.appendChild(buildCard(hit));
    });
    listBox.textContent = '';
    listBox.appendChild(rows);
    listBox.hidden = false;

    if (pager) {
      pager.hidden = pageCount <= 1;
      if (pageCount > 1) {
        pagePrev.disabled = page <= 1;
        pageNext.disabled = page >= pageCount;
        pageInfo.textContent = 'Page ' + page + ' of ' + pageCount;
      }
    }
  }

  function goToPage(next) {
    if (next < 1 || next > pageCount || next === page) return;
    page = next;
    render();
    if (pager && pager.scrollIntoView) pager.scrollIntoView({ block: 'start' });
  }

  input.addEventListener('input', function () {
    page = 1;
    render();
  });

  clearBtn.addEventListener('click', function () {
    input.value = '';
    page = 1;
    render();
    input.focus();
  });

  if (pagePrev) pagePrev.addEventListener('click', function () { goToPage(page - 1); });
  if (pageNext) pageNext.addEventListener('click', function () { goToPage(page + 1); });

  // The "/" key jumps to the search box, like on many other sites. It does
  // nothing while the visitor types in a field or holds a modifier key.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && document.activeElement === input) {
      if (input.value) {
        input.value = '';
        page = 1;
        render();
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

  var start = '';
  try {
    start = new URLSearchParams(window.location.search).get('q') || '';
  } catch (error) {}
  if (start.trim()) {
    input.value = start;
    clearBtn.hidden = false;
    hint.hidden = true;
  }
  load();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
