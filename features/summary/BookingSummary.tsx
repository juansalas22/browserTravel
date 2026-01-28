'use client';

import React from 'react';
import Link from 'next/link';
import { useAppSelector } from '@/store/hooks';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatPrice, formatDate, calculateDays } from '@/lib/utils';

export const BookingSummary: React.FC = () => {
  const { selectedVehicle, searchParams } = useAppSelector(
    (state) => state.vehicles
  );

  if (!selectedVehicle || !searchParams) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          No hay vehículo seleccionado
        </h2>
        <p className="text-gray-600 mb-6">
          Por favor, realiza una búsqueda y selecciona un vehículo.
        </p>
        <Link href="/">
          <Button>Ir a búsqueda</Button>
        </Link>
      </Card>
    );
  }

  const totalDays = calculateDays(
    searchParams.pickupDate,
    searchParams.returnDate
  );
  const totalPrice = selectedVehicle.price * totalDays;

  // URL para volver a resultados con los mismos parámetros de búsqueda
  const resultsUrl = `/results?location=${searchParams.location}&pickupDate=${searchParams.pickupDate}&returnDate=${searchParams.returnDate}`;

  return (
    <Card className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Resumen de tu Reserva
      </h2>

      <div className="border-b pb-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">Vehículo</h3>
        <div className="flex gap-4">
          <div className="w-32 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg
              className="w-16 h-16 text-blue-400"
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
          <div>
            <h4 className="font-bold text-gray-800">{selectedVehicle.name}</h4>
            <p className="text-sm text-gray-600">{selectedVehicle.category}</p>
            <p className="text-sm text-gray-600 mt-2">
              {formatPrice(selectedVehicle.price)} / día
            </p>
          </div>
        </div>
      </div>

      <div className="border-b pb-6 mb-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Detalles de la Reserva
        </h3>
        <dl className="space-y-2">
          <div className="flex justify-between">
            <dt className="text-gray-600">Ubicación:</dt>
            <dd className="font-medium text-gray-800">{searchParams.location}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-600">Fecha de recogida:</dt>
            <dd className="font-medium text-gray-800">
              {formatDate(searchParams.pickupDate)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-600">Fecha de devolución:</dt>
            <dd className="font-medium text-gray-800">
              {formatDate(searchParams.returnDate)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-600">Duración:</dt>
            <dd className="font-medium text-gray-800">
              {totalDays} {totalDays === 1 ? 'día' : 'días'}
            </dd>
          </div>
        </dl>
      </div>

      <div className="bg-blue-50 -mx-6 -mb-6 px-6 py-6 rounded-b-lg">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-bold text-gray-800">Total:</span>
          <span className="text-3xl font-bold text-blue-600">
            {formatPrice(totalPrice)}
          </span>
        </div>
        <Link href="/checkout">
          <Button className="w-full" size="lg">
            Proceder al Pago
          </Button>
        </Link>
        <Link href={resultsUrl}>
          <Button variant="outline" className="w-full mt-2">
            Cambiar vehículo
          </Button>
        </Link>
      </div>
    </Card>
  );
};
