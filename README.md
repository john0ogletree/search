# john0ogletree.github.io/search

A catalog of films, TV, and music with links to where you can learn more or watch, at [john0ogletree.github.io/search](https://john0ogletree.github.io/search).

## In plain words

This page helps you find a film, TV show, or song.
It lists each title with a small picture and links to useful pages, such as IMDb, a streaming search, Wikipedia, or a trailer.
It does not play videos or music. It only gives you links to other sites.

## Words used here

- **MCU:** the Marvel Cinematic Universe, a series of connected superhero films.
- **Catalog:** the full list of entries on the site.
- **Poster:** the picture used to advertise a film or show. **Cover:** the picture for a song or album. **Title card or logo:** the small picture a TV show uses to identify itself.
- **WebP:** a picture file type that keeps files small.
- **Pixel (px):** a tiny dot in a picture or on a screen.
- **JSON:** a text file format for data that a program can read.
- **Filter:** a way to narrow a list to the items that match.
- **Service worker:** a small helper that saves copies of a page and its files in the browser for offline use.
- **Web manifest:** a small setup file. It gives a site a name, colours, and icons, and lets a visitor add the site to a phone home screen.
- **Tab icon:** the small picture in a browser tab. **Home-screen icons:** the pictures on a phone's main screen. **Share card:** the picture shown when a link is shared.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Cookie:** a small file a website can ask your browser to store so it can remember you later. **Analytics:** tools that count visitors. **Tracking:** tools that follow what you do across sites.
- **Framework:** a large ready-made code library. **`package.json`:** a file that lists code tools.

## What is in the catalog

The catalog has 192 entries: 39 MCU films, 56 other films, 40 other TV titles, and 57 songs.
Each entry has a title, year, kind (`film`, `TV`, or `song`), category, an optional MCU release order, a short note, a picture, and a list of links.

Films and TV titles link to their IMDb title page, a JustWatch search, a Wikipedia search, and a YouTube trailer search. IMDb is a film and TV information site. JustWatch searches where to watch. Wikipedia is an online encyclopedia.
Songs link to YouTube, Spotify, Apple Music, and a Wikipedia search. Songs do not have IMDb or JustWatch links because those sites do not have pages for most songs.

The poster and cover pictures are WebP images at most 250 px (pixels) wide, saved at quality level 80, about 2.7 MB in all. They come from the English Wikipedia article for each title and are stored in `posters/` under the entry id.
They are used only to identify the entry. The rights stay with their owners. Films use their poster, songs use their single or album cover, and TV shows use their title card or logo.

## How the page works

The site is one plain page. It loads the catalog data file (`data/catalog.json`, written in JSON) once and narrows the list in your browser. No information leaves your browser, and there are no cookies.
It shows 16 cards per page, in four rows of four, at every screen width.

With an empty search box, the entries are in this order: MCU films in release order, then other films and TV by year, then music by year.
Typing looks for every typed word in the title, year, kind, category, and the short note. Results stay in the same group order, with the best match first within each group.
The **Previous** and **Next** buttons under the page count move between pages. They are hidden when there is one page. A new search starts on page 1.
The `/` key jumps to the search box. Escape clears it. The page keeps the query in the address bar as `?q=`, so a search link can be shared.

Every page shows a work-in-progress notice: a box under the heading and a line in the footer. The notice uses the `.search-wip` rule in `search.css`.
The links open other sites in a new tab. The site has no accounts, no analytics, and no tracking.
It has no film, cast, work, or music detail pages, and no cast lists.

## Search box for every page

`search.embed.js` adds a search box to a link page, such as john0ogletree.github.io/Link-in-bio. One script tag is enough: `<script src="https://john0ogletree.github.io/search/search.embed.js" async></script>`.
On john0ogletree.github.io/Link-in-bio it adds a search field above the `.filter-row` buttons and narrows the `.link-card` cards in `#linksGrid`. It looks in each card's words and in the title words of its badge, such as `Android 16 · Baklava`. Every typed word must match.
On the Pictures and Icons pages it filters the cards in each `.grid`.
On the Updates page it filters the change entries in `.updates-entry` and hides empty date blocks and sections.
On other pages with no list it highlights the matching words in the page text.
It does nothing when the page already has a search box, such as the Search and Reviews pages, or on a game page.
It works with the group filter buttons: a card shows only when its group and the search both match. The clear button empties the field, and Escape clears it too.
Press `/` to jump to the search box when you are not typing in another field. On a device with a mouse or trackpad, a small `/` key hint shows inside the empty field.
As you type, a short list of suggestions shows under the field, up to six card titles and badge names such as `Android 16 Baklava`. Pick one with the arrow keys and Enter or Tab, or tap it. Escape clears the field and closes the list.
It keeps nothing, sets no cookies, and makes no network requests. Its styles are the `.bio-search` rules in `kernel.css`.

## Privacy and offline use

The page sets no cookies, has no analytics, and runs no trackers.
The only saved choice is the theme, kept in this browser only, in local storage under `jao-theme`.

A service worker keeps the page, the script, the catalog data, the shared style sheets, and the shared helper script for offline use in the saved copy `search-page-v58`.
It also downloads every poster image into that saved copy when the copy is first set up, so an offline reload works right after the first visit.
The page's own files and the shared files are asked for from the internet first, so a changed file shows on the next visit.

The footer has an About this site note, a note that the information comes from public sources, the updated date, links to `john0ogletree.github.io/Link-in-bio`, Updates, and the privacy policy, and the **Auto / Light / Dark** theme switch from `john0ogletree.github.io/js/site.js?v=1`.

The tab icon and home-screen icons are in the `icon` repo at `john0ogletree.github.io/icon/jao/`. The share card is in the `jao-og` repo at `john0ogletree.github.io/jao-og/og.png`.

## Screen sizes

The page fills the screen at every width, on phones and on desktop, with 16 result cards on each page in four rows of four.
On small screens, the cards use narrower gaps and padding, and text stays at 12 px or larger. In-page rows stay four cards wide on phones too.
At 320 px, the link names stay on one line instead of breaking in the middle. Below 270 px, they may wrap.
The search box, clear button, pager buttons, result cards, and links are at least 44 px tall. The page has no sideways scroll on phones.

## Files

- `index.html` — the catalog page.
- `search.js` — the search that narrows the list, splitting the list into pages (16 cards per page), the result cards with the poster image and links, the `/` key, and starting the offline helper. It reads `data/catalog.json`.
- `search.embed.js` — the search box that other link pages load, such as john0ogletree.github.io/Link-in-bio, to narrow their link cards.
- `data/catalog.json` — the catalog entries: `id`, `title`, `year`, `kind`, `category`, `order`, `meta`, `image`, and `links` (`name` and `url`).
- `posters/` — one WebP poster, title card, or cover image for each entry, named by entry id. Each is at most 250 px wide and comes from the English Wikipedia page for that title.
- `sw.js` — keeps the catalog page, the script, the catalog data, the shared files, and all poster images for offline use. The saved copy is named `search-page-v58`.
- `manifest.webmanifest` — the web manifest. It gives the site its name, colours, and icons for the home screen.
- `404.html` — the not-found page for the catalog.
- `CHANGELOG.md` — notable changes to the site.

## History

Until 27 December 2026, the site was a search for the MCU film lineup, other films and TV, and music. It had film, cast, work, and music pages, and cast data.
On 27 December 2026, it became a catalog of links. The film, cast, other work, and music pages and their data files were removed.
The saved copy name in `sw.js` is kept in step by hand.

The site has no framework, no server, no build step, and no `package.json`.
