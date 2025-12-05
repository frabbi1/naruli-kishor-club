export interface Member {
  id: string;
  name: string;
  nameBengali?: string;
  photo: string;
  position: string;
  positionBengali?: string;
  currentOccupation: string;
  currentOccupationBengali?: string;
  joinedYear: number;
  email?: string;
  phone?: string;
  bio?: string;
  bioBengali?: string;
  order?: number; // For sorting members by importance/hierarchy
}

