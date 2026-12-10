export interface TimelineEntry {
  date: string;
  title: string;
  category: 'History' | 'In the novel' | 'Aftermath';
  description: string;
}

export const timeline: TimelineEntry[] = [
  { date: '1893', title: 'The White City', category: 'History', description: 'Chicago’s World’s Columbian Exposition stages the promise and contradictions of industrial modernity.' },
  { date: '1890s', title: 'Trouble in the coalfields', category: 'In the novel', description: 'Webb Traverse’s resistance to the mining interests places the family at the center of the struggle between labor and capital.' },
  { date: '1900', title: 'Mathematics at a threshold', category: 'History', description: 'New questions in mathematics and physics unsettle inherited ideas about space, time, and observation.' },
  { date: '1908', title: 'The Tunguska event', category: 'History', description: 'A tremendous atmospheric explosion over Siberia becomes a point of speculation and wonder.' },
  { date: '1910', title: 'Revolution in Mexico', category: 'History', description: 'Revolutionary upheaval forms part of the political landscape through which Frank Traverse travels.' },
  { date: '1914–18', title: 'The First World War', category: 'History', description: 'Industrialized war overturns the European order and casts its shadow across the novel.' },
  { date: '1920s', title: 'After the war', category: 'Aftermath', description: 'The surviving travelers imagine departures, reunions, and possible futures in a changed world.' },
];
