// Search box for john0ogletree.github.io/Link-in-bio and other link pages.
// One tag, no markup or CSS needed in the host page:
//   <script src="https://john0ogletree.github.io/search/search.embed.js" async></script>
// It adds a search field above the filter buttons and narrows the link cards as
// you type. It looks in the card words and the badge words, such as the Android
// version and name. It works with the filter buttons: a card shows only when
// its group and the search both match. It keeps nothing and sends nothing.
(function () {
  'use strict';

  if (window.__jaoLinkSearch) return;
  window.__jaoLinkSearch = true;

  function start() {
    var grid = document.getElementById('linksGrid');
    var filterRow = document.querySelector('.filter-row');
    if (!grid || !filterRow || document.querySelector('.bio-search')) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('.link-card'));
    var noResults = document.getElementById('noResults');
    if (!cards.length) return;

    // The words a search looks in for each card: the card text and the title
    // words of its badge, such as "Android 16 · Baklava".
    var textByCard = new Map();
    cards.forEach(function (card) {
      var parts = [card.textContent || ''];
      var titled = card.querySelectorAll('[title]');
      for (var i = 0; i < titled.length; i += 1) {
        parts.push(titled[i].getAttribute('title') || '');
      }
      textByCard.set(card, parts.join(' ').toLowerCase().replace(/\s+/g, ' '));
    });

    // The words the search suggests as you type: each card title and each
    // badge name, such as "Android 16 Baklava".
    var suggestions = [];
    var seenSuggestion = {};
    function addSuggestion(text) {
      if (!text) return;
      var key = text.toLowerCase();
      if (seenSuggestion[key]) return;
      seenSuggestion[key] = true;
      suggestions.push(text);
    }
    cards.forEach(function (card) {
      var title = card.querySelector('.bio-link-title');
      if (title) addSuggestion((title.textContent || '').trim());
      var badges = card.querySelectorAll('.badge');
      for (var i = 0; i < badges.length; i += 1) {
        var name = badges[i].getAttribute('title') || badges[i].textContent || '';
        addSuggestion(name.replace(/\s*·\s*/g, ' ').replace(/\s+/g, ' ').trim());
      }
    });

    // Build the search box.
    var wrap = document.createElement('div');
    wrap.className = 'bio-search';
    wrap.setAttribute('role', 'search');

    var box = document.createElement('div');
    box.className = 'bio-search-box';

    var svgNS = 'http://www.w3.org/2000/svg';
    var icon = document.createElementNS(svgNS, 'svg');
    icon.setAttribute('class', 'bio-search-icon');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '2');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.setAttribute('aria-hidden', 'true');
    var circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '11');
    circle.setAttribute('cy', '11');
    circle.setAttribute('r', '8');
    var line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', '21');
    line.setAttribute('y1', '21');
    line.setAttribute('x2', '16.65');
    line.setAttribute('y2', '16.65');
    icon.appendChild(circle);
    icon.appendChild(line);

    var input = document.createElement('input');
    input.type = 'search';
    input.id = 'linkSearch';
    input.className = 'bio-search-input';
    input.placeholder = 'Search links';
    input.setAttribute('aria-label', 'Search links');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('enterkeyhint', 'search');

    var clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'bio-search-clear';
    clearBtn.setAttribute('aria-label', 'Clear search');
    clearBtn.hidden = true;
    var clearIcon = document.createElementNS(svgNS, 'svg');
    clearIcon.setAttribute('viewBox', '0 0 24 24');
    clearIcon.setAttribute('fill', 'none');
    clearIcon.setAttribute('stroke', 'currentColor');
    clearIcon.setAttribute('stroke-width', '2');
    clearIcon.setAttribute('stroke-linecap', 'round');
    clearIcon.setAttribute('stroke-linejoin', 'round');
    clearIcon.setAttribute('aria-hidden', 'true');
    var x1 = document.createElementNS(svgNS, 'line');
    x1.setAttribute('x1', '18');
    x1.setAttribute('y1', '6');
    x1.setAttribute('x2', '6');
    x1.setAttribute('y2', '18');
    var x2 = document.createElementNS(svgNS, 'line');
    x2.setAttribute('x1', '6');
    x2.setAttribute('y1', '6');
    x2.setAttribute('x2', '18');
    x2.setAttribute('y2', '18');
    clearIcon.appendChild(x1);
    clearIcon.appendChild(x2);
    clearBtn.appendChild(clearIcon);

    // A small / hint shows inside the empty field on a device with a mouse or
    // trackpad, so it stays out of the way on a touch screen.
    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var keyHint = document.createElement('kbd');
    keyHint.className = 'bio-search-key';
    keyHint.setAttribute('aria-hidden', 'true');
    keyHint.textContent = '/';

    box.appendChild(icon);
    box.appendChild(input);
    box.appendChild(clearBtn);
    box.appendChild(keyHint);

    var status = document.createElement('p');
    status.className = 'bio-search-status';
    status.id = 'linkSearchStatus';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    // The list of suggestions under the field.
    var list = document.createElement('ul');
    list.className = 'bio-search-list';
    list.id = 'linkSearchList';
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', 'Search suggestions');
    list.hidden = true;
    box.appendChild(list);
    input.setAttribute('aria-controls', 'linkSearchList');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');

    wrap.appendChild(box);
    wrap.appendChild(status);
    filterRow.parentNode.insertBefore(wrap, filterRow);

    var options = [];
    var activeIndex = -1;

    function closeList() {
      list.hidden = true;
      list.textContent = '';
      options = [];
      activeIndex = -1;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    }

    function renderList() {
      list.textContent = '';
      if (!options.length) {
        closeList();
        return;
      }
      options.forEach(function (text, i) {
        var item = document.createElement('li');
        item.className = 'bio-search-option';
        item.id = 'linkSearchOption' + i;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
        item.textContent = text;
        // Keep the field focused so the click picks the option.
        item.addEventListener('mousedown', function (event) { event.preventDefault(); });
        item.addEventListener('click', function () { choose(i); });
        list.appendChild(item);
      });
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      if (activeIndex >= 0) input.setAttribute('aria-activedescendant', 'linkSearchOption' + activeIndex);
      else input.removeAttribute('aria-activedescendant');
    }

    function updateList() {
      var query = input.value.trim().toLowerCase();
      var words = query ? query.split(/\s+/).filter(Boolean) : [];
      var found = [];
      if (words.length) {
        suggestions.forEach(function (text) {
          var low = text.toLowerCase();
          if (low === query) return;
          if (words.every(function (word) { return low.indexOf(word) !== -1; })) found.push(text);
        });
        // Words that start with the typed text come first.
        var starts = found.filter(function (text) { return text.toLowerCase().indexOf(query) === 0; });
        var rest = found.filter(function (text) { return text.toLowerCase().indexOf(query) !== 0; });
        found = starts.concat(rest).slice(0, 6);
      }
      options = found;
      activeIndex = -1;
      renderList();
    }

    function choose(i) {
      if (i < 0 || i >= options.length) return;
      input.value = options[i];
      apply();
      closeList();
      input.focus();
    }

    function activeFilter() {
      var chip = document.querySelector('.filter-chip[aria-pressed="true"]');
      return chip ? (chip.getAttribute('data-filter') || 'all') : 'all';
    }

    function apply() {
      var query = input.value.trim().toLowerCase();
      var words = query ? query.split(/\s+/).filter(Boolean) : [];
      var filter = activeFilter();
      var shown = 0;

      cards.forEach(function (card) {
        var group = card.getAttribute('data-group') || '';
        var inGroup = filter === 'all' || group === filter;
        var text = textByCard.get(card) || '';
        var match = inGroup && words.every(function (word) {
          return text.indexOf(word) !== -1;
        });
        card.style.display = match ? 'flex' : 'none';
        if (match) shown += 1;
      });

      if (noResults) noResults.style.display = shown === 0 ? 'block' : 'none';
      clearBtn.hidden = input.value === '';
      keyHint.hidden = !(finePointer && input.value === '');
      status.textContent = query ? (shown === 1 ? '1 link matches.' : shown + ' links match.') : '';
      updateList();
    }

    input.addEventListener('input', apply);
    input.addEventListener('search', apply);
    input.addEventListener('blur', closeList);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (!options.length) return;
        event.preventDefault();
        var step = event.key === 'ArrowDown' ? 1 : -1;
        activeIndex = (activeIndex + step + options.length) % options.length;
        renderList();
        list.children[activeIndex].scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter' || event.key === 'Tab') {
        if (event.key === 'Tab' && event.shiftKey) return;
        if (!list.hidden && options.length) {
          event.preventDefault();
          choose(activeIndex >= 0 ? activeIndex : 0);
        }
      } else if (event.key === 'Escape') {
        closeList();
        if (input.value) {
          event.preventDefault();
          input.value = '';
          apply();
        }
      }
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      apply();
      input.focus();
    });

    // The filter buttons change the group on their own. This works out the
    // search again after they run, so the two filters always work together.
    document.addEventListener('click', function (event) {
      var target = event.target;
      if (target && target.closest && target.closest('.filter-chip')) apply();
    });

    // The / key jumps to the search box, like a browser search bar. It does
    // nothing while you type in another field.
    document.addEventListener('keydown', function (event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      var target = event.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
      event.preventDefault();
      input.focus();
    });

    keyHint.hidden = !finePointer;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
