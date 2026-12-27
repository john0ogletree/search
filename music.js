// Shows one song in music.html, built from data/music.json. The song is named
// in the address hash by its id, for example music.html#in-the-air-tonight.
// No framework and no build step.
(function () {
  'use strict';

  var body = document.getElementById('musicBody');
  var error = document.getElementById('musicError');
  if (!body) return;

  var kickerEl = document.getElementById('musicKicker');
  var titleEl = document.getElementById('musicTitle');
  var metaEl = document.getElementById('musicMeta');
  var descEl = document.getElementById('musicDesc');
  var factsEl = document.getElementById('musicFacts');

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function showError(message) {
    body.hidden = true;
    error.hidden = false;
    error.textContent = message;
    var link = document.createElement('a');
    link.href = './';
    link.textContent = 'Search films and TV';
    error.appendChild(document.createTextNode(' '));
    error.appendChild(link);
  }

  function showSong(songs, key) {
    var song = null;
    for (var i = 0; i < songs.length; i++) {
      if (String(songs[i].id || '') === key || slug(String(songs[i].title || '')) === key) {
        song = songs[i];
        break;
      }
    }
    if (!song) {
      showError('This song is not in the list.');
      document.title = 'Song not found — jao.life';
      return;
    }
    var title = String(song.title || '');
    var artist = String(song.artist || '');
    var year = String(song.year || '');
    var album = String(song.album || '');
    var runtime = String(song.runtime || '');

    kickerEl.textContent = 'Music';
    titleEl.textContent = title;
    var meta = year;
    if (artist) meta += (meta ? ' · ' : '') + 'By ' + artist;
    if (album) meta += ' · ' + album;
    if (runtime) meta += ' · ' + runtime;
    metaEl.textContent = meta;
    descEl.textContent = String(song.description || '');
    descEl.hidden = !song.description;
    var text = '“' + title + '” is a ' + year + ' song';
    if (artist) text += ' by ' + artist;
    if (album) text += ' from the album ' + album;
    text += '. It has a page on this search site.';
    factsEl.textContent = text;

    error.hidden = true;
    body.hidden = false;
    document.title = title + ' — ' + artist + ' — jao.life';
  }

  function load() {
    var key = '';
    try {
      key = decodeURIComponent(window.location.hash.slice(1));
    } catch (err) {}
    fetch('./data/music.json', { cache: 'no-cache' })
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
        showSong(Array.isArray(data) ? data : [], key);
      })
      .catch(function () {
        body.hidden = true;
        error.hidden = false;
        error.textContent = 'The music list could not be loaded. Check your connection and try again.';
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
