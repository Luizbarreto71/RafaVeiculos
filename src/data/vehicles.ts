export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  mileage: number;
  engine: string;
  transmission: 'Automático' | 'Manual';
  price: number;
  description: string;
  images: string[];
  status: 'Disponível' | 'Vendido';
  viewCount: number;
  featured?: boolean;
}

// Mock data for demonstration
export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    make: 'BMW',
    model: 'X5 xDrive40i',
    year: 2022,
    mileage: 28000,
    engine: '3.0 Turbo',
    transmission: 'Automático',
    price: 389900,
    description: 'BMW X5 em estado impecável, único dono, todas as revisões na concessionária. Pacote M Sport com rodas aro 21, teto solar panorâmico, bancos em couro caramelo.',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 245,
    featured: true,
  },
  {
    id: '2',
    make: 'Mercedes-Benz',
    model: 'C300 AMG Line',
    year: 2023,
    mileage: 12000,
    engine: '2.0 Turbo',
    transmission: 'Automático',
    price: 329900,
    description: 'Mercedes C300 com pacote AMG Line, praticamente zero km. Interior impecável, central multimídia MBUX, câmera 360°, assistente de direção.',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1617654112368-307921291f42?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 189,
    featured: true,
  },
  {
    id: '3',
    make: 'Porsche',
    model: 'Cayenne S',
    year: 2021,
    mileage: 35000,
    engine: '2.9 V6 Biturbo',
    transmission: 'Automático',
    price: 549900,
    description: 'Porsche Cayenne S em excelente estado. Suspensão pneumática, freios PCCB, interior em couro exclusivo, pacote Sport Chrono.',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 312,
    featured: true,
  },
  {
    id: '4',
    make: 'Audi',
    model: 'Q8 55 TFSI',
    year: 2022,
    mileage: 22000,
    engine: '3.0 V6 Turbo',
    transmission: 'Automático',
    price: 489900,
    description: 'Audi Q8 topo de linha, painel digital completo, Matrix LED, Bang & Olufsen, teto solar, câmera 360° com visão noturna.',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 156,
    featured: true,
  },
  {
    id: '5',
    make: 'Volkswagen',
    model: 'Tiguan Allspace R-Line',
    year: 2023,
    mileage: 8000,
    engine: '2.0 TSI',
    transmission: 'Automático',
    price: 219900,
    description: 'Tiguan Allspace 7 lugares, versão R-Line com acabamento premium. Teto panorâmico, som Harman Kardon, ACC, Lane Assist.',
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 98,
  },
  {
    id: '6',
    make: 'Jeep',
    model: 'Compass Trailhawk',
    year: 2022,
    mileage: 32000,
    engine: '2.0 Diesel',
    transmission: 'Automático',
    price: 189900,
    description: 'Compass Trailhawk Diesel 4x4, preparado para qualquer terreno. Tração integral, modos de condução, bancos em couro.',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 87,
  },
  {
    id: '7',
    make: 'Toyota',
    model: 'Corolla Cross XRX Hybrid',
    year: 2023,
    mileage: 15000,
    engine: '1.8 Híbrido',
    transmission: 'Automático',
    price: 179900,
    description: 'Corolla Cross Híbrido, economia e tecnologia. Consumo excepcional, JBL Premium, teto solar, Toyota Safety Sense.',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
    ],
    status: 'Vendido',
    viewCount: 234,
  },
  {
    id: '8',
    make: 'Honda',
    model: 'Civic Touring',
    year: 2022,
    mileage: 25000,
    engine: '1.5 Turbo',
    transmission: 'Automático',
    price: 159900,
    description: 'Civic Touring com motor turbo, design esportivo. Honda Sensing, bancos em couro, carregador wireless, iluminação ambiente.',
    images: [
      'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800&h=600&fit=crop',
    ],
    status: 'Disponível',
    viewCount: 145,
  },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
  }).format(price);
};

export const formatMileage = (mileage: number): string => {
  return new Intl.NumberFormat('pt-BR').format(mileage) + ' km';
};
