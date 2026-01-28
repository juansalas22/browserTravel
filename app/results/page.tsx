import { searchVehicles } from '@/services/vehicleService';
import { SearchParams } from '@/types';
import { ResultsClient } from './ResultsClient';

// SSR - los datos se cargan en el servidor
export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const location = params.location as string;
  const pickupDate = params.pickupDate as string;
  const returnDate = params.returnDate as string;

  if (!location || !pickupDate || !returnDate) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Parámetros de búsqueda inválidos
        </h2>
        <p className="text-gray-600">
          Por favor, realiza una búsqueda válida desde la página principal.
        </p>
      </div>
    );
  }

  const searchData: SearchParams = {
    location,
    pickupDate,
    returnDate,
  };

  try {
    const vehicles = await searchVehicles(searchData);

    return (
      <ResultsClient
        vehicles={vehicles}
        searchParams={searchData}
      />
    );
  } catch (error) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          Error al cargar vehículos
        </h2>
        <p className="text-gray-600">
          {error instanceof Error ? error.message : 'Ocurrió un error inesperado'}
        </p>
      </div>
    );
  }
}
