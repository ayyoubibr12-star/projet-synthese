
export type PropertyType = 'Tous' | 'Appartement' | 'Villa' | 'Maison' | 'Chalet';

export interface Property {
  id: number;
  title: string;
  type: PropertyType;
  location: string;
  pricePerWeek: number;
  rating: number;
  reviews: number;
  beds: number;
  baths: number;
  guests: number;
  image: string;
  amenities: string[];
  description: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  avatar: string;
}

export interface Booking {
  id: number;
  propertyId: number;
  userId: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  property: Property;
}

export const CATEGORIES: { name: PropertyType; iconName: string }[] = [
  { name: 'Tous', iconName: 'Home' },
  { name: 'Appartement', iconName: 'Building' },
  { name: 'Villa', iconName: 'Palmtree' },
  { name: 'Chalet', iconName: 'TreePine' },
  { name: 'Maison', iconName: 'Home' },
];
