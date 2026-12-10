export interface Reference {
  term: string;
  category: 'Science' | 'History' | 'Literary form' | 'Tradition';
  description: string;
}

export const references: Reference[] = [
  { term: 'Iceland spar', category: 'Science', description: 'A transparent form of calcite that exhibits birefringence: light passing through it is split into two rays.' },
  { term: 'Bilocation', category: 'Tradition', description: 'The supposed presence of a person in two places at once; here, a figure for multiplied identities and realities.' },
  { term: 'World’s Columbian Exposition', category: 'History', description: 'Chicago’s 1893 world’s fair, a vast display of architecture, industry, and imperial-era spectacle.' },
  { term: 'Anarchism', category: 'History', description: 'A family of political traditions opposing coercive hierarchy; the novel places it alongside labor struggle and mutual aid.' },
  { term: 'The Tunguska event', category: 'History', description: 'A powerful explosion over Siberia in 1908, generally attributed to an extraterrestrial body breaking up in the atmosphere.' },
  { term: 'Boys’ adventure serials', category: 'Literary form', description: 'Popular episodic tales of daring expeditions supply the exuberant idiom of the Chums of Chance.' },
  { term: 'Shambhala', category: 'Tradition', description: 'A legendary kingdom in Tibetan Buddhist traditions, reimagined in many Western esoteric narratives.' },
  { term: 'Quaternion', category: 'Science', description: 'An extension of complex numbers used to describe rotations; part of the novel’s mathematical atmosphere.' },
];
