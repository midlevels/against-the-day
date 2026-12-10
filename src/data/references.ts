export type ReferenceCategory = 'Physics, Light & Math' | 'Labor History & Anarchism' | 'Esotericism & Occult' | 'Literature & Pop Culture';

export interface Reference {
  term: string;
  category: ReferenceCategory;
  description: string;
  significance: string;
}

export interface ReadingSource {
  title: string;
  description: string;
  url: string;
}

export const references: Reference[] = [
  { term: 'Iceland spar', category: 'Physics, Light & Math', description: 'A clear variety of calcite that exhibits birefringence: light travels through it as two rays with different polarizations.', significance: 'Its doubled image becomes a central figure for the novel’s divided selves and alternative possibilities.' },
  { term: 'Æther & Michelson–Morley', category: 'Physics, Light & Math', description: 'The luminiferous ether was once hypothesized as a medium for light. Michelson and Morley’s 1887 experiment found no expected evidence of Earth’s motion through such an ether.', significance: 'The unsettled status of the ether helps evoke a period when the foundations of physics seemed open to revision.' },
  { term: 'Quaternions', category: 'Physics, Light & Math', description: 'William Rowan Hamilton’s number system has one real and three imaginary components; quaternion multiplication is generally noncommutative.', significance: 'Quaternions and vector analysis give Kit’s education a rivalry over mathematical language and ways of imagining space.' },
  { term: 'Vectors & vector analysis', category: 'Physics, Light & Math', description: 'Vector analysis describes quantities with magnitude and direction. J. Willard Gibbs and Oliver Heaviside developed influential vector methods in the late nineteenth century.', significance: 'The novel makes the quaternion–vector controversy a contest between different intellectual styles rather than a simple choice between truth and error.' },
  { term: 'Riemann zeta function', category: 'Physics, Light & Math', description: 'A complex function central to analytic number theory. The Riemann hypothesis concerns the location of its nontrivial zeros and remains unsolved.', significance: 'Yashmeen’s mathematical imagination joins an intricate abstract problem to the novel’s recurring concern with hidden patterns.' },
  { term: 'Tesla & wireless energy', category: 'Physics, Light & Math', description: 'Nikola Tesla investigated high-frequency electricity and proposed transmitting signals and power without wires; his Wardenclyffe project was never completed as envisioned.', significance: 'Tesla’s ambitions invite the novel to ask who controls a technology and what happens to possibilities that commercial systems do not develop.' },
  { term: 'Tunguska event', category: 'Physics, Light & Math', description: 'On June 30, 1908, a tremendous explosion flattened forest in Siberia. An airburst from a small asteroid or comet is the leading scientific explanation.', significance: 'Its historical mystery supplies a setting in which scientific and speculative accounts of light and catastrophe intersect.' },
  { term: 'Kieselguhr', category: 'Labor History & Anarchism', description: 'A porous material formed largely from fossilized diatoms, also known as diatomaceous earth. Alfred Nobel used it to absorb nitroglycerin in an early form of dynamite.', significance: 'The material gives the elusive Kieselguhr Kid a name that fuses industrial chemistry with resistance to industrial power.' },
  { term: 'Western Federation of Miners', category: 'Labor History & Anarchism', description: 'A militant miners’ union founded in 1893, involved in major western labor conflicts, including Colorado strikes against mine owners.', significance: 'Its history illuminates the organized labor struggles surrounding the fictional Traverse family.' },
  { term: 'Colorado Labor Wars', category: 'Labor History & Anarchism', description: 'A series of strikes and violent confrontations in 1903–04 involving mine and mill workers, employers, citizens’ alliances, and state forces.', significance: 'They provide a historical frame for the novel’s conflicts over mining, coercion, and the control of workers.' },
  { term: 'Ludlow Massacre', category: 'Labor History & Anarchism', description: 'On April 20, 1914, an attack on a striking miners’ tent colony in southern Colorado killed people including women and children during the Colorado Coalfield War.', significance: 'Ludlow extends the book’s labor history beyond the earlier hard-rock mining wars; the two conflicts should not be collapsed into one.' },
  { term: 'Anarchism & mutual aid', category: 'Labor History & Anarchism', description: 'Anarchism encompasses varied political traditions critical of coercive hierarchy; mutual aid names cooperation organized without relying on centralized authority.', significance: 'The Traverses’ struggle and the novel’s experiments in communal life pose resistance as more than an individual act of revenge.' },
  { term: 'T.W.I.T. & the Golden Dawn', category: 'Esotericism & Occult', description: 'The True Worshippers of the Ineffable Tetractys are Pynchon’s fictional London occult group. The Hermetic Order of the Golden Dawn was a real late-Victorian ceremonial-magic organization.', significance: 'Their comparison places the fictional society within an occult revival without identifying the two organizations as the same.' },
  { term: 'The tetractys', category: 'Esotericism & Occult', description: 'A triangular arrangement of ten points in four rows associated with Pythagorean thought and later mystical interpretations of number.', significance: 'The group’s name links mathematical form with ritual secrecy and the novel’s interest in hidden order.' },
  { term: 'Bilocation', category: 'Esotericism & Occult', description: 'A reputed ability to be present in two places simultaneously, associated with religious and supernatural traditions.', significance: 'Pynchon connects the idea to doubles, alternative selves, and the disorienting multiplication of worlds.' },
  { term: 'Shambhala', category: 'Esotericism & Occult', description: 'A legendary kingdom associated with the Kālacakra tradition of Tibetan Buddhism, subsequently reinterpreted in various Western esoteric traditions.', significance: 'The novel’s imagined journeys draw on this layered reception; its fictional geography should not be mistaken for a literal map of the tradition.' },
  { term: 'The Time Machine', category: 'Literature & Pop Culture', description: 'H. G. Wells’s 1895 scientific romance sends its traveler into a distant future and makes speculation about time a vehicle for social criticism.', significance: 'It offers a useful contemporary comparison for Pynchon’s time travel and experiments with the adventure form.' },
  { term: 'Boys’ adventure serials', category: 'Literature & Pop Culture', description: 'Popular episodic stories followed youthful crews through inventions, travel, danger, and improbable escapes.', significance: 'The Chums’ language and airship missions both delight in and expose the conventions of this optimistic genre.' },
  { term: 'Mystery airships & the Sonora Aero Club', category: 'Literature & Pop Culture', description: 'Newspapers reported unexplained airships across the United States in 1896–97. Later accounts associated some mystery-airship lore with a supposed secret Sonora Aero Club; such claims are not established aviation history.', significance: 'The mixture of invention, rumor, and hoax supplies a cultural backdrop for the novel’s fantastic airships.' },
  { term: 'Photography & early cinema', category: 'Literature & Pop Culture', description: 'Light-sensitive photographic processes and sequential images led to an expanding motion-picture industry at the turn of the century.', significance: 'Merle’s work links the preservation of light to the novel’s questions about memory, reproduction, and the manipulation of time.' },
];

export const readingSources: ReadingSource[] = [
  { title: 'The novel', description: 'Thomas Pynchon, Against the Day (Penguin Press, 2006). The primary text; pagination varies by edition.', url: 'https://search.worldcat.org/isbn/9781594201202' },
  { title: 'Pynchon Wiki: Against the Day', description: 'A reader-built alphabetical index and page-by-page annotations; first-appearance page references follow the U.S. edition, and claims should be checked against the novel.', url: 'https://against-the-day.pynchonwiki.com/wiki/index.php?title=Main_Page' },
  { title: 'Colorado Labor Wars', description: 'Historical overview of the strikes and their participants.', url: 'https://en.wikipedia.org/wiki/Colorado_Labor_Wars' },
  { title: 'Ludlow Massacre', description: 'Encyclopaedia Britannica’s account of the 1914 attack and its context.', url: 'https://www.britannica.com/event/Ludlow-Massacre' },
  { title: 'Wardenclyffe Tower', description: 'A historical overview of Tesla’s Long Island project.', url: 'https://en.wikipedia.org/wiki/Wardenclyffe_Tower' },
  { title: 'Mystery airships', description: 'Background on the 1896–97 reports and their uncertain status.', url: 'https://en.wikipedia.org/wiki/Mystery_airship' },
  { title: 'Quaternion', description: 'Encyclopaedia Britannica on Hamilton’s mathematical system.', url: 'https://www.britannica.com/science/quaternion' },
  { title: 'Riemann Hypothesis', description: 'The Clay Mathematics Institute’s overview of the unsolved problem.', url: 'https://www.claymath.org/millennium/riemann-hypothesis/' },
  { title: 'Michelson–Morley experiment', description: 'Encyclopaedia Britannica on the experiment and the ether hypothesis.', url: 'https://www.britannica.com/science/Michelson-Morley-experiment' },
  { title: 'Armenian Genocide', description: 'Encyclopaedia Britannica on the wartime genocide and its historical context.', url: 'https://www.britannica.com/event/Armenian-Genocide' },
];
