export interface Episode {
  title: string;
  description: string;
}

export interface Part {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  episodes: Episode[];
}

// These thematic clusters are a reading aid, not the novel's numbered chapters.
export const parts: Part[] = [
  {
    number: 'I', title: 'The Light Over the Ranges', subtitle: 'The fair & the frontier',
    description: 'The promise of a new century rises over Chicago, even as the Colorado mining country reveals the violence beneath its glitter.',
    episodes: [
      { title: 'The White City', description: 'The Chums of Chance arrive at the 1893 World’s Columbian Exposition aboard their airship, the Inconvenience. The fair’s spectacles introduce a world of invention, surveillance, and wonder.' },
      { title: 'The Traverse country', description: 'In the Colorado coalfields, Webb Traverse’s resistance to the mining interests puts his family in the path of industrial violence.' },
      { title: 'A patron and his empire', description: 'Financier Scarsdale Vibe embodies the reach of capital; his interest in young Kit Traverse binds opportunity to obligation.' },
    ],
  },
  {
    number: 'II', title: 'Iceland Spar', subtitle: 'A world seen twice',
    description: 'The crystal’s double image becomes a way of thinking about mathematics, divided loyalties, and other possible worlds.',
    episodes: [
      { title: 'Vectors & visions', description: 'Kit’s mathematical education draws him toward Göttingen and the rival ways of understanding space and light.' },
      { title: 'The crystal', description: 'Iceland spar refracts a single ray into two. Optical experiment becomes a suggestive model for the novel’s doubled identities and alternative histories.' },
      { title: 'The European circle', description: 'Yashmeen Halfcourt, Cyprian Latewood, and networks of mathematicians and intelligence operatives complicate the boundary between intellectual inquiry and intrigue.' },
    ],
  },
  {
    number: 'III', title: 'Bilocations', subtitle: 'The paths divide',
    description: 'Journeys cross and double back through Europe and Asia, while the Traverse children carry their father’s unfinished struggle into new territories.',
    episodes: [
      { title: 'Vengeance & migration', description: 'Reef and Frank Traverse follow different paths away from Colorado, reckoning with family, revenge, labor, and solidarity.' },
      { title: 'Venice and the Balkans', description: 'Canals, frontiers, and contested territories become meeting places for travelers, spies, and political dreamers.' },
      { title: 'Images and explosions', description: 'Merle Rideout’s photographic experiments belong to a world transformed by new images; the 1908 Tunguska event enlarges its atmosphere of cosmic uncertainty.' },
    ],
  },
  {
    number: 'IV', title: 'Against the Day', subtitle: 'The gathering darkness',
    description: 'The approach and outbreak of war expose the costs of empire, technology, and the old European order.',
    episodes: [
      { title: 'The road to war', description: 'The Balkans and the machinery of European power bring the catastrophe of 1914 ever nearer.' },
      { title: 'Worlds beneath and beyond', description: 'Central Asian journeys and the elusive Shambhala offer counter-geographies to the surface world’s violence.' },
      { title: 'The moving image', description: 'Photography and the emerging culture of cinema suggest how modernity can preserve, distort, and manufacture experience.' },
    ],
  },
  {
    number: 'V', title: 'Rue du Départ', subtitle: 'After the catastrophe',
    description: 'In the war’s aftermath, scattered lives seek connection again, and the airship’s ascent holds open a precarious possibility of grace.',
    episodes: [
      { title: 'Departures', description: 'Postwar Paris and the American West become places from which the survivors imagine what might come next.' },
      { title: 'The family in motion', description: 'The Traverse family’s dispersed stories move toward reunion and an uncertain, livable future.' },
      { title: 'The final ascent', description: 'The Inconvenience rises once more, carrying the novel’s recurring hope that another way of inhabiting the world remains possible.' },
    ],
  },
];
