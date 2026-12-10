export type TimelineTrack = 'Historical Events' | 'Novel Narrative Events';
export type TimelinePeriod = '1893' | '1890s–1904' | '1900–1908' | '1908–1914' | '1914–1923';

export interface TimelineEntry {
  period: TimelinePeriod;
  date: string;
  title: string;
  category: TimelineTrack;
  description: string;
}

export const timelinePeriods: TimelinePeriod[] = ['1893', '1890s–1904', '1900–1908', '1908–1914', '1914–1923'];

export const timeline: TimelineEntry[] = [
  { period: '1893', date: 'May–October 1893', title: 'The World’s Columbian Exposition', category: 'Historical Events', description: 'Chicago’s fair presents electric illumination, monumental architecture, industrial achievement, and an imperial vision of the world to millions of visitors.' },
  { period: '1893', date: 'July 1893', title: 'Turner’s frontier thesis', category: 'Historical Events', description: 'Historian Frederick Jackson Turner presents his influential argument about the significance of the American frontier at a meeting in Chicago during the fair.' },
  { period: '1893', date: '1893', title: 'The Chums arrive in Chicago', category: 'Novel Narrative Events', description: 'The Inconvenience and its crew enter the fair’s brilliant, crowded world. The opening frames modern history through the buoyant idiom of a boys’ adventure serial.' },
  { period: '1890s–1904', date: '1894; 1903–04', title: 'Cripple Creek strikes', category: 'Historical Events', description: 'A miners’ strike in 1894 and the Colorado Labor Wars of 1903–04 expose conflicts among the Western Federation of Miners, mine owners, and state forces.' },
  { period: '1890s–1904', date: 'Turn of the century', title: 'Webb and the mining interests', category: 'Novel Narrative Events', description: 'Webb Traverse uses dynamite against industrial property. His association with the elusive Kieselguhr Kid is suggestive rather than securely settled.' },
  { period: '1890s–1904', date: 'Turn of the century', title: 'The murder of Webb Traverse', category: 'Novel Narrative Events', description: 'Deuce Kindred and Sloat Fresno kill Webb. The family’s divergent responses to his death drive a revenge story across several continents; its exact date is not fixed here.' },
  { period: '1900–1908', date: '1900', title: 'Hilbert’s 23 mathematical problems', category: 'Historical Events', description: 'At the International Congress of Mathematicians in Paris, David Hilbert presents a selection from a program of 23 problems that shapes twentieth-century mathematics.' },
  { period: '1900–1908', date: '1901–1906', title: 'Wardenclyffe', category: 'Historical Events', description: 'Tesla pursues an ambitious wireless transmission project on Long Island. Financial trouble prevents the tower from realizing its proposed global system.' },
  { period: '1900–1908', date: 'June 30, 1908', title: 'The Tunguska event', category: 'Historical Events', description: 'A massive atmospheric explosion devastates forest in Siberia. The event is generally understood as an airburst caused by an incoming extraterrestrial body.' },
  { period: '1900–1908', date: 'Early 1900s', title: 'Kit’s mathematical education', category: 'Novel Narrative Events', description: 'Kit studies at Yale and is drawn toward Göttingen. Competing mathematical languages and his dependence on Vibe’s patronage make knowledge politically charged.' },
  { period: '1900–1908', date: 'Early 1900s', title: 'The Vormance expedition', category: 'Novel Narrative Events', description: 'A party led by the Candlebrow mineralogist travels north for a mysterious object, with disastrous consequences. Its chronology is part of the novel’s speculative fabric.' },
  { period: '1908–1914', date: '1908–09', title: 'The Bosnian crisis', category: 'Historical Events', description: 'Austria-Hungary’s annexation of Bosnia and Herzegovina intensifies tensions among Balkan nationalists and the European powers.' },
  { period: '1908–1914', date: '1910', title: 'The Mexican Revolution begins', category: 'Historical Events', description: 'A revolution against Porfirio Díaz develops into a prolonged and complex struggle involving multiple factions.' },
  { period: '1908–1914', date: '1912–13', title: 'The Balkan Wars', category: 'Historical Events', description: 'Two wars transform southeastern Europe and deepen the tensions in which the novel’s travelers and intelligence agents move.' },
  { period: '1908–1914', date: 'June 28, 1914', title: 'Assassination in Sarajevo', category: 'Historical Events', description: 'Archduke Franz Ferdinand and Sophie, Duchess of Hohenberg, are assassinated in Sarajevo, precipitating the July crisis and the outbreak of war.' },
  { period: '1908–1914', date: 'Before the war', title: 'T.W.I.T. and the occult circle', category: 'Novel Narrative Events', description: 'Yashmeen’s guardians, the True Worshippers of the Ineffable Tetractys, mingle mathematical speculation, occult practice, and political intrigue in London.' },
  { period: '1908–1914', date: 'Before the war', title: 'Toward the Balkans', category: 'Novel Narrative Events', description: 'Cyprian, Yashmeen, and Reef move through a Europe of secret assignments and contested borders. Their paths converge as catastrophe approaches.' },
  { period: '1914–1923', date: '1914–18', title: 'The First World War', category: 'Historical Events', description: 'Industrialized fighting and aerial reconnaissance remake the conduct of war. The war’s approaching violence hangs over the novel long before its outbreak.' },
  { period: '1914–1923', date: '1915–17', title: 'The Armenian Genocide', category: 'Historical Events', description: 'The Ottoman government carries out mass deportations and killings of Armenians. This historical catastrophe belongs to the wider wartime context of the novel’s Eurasian world.' },
  { period: '1914–1923', date: '1910s–1920s', title: 'The rise of Hollywood', category: 'Historical Events', description: 'Southern California becomes a center of silent-film production, joining the novel’s earlier preoccupation with photography to a mass entertainment industry.' },
  { period: '1914–1923', date: '1919–23', title: 'A transformed postwar order', category: 'Historical Events', description: 'Revolutions, settlements, and the dissolution of empires reshape Europe and western Asia; the Republic of Turkey is proclaimed in 1923.' },
  { period: '1914–1923', date: 'War years', title: 'Aerial missions in wartime', category: 'Novel Narrative Events', description: 'The Chums’ adventure-story world encounters the demands of war and reconnaissance, casting the uses of flight in a more troubling light.' },
  { period: '1914–1923', date: 'After the war', title: 'Rue du Départ', category: 'Novel Narrative Events', description: 'In postwar Paris and elsewhere, survivors take stock of separation and reunion. The novel’s closing movement resists treating catastrophe as the only possible end.' },
  { period: '1914–1923', date: 'After the war', title: 'The expanding Inconvenience', category: 'Novel Narrative Events', description: 'The airship’s enlarged, citylike community rises toward an uncertain grace, transforming the old adventure crew into a more capacious collective.' },
];
