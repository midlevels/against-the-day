import './style.css';
import { parts } from './data/parts';
import { characters } from './data/characters';
import { locations, strands } from './data/locations';
import type { Location, StrandId } from './data/locations';
import { timeline } from './data/timeline';
import { subplots } from './data/subplots';
import { references } from './data/references';
import { oeuvre } from './data/oeuvre';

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

const seal = `<svg class="seal" viewBox="0 0 160 160" aria-label="A red snow lion expedition seal" role="img">
  <defs><path id="seal-top" d="M 28,80 A 52,52 0 0,1 132,80"/><path id="seal-bottom" d="M 132,81 A 52,52 0 0,1 28,81"/></defs>
  <g class="seal-ghost" transform="translate(3 2)"><circle cx="80" cy="80" r="72"/><circle cx="80" cy="80" r="62"/><circle cx="80" cy="80" r="43"/></g>
  <g class="seal-ink"><circle cx="80" cy="80" r="72"/><circle cx="80" cy="80" r="67"/><circle cx="80" cy="80" r="43"/>
  <text class="seal-letter"><textPath href="#seal-top" startOffset="50%" text-anchor="middle">༄ ༅ ། གངས སེང ། ༅ ༄</textPath></text>
  <text class="seal-small"><textPath href="#seal-bottom" startOffset="50%" text-anchor="middle">EXPEDITION · 1893 · ATD</textPath></text>
  <path class="lion" d="M45 95 Q52 91 56 82 Q55 71 63 65 L69 64 Q69 56 76 54 L78 48 L83 53 Q92 51 98 57 L103 54 L102 63 Q111 68 108 77 L102 79 Q102 87 108 91 L116 92 L114 98 L100 98 L94 88 L88 89 L88 101 L79 101 L76 91 L69 90 L64 101 L55 101 L57 90 L51 98 L43 98 Z M61 66 Q52 61 49 67 Q46 73 50 78 M55 71 Q49 73 51 81 M64 60 Q65 53 71 52 M90 61 Q95 64 96 68 M99 73 L103 74 M71 72 Q78 76 84 70 M80 79 Q86 82 92 77" />
  <circle cx="93" cy="65" r="1.5" fill="currentColor" stroke="none"/><path d="M39 110 Q80 105 121 110" /></g></svg>`;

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
    <div class="hero-art" aria-label="Decorative expedition seal and astronomical diagram">
      <div class="art-corner top-left"></div><div class="art-corner top-right"></div><div class="art-corner bottom-left"></div><div class="art-corner bottom-right"></div>
      <div class="art-top"><span>FIG. 01</span><span>THE WORLD, DOUBLED</span></div>
      <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
      <div class="orbit-cross horizontal"></div><div class="orbit-cross vertical"></div>
      <span class="art-star star-one">✳</span><span class="art-star star-two">✦</span><span class="art-star star-three">✧</span>
      <div class="seal-holder">${seal}</div>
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

function project(location: Location): [number, number] {
  return [(location.lon + 180) * 2.5, (85 - location.lat) * 2.5];
}

function mapSvg(): string {
  const activeStrands = strandFilter === 'all' ? strands : strands.filter(s => s.id === strandFilter);
  const activeIds = strandFilter === 'all' ? new Set(locations.map(l => l.id)) : new Set(activeStrands.flatMap(s => s.stops));
  const longitudeLines = [-120, -60, 0, 60, 120].map(lon => `<line x1="${(lon + 180) * 2.5}" y1="0" x2="${(lon + 180) * 2.5}" y2="400"/>`).join('');
  const latitudeLines = [-60, -30, 0, 30, 60].map(lat => `<line x1="0" y1="${(85 - lat) * 2.5}" x2="900" y2="${(85 - lat) * 2.5}"/>`).join('');
  const routes = activeStrands.map(s => {
    const points = s.stops.map(id => project(locations.find(l => l.id === id)!).join(',')).join(' ');
    return `<polyline class="route-hit" points="${points}" data-route="${s.id}" tabindex="0" role="button" aria-label="Open ${s.name} route dossier"/><polyline class="route-line ${selectedRoute === s.id ? 'selected' : ''}" points="${points}" stroke="${s.color}" pointer-events="none"/>`;
  }).join('');
  const pins = locations.filter(l => activeIds.has(l.id)).map(l => {
    const [x, y] = project(l);
    return `<g class="map-pin ${selectedLocation === l.id && !selectedRoute ? 'selected' : ''}" transform="translate(${x} ${y})" data-location="${l.id}" role="button" tabindex="0" aria-label="Open ${l.name} dossier"><circle class="pin-halo" r="10"/><circle class="pin-dot" r="4"/><text x="8" y="-8">${l.name.toUpperCase()}</text></g>`;
  }).join('');
  return `<svg class="world-map" viewBox="0 0 900 400" role="group" aria-label="World map of the novel’s routes. Select a route or location for its dossier.">
    <rect width="900" height="400" class="map-water"/><g class="graticule">${longitudeLines}${latitudeLines}</g>
    <g class="land">
      <path d="M25 42 L54 30 88 34 106 26 138 33 155 43 171 45 185 56 199 58 210 72 225 74 223 85 213 90 207 105 194 108 186 121 175 122 163 134 153 136 148 147 137 145 129 135 118 132 108 118 96 114 87 104 70 99 58 87 44 82 38 69 25 62Z"/>
      <path d="M145 145 L157 151 166 163 176 169 181 180 190 185 195 196 203 201 200 209 191 206 183 196 176 195 167 181 158 177 151 165 143 159Z"/>
      <path d="M207 204 L222 198 239 200 249 208 263 209 274 219 277 232 270 245 264 260 255 269 252 284 244 299 238 317 228 327 221 316 218 299 211 287 207 272 202 260 202 245 196 235 198 220Z"/>
      <path d="M267 30 L283 20 307 18 322 27 321 40 310 51 299 57 284 54 273 46Z"/>
      <path d="M422 70 L436 62 450 64 457 56 468 58 473 67 482 67 490 76 505 76 514 85 504 93 493 94 485 101 474 99 465 106 456 100 446 101 437 92 426 92 418 82Z"/>
      <path d="M430 110 L445 102 466 104 479 110 495 109 508 119 516 134 527 140 531 157 524 173 515 183 511 198 500 215 489 226 479 220 475 207 466 197 459 180 449 173 443 155 434 147 428 130Z"/>
      <path d="M500 77 L514 66 532 62 545 52 567 54 581 46 603 51 621 44 642 50 662 43 684 48 704 45 725 53 746 52 767 60 785 58 800 70 819 75 830 86 823 95 804 97 795 106 778 107 769 119 752 120 745 134 734 139 728 154 716 156 711 145 700 139 696 126 683 121 670 129 658 121 645 122 639 136 629 147 621 143 617 129 602 122 590 120 578 108 565 109 556 102 542 108 529 99 514 99 506 91Z"/>
      <path d="M694 145 L708 151 715 165 723 173 719 181 710 173 705 163 697 159Z M744 165 L753 170 759 181 754 188 746 182Z M765 178 L777 181 784 188 779 193 768 189Z"/>
      <path d="M759 235 L775 225 795 226 811 219 826 227 841 228 851 240 849 253 838 260 822 259 810 266 794 261 780 263 769 254 758 250Z M866 268 L874 272 870 284 863 291 859 286Z"/>
      <path d="M408 81 L414 70 420 68 422 78 418 88 411 90Z M437 56 L441 45 448 43 448 54 444 61Z M842 116 L849 120 851 132 846 140 842 133Z"/>
    </g><g class="map-labels"><text x="54" y="185">PACIFIC OCEAN</text><text x="295" y="190">ATLANTIC OCEAN</text><text x="604" y="250">INDIAN OCEAN</text><text x="16" y="387">PLATE I. / A MERCATOR OF THE IMAGINATION</text><text x="763" y="387">NOT TO SCALE</text></g>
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
    <div class="atlas-bottom"><div class="atlas-intro"><span class="kicker">FIELD NOTES / 01</span><h2>A world in <em>motion.</em></h2><p>From the Chicago fair to the edges of the imaginable, geography is never merely background. Routes are thematic connections rather than a precise chronology; fictional places have symbolic markers.</p></div><aside class="dossier" aria-live="polite">${dossier()}</aside></div>
  </section>`;
}

interface CardEntry { title: string; category: string; description: string; meta?: string }
function collection(view: View): string {
  const config: Partial<Record<View, { eyebrow: string; title: string; description: string; entries: CardEntry[] }>> = {
    characters: { eyebrow: '04 / THE COMPANY', title: 'A cast of <em>travelers.</em>', description: 'Family, fellow travelers, and formidable interests: meet some of the people who populate Pynchon’s world.', entries: characters.map(c => ({ title: c.name, category: c.category, description: c.description, meta: c.connections })) },
    timeline: { eyebrow: '05 / THE CHRONOLOGY', title: 'The shape of <em>time.</em>', description: 'Historical moments and narrative currents, arranged as a loose chronology rather than a fixed itinerary.', entries: timeline.map(t => ({ title: t.title, category: t.category, description: t.description, meta: t.date })) },
    subplots: { eyebrow: '06 / THE THREADS', title: 'Paths that <em>cross.</em>', description: 'Follow a handful of the stories, ideas, and entanglements woven through the novel.', entries: subplots.map(s => ({ title: s.title, category: s.category, description: s.description, meta: s.threads })) },
    references: { eyebrow: '07 / THE REFERENCE DESK', title: 'A cabinet of <em>ideas.</em>', description: 'A small glossary of the science, history, and literary forms illuminating the novel.', entries: references.map(r => ({ title: r.term, category: r.category, description: r.description })) },
    oeuvre: { eyebrow: '08 / THE LIBRARY', title: 'The wider <em>work.</em>', description: 'A shelf of Thomas Pynchon’s books, and other points of entry into his literary universe.', entries: oeuvre.map(w => ({ title: w.title, category: w.category, description: w.description, meta: w.year })) },
  };
  const data = config[view];
  if (!data) return '';
  const categories = ['All', ...new Set(data.entries.map(entry => entry.category))];
  const filtered = data.entries.filter(entry => categoryFilter === 'All' || entry.category === categoryFilter);
  return `<section class="content-page">${sectionHeading(data.eyebrow, data.title, data.description)}
    <div class="collection-toolbar"><span class="filter-label">BROWSE BY CATEGORY</span><div class="category-filters">${categories.map(category => `<button class="filter-button ${categoryFilter === category ? 'active' : ''}" data-category="${category}" aria-pressed="${categoryFilter === category}">${category}</button>`).join('')}</div><span class="result-count">${String(filtered.length).padStart(2, '0')} ENTRIES</span></div>
    <div class="collection-grid">${filtered.map((entry, index) => `<article class="collection-card"><div class="card-top"><span>${entry.category.toUpperCase()}</span><span>${String(index + 1).padStart(2, '0')}</span></div>${entry.meta ? `<div class="card-meta">${entry.meta}</div>` : ''}<h2>${entry.title}</h2><p>${entry.description}</p></article>`).join('')}</div></section>`;
}

interface SearchEntry { title: string; category: string; description: string; view: View; locationId?: string }
const searchEntries: SearchEntry[] = [
  ...parts.flatMap(p => [{ title: p.title, category: 'Part ' + p.number, description: p.description, view: 'plot' as View }, ...p.episodes.map(e => ({ title: e.title, category: 'Part ' + p.number, description: e.description, view: 'plot' as View }))]),
  ...locations.map(l => ({ title: l.name, category: 'Atlas · ' + l.region, description: `${l.description} ${l.parts} ${l.event} ${l.characters}`, view: 'atlas' as View, locationId: l.id })),
  ...characters.map(c => ({ title: c.name, category: c.category, description: `${c.description} ${c.connections}`, view: 'characters' as View })),
  ...timeline.map(t => ({ title: t.title, category: 'Timeline · ' + t.date, description: t.description, view: 'timeline' as View })),
  ...subplots.map(s => ({ title: s.title, category: s.category, description: `${s.description} ${s.threads}`, view: 'subplots' as View })),
  ...references.map(r => ({ title: r.term, category: r.category, description: r.description, view: 'references' as View })),
  ...oeuvre.map(w => ({ title: w.title, category: `${w.category} · ${w.year}`, description: w.description, view: 'oeuvre' as View })),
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
