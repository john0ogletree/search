// Search box for the john0ogletree.github.io pages. site.js loads it on every
// page except the games. It adds a search field near the top.
// - On the link page (#linksGrid .link-card), it filters the link cards and
//   works with the .filter-chip buttons.
// - On the pictures and icons pages (.grid > a), it filters the cards.
// - On the updates page (.updates-entry), it filters the change entries.
// - On other pages, it highlights the matching words in the page text.
// The / key jumps to the box. Escape clears it. It keeps nothing and sends
// nothing. Its styles live in john0ogletree.github.io/css/kernel.css.
(function () {
  'use strict';


  if (window.__jaoLinkSearch) return;
  window.__jaoLinkSearch = true;

  function start() {
    if (document.querySelector('.bio-search, .search-box, .review-search')) return;
    if (document.body && document.body.classList.contains('error-page')) return;

    var cards = Array.prototype.slice.call(document.querySelectorAll('#linksGrid .link-card'));
    var gridItems = Array.prototype.slice.call(document.querySelectorAll('.grid > a'));
    var updateItems = Array.prototype.slice.call(document.querySelectorAll('.updates-entry li'));
    var mode = 'highlight';
    if (cards.length) mode = 'cards';
    else if (updateItems.length && document.querySelector('.updates-entry')) mode = 'updates';
    else if (gridItems.length >= 2) mode = 'grid';

    var main = document.querySelector('main') || document.body;
    if (!main) return;
    var noResults = document.getElementById('noResults');
    var filterRow = document.querySelector('.filter-row');

    // The words a search looks in for each item: the item text, its title
    // words and the alt words of its pictures.
    function itemText(el) {
      var parts = [el.textContent || ''];
      var titled = el.querySelectorAll('[title]');
      for (var i = 0; i < titled.length; i += 1) parts.push(titled[i].getAttribute('title') || '');
      var images = el.querySelectorAll('img[alt]');
      for (var j = 0; j < images.length; j += 1) parts.push(images[j].getAttribute('alt') || '');
      return parts.join(' ').toLowerCase().replace(/\s+/g, ' ');
    }

    var items = mode === 'cards' ? cards : mode === 'grid' ? gridItems : mode === 'updates' ? updateItems : [];
    var textByItem = new Map();
    items.forEach(function (item) { textByItem.set(item, itemText(item)); });

    // The words the search suggests as you type: each card title and each
    // badge name, such as "Android 16 Baklava", or each grid card label.
    var suggestions = [];
    var seenSuggestion = {};
    function addSuggestion(text) {
      if (!text) return;
      text = text.replace(/\s+/g, ' ').trim();
      var key = text.toLowerCase();
      if (!key || seenSuggestion[key]) return;
      seenSuggestion[key] = true;
      suggestions.push(text);
    }
    if (mode === 'cards') {
      cards.forEach(function (card) {
        var title = card.querySelector('.bio-link-title');
        if (title) addSuggestion(title.textContent || '');
        var badges = card.querySelectorAll('.badge');
        for (var i = 0; i < badges.length; i += 1) {
          var name = badges[i].getAttribute('title') || badges[i].textContent || '';
          addSuggestion(name.replace(/\s*·\s*/g, ' '));
        }
      });
    } else if (mode === 'grid') {
      gridItems.forEach(function (item) {
        var label = (item.textContent || '').replace(/\s+/g, ' ').trim();
        // Skip labels that are web addresses, such as john0ogletree.github.io/icon.
        if (label.indexOf('github.io') !== -1 || label.indexOf('http') !== -1 || label.indexOf('/') !== -1) return;
        addSuggestion(label);
      });
    }

    // Build the search box.
    var wrap = document.createElement('div');
    wrap.className = 'bio-search';
    wrap.setAttribute('role', 'search');

    var box = document.createElement('div');
    box.className = 'bio-search-box';

    var svgNS = 'http://www.w3.org/2000/svg';
    function ownIcon(className) {
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', className);
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      return svg;
    }
    function ownLine(x1, y1, x2, y2) {
      var line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      return line;
    }

    var icon = ownIcon('bio-search-icon');
    var circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '11');
    circle.setAttribute('cy', '11');
    circle.setAttribute('r', '8');
    icon.appendChild(circle);
    icon.appendChild(ownLine('21', '21', '16.65', '16.65'));

    var input = document.createElement('input');
    input.type = 'search';
    input.id = 'linkSearch';
    input.className = 'bio-search-input';
    input.placeholder = 'Search this page';
    input.setAttribute('aria-label', 'Search this page');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('enterkeyhint', 'search');

    var clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'bio-search-clear';
    clearBtn.setAttribute('aria-label', 'Clear search');
    clearBtn.hidden = true;
    var clearIcon = ownIcon('');
    clearIcon.appendChild(ownLine('18', '6', '6', '18'));
    clearIcon.appendChild(ownLine('6', '6', '18', '18'));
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

    var status = document.createElement('p');
    status.className = 'bio-search-status';
    status.id = 'linkSearchStatus';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    wrap.appendChild(box);
    wrap.appendChild(status);

    // Place the box before the filter buttons on the link page. On other
    // pages it goes under the page header, or at the top of the page.
    if (filterRow && filterRow.parentNode) {
      filterRow.parentNode.insertBefore(wrap, filterRow);
    } else {
      var top = main.firstChild;
      var heading = main.querySelector('h1');
      if (heading && main.contains(heading)) {
        var child = heading;
        while (child.parentNode && child.parentNode !== main) child = child.parentNode;
        if (child.parentNode === main) top = child.nextSibling;
      }
      main.insertBefore(wrap, top);
    }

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
      if (document.activeElement !== input) {
        options = [];
        closeList();
        return;
      }
      var query = input.value.trim().toLowerCase();
      var words = query ? query.split(/\s+/).filter(Boolean) : [];
      var found = [];
      if (words.length && suggestions.length) {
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
      run();
      closeList();
      input.focus();
    }

    function activeFilter() {
      var chip = document.querySelector('.filter-chip[aria-pressed="true"]');
      return chip ? (chip.getAttribute('data-filter') || 'all') : 'all';
    }

    // Filter the link cards on the link page, with the group filter buttons.
    function runCards(words) {
      var filter = activeFilter();
      var shown = 0;
      cards.forEach(function (card) {
        var group = card.getAttribute('data-group') || '';
        var inGroup = filter === 'all' || group === filter;
        var text = textByItem.get(card) || '';
        var match = inGroup && words.every(function (word) { return text.indexOf(word) !== -1; });
        card.style.display = match ? 'flex' : 'none';
        if (match) shown += 1;
      });
      if (noResults) noResults.style.display = shown === 0 ? 'block' : 'none';
      return shown;
    }

    // Filter the picture and icon cards in each .grid.
    function runGrid(words) {
      var shown = 0;
      var grids = Array.prototype.slice.call(document.querySelectorAll('.grid'));
      grids.forEach(function (grid) {
        var links = Array.prototype.slice.call(grid.children).filter(function (el) { return el.tagName === 'A' || el.tagName === 'LI'; });
        var visible = 0;
        links.forEach(function (link) {
          var text = textByItem.get(link);
          if (text === undefined) text = itemText(link);
          var match = words.every(function (word) { return text.indexOf(word) !== -1; });
          link.style.display = match ? '' : 'none';
          if (match) visible += 1;
        });
        shown += visible;
        var empty = visible === 0 && links.length > 0;
        grid.style.display = empty ? 'none' : '';
        var prev = grid.previousElementSibling;
        if (prev && (prev.tagName === 'H2' || prev.tagName === 'H3')) {
          prev.style.display = empty ? 'none' : '';
        }
      });
      return shown;
    }

    // Filter the change entries on the updates page.
    function runUpdates(words) {
      var shown = 0;
      var blocks = Array.prototype.slice.call(document.querySelectorAll('.updates-block'));
      blocks.forEach(function (block) {
        var lis = Array.prototype.slice.call(block.querySelectorAll('li'));
        var visible = 0;
        lis.forEach(function (li) {
          var text = textByItem.get(li);
          if (text === undefined) text = itemText(li);
          var match = words.every(function (word) { return text.indexOf(word) !== -1; });
          li.style.display = match ? '' : 'none';
          if (match) visible += 1;
        });
        shown += visible;
        block.style.display = visible === 0 ? 'none' : '';
      });
      var sections = Array.prototype.slice.call(document.querySelectorAll('.updates-entry'));
      sections.forEach(function (section) {
        var blocksIn = Array.prototype.slice.call(section.querySelectorAll('.updates-block'));
        var any = blocksIn.some(function (block) { return block.style.display !== 'none'; });
        section.style.display = any ? '' : 'none';
      });
      return shown;
    }

    // Highlight matching words in the page text for pages with no list.
    var highlightRoot = mode === 'highlight' ? main : null;
    var observer = null;
    var applying = false;
    var SKIP = 'script, style, noscript, textarea, input, select, option, button, svg, canvas, iframe, .bio-search, [contenteditable="true"]';

    function clearMarks() {
      if (!highlightRoot) return;
      var marks = Array.prototype.slice.call(highlightRoot.querySelectorAll('mark.bio-search-hit'));
      marks.forEach(function (mark) {
        var parent = mark.parentNode;
        if (!parent) return;
        parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
        parent.normalize();
      });
    }

    function wrapMarks(words) {
      if (!highlightRoot || !words.length) return 0;
      var marks = 0;
      var walker = document.createTreeWalker(highlightRoot, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      var node;
      while ((node = walker.nextNode())) {
        if (!node.nodeValue || !node.nodeValue.replace(/\s+/g, '')) continue;
        var parentEl = node.parentElement;
        if (!parentEl || parentEl.closest(SKIP)) continue;
        nodes.push(node);
      }
      nodes.forEach(function (textNode) {
        var value = textNode.nodeValue;
        var lower = value.toLowerCase();
        var ranges = [];
        words.forEach(function (word) {
          var from = 0;
          while (true) {
            var at = lower.indexOf(word, from);
            if (at === -1) break;
            ranges.push([at, at + word.length]);
            from = at + word.length;
          }
        });
        if (!ranges.length) return;
        ranges.sort(function (a, b) { return a[0] - b[0]; });
        var merged = [];
        ranges.forEach(function (range) {
          var last = merged[merged.length - 1];
          if (last && range[0] <= last[1]) {
            if (range[1] > last[1]) last[1] = range[1];
          } else {
            merged.push([range[0], range[1]]);
          }
        });
        var parent = textNode.parentNode;
        if (!parent) return;
        var frag = document.createDocumentFragment();
        var pos = 0;
        merged.forEach(function (range) {
          if (range[0] > pos) frag.appendChild(document.createTextNode(value.slice(pos, range[0])));
          var mark = document.createElement('mark');
          mark.className = 'bio-search-hit';
          mark.textContent = value.slice(range[0], range[1]);
          frag.appendChild(mark);
          marks += 1;
          pos = range[1];
        });
        if (pos < value.length) frag.appendChild(document.createTextNode(value.slice(pos)));
        parent.replaceChild(frag, textNode);
      });
      return marks;
    }

    function runHighlight(words) {
      if (!highlightRoot) return 0;
      if (observer) observer.disconnect();
      applying = true;
      clearMarks();
      var marks = wrapMarks(words);
      applying = false;
      if (observer) observer.observe(highlightRoot, { childList: true, subtree: true, characterData: true });
      return marks;
    }

    // Skip changes inside the search box itself, such as the status text, so
    // they do not start the highlight work again.
    function inSearchBox(node) {
      var el = node && node.nodeType === 1 ? node : node && node.parentElement;
      return !!(el && el.closest && el.closest('.bio-search'));
    }

    if (mode === 'highlight' && highlightRoot && window.MutationObserver) {
      observer = new MutationObserver(function (records) {
        if (applying) return;
        var query = input.value.trim().toLowerCase();
        if (!query) return;
        var relevant = records.some(function (record) { return !inSearchBox(record.target); });
        if (!relevant) return;
        var words = query.split(/\s+/).filter(Boolean);
        var marks = runHighlight(words);
        setStatusCount(marks);
      });
      observer.observe(highlightRoot, { childList: true, subtree: true, characterData: true });
    }

    var countIsLinks = mode === 'cards' || mode === 'grid';
    function setStatusCount(count) {
      if (!input.value.trim()) {
        status.textContent = '';
        return;
      }
      if (count === 0) {
        status.textContent = countIsLinks ? '0 links match.' : 'No matches.';
      } else if (countIsLinks) {
        status.textContent = count === 1 ? '1 link matches.' : count + ' links match.';
      } else {
        status.textContent = count === 1 ? '1 match.' : count + ' matches.';
      }
    }

    function run() {
      var query = input.value.trim().toLowerCase();
      var words = query ? query.split(/\s+/).filter(Boolean) : [];
      var shown = 0;
      if (mode === 'cards') shown = runCards(words);
      else if (mode === 'grid') shown = runGrid(words);
      else if (mode === 'updates') shown = runUpdates(words);
      else shown = runHighlight(words);

      clearBtn.hidden = input.value === '';
      keyHint.hidden = !(finePointer && input.value === '');
      setStatusCount(shown);
      updateList();
    }

    input.addEventListener('input', run);
    input.addEventListener('search', run);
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
          run();
        }
      }
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      run();
      input.focus();
    });

    // A press anywhere outside the search box closes the suggestion list, so
    // it never covers a filter button or a link.
    document.addEventListener('pointerdown', function (event) {
      var target = event.target;
      if (!target || !box.contains(target)) closeList();
    });

    // The filter buttons change the group on their own. This works out the
    // search again after they run, so the two filters always work together.
    document.addEventListener('click', function (event) {
      var target = event.target;
      if (target && target.closest && target.closest('.filter-chip')) run();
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
