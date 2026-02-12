import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import VehicleCard from './VehicleCard';
import { useVehicles } from '@/hooks/useVehicles';

const FeaturedVehicles = () => {
  const { vehicles, isLoading } = useVehicles();
  const featuredVehicles = vehicles.filter((v) => v.featured && v.status === 'Disponível').slice(0, 4);

  return (
    <section id="catalogo" className="py-24 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Destaques
          </span>
          <h2 className="section-title mb-4">
            Veículos em Destaque
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira nossa seleção especial de veículos seminovos com as melhores condições do mercado.
          </p>
        </motion.div>

        {/* Vehicles Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : featuredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>Nenhum veículo em destaque no momento.</p>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="/catalogo"
            className="inline-flex items-center gap-2 btn-gold-outline"
          >
            Ver Todos os Veículos
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedVehicles;
