import { BookingSummary } from '@/features/summary/BookingSummary';

export default function SummaryPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Confirma tu Reserva
        </h1>
        <p className="text-gray-600">
          Revisa los detalles antes de proceder al pago
        </p>
      </div>
      <BookingSummary />
    </div>
  );
}
