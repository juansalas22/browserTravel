'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { resetSearch } from '@/store/vehiclesSlice';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatPrice, formatDate, calculateDays } from '@/lib/utils';

export default function SuccessPage() {
  const dispatch = useAppDispatch();
  const { selectedVehicle, searchParams } = useAppSelector(
    (state) => state.vehicles
  );

  useEffect(() => {
    // Generar número de confirmación aleatorio
    const confirmationNumber = Math.random().toString(36).substring(2, 10).toUpperCase();
    console.log('Número de confirmación:', confirmationNumber);
  }, []);

  if (!selectedVehicle || !searchParams) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          No hay información de reserva
        </h2>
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
  const confirmationNumber = Math.random().toString(36).substring(2, 10).toUpperCase();

  const handleNewSearch = () => {
    dispatch(resetSearch());
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="text-center overflow-hidden">
        {/* Banner de éxito con animación */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 -mx-6 -mt-6 px-6 py-8 mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <svg
                className="w-14 h-14 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white mb-3">
            ¡Reserva Confirmada!
          </h1>
          <p className="text-green-50 text-lg">
            Tu pago ha sido procesado exitosamente
          </p>
        </div>

        {/* Número de confirmación destacado */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl p-6 mb-8 mx-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Número de Confirmación
            </p>
          </div>
          <p className="text-3xl font-bold text-blue-600 tracking-wider font-mono">
            {confirmationNumber}
          </p>
          <p className="text-xs text-gray-600 mt-2">Guarda este número para futuras referencias</p>
        </div>

        {/* Detalles de la reserva */}
        <div className="text-left bg-gray-50 rounded-xl p-6 mb-6 mx-4">
          <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            <svg
              className="w-6 h-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            Detalles de tu Reserva
          </h2>

          {/* Vehículo destacado */}
          <div className="bg-white rounded-lg p-4 mb-4 border-2 border-blue-100">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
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
                <h3 className="font-bold text-lg text-gray-900">{selectedVehicle.name}</h3>
                <p className="text-sm text-gray-600">{selectedVehicle.category}</p>
              </div>
            </div>
          </div>

          <dl className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <dt className="text-gray-600 flex items-center gap-2">
                <span>📍</span> Ubicación:
              </dt>
              <dd className="font-semibold text-gray-900">{searchParams.location}</dd>
            </div>
            <div className="flex justify-between items-center py-2">
              <dt className="text-gray-600 flex items-center gap-2">
                <span>📅</span> Recogida:
              </dt>
              <dd className="font-semibold text-gray-900">
                {formatDate(searchParams.pickupDate)}
              </dd>
            </div>
            <div className="flex justify-between items-center py-2">
              <dt className="text-gray-600 flex items-center gap-2">
                <span>📅</span> Devolución:
              </dt>
              <dd className="font-semibold text-gray-900">
                {formatDate(searchParams.returnDate)}
              </dd>
            </div>
            <div className="flex justify-between items-center py-2">
              <dt className="text-gray-600 flex items-center gap-2">
                <span>⏱️</span> Duración:
              </dt>
              <dd className="font-semibold text-gray-900">
                {totalDays} {totalDays === 1 ? 'día' : 'días'}
              </dd>
            </div>
            <div className="flex justify-between items-center py-3 border-t-2 border-gray-200 mt-2">
              <dt className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span>💰</span> Total Pagado:
              </dt>
              <dd className="text-2xl font-bold text-green-600">
                {formatPrice(totalPrice)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Próximos pasos */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6 mx-4 text-left">
          <div className="flex items-center gap-2 mb-4">
            <svg
              className="w-6 h-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="font-bold text-gray-800">Próximos Pasos</h3>
          </div>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">1.</span>
              <span className="text-sm text-gray-700">Recibirás un email de confirmación en los próximos minutos</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">2.</span>
              <span className="text-sm text-gray-700">Presenta tu identificación y este código al recoger el vehículo</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold">3.</span>
              <span className="text-sm text-gray-700">Revisa el vehículo cuidadosamente antes de salir del estacionamiento</span>
            </li>
          </ul>
        </div>

        <div className="px-4">
          <Link href="/" onClick={handleNewSearch}>
            <Button className="w-full" size="lg">
              🔍 Hacer Nueva Reserva
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
