export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: string;
  image: string;
  category: 'Main' | 'Dessert' | 'Specialty';
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface OperatingHours {
  day: string;
  hours: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  phoneSecondary?: string;
  yearsInBusiness: number;
  website: string;
  description: string;
}