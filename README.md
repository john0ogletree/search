# search.jao.life

Search the MCU film lineup at [search.jao.life](https://search.jao.life).

## What this is

The site is plain static files: `index.html` (the search page), `search.js` (the search logic), `film.html` (a film page), `film.js` (builds the film page), `data/mcu.json` (the MCU film list), `data/cast.json` (the actors and actresses, with their other films and TV), `sw.js`, `manifest.webmanifest` and `404.html`. Its styles come from the shared stylesheet at [css.jao.life](https://css.jao.life), with the search page rules (`.search-page`) in `kernel.css`. There is no framework, no server, no build step and no `package.json`.

The search box looks for every typed word in the film title, the description, the year, the director, the phase, the saga and the rest of the film's text. Results show under their saga heading and then their phase heading, in release order inside each phase: The Infinity Saga covers Phases One to Three, and The Multiverse Saga covers Phases Four to Six. So "phase three" lists the Phase Three films, "multiverse saga" lists Phases Four, Five and Six, "mcu" lists all 39 films, and "mcu 2026" lists the 2026 films. The `/` key jumps to the search box, and the page keeps the query in the address bar as `?q=`, so a search link can be shared.

The search runs in the browser from `data/mcu.json`, so there is no search service, no request to another site and no cookie. It covers only the MCU film lineup: the pages, reviews, updates and link cards from the other sites are not in the search.

## The film list

The film list lives in `data/mcu.json` as a JSON array in release order: one object per film with `order`, `title`, `year`, `phase`, `director`, `description` and `list` (`true` when the film is on the IMDb list). The saga follows the phase: Phases One to Three make up The Infinity Saga, and Phases Four to Six make up The Multiverse Saga. A film can set its own `saga` to override that, and `review: true` adds a note that the film has a review on `review.jao.life`.

The search page builds its rows from this file in the browser with `search.js`, and `film.js` builds each film page from it. To add or change a film, edit `data/mcu.json`, then bump the cache name in `sw.js` and this README.

`film.html` shows one film from the lineup, named in the address hash, for example `film.html#iron-man`. It shows the film's title, description, year, phase, saga, director and place in release order. A film that is not in the list shows a short message and a link back to the search page. The search page shows the same film data on each result card, and a result opens its film page.

Each film page also shows its main cast under "Cast and other work". Each film in `data/mcu.json` has a `cast` array of actor ids, and the linked file `data/cast.json` holds each id with the actor's name and a short list of their other films and TV, as `title`, `year` and `kind` (`film` or `TV`). The film page loads `data/cast.json` in the browser and shows the list. To add a person, add them to `data/cast.json`, add their id to the film's `cast` array and bump the cache name in `sw.js`.

The list of 39 Marvel Cinematic Universe films comes in release order, from Iron Man (2008) to Avengers: Doomsday (2026). It starts from the IMDb list MCU Movie Release Order. That list stops at 2022 and leaves out Spider-Man: No Way Home, so the films it leaves out are added: Spider-Man: No Way Home and the films from 2023 to 2026. The site has no links to IMDb, and the film data marks each film added beyond the IMDb list.

## History

Until 26 December 2026 the search also covered the pages, reviews, updates and link cards from the other jao.life sites. The search index `index.json`, the Python script `scripts/build_search.py` that built it and the GitHub Actions workflow `.github/workflows/sync-search.yml` that ran the script were removed when the search changed to the MCU film lineup only. The cache name in `sw.js` is kept in step by hand. On 27 December 2026 the MCU lineup page `mcu.html` and its script `mcu.js` were removed. A film page `film.html` with `film.js` took their place, and each search result opens its film page. On the same day the repo and site were deleted, then restored.

## Privacy and offline use

The page sets no cookies, has no analytics and runs no trackers. The only saved value is the theme choice in this browser's local storage, under `jao-theme`. A service worker keeps the page, the film page, the scripts, the film list, the shared stylesheet and the shared helper script for offline use in the cache `search-page-v20`; the own files and the shared files are asked for from the network first, so a changed file shows on the next visit. The footer has an About this site note, a note that all the information on the site comes from public information, the updated date, links to `jao.life`, Updates and the privacy policy, and the Auto, Light and Dark theme switch from the shared helper script at `js.jao.life/site.js?v=1`.

The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `jao/favicon.svg`, `jao/favicon.ico`, `jao/icon-192.png`, `jao/icon-512.png`, `jao/apple-touch-icon.png` and `jao/og.png`.

## Screen sizes

The page is one centred column of results at every width, on phones and on desktop. Text stays at 12 px or larger, the search box, clear button, result cards and the back link are at least 44 px tall, and the page has no sideways scroll on phones.

## Files

- `index.html` — the search page.
- `search.js` — the search, the snippet highlight, the `/` key and the offline worker registration. It reads `data/mcu.json`.
- `film.html` — the film page; `film.js` fills it from `data/mcu.json` for the film named in the address hash.
- `film.js` — builds the film page from `data/mcu.json` and registers the offline worker.
- `data/mcu.json` — the MCU film lineup in release order: `order`, `title`, `year`, `phase`, `director`, `description`, `cast` (ids in `data/cast.json`), `list` and the optional `saga` and `review`.
- `data/cast.json` — the actors and actresses by id: `name` and `other`, a list of other films and TV with `title`, `year` and `kind` (`film` or `TV`).
- `sw.js` — keeps the search page, the film page, the scripts, the film list, the cast list and the shared files for offline use. The cache is named `search-page-v20`.
- `manifest.webmanifest` — the name, colours and app icons used when the site is added to a phone home screen.
- `404.html` — the shared not-found page.
- `CNAME` — the subdomain name for GitHub Pages.
- `CHANGELOG.md` — notable changes to the site.
