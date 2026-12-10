export interface Work {
  year: string;
  title: string;
  category: 'Novel' | 'Collection';
  description: string;
}

export interface Comparison {
  work: string;
  publication: string;
  setting: string;
  instruments: string;
  stakes: string;
}

export interface EssaySection {
  heading: string;
  paragraphs: string[];
}

export const oeuvreEssay: EssaySection[] = [
  { heading: 'The triptych hinge', paragraphs: [
    'Read as an informal historical triptych, Mason & Dixon, Against the Day, and Gravity’s Rainbow trace a long arc from Enlightenment surveying to the industrialized violence of the twentieth century. This is a critical arrangement, not a series designated by Pynchon. Against the Day occupies the hinge: its passage from the 1893 fair toward the First World War shows a world in which the uses of science and the shape of the future still appear to be in contest.',
    'Mason and Dixon’s line joins measurement to colonial power while leaving room for friendship, storytelling, and the resistance of the mapped. In Against the Day, mining syndicates, financial patrons, spies, and armies contest the uses of mathematics, light, and flight. Gravity’s Rainbow carries related questions into the Second World War, where rockets and corporate networks bind technical ingenuity to systems of death.',
    'The hinge is not a simple story of wonder disappearing in 1914. The novel remembers possibilities that were defeated, appropriated, or left unfinished, while recognizing that scientific knowledge could serve emancipation and domination alike.',
  ] },
  { heading: 'An evolution of grace', paragraphs: [
    'Gravity’s Rainbow ends under the threat of a descending rocket above the Orpheus Theatre, joining technological catastrophe to the audience’s suspended attention. Against the Day closes instead with the airborne community of the Inconvenience and the benediction “They fly toward grace.” The contrast is suggestive rather than absolute: neither novel erases the violence it has already shown.',
    'The later book finds precarious resources in the scattered Traverse family’s renewed connections and in the queer, polyamorous tenderness shared by Reef, Yashmeen, and Cyprian. Their relationship changes rather than resolving into a permanent ideal. Such attachments enlarge the novel’s account of kinship beyond blood, property, and the obligation to avenge.',
    'Grace is therefore not a guarantee of historical progress. It names a plural, vulnerable hope: that cooperation, attention, and imaginative freedom can persist within the very encyclopedic machinery that records domination.',
  ] },
];

export const triptych: Comparison[] = [
  { work: 'Mason & Dixon', publication: '1997', setting: 'Eighteenth century · colonial Atlantic world', instruments: 'Surveying, astronomy, the boundary line', stakes: 'Enlightenment measurement maps land and consolidates colonial power, while friendship and storytelling complicate its authority.' },
  { work: 'Against the Day', publication: '2006', setting: '1893 through the post–First World War years', instruments: 'Light, mathematics, airships, photography', stakes: 'Labor, capital, and rival sciences struggle over the possibilities of modernity as industrial war approaches.' },
  { work: 'Gravity’s Rainbow', publication: '1973', setting: 'Second World War · Europe and the Zone', instruments: 'Rockets, chemistry, cinema, statistics', stakes: 'Wartime technology and corporate networks entwine desire, control, and the threat of annihilation.' },
];

export const oeuvre: Work[] = [
  { year: '1963', title: 'V.', category: 'Novel', description: 'A sprawling debut of quests, conspiracies, colonial histories, and twentieth-century dislocation.' },
  { year: '1966', title: 'The Crying of Lot 49', category: 'Novel', description: 'A compact California mystery about communication, counter-systems, and the possibility of conspiracy.' },
  { year: '1973', title: 'Gravity’s Rainbow', category: 'Novel', description: 'A wartime epic of rockets, technology, corporate power, and paranoia.' },
  { year: '1984', title: 'Slow Learner', category: 'Collection', description: 'Early stories accompanied by a retrospective introduction.' },
  { year: '1990', title: 'Vineland', category: 'Novel', description: 'A California tale of family, political resistance, surveillance, and the afterlives of the 1960s.' },
  { year: '1997', title: 'Mason & Dixon', category: 'Novel', description: 'An eighteenth-century survey becomes an exuberant meditation on lines, histories, and colonial America.' },
  { year: '2006', title: 'Against the Day', category: 'Novel', description: 'A global journey through labor struggle, scientific possibility, and the years surrounding the First World War.' },
  { year: '2009', title: 'Inherent Vice', category: 'Novel', description: 'A psychedelic detective story set amid the fading promise of the California counterculture.' },
  { year: '2013', title: 'Bleeding Edge', category: 'Novel', description: 'A New York investigation into technology, finance, and the uneasy opening of the twenty-first century.' },
];
