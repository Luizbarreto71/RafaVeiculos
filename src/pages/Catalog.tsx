import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchBar, { SearchFilters } from '@/components/SearchBar';
import VehicleCard from '@/components/VehicleCard';
import { useVehicles } from '@/hooks/useVehicles';
import { Car, Loader2 } from 'lucide-react';

const Catalog = () => {
  const { vehicles, isLoading } = useVehicles();
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    make: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
  });

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      // Query filter
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const matchesQuery =
          vehicle.make.toLowerCase().includes(query) ||
          vehicle.model.toLowerCase().includes(query) ||
          vehicle.description.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // Make filter
      if (filters.make && vehicle.make !== filters.make) {
        return false;
      }

      // Year filter
      if (filters.yearMin && vehicle.year < parseInt(filters.yearMin)) {
        return false;
      }
      if (filters.yearMax && vehicle.year > parseInt(filters.yearMax)) {
        return false;
      }

      // Price filter
      if (filters.priceMin && vehicle.price < parseInt(filters.priceMin)) {
        return false;
      }
      if (filters.priceMax && vehicle.price > parseInt(filters.priceMax)) {
        return false;
      }

      return true;
    });
  }, [filters, vehicles]);

  // Mostrar todos os veículos disponíveis (não filtrar por featured)
  // IMPORTANTE: Mostra TODOS os veículos com status "Disponível", independente de serem destaque ou não
  const availableVehicles = useMemo(() => {
    const available = filteredVehicles.filter((v) => v.status === 'Disponível');
    return available;
  }, [filteredVehicles]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Catálogo Completo
            </span>
            <h1 className="section-title mb-4">Nossos Veículos</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore nossa seleção completa de veículos seminovos com garantia e procedência.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <SearchBar onSearch={setFilters} />
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-between mb-8"
          >
            <p className="text-muted-foreground">
              <span className="text-foreground font-semibold">{availableVehicles.length}</span> veículos
              disponíveis
            </p>
          </motion.div>

          {/* Vehicles Grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : availableVehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {availableVehicles.map((vehicle, index) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Car className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">
                Nenhum veículo encontrado
              </h3>
              <p className="text-muted-foreground mb-6">
                Tente ajustar os filtros para encontrar o veículo ideal para você.
              </p>
              <button
                onClick={() =>
                  setFilters({
                    query: '',
                    make: '',
                    yearMin: '',
                    yearMax: '',
                    priceMin: '',
                    priceMax: '',
                  })
                }
                className="btn-gold-outline"
              >
                Limpar Filtros
              </button>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Catalog;
