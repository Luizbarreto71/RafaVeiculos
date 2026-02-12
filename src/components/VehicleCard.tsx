import { motion } from 'framer-motion';
import { Calendar, Gauge, Fuel, Settings2 } from 'lucide-react';
import { Vehicle, formatPrice, formatMileage } from '@/data/vehicles';
import { Link } from 'react-router-dom';

interface VehicleCardProps {
  vehicle: Vehicle;
  index?: number;
}

const VehicleCard = ({ vehicle, index = 0 }: VehicleCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/veiculo/${vehicle.id}`} className="block">
        <div className="vehicle-card group cursor-pointer">
          {/* Image Container */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={vehicle.images[0]}
              alt={`${vehicle.make} ${vehicle.model}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              <span className={vehicle.status === 'Disponível' ? 'badge-available' : 'badge-sold'}>
                {vehicle.status}
              </span>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Make & Model */}
            <div className="mb-3">
              <span className="text-sm text-primary font-medium">{vehicle.make}</span>
              <h3 className="text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                {vehicle.model}
              </h3>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4 text-primary/60" />
                <span>{vehicle.year}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Gauge className="w-4 h-4 text-primary/60" />
                <span>{formatMileage(vehicle.mileage)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Fuel className="w-4 h-4 text-primary/60" />
                <span>{vehicle.engine}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Settings2 className="w-4 h-4 text-primary/60" />
                <span>{vehicle.transmission}</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="price-tag">{formatPrice(vehicle.price)}</span>
              <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                Ver detalhes →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default VehicleCard;
