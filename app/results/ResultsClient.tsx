'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Vehicle, SearchParams } from '@/types';
import { VehicleCard } from '@/features/results/VehicleCard';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { useAppDispatch } from '@/store/hooks';
import { setSearchParams } from '@/store/vehiclesSlice';

interface ResultsClientProps {
  vehicles: Vehicle[];
  searchParams: SearchParams;
}

export function ResultsClient({ vehicles, searchParams }: ResultsClientProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Guardar searchParams en Redux para usarlos en el resumen
    dispatch(setSearchParams(searchParams));
  }, [dispatch, searchParams]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Resultados para {searchParams.location}
            </h2>
            <p className="text-sm text-gray-600">
              {formatDate(searchParams.pickupDate)} -{' '}
              {formatDate(searchParams.returnDate)}
            </p>
          </div>
          <Link href="/">
            <Button variant="outline">Nueva búsqueda</Button>
          </Link>
        </div>
      </div>

      {vehicles.length > 0 ? (
        <div className="space-y-4">
          <p className="text-gray-600">
            Se encontraron {vehicles.length} vehículos disponibles
          </p>
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            No se encontraron vehículos
          </h3>
          <p className="text-gray-600 mb-4">
            Intenta cambiar tus criterios de búsqueda
          </p>
          <Link href="/">
            <Button>Nueva búsqueda</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
