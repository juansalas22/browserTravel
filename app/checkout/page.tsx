'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppSelector } from '@/store/hooks';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatPrice, calculateDays } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const { selectedVehicle, searchParams } = useAppSelector(
    (state) => state.vehicles
  );

  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });
  const [processing, setProcessing] = useState(false);

  if (!selectedVehicle || !searchParams) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          No hay reserva activa
        </h2>
        <p className="text-gray-600 mb-6">
          Por favor, selecciona un vehículo primero.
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simular procesamiento de pago
    await new Promise((resolve) => setTimeout(resolve, 2000));

    router.push('/success');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <svg
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">
          Finalizar Compra
        </h1>
        <p className="text-lg text-gray-600">
          Estás a un paso de confirmar tu reserva
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Resumen de compra - más ancho */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="sticky top-4">
            <div className="flex items-center gap-2 mb-6">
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
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <h2 className="text-xl font-bold text-gray-800">
                Resumen de Reserva
              </h2>
            </div>

            {/* Vehículo destacado */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-sm">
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
                  <h3 className="font-bold text-gray-900">{selectedVehicle.name}</h3>
                  <p className="text-sm text-gray-600">{selectedVehicle.category}</p>
                </div>
              </div>
            </div>

            {/* Detalles */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">📍 Ubicación:</span>
                <span className="font-semibold text-gray-900">{searchParams.location}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">📅 Duración:</span>
                <span className="font-semibold text-gray-900">{totalDays} {totalDays === 1 ? 'día' : 'días'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">💵 Precio/día:</span>
                <span className="font-semibold text-gray-900">{formatPrice(selectedVehicle.price)}</span>
              </div>
            </div>

            {/* Total destacado */}
            <div className="border-t-2 border-gray-200 pt-4 mt-4">
              <div className="bg-blue-600 text-white rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total a pagar:</span>
                  <span className="text-3xl font-bold">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            {/* Mensaje de seguridad */}
            <div className="mt-4 flex items-start gap-2 text-xs text-gray-500">
              <svg
                className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <p>Tus datos están protegidos con encriptación SSL</p>
            </div>
          </Card>
        </div>

        {/* Formulario de pago - más ancho */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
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
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
                <h2 className="text-xl font-bold text-gray-800">
                  Información de Pago
                </h2>
              </div>
              <div className="flex gap-2">
                <div className="w-10 h-7 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
                <div className="w-10 h-7 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold">MC</div>
                <div className="w-10 h-7 bg-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">AE</div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Número de tarjeta con icono */}
              <div>
                <Input
                  label="Número de Tarjeta"
                  name="cardNumber"
                  type="text"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  required
                />
              </div>

              {/* Nombre */}
              <div>
                <Input
                  label="Nombre del Titular"
                  name="cardName"
                  type="text"
                  value={formData.cardName}
                  onChange={handleChange}
                  placeholder="JUAN PÉREZ GARCÍA"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Como aparece en la tarjeta</p>
              </div>

              {/* Fecha y CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Input
                    label="Fecha de Expiración"
                    name="expiryDate"
                    type="text"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/AA"
                    maxLength={5}
                    required
                  />
                </div>

                <div>
                  <Input
                    label="CVV"
                    name="cvv"
                    type="text"
                    value={formData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    maxLength={4}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">3-4 dígitos en el reverso</p>
                </div>
              </div>

              {/* Mensaje informativo */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Pago simulado</p>
                    <p>Este es un entorno de prueba. No se realizará ningún cargo real a tu tarjeta.</p>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="space-y-3 pt-2">
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={processing}
                  disabled={processing}
                >
                  {processing ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Procesando pago...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      🔒 Pagar {formatPrice(totalPrice)}
                    </span>
                  )}
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/summary" className="block">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      disabled={processing}
                    >
                      ← Volver
                    </Button>
                  </Link>

                  <Link href="/" className="block">
                    <Button
                      type="button"
                      variant="secondary"
                      className="w-full"
                      disabled={processing}
                    >
                      ✕ Cancelar
                    </Button>
                  </Link>
                </div>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
