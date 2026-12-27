# search.jao.life

A catalog of films, TV and music with links to IMDb, where to stream, Wikipedia and trailers at [search.jao.life](https://search.jao.life).

## What this is

The site is one static page: `index.html` (the catalog page), `search.js` (the search and filter logic), `data/catalog.json` (the catalog entries and links), `sw.js`, `manifest.webmanifest` and `404.html`. Its styles come from the shared stylesheet at [css.jao.life](https://css.jao.life), with the catalog page rules (`.search-page`) in `kernel.css`. There is no framework, no server, no build step and no `package.json`.

The catalog has 192 entries: 39 MCU films, 56 other films, 40 other TV titles and 57 songs. Each entry has `id`, `title`, `year`, `kind` (`film`, `TV` or `song`), `category` (`MCU film`, `Other film`, `Other TV` or `Music`), `order` (the MCU release order, or `null`), `meta` (a short line with the phase, saga, director, runtime, artist or album), `image` (the path to the poster or cover under `posters/`) and `links`, a list of `name` and `url`. Films and TV titles link to their IMDb title page, a JustWatch search, a Wikipedia search and a YouTube trailer search. Songs link to YouTube, Spotify, Apple Music and a Wikipedia search. Songs do not have IMDb or JustWatch links because those sites do not have pages for most songs.

The poster and cover images are 250 px WebP images (quality 80, about 2.7 MB in all) from the English Wikipedia article for each title, stored in `posters/` under the entry id. They are used only to identify the entry; the rights stay with their owners. Films use their poster, songs use their single or album cover, and TV shows use their title card or logo.

## How the page works

The page loads `data/catalog.json` once and filters it in the browser: no request leaves the site, and there are no cookies. It shows 16 cards per page, in four rows of four, at every screen width. With an empty search box the entries are in this order: MCU films in release order, then other films and TV by year, then music by year. Typing looks for every typed word in the title, year, category and the short meta line; results are in the same group order, and best match first within each group. The Previous and Next buttons under the status line move between pages; they are hidden when there is one page. A new search starts on page 1. The `/` key jumps to the search box, Escape clears it, and the page keeps the query in the address bar as `?q=`, so a search link can be shared.

Every page shows a notice that the site is a work in progress: a box under the heading and a line in the footer. The notice uses the `.search-wip` rule in `kernel.css`.

The links open other sites in a new tab. The site has no accounts, no analytics and no tracking. It has no film, cast, work or music detail pages and no cast lists.

## Privacy and offline use

The page sets no cookies, has no analytics and runs no trackers. The only saved value is the theme choice in this browser's local storage, under `jao-theme`. A service worker keeps the page, the script, the catalog data, the shared stylesheet and the shared helper script for offline use in the cache `search-page-v51`, and downloads every poster image into that cache during install, so an offline reload works right after the first visit; the own files and the shared files are asked for from the network first, so a changed file shows on the next visit. The footer has an About this site note, a note that the information comes from public information, the updated date, links to `jao.life`, Updates and the privacy policy, and the Auto, Light and Dark theme switch from the shared helper script at `js.jao.life/site.js?v=1`.

The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `jao/favicon.svg`, `jao/favicon.ico`, `jao/icon-192.png`, `jao/icon-512.png`, `jao/apple-touch-icon.png` and `jao/og.png`.

## Screen sizes

The page is one centred column at every width, on phones and on desktop, with 16 result cards on each page in four rows of four. On small screens the cards use narrower gaps and padding, and text stays at 12 px or larger. In-page rows stay four cards wide on phones too. At 320 px the link names stay on one line instead of breaking in the middle; below 270 px they may wrap. The search box, clear button, pager buttons, result cards and links are at least 44 px tall, and the page has no sideways scroll on phones.

## Files

- `index.html` — the catalog page.
- `search.js` — the filter, paging (16 cards per page), the result cards with the poster image and links, the `/` key and the offline worker registration. It reads `data/catalog.json`.
- `data/catalog.json` — the catalog entries: `id`, `title`, `year`, `kind`, `category`, `order`, `meta`, `image` and `links` (`name` and `url`).
- `posters/` — one 250 px WebP poster, title card or cover image for each entry, named by entry id (from the English Wikipedia page for that title).
- `sw.js` — keeps the catalog page, the script, the catalog data, the shared files and all poster images for offline use. The cache is named `search-page-v51`.
- `manifest.webmanifest` — the name, colours and app icons used when the site is added to a phone home screen.
- `404.html` — the shared not-found page.
- `CNAME` — the subdomain name for GitHub Pages.
- `CHANGELOG.md` — notable changes to the site.

## History

Until 27 December 2026 the site was a search for the MCU film lineup, other films and TV and music, with film, cast, work and music pages and cast data. On 27 December 2026 it became a catalog of links, and the film, cast, other work and music pages and their data files were removed. The cache name in `sw.js` is kept in step by hand.
