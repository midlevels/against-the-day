export type StrandId = 'chums' | 'traverse' | 'vibe' | 'esoteric';

export interface Location {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  coordinateNote?: string;
  parts: string;
  event: string;
  characters: string;
  description: string;
}

export interface Strand {
  id: StrandId;
  name: string;
  shortName: string;
  color: string;
  stops: string[];
  description: string;
}

export const locations: Location[] = [
  { id: 'chicago', name: 'Chicago', region: 'Illinois, United States', lat: 41.88, lon: -87.63, parts: 'Part I · The Light Over the Ranges', event: 'World’s Columbian Exposition, 1893', characters: 'The Chums of Chance', description: 'The White City offers an illuminated overture to the novel: technological spectacle, imperial ambition, and a sky full of possibility.' },
  { id: 'colorado', name: 'Colorado mining country', region: 'American West', lat: 39.1, lon: -106.4, coordinateNote: 'Regional marker', parts: 'Parts I–III · Traverse family episodes', event: 'Labor conflict in the western coalfields', characters: 'Webb, Reef, Frank, Kit, and Lake Traverse', description: 'Mining towns and mountain ranges are the ground of Webb Traverse’s struggle against the industrial order.' },
  { id: 'new-york', name: 'New York', region: 'United States', lat: 40.71, lon: -74.01, parts: 'Part I · Vibe and the industrial world', event: 'The rise of finance and industrial consolidation', characters: 'Scarsdale Vibe, Kit Traverse', description: 'A center of the financial networks that reach from the eastern seaboard into the western mines.' },
  { id: 'iceland', name: 'Iceland', region: 'North Atlantic', lat: 64.96, lon: -19.02, coordinateNote: 'Regional marker', parts: 'Part II · Iceland Spar', event: 'Iceland spar enters the history of optical science', characters: 'The Chums of Chance · scientific travelers', description: 'The crystal associated with Iceland splits light into two images, an emblem of the book’s doubled worlds.' },
  { id: 'arctic', name: 'The Arctic', region: 'Polar region', lat: 77, lon: -45, coordinateNote: 'Approximate regional marker', parts: 'Chums of Chance episodes', event: 'The age of polar exploration', characters: 'The Chums of Chance', description: 'A speculative northern frontier for the aerial adventures of the Inconvenience.' },
  { id: 'london', name: 'London', region: 'England', lat: 51.51, lon: -0.13, parts: 'European episodes', event: 'Edwardian finance, espionage, and imperial politics', characters: 'Scarsdale Vibe · Cyprian Latewood', description: 'A metropolitan node in the book’s intertwined networks of finance, intelligence, and empire.' },
  { id: 'paris', name: 'Paris', region: 'France', lat: 48.86, lon: 2.35, parts: 'Part V · Rue du Départ', event: 'The aftermath of the First World War', characters: 'The Traverse family · European travelers', description: 'A city of departures and returns, where the novel’s scattered lives look toward an uncertain future.' },
  { id: 'gottingen', name: 'Göttingen', region: 'Germany', lat: 51.54, lon: 9.94, parts: 'Part II · Iceland Spar', event: 'A flourishing center of mathematics before 1914', characters: 'Kit Traverse · Yashmeen Halfcourt', description: 'Mathematics becomes both a discipline and a doorway into the novel’s strange geometry.' },
  { id: 'ostend', name: 'Ostend', region: 'Belgium', lat: 51.23, lon: 2.92, parts: 'European episodes · Bilocations', event: 'A North Sea port in the years before the First World War', characters: 'European travelers · intelligence operatives', description: 'A coastal crossing point in the novel’s geography of travel and intrigue.' },
  { id: 'venice', name: 'Venice', region: 'Italy', lat: 45.44, lon: 12.32, parts: 'European and Traverse episodes', event: 'A crossroads of European travel and intrigue', characters: 'Kit Traverse · Reef Traverse · Yashmeen Halfcourt', description: 'A city of reflections and crossings, fittingly poised between solid ground and unstable water.' },
  { id: 'balkans', name: 'The Balkans', region: 'Southeastern Europe', lat: 42.7, lon: 21.2, coordinateNote: 'Regional marker', parts: 'Parts III–IV · European journeys', event: 'Balkan conflicts and the approach of the First World War', characters: 'Cyprian Latewood · Yashmeen Halfcourt · Reef Traverse', description: 'An uneasy borderland where espionage, desire, and the rival claims of empire converge.' },
  { id: 'tunguska', name: 'Tunguska', region: 'Siberia', lat: 60.9, lon: 101.9, parts: 'Part III · Bilocations', event: 'Tunguska impact event, 1908', characters: 'The Chums of Chance · travelers in Asia', description: 'A mysterious explosion above Siberia becomes part of the novel’s archive of catastrophe and speculation.' },
  { id: 'central-asia', name: 'Central Asia', region: 'Inner Asia', lat: 41, lon: 75, coordinateNote: 'Regional marker', parts: 'Asian journeys · Parts III–IV', event: 'Imperial rivalry and the legacies of the Great Game', characters: 'Kit Traverse · explorers and agents', description: 'A vast zone of competing empires, hidden routes, and speculative geographies.' },
  { id: 'shambhala', name: 'Shambhala', region: 'Imagined geography', lat: 34, lon: 89, coordinateNote: 'Symbolic placement; not a geographic claim', parts: 'Asian and Chums of Chance episodes', event: 'A legendary realm in Tibetan Buddhist traditions', characters: 'The Chums of Chance · seekers', description: 'An elusive destination at the edge of the mapped world, associated with alternative orders of time and space.' },
  { id: 'inner-earth', name: 'Inner Earth', region: 'Imagined geography', lat: 28, lon: 80, coordinateNote: 'Symbolic placement; fictional realm', parts: 'Subterranean and esoteric episodes', event: 'The hollow-earth tradition in speculative fiction', characters: 'Seekers · subterranean travelers', description: 'A speculative interior world that challenges the ordinary boundaries of the expedition map.' },
  { id: 'mexico', name: 'Mexico', region: 'North America', lat: 23.63, lon: -102.55, coordinateNote: 'Regional marker', parts: 'Traverse family episodes', event: 'The Mexican Revolution, beginning in 1910', characters: 'Frank Traverse · Estrella', description: 'Frank’s travels connect the struggles of miners and workers across the border.' },
  { id: 'california', name: 'California', region: 'United States', lat: 34.05, lon: -118.24, coordinateNote: 'Marker at Los Angeles', parts: 'American West and postwar episodes', event: 'The rise of the motion-picture industry', characters: 'The Traverse family · Merle and Dally Rideout', description: 'The western edge of the continent becomes a landscape of reinvention and early cinema.' },
  { id: 'south-america', name: 'South America', region: 'Southern hemisphere', lat: -15, lon: -60, coordinateNote: 'Approximate regional marker', parts: 'Chums of Chance voyages', event: 'An age of aerial exploration and imperial commerce', characters: 'The Chums of Chance', description: 'The Chums’ adventures stretch the conventions of the boys’ expedition story across continents.' },
  { id: 'candlebrow', name: 'Candlebrow University', region: 'Imagined institution', lat: 43.5, lon: -72, coordinateNote: 'Symbolic placement; fictional institution', parts: 'Chums of Chance and scientific episodes', event: 'Fictional research into time and other possibilities', characters: 'The Chums of Chance · university researchers', description: 'A fictional seat of learning where experiments push against ordinary understandings of time.' },
];

export const strands: Strand[] = [
  { id: 'chums', name: 'Chums of Chance Airship Voyages', shortName: 'Chums of Chance', color: '#b22222', stops: ['chicago', 'arctic', 'iceland', 'tunguska', 'balkans', 'south-america', 'shambhala'], description: 'The Inconvenience traces an improbable course across the adventure map.' },
  { id: 'traverse', name: 'Traverse Family Diaspora', shortName: 'Traverse family', color: '#2b547e', stops: ['colorado', 'mexico', 'california', 'venice', 'balkans'], description: 'Family, labor, and vengeance carry the Traverses far beyond Colorado.' },
  { id: 'vibe', name: 'Vibe Capitalist Empire', shortName: 'Vibe empire', color: '#876d39', stops: ['new-york', 'london', 'paris', 'central-asia'], description: 'The reach of capital joins financial centers to contested frontiers.' },
  { id: 'esoteric', name: 'Mathematical & Esoteric Expeditions', shortName: 'Mathematical & esoteric', color: '#6f775d', stops: ['gottingen', 'venice', 'candlebrow', 'inner-earth', 'shambhala'], description: 'Mathematics and mysticism open routes toward other possible worlds.' },
];
