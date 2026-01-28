import { SearchForm } from '@/features/search/SearchForm';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Encuentra tu vehículo perfecto
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Compara precios y encuentra las mejores ofertas en renta de vehículos.
          Simple, rápido y confiable.
        </p>
      </div>
      <SearchForm />
    </div>
  );
}
