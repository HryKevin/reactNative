export interface Obstacle {
    id: string;
    title: string;
    description: string;
    photoUri?: string;
    latitude?: number;
    longitude?: number;
    createdAt: Date;
  }
  
  export interface Contact {
    id: string;
    name: string;
    phone: string;
    description?: string;
    icon?: string;
    type?: 'feu' | 'route' | 'personne' | 'voie_ferree';
  }