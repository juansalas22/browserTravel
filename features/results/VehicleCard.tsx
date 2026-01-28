'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Vehicle } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';
import { useAppDispatch } from '@/store/hooks';
import { selectVehicle } from '@/store/vehiclesSlice';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSelect = () => {
    dispatch(selectVehicle(vehicle));
    router.push('/summary');
  };

  return (
    <Card className="hover:shadow-xl transition-shadow">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-48 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
          <svg
            className="w-20 h-20 text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {vehicle.name}
              </h3>
              <p className="text-sm text-gray-600">{vehicle.category}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">
                {formatPrice(vehicle.price)}
              </p>
              <p className="text-xs text-gray-500">por día</p>
            </div>
          </div>

          <ul className="space-y-1 mb-4" role="list">
            <li className="text-sm text-gray-600">
              👥 {vehicle.seats} pasajeros
            </li>
            <li className="text-sm text-gray-600">
              ⚙️ Transmisión {vehicle.transmission === 'automatic' ? 'automática' : 'manual'}
            </li>
            {vehicle.features.map((feature, index) => (
              <li key={index} className="text-sm text-gray-600">
                ✓ {feature}
              </li>
            ))}
          </ul>

          <Button onClick={handleSelect} className="w-full md:w-auto">
            Seleccionar
          </Button>
        </div>
      </div>
    </Card>
  );
};
