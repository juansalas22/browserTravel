import { Vehicle, SearchParams } from '@/types';

// Mock data - en producción esto vendría de una API
const mockVehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Toyota Corolla',
    category: 'Sedan',
    price: 45,
    image: '/images/sedan.jpg',
    features: ['Aire Acondicionado', 'Bluetooth', '4 Puertas'],
    seats: 5,
    transmission: 'automatic',
  },
  {
    id: '2',
    name: 'Honda CR-V',
    category: 'SUV',
    price: 65,
    image: '/images/suv.jpg',
    features: ['Aire Acondicionado', 'GPS', 'Camara Reversa'],
    seats: 7,
    transmission: 'automatic',
  },
  {
    id: '3',
    name: 'Hyundai Accent',
    category: 'Economy',
    price: 35,
    image: '/images/economy.jpg',
    features: ['Aire Acondicionado', 'Radio', '4 Puertas'],
    seats: 5,
    transmission: 'manual',
  },
];

// Simula la llamada a una API
export const searchVehicles = async (
  params: SearchParams
): Promise<Vehicle[]> => {
  // Simular delay de red
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (!params.location || !params.pickupDate || !params.returnDate) {
    throw new Error('Todos los campos son requeridos');
  }

  // TODO: En producción esto filtraría por location y disponibilidad
  return mockVehicles;
};

export const getVehicleById = (id: string): Vehicle | undefined => {
  return mockVehicles.find((vehicle) => vehicle.id === id);
};
