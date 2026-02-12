import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Vehicle } from '@/data/vehicles';

export const useVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const { data, error: supabaseError } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false });

      if (supabaseError) {
        console.error('Erro ao carregar veículos:', supabaseError);
        setError('Erro ao carregar veículos');
        return;
      }

      // Converter dados do banco para o formato Vehicle
      const formattedVehicles: Vehicle[] = (data || []).map((v: any) => ({
        id: v.id,
        make: v.make,
        model: v.model,
        year: v.year,
        mileage: v.mileage || 0,
        engine: v.engine || '',
        transmission: v.transmission,
        price: parseFloat(v.price) || 0,
        description: v.description || '',
        images: v.images || ['/placeholder.svg'],
        status: v.status,
        viewCount: v.view_count || 0,
        featured: v.featured || false,
      }));

      setVehicles(formattedVehicles);
    } catch (err) {
      console.error('Erro ao carregar veículos:', err);
      setError('Erro ao carregar veículos');
    } finally {
      setIsLoading(false);
    }
  };

  return { vehicles, isLoading, error, refetch: loadVehicles };
};


