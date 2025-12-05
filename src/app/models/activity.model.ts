export interface Activity {
  id: string;
  title: string;
  titleBengali?: string;
  shortDescription: string;
  shortDescriptionBengali?: string;
  fullDescription?: string;
  fullDescriptionBengali?: string;
  coverPhoto: string;
  photos?: string[];
  date: string; // ISO date string
  type: 'current' | 'past' | 'future';
  location?: string;
  locationBengali?: string;
  sections?: ActivitySection[];
}

export interface ActivitySection {
  id: string;
  title: string;
  titleBengali?: string;
  content: string;
  contentBengali?: string;
  images?: string[];
  order: number;
}

