export interface Subplot {
  title: string;
  category: 'Family' | 'Science' | 'Politics' | 'Adventure';
  description: string;
  threads: string;
}

export const subplots: Subplot[] = [
  { title: 'The Traverse inheritance', category: 'Family', description: 'Webb’s death sends his children along divergent paths of revenge, survival, and solidarity.', threads: 'Colorado · Mexico · Europe' },
  { title: 'The Inconvenience', category: 'Adventure', description: 'The Chums’ airship voyages both celebrate and gently unsettle the conventions of juvenile adventure.', threads: 'Airships · exploration · grace' },
  { title: 'Double refraction', category: 'Science', description: 'Iceland spar makes one image appear as two, suggesting alternate histories and divided selves.', threads: 'Light · mathematics · bilocation' },
  { title: 'The Vibe interests', category: 'Politics', description: 'Industrial wealth and its private enforcers shape the lives of workers, scholars, and entire regions.', threads: 'Capital · labor · patronage' },
  { title: 'Yashmeen, Cyprian & Reef', category: 'Family', description: 'An unconventional relationship takes shape amid intelligence work and the violence of European borders.', threads: 'Desire · the Balkans · belonging' },
  { title: 'Photography & the moving image', category: 'Science', description: 'Merle Rideout’s experiments trace a path from chemical photography toward the uncanny possibilities of cinema.', threads: 'Merle · light · film' },
];
