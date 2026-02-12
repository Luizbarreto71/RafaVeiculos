import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Gauge,
  Fuel,
  Settings2,
  Shield,
  Share2,
  Heart,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Vehicle, formatPrice, formatMileage } from '@/data/vehicles';
import { supabase } from '@/integrations/supabase/client';

const VehicleDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadVehicle(id);
    }
  }, [id]);

  const loadVehicle = async (vehicleId: string) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .eq('id', vehicleId)
        .single();

      if (error) {
        console.error('Erro ao carregar veículo:', error);
        return;
      }

      if (data) {
        // Converter dados do banco para o formato Vehicle
        const formattedVehicle: Vehicle = {
          id: data.id,
          make: data.make,
          model: data.model,
          year: data.year,
          mileage: data.mileage || 0,
          engine: data.engine || '',
          transmission: data.transmission,
          price: parseFloat(data.price) || 0,
          description: data.description || '',
          images: data.images || ['/placeholder.svg'],
          status: data.status,
          viewCount: data.view_count || 0,
          featured: data.featured || false,
        };

        setVehicle(formattedVehicle);

        // Incrementar contador de visualizações
        await supabase
          .from('vehicles')
          .update({ view_count: (data.view_count || 0) + 1 })
          .eq('id', vehicleId);
      }
    } catch (error) {
      console.error('Erro ao carregar veículo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando veículo...</p>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-foreground mb-4">
            Veículo não encontrado
          </h1>
          <Link to="/" className="btn-gold">
            Voltar para Home
          </Link>
        </div>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no veículo ${vehicle.make} ${vehicle.model} ${vehicle.year} que vi no site da Rafa Veículos. Mais informações: ${window.location.href}`
  );

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % vehicle.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
  };

  const specs = [
    { icon: Calendar, label: 'Ano', value: vehicle.year.toString() },
    { icon: Gauge, label: 'Quilometragem', value: formatMileage(vehicle.mileage) },
    { icon: Fuel, label: 'Motor', value: vehicle.engine },
    { icon: Settings2, label: 'Transmissão', value: vehicle.transmission },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar ao Catálogo
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="glass-card overflow-hidden">
                {/* Main Image */}
                <div className="relative aspect-[16/10]">
                  <img
                    src={vehicle.images[currentImageIndex]}
                    alt={`${vehicle.make} ${vehicle.model}`}
                    className="w-full h-full object-cover"
                  />

                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={vehicle.status === 'Disponível' ? 'badge-available' : 'badge-sold'}>
                      {vehicle.status}
                    </span>
                  </div>

                  {/* Navigation Arrows */}
                  {vehicle.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all"
                        aria-label="Imagem anterior"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all"
                        aria-label="Próxima imagem"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  {vehicle.images.length > 1 && (
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm">
                      {currentImageIndex + 1} / {vehicle.images.length}
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {vehicle.images.length > 1 && (
                  <div className="p-4 flex gap-3 overflow-x-auto no-scrollbar">
                    {vehicle.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                          index === currentImageIndex
                            ? 'border-primary'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${vehicle.make} ${vehicle.model} - Imagem ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Vehicle Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* Header */}
              <div className="mb-8">
                <span className="text-primary font-medium text-lg">{vehicle.make}</span>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                  {vehicle.model}
                </h1>
                <div className="flex items-center gap-4">
                  <span className="price-tag text-4xl">{formatPrice(vehicle.price)}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsLiked(!isLiked)}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
                        isLiked
                          ? 'bg-red-500 border-red-500 text-white'
                          : 'border-white/20 text-muted-foreground hover:text-foreground hover:border-white/40'
                      }`}
                      aria-label={isLiked ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                    >
                      <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-white/40 transition-all"
                      aria-label="Compartilhar"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {specs.map((spec, index) => (
                  <div key={index} className="glass-card p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <spec.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="block text-xs text-muted-foreground">{spec.label}</span>
                      <span className="font-semibold text-foreground">{spec.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Warranty Badge */}
              <div className="glass-card p-5 flex items-center gap-4 mb-8 border-primary/20">
                <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold">
                  <Shield className="w-7 h-7 text-black" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-lg">
                    1 Ano de Garantia
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Motor e câmbio garantidos por 12 meses
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-display font-bold text-foreground mb-4">Descrição</h2>
                <p className="text-muted-foreground leading-relaxed">{vehicle.description}</p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/5579999018702?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chamar no WhatsApp
                </a>
                <button className="flex-1 btn-gold">
                  Simular Financiamento
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VehicleDetails;
