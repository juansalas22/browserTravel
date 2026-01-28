import Link from 'next/link';

export const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-xl">
      <div className="container mx-auto px-4 py-5">
        <Link href="/" className="text-2xl font-bold hover:text-blue-50 transition-all duration-200 inline-block hover:scale-105">
          🚗 OutletRentalCars
        </Link>
      </div>
    </header>
  );
};
