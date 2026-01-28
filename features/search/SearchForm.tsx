'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { validateDates } from '@/lib/utils';

export const SearchForm: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    location: '',
    pickupDate: '',
    returnDate: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.location.trim()) {
      newErrors.location = 'La ubicación es requerida';
    }

    if (!formData.pickupDate) {
      newErrors.pickupDate = 'La fecha de recogida es requerida';
    }

    if (!formData.returnDate) {
      newErrors.returnDate = 'La fecha de devolución es requerida';
    }

    if (
      formData.pickupDate &&
      formData.returnDate &&
      !validateDates(formData.pickupDate, formData.returnDate)
    ) {
      newErrors.returnDate =
        'La fecha de devolución debe ser posterior a la de recogida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    console.log('Search params:', formData);

    const params = new URLSearchParams({
      location: formData.location,
      pickupDate: formData.pickupDate,
      returnDate: formData.returnDate,
    });

    router.push(`/results?${params.toString()}`);
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Busca tu vehículo ideal
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Ciudad o Aeropuerto"
          name="location"
          type="text"
          value={formData.location}
          onChange={handleChange}
          error={errors.location}
          placeholder="Ej: Madrid, Barcelona..."
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Fecha de Recogida"
            name="pickupDate"
            type="date"
            value={formData.pickupDate}
            onChange={handleChange}
            error={errors.pickupDate}
            min={new Date().toISOString().split('T')[0]}
            required
          />

          <Input
            label="Fecha de Devolución"
            name="returnDate"
            type="date"
            value={formData.returnDate}
            onChange={handleChange}
            error={errors.returnDate}
            min={formData.pickupDate || new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <Button type="submit" className="w-full" size="lg">
          Buscar Vehículos
        </Button>
      </form>
    </Card>
  );
};
