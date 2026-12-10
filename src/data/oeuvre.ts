export interface Work {
  year: string;
  title: string;
  category: 'Novel' | 'Collection';
  description: string;
}

export const oeuvre: Work[] = [
  { year: '1963', title: 'V.', category: 'Novel', description: 'A sprawling debut of quests, conspiracies, and twentieth-century history.' },
  { year: '1966', title: 'The Crying of Lot 49', category: 'Novel', description: 'A compact California mystery about communication, systems, and possible conspiracy.' },
  { year: '1973', title: 'Gravity’s Rainbow', category: 'Novel', description: 'A wartime epic of rockets, technology, power, and paranoia.' },
  { year: '1984', title: 'Slow Learner', category: 'Collection', description: 'Early stories accompanied by a retrospective introduction.' },
  { year: '1990', title: 'Vineland', category: 'Novel', description: 'A California tale of family, political resistance, and the afterlives of the 1960s.' },
  { year: '1997', title: 'Mason & Dixon', category: 'Novel', description: 'An eighteenth-century survey becomes an exuberant meditation on lines, histories, and the Americas.' },
  { year: '2006', title: 'Against the Day', category: 'Novel', description: 'A global, multi-stranded journey through the years surrounding the turn of the twentieth century.' },
  { year: '2009', title: 'Inherent Vice', category: 'Novel', description: 'A psychedelic detective story set amid the fading promise of the California counterculture.' },
  { year: '2013', title: 'Bleeding Edge', category: 'Novel', description: 'A New York investigation into technology, finance, and the uneasy opening of the twenty-first century.' },
];
