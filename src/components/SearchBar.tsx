import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface SearchBarProps {
  onSearch?: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  query: string;
  make: string;
  yearMin: string;
  yearMax: string;
  priceMin: string;
  priceMax: string;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    make: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
  });
  const [makes, setMakes] = useState<string[]>([]);

  useEffect(() => {
    loadMakes();
  }, []);

  const loadMakes = async () => {
    try {
      const { data, error } = await supabase
        .from('vehicles')
        .select('make')
        .order('make');

      if (error) {
        console.error('Erro ao carregar marcas:', error);
        return;
      }

      // Extrair marcas únicas e ordenadas
      const uniqueMakes = Array.from(new Set((data || []).map((v: any) => v.make).filter(Boolean))).sort() as string[];
      setMakes(uniqueMakes);
    } catch (error) {
      console.error('Erro ao carregar marcas:', error);
    }
  };

  const handleChange = (key: keyof SearchFilters, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onSearch?.(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters: SearchFilters = {
      query: '',
      make: '',
      yearMin: '',
      yearMax: '',
      priceMin: '',
      priceMax: '',
    };
    setFilters(emptyFilters);
    onSearch?.(emptyFilters);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div className="glass-card p-4 md:p-6">
        {/* Main Search */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Pesquisar por marca, modelo..."
              value={filters.query}
              onChange={(e) => handleChange('query', e.target.value)}
              className="input-dark w-full pl-12"
            />
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition-all ${
                showFilters
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-white/10 text-foreground hover:border-primary/50'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline">Filtros</span>
            </button>
            
            <button className="btn-gold whitespace-nowrap">
              <Search className="w-5 h-5 md:hidden" />
              <span className="hidden md:inline">Pesquisar Veículos</span>
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 pt-6 border-t border-white/10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Make */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Marca</label>
                <select
                  value={filters.make}
                  onChange={(e) => handleChange('make', e.target.value)}
                  className="input-dark w-full"
                >
                  <option value="">Todas as marcas</option>
                  {makes.map((make) => (
                    <option key={make} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year Range */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Ano</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="De"
                    value={filters.yearMin}
                    onChange={(e) => handleChange('yearMin', e.target.value)}
                    className="input-dark w-full"
                    min="2000"
                    max="2024"
                  />
                  <input
                    type="number"
                    placeholder="Até"
                    value={filters.yearMax}
                    onChange={(e) => handleChange('yearMax', e.target.value)}
                    className="input-dark w-full"
                    min="2000"
                    max="2024"
                  />
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Preço (R$)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Mín"
                    value={filters.priceMin}
                    onChange={(e) => handleChange('priceMin', e.target.value)}
                    className="input-dark w-full"
                  />
                  <input
                    type="number"
                    placeholder="Máx"
                    value={filters.priceMax}
                    onChange={(e) => handleChange('priceMax', e.target.value)}
                    className="input-dark w-full"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full justify-center py-3 rounded-xl border border-white/10 hover:border-white/20"
                >
                  <X className="w-4 h-4" />
                  Limpar Filtros
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SearchBar;
