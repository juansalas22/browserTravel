export interface SearchParams {
  location: string;
  pickupDate: string;
  returnDate: string;
}

export interface Vehicle {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  features: string[];
  seats: number;
  transmission: 'manual' | 'automatic';
}

export interface BookingSummary {
  vehicle: Vehicle;
  searchParams: SearchParams;
  totalDays: number;
  totalPrice: number;
}
