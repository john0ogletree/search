# Changelog

Notable changes to search.jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first.

## 2027-01-01

### 17:24 ET

- Close the suggestion list when you press outside the search box, and only show it while the search field has focus, so it never covers a filter button.

### 17:20 ET

- Skip web address labels in the picture and icon suggestions.

### 17:18 ET

- Skip page changes inside the search box in the highlight watcher, so a tool page does not get stuck in a loop while it highlights.

### 17:03 ET

- Make `search.embed.js` work on every other site: filter the picture and icon cards, filter the updates entries, and highlight matching words in the page text on pages with no list. Add a check so it does nothing when a search box is already on the page. Move its styles to `kernel.css` and update the README.

### 16:48 ET

- Add autocomplete to the link search box in `search.embed.js`. A short list of card titles and badge names shows under the field as you type, and you can pick one with the arrow keys and Enter or Tab, or with a tap. Update the README.

### 16:38 ET

- Add the `/` key to jump to the search box in `search.embed.js`, keep Escape to clear it, and show a small `/` key hint inside the empty field on a device with a mouse or trackpad. Update the README.

### 16:24 ET

- Add `search.embed.js`, a search box that link pages load to narrow their link cards. It searches the card words and badge words, works with the group filter buttons, and keeps nothing. Note it in the README.

## 2026-12-31

### 15:17 ET

- Make the Search page fill the screen width by dropping the 760 px width cap in `search.css`, update the README, and bump the cache to `search-page-v58`.

## 2026-12-30

### 16:31 ET

- Point the page share card at the `jao-og` repo, update README, and bump the page cache to `search-page-v57`.

### 14:38 ET

- Update the remaining jao.life labels and description text to use the GitHub Pages addresses, and bump the saved copy to `search-page-v56`.

### 13:51 ET

- Move Search to `https://john0ogletree.github.io/search/`, remove the custom domain and CNAME file, update manifest links, and bump the saved copy to `search-page-v55`.

### 12:47 ET

- Load icons from `icon.jao.life`, allow `icon.jao.life` in the content security policy image list, and bump the saved copy to `search-page-v54`.
### 12:18 ET

- Bump the saved copy to `search-page-v53` so the page picks up the semantic style sheets.

### 10:01 ET

- Load the page style sheet `search.css` from `css.jao.life` after `kernel.css`, keep it in the service worker, and bump the saved copy to `search-page-v52`.

### 09:03 ET

- Restore the regular catalog page, class names, script hooks and cache name used with the regular style sheet.

## 2026-12-29

### 18:08 ET

- Convert the catalog page from defined class names to utility classes from `kernel.css`, and use the shared utility footer and 404 page. The layout and look stay the same. Bump the offline cache to `search-page-v52`, load `site.js?v=2`, and update the README.

## 2026-12-27

### 17:42 ET

- Cache all 192 poster images during service worker install, so an offline reload works right after the first visit without an online reload first. Add `cachePosters` in `sw.js` with up to six downloads at a time; a failed image does not stop the install. Bump the cache to `search-page-v51` and update the README.

## 2026-12-27

### 17:34 ET

- Convert all 192 poster images in `posters/` to WebP at quality 80, keeping their 250 px width and their aspect ratio. The folder drops from 9.2 MB to about 2.7 MB (71% smaller). Rename the `image` paths in `data/catalog.json` to `.webp`, bump the offline cache to `search-page-v50` and update the README.

## 2026-12-27

### 17:29 ET

- Make the cards easier to read on phones while keeping four cards per row and 16 cards per page: narrower card padding, gaps and page margins on small screens, and link names such as JustWatch, Wikipedia and Apple Music stay on one line at 320 px instead of breaking in the middle. Add one image to each of the 192 entries in `data/catalog.json` (`image`, stored under `posters/`): film posters, TV title cards or logos and song covers, taken from the 250 px infobox image on each title's English Wikipedia article. Show the image at the top of each card with a 2:3 box for films, 16:9 for TV and 1:1 for songs, allow `'self'` images in the content security policy, bump the cache to `search-page-v49` and update the README.

## 2026-12-27

### 17:08 ET

- Remove the compact tip badge from the catalog page. Remove the `tip.jao.life` script tag, remove `https://tip.jao.life` from `script-src` and `'unsafe-inline'` from `style-src` in the content security policy, take the tip widget script out of the service worker cache, bump the cache to `search-page-v48` and update the README.

## 2026-12-27

### 17:03 ET

- Add paging to the catalog: show 16 cards per page in four rows of four, in one grid without the group headings (each card still shows its category). The order stays MCU films in release order, then other films and TV by year, then music by year, and search results keep the same group order with the best match first within each group. Add Previous and Next buttons under the status line, hide them when there is one page, and reset to page 1 on a new search or clear. Remove the old 60-result limit on search. Bump the cache to `search-page-v47` and update the README.

## 2026-12-27

### 16:52 ET

- Show the catalog result cards in a four-column grid at every screen width, on phones and desktop, with tighter card spacing and 12 px text on small screens. The rules are in `kernel.css` under `.search-page`; update the screen sizes note in the README.

## 2026-12-27

### 16:43 ET

- Add the compact tip badge from `tip.jao.life` to the catalog page: load `https://tip.jao.life/tip.embed.js` with `data-tip-compact="true"`, allow `https://tip.jao.life` in `script-src` and `'unsafe-inline'` in `style-src` for the widget's shadow-root styles, cache the widget script in the service worker and bump the cache to `search-page-v46`. Update the README.

## 2026-12-27

### 16:26 ET

- Add 32 more big TV shows from the 1980s, 1990s and 2000s to `data/catalog.json`, for 192 entries in all: 39 MCU films, 56 other films, 40 other TV titles and 57 songs. The 1980s shows are Seinfeld, Cheers, Star Trek: The Next Generation, The Golden Girls, Miami Vice, The A-Team, MacGyver, Full House, Knight Rider and Married... with Children. The 1990s shows are Friends, The X-Files, ER, Buffy the Vampire Slayer, The Sopranos, Star Trek: Deep Space Nine, Stargate SG-1, Sex and the City, The Fresh Prince of Bel-Air and Twin Peaks. The 2000s shows are The Wire, The Office, 24, House, Desperate Housewives, Prison Break, Battlestar Galactica, Firefly, Arrested Development, The Big Bang Theory, Mad Men and Breaking Bad. Each show has IMDb, JustWatch, Wikipedia and trailer links. Bump the cache to `search-page-v45` and update the README.

## 2026-12-27

### 16:20 ET

- Add 26 more big films and 30 more songs to `data/catalog.json`, for 160 entries in all: 39 MCU films, 56 other films, 8 other TV titles and 57 songs. The new films are The Blues Brothers (1980), Raging Bull (1980), Airplane! (1980), The Thing (1982), Scarface (1983), Beverly Hills Cop (1984), The Karate Kid (1984), The Goonies (1985), Ferris Bueller's Day Off (1986), Platoon (1986), Predator (1987), Indiana Jones and the Last Crusade (1989), GoodFellas (1990), Home Alone (1990), Terminator 2: Judgment Day (1991), The Silence of the Lambs (1991), Reservoir Dogs (1992), Jurassic Park (1993), Schindler's List (1993), Forrest Gump (1994), The Shawshank Redemption (1994), Pulp Fiction (1994), Toy Story (1995), Titanic (1997), Saving Private Ryan (1998) and The Matrix (1999). Add 12 1980s songs and 18 1990s songs, from Tainted Love to Smooth. Each film has IMDb, JustWatch, Wikipedia and trailer links; each song has YouTube, Spotify, Apple Music and Wikipedia links. Bump the cache to `search-page-v44` and update the README.

## 2026-12-27

### 16:12 ET

- Rework the site into a catalog of links. Replace the film, cast, other work and music pages and their data files with one `data/catalog.json` of 104 entries: 39 MCU films, 30 other films, 8 other TV titles and 27 songs. Each entry shows its title, year, category and meta line, with outbound links: IMDb, JustWatch, Wikipedia and a trailer search for films and TV, and YouTube, Spotify, Apple Music and Wikipedia for songs. `search.js` now lists the whole catalog, filters it in the browser and shows the links. Remove `film.html`, `film.js`, `person.html`, `person.js`, `work.html`, `work.js`, `music.html`, `music.js`, `data/mcu.json`, `data/mcu-cast.json`, `data/cast.json`, `data/works.json`, `data/cast-search.json` and `data/music.json`. Update the manifest, the 404 page and the README, bump the cache to `search-page-v43`.

## 2026-12-27

### 15:58 ET

- Add 26 more 1980s music pages to `data/music.json`: Another One Bites the Dust, Don't Stop Believin', Billie Jean, Beat It, Eye of the Tiger, Africa, Sweet Dreams (Are Made of This), Total Eclipse of the Heart, Girls Just Want to Have Fun, Every Breath You Take, Purple Rain, What's Love Got to Do with It, Take on Me, Everybody Wants to Rule the World, Don't You (Forget About Me), Livin' on a Prayer, The Final Countdown, Walk This Way, Sweet Child o' Mine, Never Gonna Give You Up, I Wanna Dance with Somebody (Who Loves Me), With or Without You, Smooth Criminal, Another Day in Paradise, Love Shack and Like a Prayer. Bump the cache to `search-page-v42` and update the README.

## 2026-12-27

### 15:52 ET

- Add music pages: add `data/music.json` with the song "In the Air Tonight" by Phil Collins (1981, from the album Face Value), and add `music.html` and `music.js` to show a song page at `music.html#in-the-air-tonight`. Add songs to the search under a "Music" heading, add the new files to the offline cache, bump the cache to `search-page-v41` and update the README.

## 2026-12-27

### 15:41 ET

- Combine the two cast search indexes `data/mcu-cast-search.json` and `data/work-cast-search.json` into one file `data/cast-search.json`, keyed by film slug or work id, with 77 entries in all. Update `search.js` to load the one index, remove the two old files, update the offline file list, bump the cache to `search-page-v40` and update the README. Keep `data/cast.json` separate.

## 2026-12-27

### 15:36 ET

- Add 14 other work pages for big 1980s films from IMDb cast lists: Star Wars: Episode V - The Empire Strikes Back (1980), The Shining (1980), E.T. the Extra-Terrestrial (1982), Blade Runner (1982), Star Wars: Episode VI - Return of the Jedi (1983), The Terminator (1984), Ghostbusters (1984), The Breakfast Club (1985), Aliens (1986), Top Gun (1986), The Princess Bride (1987), Full Metal Jacket (1987), Die Hard (1988) and Batman (1989), with each director, runtime, description and credited cast in IMDb order with roles. Add 550 new people to `data/cast.json`, add the new titles and roles to the other films and TV and descriptions of 24 cast members already on the site, add the titles to `data/work-cast-search.json`, bump the cache to `search-page-v39` and update the README.

## 2026-12-27

### 15:26 ET

- Add the Back to the Future (1985) other work page from the IMDb cast list: director Robert Zemeckis, runtime 1h 56m, its description and its 44 cast members in credits order with roles. Add 43 new people to `data/cast.json`, add Back to the Future to the other films and TV and description of Christopher Lloyd, add the title to `data/work-cast-search.json`, bump the cache to `search-page-v38` and update the README.

## 2026-12-27

### 13:29 ET

- Add "Other films and TV" lists and descriptions to 1,127 more cast members from Game of Thrones and Stranger Things: 662 from Game of Thrones and 465 from Stranger Things. Each list has up to 3 titles from the person's IMDb credits, sorted by year, plus the show itself, with no Marvel Cinematic Universe films, and each description ends with "Other films and TV include ...". The titles come from the IMDb datasets and from IMDb name pages where they were available. 247 cast members with no other film or TV credits keep an empty list. Bump the cache to `search-page-v37` and update the README.

## 2026-12-27

### 11:04 ET

- Add "Other films and TV" lists and descriptions to 77 cast members from Game of Thrones and Stranger Things: 45 from Game of Thrones, 31 from Stranger Things and Tom Wlaschiha from both. Each list has up to 3 titles from the IMDb "Known for" list, sorted by year, with no Marvel Cinematic Universe films, and each description ends with "Other films and TV include ...". Bump the cache to `search-page-v36` and update the README.

## 2026-12-27

### 10:42 ET

- Add 14 other work pages from IMDb cast lists: Raiders of the Lost Ark (1981), 12 Years a Slave (2013), Dune (2021), Crash (2004), Django Unchained (2012), Spotlight (2015), The Dark Knight Rises (2012), The Hobbit: The Desolation of Smaug (2013), Westworld (2016), Sherlock (2010), The Mandalorian (2019), Lost (2004), WandaVision (2021) and The Falcon and the Winter Soldier (2021), with each director, runtime, description and cast with roles. The films use the full IMDb cast in credits order and the TV series use the full IMDb series cast. Add 2,351 new people to `data/cast.json`, add the new titles and roles to the other work and descriptions of 233 cast members already on the site, update `data/work-cast-search.json`, change the work page description from "main cast" to "cast", bump the cache to `search-page-v35` and update the README.

## 2026-12-27

### 10:31 ET

- Add the rest of the IMDb cast for Stranger Things (739 people) and Game of Thrones (859 people), with each role. Replace the 30-person casts from the earlier step with the full IMDb series cast lists in IMDb order, add 1,439 new people to `data/cast.json`, add the two titles and roles to the other work and descriptions of cast members already on the site, update `data/work-cast-search.json`, bump the cache to `search-page-v34` and update the README.

## 2026-12-27

### 10:20 ET

- Add four other work pages from IMDb cast lists: Stranger Things (2016), The Martian (2015), Game of Thrones (2011) and The Dark Knight (2008), with their director, runtime, description and cast with roles. The two films use the full IMDb cast in credits order (48 and 97) and the two TV series use their 30 main cast members in IMDb order. Add 178 new people to `data/cast.json`, add The Martian, Game of Thrones, Stranger Things and The Dark Knight to the other work and descriptions of 15 cast members already on the site, add the four titles to `data/work-cast-search.json`, bump the cache to `search-page-v33` and update the README.

## 2026-12-27

### 10:06 ET

- Change the search page text so it no longer says the search is for MCU films only: update the page description, lead, search hint, search box placeholder and footer on all four pages, and the back link text on the film, cast and other work pages. Bump the cache to `search-page-v32` and update the README.

## 2026-12-27

### 03:55 ET

- Tell visitors that the site is a work in progress: add a notice box to the search page, the film page, the cast member page and the other work page (`.search-wip`), and add the same note to the footer of each page. Bump the cache to `search-page-v31` and update the README.

## 2026-12-27

### 03:20 ET

- Make the search cover the other work pages in `data/works.json`: a search for a film title, an actor or a role there now finds those pages too, under an "Other films and TV" heading. Add `data/work-cast-search.json`, a small index with each work page's cast names and roles as one text, and `search.js` loads it with `data/works.json`, so the search page does not load `data/cast.json`. Update the search hint and the lead text, keep the new file in the offline cache, bump the cache to `search-page-v30` and update the README.

## 2026-12-27

### 03:15 ET

- Make the search cover the cast: a search for an actor or a role name now finds the MCU films that person is in. Add `data/mcu-cast-search.json`, a small index with each film's cast names and roles as one text, and `search.js` loads it with `data/mcu.json`, so the search page does not load the full cast lists. Update the search hint and the empty message, keep the new file in the offline cache, bump the cache to `search-page-v29` and update the README.

## 2026-12-27

### 02:55 ET

- Add a fifth other work page: The Lord of the Rings: The Return of the King (2003), directed by Peter Jackson, in `data/works.json`, with its description and 24 cast members with roles. Add 1 new person to `data/cast.json` (John Noble). Add The Return of the King to the other work of the cast members from the earlier pages, and update their descriptions to name all of their Lord of the Rings films. Bump the cache to `search-page-v28` and update the README.

## 2026-12-27

### 02:50 ET

- Move the MCU film cast lists out of `data/mcu.json` into `data/mcu-cast.json`, keyed by film slug, so the search page does not load the cast lists. `film.js` and `person.js` now read `data/mcu-cast.json`. Keep the new file in the offline cache, bump the cache to `search-page-v27` and update the README.

## 2026-12-27

### 02:45 ET

- Fill every MCU film cast list with all of its IMDb cast credits. Each film in `data/mcu.json` now has its full cast in IMDb order, as `id` and `role`, and the film page shows each role, with a note for voice parts, archive footage, deleted scenes and uncredited parts. Add 4,226 people to `data/cast.json` for the rest of the cast, and add the MCU role to the descriptions of the 10 people who came from the other work pages (Ian McKellen, Andy Serkis, Karl Urban, Matt Damon and others). Bump the cache to `search-page-v26` and update the README.

## 2026-12-27

### 02:35 ET

- Add a fourth other work page: The Lord of the Rings: The Two Towers (2002), directed by Peter Jackson, in `data/works.json`, with its description and 20 cast members with roles. Add 5 new people to `data/cast.json` for the cast outside the earlier pages (Bernard Hill, Miranda Otto, David Wenham, Brad Dourif and Karl Urban). Add The Two Towers to the other work of the cast members who were not yet on the film, and add the Two Towers role to the descriptions of the cast members who were on the Fellowship of the Ring page (Cate Blanchett, Hugo Weaving and Liv Tyler among them). Bump the cache to `search-page-v25` and update the README.

## 2026-12-27

### 02:15 ET

- Add a third other work page: The Lord of the Rings: The Fellowship of the Ring (2001), directed by Peter Jackson, in `data/works.json`, with its description and 20 cast members with roles. Add 17 new people to `data/cast.json` for the cast outside the MCU lineup (Elijah Wood, Ian McKellen, Orlando Bloom, Sean Astin, Sean Bean, Billy Boyd, Andy Serkis, Viggo Mortensen, Ian Holm, Christopher Lee, John Rhys-Davies, Dominic Monaghan, Marton Csokas, Sala Baker, Lawrence Makoare, Harry Sinclair and Craig Parker). Add the Galadriel, Elrond and Arwen roles to the descriptions of Cate Blanchett, Hugo Weaving and Liv Tyler. Bump the cache to `search-page-v24` and update the README.

## 2026-12-27

### 02:10 ET

- Add a second other work page: Sherlock Holmes (2009), directed by Guy Ritchie, in `data/works.json`, with its description and 13 cast members with roles. Add 10 new people to `data/cast.json` for the cast outside the MCU lineup (Mark Strong, Eddie Marsan, Robert Maillet, Geraldine James, Kelly Reilly, William Houston, Hans Matheson, James Fox, William Hope and Clive Russell). Add Sherlock Holmes to Rachel McAdams's other work and add the Sherlock Holmes role to the descriptions of Robert Downey Jr., Jude Law and Rachel McAdams. Bump the cache to `search-page-v23` and update the README.

## 2026-12-27

### 17:45 ET

- Add an other work page: `work.html` and `work.js` show a film or TV title outside the MCU lineup from `data/works.json`, with its year, director, runtime, description and cast with roles. The first title is Oppenheimer (2023), which links from the film list entries that name it on cast member pages (Robert Downey Jr. and Florence Pugh). Add 25 new people to `data/cast.json` for the Oppenheimer cast, add Oppenheimer to Florence Pugh's other work, add a "Other pages on this site" list to `person.html`, add the `.film-cast-role` rule to `kernel.css`, keep the new page and list in the offline cache, bump the cache to `search-page-v22` and update the README.

## 2026-12-27

### 17:10 ET

- Add a description page for each cast member: `person.html` and `person.js` show the person's name and description from `data/cast.json`, the MCU films that list them and their other films and TV. Each name in a film's cast list now links to its cast member page. Add descriptions for all 120 people in `data/cast.json`, add `.person-*` styles to `kernel.css`, keep the new page in the offline cache, bump the cache to `search-page-v21` and update the README.

## 2026-12-27

### 16:45 ET

- Add `data/cast.json`, a linked file of actors and actresses with their other films and TV. Each film in `data/mcu.json` now has a `cast` array of ids, and `film.html` shows a Cast and other work list from the linked file. Add `.film-cast*` styles to `kernel.css`, keep `data/cast.json` in the offline cache, bump the cache to `search-page-v20` and update the README.

## 2026-12-27

### 16:05 ET

- Restore the repo and site after the earlier deletion. The files are back as they were at cache `search-page-v19`, with the MCU-only search, the film pages built from `data/mcu.json`, film descriptions and the shared search and film styles.

### 14:00 ET

- Make each film's description searchable, so a word from it finds the film and shows in the result snippet. Update the search hint and README, and bump the cache to `search-page-v19`.

### 13:45 ET

- Add a short `description` field to each film in `data/mcu.json` and show it on the film page, above the year, phase, saga and director facts. Add `.film-facts` to the stylesheet, bump the cache to `search-page-v18`, and update the README.

### 13:20 ET

- Move the film facts line on `film.html` into its own element and update the README.

### 13:00 ET

- Replace the MCU lineup page with a film page `film.html` and `film.js`, so each search result opens the film's page. Bump the cache to `search-page-v17` and update the README.

### 12:00 ET

- Change the search to the MCU film lineup only. The list lives in `data/mcu.json`, the search runs in the browser, and the old index, build script and workflow are removed. Bump the cache and update the README.

## 2026-12-26

### 19:10 ET

- Add the search site and repo `search.jao.life`, with a search box, an index built from the jao.life pages, a service worker and a 404 page.
