# search.jao.life

Search the MCU film lineup, other films and TV, and music at [search.jao.life](https://search.jao.life).

## What this is

The site is plain static files: `index.html` (the search page), `search.js` (the search logic), `film.html` (a film page), `film.js` (builds the film page), `person.html` (a cast member page), `person.js` (builds the cast member page), `work.html` (an other work page), `work.js` (builds the other work page), `music.html` (a music page), `music.js` (builds the music page), `data/mcu.json` (the MCU film list), `data/mcu-cast.json` (the cast list of each MCU film), `data/cast-search.json` (the cast names and roles for the search), `data/cast.json` (the actors and actresses, with their description and other films and TV), `data/works.json` (films and TV outside the MCU lineup that have a page), `data/music.json` (songs that have a page), `sw.js`, `manifest.webmanifest` and `404.html`. Its styles come from the shared stylesheet at [css.jao.life](https://css.jao.life), with the search page rules (`.search-page`) in `kernel.css`. There is no framework, no server, no build step and no `package.json`.

The search box looks for every typed word in the title, the description, the year, the director, the phase, the saga, the cast names, the roles and the rest of the text, on the MCU films and on the other work pages. So a search for an actor or a role name lists the MCU films and other work pages that person is in. MCU results show under their saga heading and then their phase heading, in release order inside each phase: The Infinity Saga covers Phases One to Three, and The Multiverse Saga covers Phases Four to Six. Other work pages show under an "Other films and TV" heading, best match first, and songs show under a "Music" heading. So "phase three" lists the Phase Three films, "multiverse saga" lists Phases Four, Five and Six, "mcu" lists all 39 films, and "mcu 2026" lists the 2026 films. The `/` key jumps to the search box, and the page keeps the query in the address bar as `?q=`, so a search link can be shared.

Every page shows a notice that the site is a work in progress: a box under the title (under the back link on the film, cast and other work pages) and a line in the footer. The notice uses the `.search-wip` rule in `kernel.css`.

The search runs in the browser from `data/mcu.json`, `data/works.json`, `data/music.json` and the small cast search index `data/cast-search.json`, so there is no search service, no request to another site and no cookie. The index holds one text per title, with each cast member's name and role. It is not the full cast lists: the search page does not load `data/mcu-cast.json` or `data/cast.json`. The search covers the MCU film lineup, the other work pages and the music pages: the pages, reviews, updates and link cards from the other sites are not in the search.

## The film list

The film list lives in `data/mcu.json` as a JSON array in release order: one object per film with `order`, `title`, `year`, `phase`, `director`, `description` and `list` (`true` when the film is on the IMDb list). The saga follows the phase: Phases One to Three make up The Infinity Saga, and Phases Four to Six make up The Multiverse Saga. A film can set its own `saga` to override that, and `review: true` adds a note that the film has a review on `review.jao.life`.

The search page builds its rows from this file in the browser with `search.js`, and `film.js` builds each film page from it. To add or change a film, edit `data/mcu.json`, then bump the cache name in `sw.js` and this README.

`film.html` shows one film from the lineup, named in the address hash, for example `film.html#iron-man`. It shows the film's title, description, year, phase, saga, director and place in release order. A film that is not in the list shows a short message and a link back to the search page. The search page shows the same film data on each result card, and a result opens its film page.

Each film page also shows its full cast under "Cast and other work". The cast lists live in `data/mcu-cast.json`, keyed by the film's slug (the same name the address hash uses, such as `avengers-doomsday`). Each list has an `id` (from `data/cast.json`) and `role` for every cast credit on IMDb, in IMDb order. A role gives the character names, with a note for voice parts, archive footage, deleted scenes and uncredited parts. The linked file `data/cast.json` holds each id with the actor's name, a short `description` and a list of their other films and TV, as `title`, `year` and `kind` (`film` or `TV`). The film page loads `data/mcu-cast.json` and `data/cast.json` in the browser and shows the list. The search page does not load either file; it uses the smaller cast search index, `data/cast-search.json`.

Each name in a film's cast list opens a cast member page, `person.html`, named in the address hash, for example `person.html#robert-downey-jr`. The page shows the person's name and description, the MCU films from `data/mcu-cast.json` that list them (each links to its film page), other work pages from `data/works.json` that list them in `cast`, and their other films and TV from `data/cast.json`. A listed other title links to its other work page when the site has one. A person who is not in the list shows a short message and a link back to the search page. To add a person, add them to `data/cast.json`, add their id to the film's list in `data/mcu-cast.json` and bump the cache name in `sw.js`.

Some other films and TV from the cast lists have their own description page, `work.html`, named in the address hash by id, for example `work.html#oppenheimer`, `work.html#dune`, `work.html#game-of-thrones` and `work.html#the-dark-knight`. The pages live in `data/works.json`: one object per title with `id`, `title`, `year`, `kind` (`film` or `TV`), `director`, `runtime`, `description` and `cast`, a list of `id` (from `data/cast.json`) and `role`. The page shows the title, year, director, runtime, description and its cast under "Cast and other work", with each person's role and other films and TV. The people in a work page can be MCU cast members or actors outside the MCU lineup; the actors outside the MCU lineup have no MCU films, so their cast member page shows only their description, their other work pages and their other films and TV. The search covers these pages too, from the compact index `data/cast-search.json`. To add a title, add it to `data/works.json`, add its cast to `data/cast.json` when they are new, add its cast names and roles to `data/cast-search.json`, and bump the cache name in `sw.js`.

Songs with their own description page live in `data/music.json`: one object per song with `id`, `title`, `artist`, `year`, `album`, `runtime` and `description`. `music.html`, named in the address hash by id, for example `music.html#in-the-air-tonight`, shows the song's title, artist, year, album, runtime and description. To add a song, add it to `data/music.json` and bump the cache name in `sw.js`.

The list of 39 Marvel Cinematic Universe films comes in release order, from Iron Man (2008) to Avengers: Doomsday (2026). It starts from the IMDb list MCU Movie Release Order. That list stops at 2022 and leaves out Spider-Man: No Way Home, so the films it leaves out are added: Spider-Man: No Way Home and the films from 2023 to 2026. The site has no links to IMDb, and the film data marks each film added beyond the IMDb list.

## History

Until 26 December 2026 the search also covered the pages, reviews, updates and link cards from the other jao.life sites. The search index `index.json`, the Python script `scripts/build_search.py` that built it and the GitHub Actions workflow `.github/workflows/sync-search.yml` that ran the script were removed when the search changed to the MCU film lineup only. The cache name in `sw.js` is kept in step by hand. On 27 December 2026 the MCU lineup page `mcu.html` and its script `mcu.js` were removed. A film page `film.html` with `film.js` took their place, and each search result opens its film page. On the same day the repo and site were deleted, then restored.

## Privacy and offline use

The page sets no cookies, has no analytics and runs no trackers. The only saved value is the theme choice in this browser's local storage, under `jao-theme`. A service worker keeps the page, the film page, the scripts, the film list, the shared stylesheet and the shared helper script for offline use in the cache `search-page-v42`; the own files and the shared files are asked for from the network first, so a changed file shows on the next visit. The footer has an About this site note, a note that all the information on the site comes from public information, the updated date, links to `jao.life`, Updates and the privacy policy, and the Auto, Light and Dark theme switch from the shared helper script at `js.jao.life/site.js?v=1`.

The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `jao/favicon.svg`, `jao/favicon.ico`, `jao/icon-192.png`, `jao/icon-512.png`, `jao/apple-touch-icon.png` and `jao/og.png`.

## Screen sizes

The page is one centred column of results at every width, on phones and on desktop. Text stays at 12 px or larger, the search box, clear button, result cards and the back link are at least 44 px tall, and the page has no sideways scroll on phones.

## Files

- `index.html` — the search page.
- `search.js` — the search, the snippet highlight, the `/` key and the offline worker registration. It reads `data/mcu.json`, `data/works.json`, `data/music.json` and `data/cast-search.json`.
- `film.html` — the film page; `film.js` fills it from `data/mcu.json` for the film named in the address hash.
- `film.js` — builds the film page from `data/mcu.json`, `data/mcu-cast.json` and `data/cast.json` and registers the offline worker.
- `person.html` — the cast member page; `person.js` fills it from `data/cast.json` and `data/mcu.json` for the person named in the address hash.
- `person.js` — builds the cast member page from `data/cast.json`, `data/mcu.json`, `data/mcu-cast.json` and `data/works.json` and registers the offline worker.
- `work.html` — the other work page; `work.js` fills it from `data/works.json` and `data/cast.json` for the title named in the address hash.
- `work.js` — builds the other work page from `data/works.json` and `data/cast.json` and registers the offline worker.
- `music.html` — the music page; `music.js` fills it from `data/music.json` for the song named in the address hash.
- `music.js` — builds the music page from `data/music.json` and registers the offline worker.
- `data/mcu.json` — the MCU film lineup in release order: `order`, `title`, `year`, `phase`, `director`, `description`, `list` and the optional `saga` and `review`.
- `data/mcu-cast.json` — the full cast of each MCU film, keyed by film slug: a list of `id` (in `data/cast.json`) and `role`.
- `data/cast-search.json` — the cast search index for the MCU films and the other work pages, keyed by film slug or work id: one text with each cast member's name and role, used by `search.js`.
- `data/cast.json` — the actors and actresses by id: `name`, `description` and `other`, a list of other films and TV with `title`, `year` and `kind` (`film` or `TV`). It holds the 8,965 people in the MCU film cast lists and the actors outside the MCU lineup who appear on an other work page.
- `data/works.json` — films and TV outside the MCU lineup with a page: `id`, `title`, `year`, `kind`, `director`, `runtime`, `description` and `cast` (a list of `id` and `role`).
- `data/music.json` — songs with a page: `id`, `title`, `artist`, `year`, `album`, `runtime` and `description`.
- `sw.js` — keeps the search page, the film page, the cast page, the other work page, the music page, the scripts, the data files and the shared files for offline use. The cache is named `search-page-v42`.
- `manifest.webmanifest` — the name, colours and app icons used when the site is added to a phone home screen.
- `404.html` — the shared not-found page.
- `CNAME` — the subdomain name for GitHub Pages.
- `CHANGELOG.md` — notable changes to the site.
