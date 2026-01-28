import { differenceInDays } from 'date-fns';

export const calculateDays = (startDate: string, endDate: string): number => {
  const days = differenceInDays(new Date(endDate), new Date(startDate));
  return days > 0 ? days : 1;
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const validateDates = (
  pickupDate: string,
  returnDate: string
): boolean => {
  return new Date(returnDate) > new Date(pickupDate);
};
