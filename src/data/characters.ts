export interface Character {
  name: string;
  category: 'Traverse family' | 'Chums of Chance' | 'The European circle' | 'Power & invention';
  description: string;
  connections: string;
}

export const characters: Character[] = [
  { name: 'Webb Traverse', category: 'Traverse family', description: 'A Colorado miner and dynamiter whose anarchist convictions set a family history in motion.', connections: 'Father of Reef, Frank, Kit, and Lake' },
  { name: 'Reef Traverse', category: 'Traverse family', description: 'A restless gambler and traveler whose search for vengeance carries him from the American West to Europe.', connections: 'Webb’s son · Stray Briggs' },
  { name: 'Frank Traverse', category: 'Traverse family', description: 'An engineer and wanderer whose travels connect the mining West to Mexico and revolutionary politics.', connections: 'Webb’s son · Estrella' },
  { name: 'Kit Traverse', category: 'Traverse family', description: 'A gifted student of mathematics, caught between Vibe’s patronage and his family’s history.', connections: 'Webb’s son · Yashmeen Halfcourt' },
  { name: 'Lake Traverse', category: 'Traverse family', description: 'The Traverse daughter whose marriage to Deuce Kindred makes the family’s wounds painfully intimate.', connections: 'Webb’s daughter · Deuce Kindred' },
  { name: 'Randolph St. Cosmo', category: 'Chums of Chance', description: 'The composed commander of the Inconvenience and its adventurous aeronauts.', connections: 'Captain · Inconvenience' },
  { name: 'Lindsay Noseworth', category: 'Chums of Chance', description: 'The Chums’ second-in-command, an earnest participant in their improbable missions.', connections: 'Chums of Chance' },
  { name: 'Yashmeen Halfcourt', category: 'The European circle', description: 'A brilliant mathematician whose life crosses the worlds of scholarship, espionage, and desire.', connections: 'Kit Traverse · Cyprian Latewood' },
  { name: 'Cyprian Latewood', category: 'The European circle', description: 'An English traveler and intelligence operative drawn into the unstable politics of the Balkans.', connections: 'Yashmeen Halfcourt · Reef Traverse' },
  { name: 'Scarsdale Vibe', category: 'Power & invention', description: 'A financier and patron whose immense wealth is inseparable from the coercive power of capital.', connections: 'Kit Traverse · Foley Walker' },
  { name: 'Merle Rideout', category: 'Power & invention', description: 'An itinerant photographer and experimenter fascinated by the strange possibilities of light.', connections: 'Dally Rideout · photography' },
  { name: 'Nikola Tesla', category: 'Power & invention', description: 'The historical inventor appears within the novel’s electrical culture of speculation and invention.', connections: 'Electricity · invention' },
];
