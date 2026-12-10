import './style.css';
import { parts } from './data/parts';
import { characters } from './data/characters';
import { locations, strands } from './data/locations';
import type { Location, StrandId } from './data/locations';
import { coastlines } from './data/coastlines';
import { timeline, timelinePeriods } from './data/timeline';
import { subplots } from './data/subplots';
import { references, readingSources } from './data/references';
import { oeuvre, oeuvreEssay, triptych } from './data/oeuvre';

type View = 'overview' | 'plot' | 'atlas' | 'characters' | 'timeline' | 'subplots' | 'references' | 'oeuvre';
const views: { id: View; label: string; number: string }[] = [
  { id: 'overview', label: 'Overview', number: '01' },
  { id: 'plot', label: 'Plot', number: '02' },
  { id: 'atlas', label: 'Atlas', number: '03' },
  { id: 'characters', label: 'Characters', number: '04' },
  { id: 'timeline', label: 'Timeline', number: '05' },
  { id: 'subplots', label: 'Subplots', number: '06' },
  { id: 'references', label: 'References', number: '07' },
  { id: 'oeuvre', label: 'Oeuvre', number: '08' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Application root not found');

const stampUrl = new URL('./assets/tibetan-snow-lion-stamp.jpg', import.meta.url).href;

const ornament = `<svg class="ornament" viewBox="0 0 90 26" aria-hidden="true"><path d="M0 13h28 M62 13h28 M36 4h18l8 9-8 9H36l-8-9z M36 4l8 18 10-18 M28 13h34"/><path class="ghost" d="M39 4h18l8 9-8 9H39l-8-9z"/></svg>`;
const arrow = '<span aria-hidden="true">↗</span>';

function currentView(): View {
  const hash = window.location.hash.slice(1);
  return views.some(view => view.id === hash) ? hash as View : 'overview';
}

app.innerHTML = `
  <header class="site-header">
    <div class="topline"><span>AN INDEPENDENT READER’S COMPANION</span><span class="topline-right">EST. 1893 <span class="top-star">✳</span> PUBLISHED 2006</span></div>
    <div class="brand-row">
      <a class="brand" href="#overview" aria-label="Against the Day, home"><span class="brand-mark">A<span>✳</span>D</span><span class="brand-text">AGAINST <i>the</i> DAY<small>A FIELD GUIDE TO THE NOVEL</small></span></a>
      <div class="header-note">A GAZETTEER OF<br><strong>WORLDS POSSIBLE & OTHERWISE</strong></div>
      <label class="search-wrap"><span aria-hidden="true" class="search-icon">⌕</span><span class="sr-only">Search the guide</span><input id="search" type="search" placeholder="Search the guide..." autocomplete="off"><kbd>/</kbd></label>
    </div>
    <nav class="navigation" aria-label="Main navigation"><div class="nav-inner">${views.map(v => `<a href="#${v.id}" data-view="${v.id}"><span>${v.number}</span>${v.label}</a>`).join('')}</div></nav>
  </header>
  <main id="main" tabindex="-1"></main>
  <footer class="footer"><div><span class="footer-mark">A<span>✳</span>D</span><p>An independent companion to<br>Thomas Pynchon’s <i>Against the Day</i>.</p></div><div class="footer-right"><span>COMPILED FOR CURIOUS TRAVELERS</span><a href="#overview">BACK TO THE BEGINNING ↑</a></div></footer>`;

const main = document.querySelector<HTMLElement>('#main')!;
const search = document.querySelector<HTMLInputElement>('#search')!;
let strandFilter: StrandId | 'all' = 'all';
let selectedLocation = 'chicago';
let selectedRoute: StrandId | null = null;
let categoryFilter = 'All';

const sectionHeading = (eyebrow: string, title: string, description: string) => `
  <div class="page-heading"><div class="eyebrow"><span class="red-dot"></span>${eyebrow}</div><h1>${title}</h1><p>${description}</p></div>`;

function overview(): string {
  return `<section class="hero">
    <div class="hero-copy">
      <div class="eyebrow"><span class="red-dot"></span>A READER’S GUIDE <span class="eyebrow-divider">/</span> EST. MMVI</div>
      <h1>Against<br><em>the</em> Day<span class="title-period">.</span></h1>
      <div class="hero-author"><span>A NOVEL BY</span> THOMAS PYNCHON <span class="author-rule"></span> <span>2006</span></div>
      <p class="hero-description">A field guide to the light, the darkness, and all the worlds in between.</p>
      <div class="hero-actions"><a class="button button-primary" href="#plot">BEGIN THE JOURNEY <span>↗</span></a><a class="text-link" href="#atlas">EXPLORE THE ATLAS <span>→</span></a></div>
    </div>
    <div class="hero-art">
      <div class="art-corner top-left"></div><div class="art-corner top-right"></div><div class="art-corner bottom-left"></div><div class="art-corner bottom-right"></div>
      <div class="art-top"><span>FIG. 01</span><span>THE WORLD, DOUBLED</span></div>
      <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
      <div class="orbit-cross horizontal"></div><div class="orbit-cross vertical"></div>
      <span class="art-star star-one">✳</span><span class="art-star star-two">✦</span><span class="art-star star-three">✧</span>
      <figure class="seal-holder"><div class="stamp-inscription" lang="bo">༄ ༅ ། གངས་སེང་གེ ། ༅ ༄</div><img class="stamp-image" src="${stampUrl}" alt="A 1920 Tibetan postage stamp bearing a snow lion"><figcaption>Tibet, Scott No. 8</figcaption></figure>
      <div class="art-bottom"><span>LIGHT / TIME / POSSIBILITY</span><span>1893 — 1920s</span></div>
    </div>
  </section>
  <div class="ticker"><span>AN EXPEDITION THROUGH THE NOVEL</span><span>✳</span><span>1893 — THE WORLD’S FAIR</span><span>✳</span><span>COLORADO TO CENTRAL ASIA</span><span>✳</span><span>BEYOND THE DAY</span></div>
  <section class="intro-section">
    <div class="section-label"><span>01 / ORIENTATION</span>${ornament}<span>A NOTE TO THE READER</span></div>
    <div class="intro-grid">
      <div><p class="kicker">THE WORLD IS NOT ONE THING.</p><h2>A thousand paths<br>through <em>the light.</em></h2><p class="intro-lede">A vast and wondrous novel deserves a map of its own.</p></div>
      <div class="intro-body"><p>Published in 2006, <i>Against the Day</i> carries us from the dazzling 1893 Chicago World’s Fair through the catastrophe of the First World War and into the uncertain 1920s. Across continents and beneath the earth, its travelers pursue revenge, revelation, and other ways of being.</p><p>Pynchon’s world borrows the pleasures of boys’ airship serials, Western revenge tales, spy thrillers, and mathematical romances. But beneath the adventure lies a struggle between anarchist possibility and corporate capital, with 1914 gathering on the horizon.</p><p>Light passes through Iceland spar and becomes two images: a fitting instrument for a novel of double refraction, bilocation, time travel, and paths not taken.</p><a class="under-link" href="#plot">READ THE STRUCTURAL GUIDE <span>→</span></a></div>
    </div>
  </section>
  <section class="quote-band"><span class="quote-mark">“</span><blockquote>It’s always night, or we wouldn’t need light.<cite>— THELONIOUS MONK · THE NOVEL’S EPIGRAPH</cite></blockquote><span class="quote-sun">☼</span></section>
  <section class="discover">
    <div class="section-label"><span>02 / POINTS OF ENTRY</span>${ornament}<span>CHOOSE YOUR COURSE</span></div>
    <div class="discover-heading"><div><p class="kicker">THE COMPANION</p><h2>Ways into <em>the world.</em></h2></div><p>Follow a thread, find a place, or begin wherever curiosity takes you.</p></div>
    <div class="entry-grid">
      <a class="entry-card" href="#plot"><div class="entry-top"><span>01 / THE NARRATIVE</span>${arrow}</div><div class="entry-icon">Ⅰ<span>—</span>Ⅴ</div><h3>The five parts</h3><p>Find your bearings in the novel’s monumental, intersecting structure.</p><span class="entry-link">READ THE PLOT GUIDE →</span></a>
      <a class="entry-card" href="#atlas"><div class="entry-top"><span>02 / THE GEOGRAPHY</span>${arrow}</div><div class="entry-icon compass">✧</div><h3>The expedition atlas</h3><p>Trace the journeys that carry the story across a restless world.</p><span class="entry-link">OPEN THE ATLAS →</span></a>
      <a class="entry-card" href="#characters"><div class="entry-top"><span>03 / THE COMPANY</span>${arrow}</div><div class="entry-icon people">♙ ♙ ♙</div><h3>A cast of travelers</h3><p>Meet the families, aeronauts, mathematicians, and malefactors.</p><span class="entry-link">MEET THE CHARACTERS →</span></a>
    </div>
  </section>`;
}

function plot(): string {
  return `<section class="content-page">${sectionHeading('02 / THE NARRATIVE', 'The five <em>parts.</em>', 'A reader’s passage through the novel’s great movements. Open each episode to follow a thread.')}
    <div class="plot-list">${parts.map(part => `<article class="part"><div class="part-number">PART <strong>${part.number}</strong></div><div class="part-content"><div class="part-heading"><div><span class="kicker">${part.subtitle}</span><h2>${part.title}</h2></div><span class="part-index">0${parts.indexOf(part) + 1} / 05</span></div><p>${part.description}</p><div class="episodes">${part.episodes.map((episode, index) => `<details><summary><span class="episode-no">0${index + 1}</span><span>${episode.title}</span><span class="details-icon" aria-hidden="true"></span></summary><p>${episode.description}</p></details>`).join('')}</div></div></article>`).join('')}</div>
    <p class="editor-note">EDITOR’S NOTE / These thematic clusters are a reading aid, not the novel’s numbered chapters. Events and journeys often overlap.</p></section>`;
}

const mapWidth = 900;
const mercatorScale = mapWidth / (2 * Math.PI);
const mercatorY = (lat: number) => Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * Math.PI / 360));
const mapTop = mercatorY(80);
const mapHeight = Math.ceil(mercatorScale * (mapTop - mercatorY(-60)));

function projectCoordinates(lon: number, lat: number): [number, number] {
  return [(lon + 180) * mapWidth / 360, (mapTop - mercatorY(lat)) * mercatorScale];
}

function project(location: Location): [number, number] {
  return projectCoordinates(location.lon, location.lat);
}

const landPaths = coastlines.map(polygon => `<path d="${polygon.map(ring => ring.map(([lon, lat], index) => {
  const [x, y] = projectCoordinates(lon, lat);
  return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(' ') + 'Z').join(' ')}"/>`).join('');

function mapSvg(): string {
  const activeStrands = strandFilter === 'all' ? strands : strands.filter(s => s.id === strandFilter);
  const activeIds = strandFilter === 'all' ? new Set(locations.map(l => l.id)) : new Set(activeStrands.flatMap(s => s.stops));
  const longitudeLines = [-120, -60, 0, 60, 120].map(lon => {
    const [x] = projectCoordinates(lon, 0);
    return `<line x1="${x}" y1="0" x2="${x}" y2="${mapHeight}"/>`;
  }).join('');
  const latitudeLines = [-60, -30, 0, 30, 60].map(lat => {
    const [, y] = projectCoordinates(0, lat);
    return `<line x1="0" y1="${y}" x2="${mapWidth}" y2="${y}"/>`;
  }).join('');
  const routes = activeStrands.map(s => {
    const points = s.stops.map(id => project(locations.find(l => l.id === id)!).join(',')).join(' ');
    return `<polyline class="route-hit" points="${points}" data-route="${s.id}" tabindex="0" role="button" aria-label="Open ${s.name} route dossier"/><polyline class="route-line ${selectedRoute === s.id ? 'selected' : ''}" points="${points}" stroke="${s.color}" pointer-events="none"/>`;
  }).join('');
  const pins = locations.filter(l => activeIds.has(l.id)).map(l => {
    const [x, y] = project(l);
    return `<g class="map-pin ${selectedLocation === l.id && !selectedRoute ? 'selected' : ''}" transform="translate(${x} ${y})" data-location="${l.id}" role="button" tabindex="0" aria-label="Open ${l.name} dossier"><circle class="pin-halo" r="10"/><circle class="pin-dot" r="4"/><text x="8" y="-8">${l.name.toUpperCase()}</text></g>`;
  }).join('');
  return `<svg class="world-map" viewBox="0 0 ${mapWidth} ${mapHeight}" role="group" aria-label="Mercator world map of the novel’s routes. Select a route or location for its dossier.">
    <rect width="${mapWidth}" height="${mapHeight}" class="map-water"/><g class="graticule">${longitudeLines}${latitudeLines}</g>
    <g class="land" fill-rule="evenodd">${landPaths}</g>
    <g class="map-labels"><text x="55" y="350">PACIFIC OCEAN</text><text x="320" y="370">ATLANTIC OCEAN</text><text x="620" y="420">INDIAN OCEAN</text><text x="16" y="${mapHeight - 12}">PLATE I. / MERCATOR PROJECTION</text><text x="763" y="${mapHeight - 12}">80°N — 60°S</text></g>
    <g>${routes}</g><g>${pins}</g></svg>`;
}

function dossier(): string {
  if (selectedRoute) {
    const strand = strands.find(s => s.id === selectedRoute)!;
    const stops = strand.stops.map(id => locations.find(l => l.id === id)!);
    return `<span class="dossier-kicker">ROUTE DOSSIER / ${strand.shortName.toUpperCase()}</span><h3>${strand.name}</h3><p>${strand.description}</p><dl><div><dt>ITINERARY</dt><dd>${stops.map(location => location.name).join(' → ')}</dd></div><div><dt>READING THE MAP</dt><dd>These lines connect thematic locations; they are not exact travel itineraries. Select a pin for a place dossier.</dd></div></dl><details class="route-context"><summary>Part, history &amp; people at each stop <span class="details-icon" aria-hidden="true"></span></summary>${stops.map(location => `<div class="route-stop"><strong>${location.name}</strong><p><b>In the novel:</b> ${location.parts}<br><b>Context:</b> ${location.event}<br><b>Key figures:</b> ${location.characters}</p></div>`).join('')}</details>`;
  }
  const location = locations.find(l => l.id === selectedLocation)!;
  return `<span class="dossier-kicker">PLACE DOSSIER / ${location.region.toUpperCase()}</span><h3>${location.name}</h3><p>${location.description}</p><dl><div><dt>IN THE NOVEL</dt><dd>${location.parts}</dd></div><div><dt>HISTORICAL CONTEXT</dt><dd>${location.event}</dd></div><div><dt>KEY FIGURES</dt><dd>${location.characters}</dd></div><div><dt>COORDINATES</dt><dd>${Math.abs(location.lat).toFixed(2)}° ${location.lat >= 0 ? 'N' : 'S'} / ${Math.abs(location.lon).toFixed(2)}° ${location.lon >= 0 ? 'E' : 'W'}${location.coordinateNote ? ` <span class="coordinate-note">(${location.coordinateNote})</span>` : ''}</dd></div></dl>`;
}

function atlas(): string {
  return `<section class="content-page atlas-page">${sectionHeading('03 / THE GEOGRAPHY', 'An atlas of <em>elsewhere.</em>', 'A map for a novel that refuses to stay in one place. Select a strand, then follow its routes and destinations.')}
    <div class="atlas-toolbar"><div><span class="filter-label">FILTER THE EXPEDITION</span><div class="strand-filters"><button class="filter-button ${strandFilter === 'all' ? 'active' : ''}" data-strand="all" aria-pressed="${strandFilter === 'all'}">All routes</button>${strands.map(s => `<button class="filter-button ${strandFilter === s.id ? 'active' : ''}" data-strand="${s.id}" aria-pressed="${strandFilter === s.id}"><span style="--strand-color:${s.color}"></span>${s.shortName}</button>`).join('')}</div></div><div class="map-count">${locations.length} LOCATIONS <span>/</span> ${strands.length} STRANDS</div></div>
    <div class="map-frame"><div class="map-header"><span>THE KNOWN WORLD & OTHER POSSIBILITIES</span><span>PLATE NO. 01</span></div>${mapSvg()}<div class="map-caption"><span>SELECT A PIN OR ROUTE TO EXPLORE</span><span>✳ &nbsp; AN ATLAS OF APPROXIMATIONS</span></div></div>
    <div class="atlas-bottom"><div class="atlas-intro"><span class="kicker">FIELD NOTES / 01</span><h2>A world in <em>motion.</em></h2><p>From the Chicago fair to the edges of the imaginable, geography is never merely background. Routes are thematic connections rather than a precise chronology; fictional places have symbolic markers.</p><p>The map uses a Mercator projection, cropped at 80°N and 60°S. Coastlines are from <a class="source-link" href="https://www.naturalearthdata.com/">Natural Earth</a>.</p></div><aside class="dossier" aria-live="polite">${dossier()}</aside></div>
  </section>`;
}

interface CardEntry {
  title: string;
  category: string;
  description: string;
  meta?: string;
  notes?: { label: string; value: string }[];
}

function filterToolbar(categories: string[], count: number): string {
  return `<div class="collection-toolbar"><span class="filter-label">BROWSE BY CATEGORY</span><div class="category-filters">${categories.map(category => `<button class="filter-button ${categoryFilter === category ? 'active' : ''}" data-category="${category}" aria-pressed="${categoryFilter === category}">${category}</button>`).join('')}</div><span class="result-count">${String(count).padStart(2, '0')} ENTRIES</span></div>`;
}

function timelineView(): string {
  const tracks = ['Historical Events', 'Novel Narrative Events'] as const;
  const filtered = timeline.filter(entry => categoryFilter === 'All' || entry.category === categoryFilter);
  return `<section class="content-page">${sectionHeading('05 / THE CHRONOLOGY', 'The shape of <em>time.</em>', 'Historical events and fictional episodes in parallel. Narrative dates are approximate unless the novel makes them explicit.')}
    ${filterToolbar(['All', ...tracks], filtered.length)}
    <div class="timeline-key">${tracks.filter(track => categoryFilter === 'All' || categoryFilter === track).map(track => `<span>${track === 'Historical Events' ? 'THE HISTORICAL RECORD' : 'THE NOVEL’S WORLD'}</span>`).join('')}</div>
    <div class="timeline-periods">${timelinePeriods.map(period => {
      const entries = filtered.filter(entry => entry.period === period);
      if (!entries.length) return '';
      return `<section class="timeline-period"><h2>${period}</h2><div class="timeline-tracks">${tracks.filter(track => categoryFilter === 'All' || categoryFilter === track).map(track => `<div class="timeline-track"><h3>${track}</h3>${entries.filter(entry => entry.category === track).map(entry => `<article class="timeline-entry"><span class="card-meta">${entry.date}</span><h4>${entry.title}</h4><p>${entry.description}</p></article>`).join('') || '<p class="timeline-empty">No entries in this track for this period.</p>'}</div>`).join('')}</div></section>`;
    }).join('')}</div><p class="editor-note">The overlapping date bands are an editorial reading aid, not a claim that every fictional episode has a fixed date.</p></section>`;
}

function oeuvreContext(): string {
  return `<section class="oeuvre-essay"><div class="section-label"><span>CRITICAL COMPANION / 01</span>${ornament}<span>AN INFORMAL TRIPTYCH</span></div>
    ${oeuvreEssay.map(section => `<div class="essay-section"><h2>${section.heading}</h2><div>${section.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</div></div>`).join('')}
    <div class="comparison-heading"><span class="kicker">THREE BOOKS / THREE HISTORICAL MOMENTS</span><h2>The triptych at a glance.</h2></div>
    <div class="table-wrap"><table class="comparison-table"><thead><tr><th scope="col">Work / publication</th><th scope="col">Historical setting</th><th scope="col">Instruments</th><th scope="col">Critical stakes</th></tr></thead><tbody>${triptych.map(row => `<tr><th scope="row"><i>${row.work}</i><span>${row.publication}</span></th><td>${row.setting}</td><td>${row.instruments}</td><td>${row.stakes}</td></tr>`).join('')}</tbody></table></div>
  </section>`;
}

function collection(view: View): string {
  const config: Partial<Record<View, { eyebrow: string; title: string; description: string; entries: CardEntry[] }>> = {
    characters: { eyebrow: '04 / THE COMPANY', title: 'A cast of <em>travelers.</em>', description: 'Families, fellow travelers, and formidable interests. First-appearance page numbers follow the U.S. edition; the final category notes where an on-page appearance is unconfirmed.', entries: characters.map(c => ({ title: c.name, category: c.category, description: c.description, notes: [{ label: 'First appearance', value: c.firstAppearance }, { label: 'Locations', value: c.locations }, { label: 'Themes', value: c.themes }, { label: 'Relationships', value: c.connections }] })) },
    subplots: { eyebrow: '06 / THE THREADS', title: 'Paths that <em>cross.</em>', description: 'The stories, genres, and entanglements woven through the novel, with a guide to their critical possibilities.', entries: subplots.map(s => ({ title: s.title, category: s.category, description: s.description, meta: s.threads, notes: [{ label: 'Reading the thread', value: s.interpretation }] })) },
    references: { eyebrow: '07 / THE REFERENCE DESK', title: 'A cabinet of <em>ideas.</em>', description: 'A glossary of the science, history, traditions, and literary forms illuminating the novel.', entries: references.map(r => ({ title: r.term, category: r.category, description: r.description, notes: [{ label: 'In the novel', value: r.significance }] })) },
    oeuvre: { eyebrow: '08 / THE LIBRARY', title: 'The wider <em>work.</em>', description: 'A shelf of Thomas Pynchon’s books, and other points of entry into his literary universe.', entries: oeuvre.map(w => ({ title: w.title, category: w.category, description: w.description, meta: w.year })) },
  };
  const data = config[view];
  if (!data) return '';
  const categories = ['All', ...new Set(data.entries.map(entry => entry.category))];
  const filtered = data.entries.filter(entry => categoryFilter === 'All' || entry.category === categoryFilter);
  return `<section class="content-page">${sectionHeading(data.eyebrow, data.title, data.description)}
    ${view === 'oeuvre' ? oeuvreContext() + '<div class="library-heading"><span class="kicker">THE COMPLETE SHELF</span><h2>Books by Thomas Pynchon.</h2></div>' : ''}
    ${filterToolbar(categories, filtered.length)}
    <div class="collection-grid">${filtered.map((entry, index) => `<article class="collection-card"><div class="card-top"><span>${entry.category.toUpperCase()}</span><span>${String(index + 1).padStart(2, '0')}</span></div>${entry.meta ? `<div class="card-meta">${entry.meta}</div>` : ''}<h2>${entry.title}</h2><p>${entry.description}</p>${entry.notes ? `<dl class="card-notes">${entry.notes.map(note => `<div><dt>${note.label}</dt><dd>${note.value}</dd></div>`).join('')}</dl>` : ''}</article>`).join('')}</div>
    ${view === 'references' ? `<section class="reading-sources"><div class="section-label"><span>REFERENCE DESK / FURTHER READING</span>${ornament}</div><h2>Sources &amp; starting points.</h2><p>Consult the novel for fictional events; historical and interpretive sources offer context rather than a substitute for the text.</p><ul>${readingSources.map(source => `<li><a href="${source.url}">${source.title} ↗</a><span>${source.description}</span></li>`).join('')}</ul></section>` : ''}</section>`;
}

interface SearchEntry { title: string; category: string; description: string; view: View; locationId?: string }
const searchEntries: SearchEntry[] = [
  ...parts.flatMap(p => [{ title: p.title, category: 'Part ' + p.number, description: p.description, view: 'plot' as View }, ...p.episodes.map(e => ({ title: e.title, category: 'Part ' + p.number, description: e.description, view: 'plot' as View }))]),
  ...locations.map(l => ({ title: l.name, category: 'Atlas · ' + l.region, description: `${l.description} ${l.parts} ${l.event} ${l.characters}`, view: 'atlas' as View, locationId: l.id })),
  ...characters.map(c => ({ title: c.name, category: c.category, description: `${c.description} ${c.firstAppearance} ${c.locations} ${c.themes} ${c.connections}`, view: 'characters' as View })),
  ...timeline.map(t => ({ title: t.title, category: 'Timeline · ' + t.date, description: t.description, view: 'timeline' as View })),
  ...subplots.map(s => ({ title: s.title, category: s.category, description: `${s.description} ${s.interpretation} ${s.threads}`, view: 'subplots' as View })),
  ...references.map(r => ({ title: r.term, category: r.category, description: `${r.description} ${r.significance}`, view: 'references' as View })),
  ...oeuvre.map(w => ({ title: w.title, category: `${w.category} · ${w.year}`, description: w.description, view: 'oeuvre' as View })),
  ...oeuvreEssay.map(section => ({ title: section.heading, category: 'Critical essay', description: section.paragraphs.join(' '), view: 'oeuvre' as View })),
];

function searchResults(query: string): string {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/);
  const results = searchEntries.filter(entry => terms.every(term => `${entry.title} ${entry.category} ${entry.description}`.toLocaleLowerCase().includes(term)));
  return `<section class="content-page">${sectionHeading('THE INDEX / SEARCH', 'Search the <em>guide.</em>', 'An index of people, places, ideas, and episodes across the companion.')}<div class="search-result-label">${results.length} ${results.length === 1 ? 'RESULT' : 'RESULTS'} FOUND</div>${results.length ? `<div class="collection-grid">${results.map(result => `<a class="collection-card search-card" href="#${result.view}" ${result.locationId ? `data-search-location="${result.locationId}"` : 'data-search-result'}><div class="card-top"><span>${result.category.toUpperCase()}</span>${arrow}</div><h2>${result.title}</h2><p>${result.description}</p><span class="entry-link">EXPLORE ${result.view.toUpperCase()} →</span></a>`).join('')}</div>` : '<p class="empty-state">No entries found. Try another name, place, or idea.</p>'}</section>`;
}

function render(): void {
  const view = currentView();
  document.querySelectorAll<HTMLAnchorElement>('.navigation a').forEach(link => {
    if (link.dataset.view === view && !search.value.trim()) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (search.value.trim()) main.innerHTML = searchResults(search.value);
  else if (view === 'overview') main.innerHTML = overview();
  else if (view === 'plot') main.innerHTML = plot();
  else if (view === 'atlas') main.innerHTML = atlas();
  else if (view === 'timeline') main.innerHTML = timelineView();
  else main.innerHTML = collection(view);
  document.title = `${views.find(v => v.id === view)!.label} — Against the Day`;
}

window.addEventListener('hashchange', () => {
  search.value = '';
  categoryFilter = 'All';
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
});
search.addEventListener('input', render);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement) && !(event.target instanceof HTMLElement && event.target.isContentEditable)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape' && document.activeElement === search) {
    search.value = '';
    search.blur();
    render();
  }
  if ((event.key === 'Enter' || event.key === ' ') && event.target instanceof SVGElement && (event.target.dataset.location || event.target.dataset.route)) {
    event.preventDefault();
    event.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
document.addEventListener('click', event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest('.skip-link')) {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
    return;
  }
  const locationResult = target.closest<HTMLElement>('[data-search-location]');
  const searchResult = target.closest<HTMLElement>('[data-search-result]');
  if (locationResult) {
    selectedLocation = locationResult.dataset.searchLocation!;
    selectedRoute = null;
    strandFilter = 'all';
  }
  if (locationResult || searchResult) {
    search.value = '';
    categoryFilter = 'All';
    if ((locationResult || searchResult)?.getAttribute('href') === window.location.hash) render();
  }
  const nav = target.closest<HTMLAnchorElement>('.navigation a, .brand');
  if (nav && nav.hash === window.location.hash && search.value) {
    search.value = '';
    render();
  }
  const strand = target.closest<HTMLElement>('[data-strand]');
  if (strand) {
    strandFilter = strand.dataset.strand as StrandId | 'all';
    selectedRoute = null;
    const active = strandFilter === 'all' ? strands[0] : strands.find(s => s.id === strandFilter)!;
    if (!active.stops.includes(selectedLocation)) selectedLocation = active.stops[0];
    render();
    document.querySelector<HTMLElement>(`[data-strand="${strandFilter}"]`)?.focus();
  }
  const category = target.closest<HTMLElement>('[data-category]');
  if (category) {
    categoryFilter = category.dataset.category!;
    render();
    Array.from(document.querySelectorAll<HTMLElement>('[data-category]')).find(button => button.dataset.category === categoryFilter)?.focus();
  }
  const pin = target.closest<SVGElement>('[data-location]');
  if (pin) {
    selectedLocation = pin.dataset.location!;
    selectedRoute = null;
    render();
    document.querySelector<SVGElement>(`[data-location="${selectedLocation}"]`)?.focus();
  }
  const route = target.closest<SVGElement>('[data-route]');
  if (route) {
    selectedRoute = route.dataset.route as StrandId;
    render();
    document.querySelector<SVGElement>(`[data-route="${selectedRoute}"]`)?.focus();
  }
});

render();
