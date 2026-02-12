import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, Car } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
          <Car className="w-12 h-12 text-primary" />
        </div>
        
        <h1 className="text-8xl font-display font-bold text-gradient-gold mb-4">404</h1>
        <h2 className="text-2xl font-display font-bold text-foreground mb-4">
          Página não encontrada
        </h2>
        <p className="text-muted-foreground mb-8">
          A página que você procura não existe ou foi removida. Volte para a página inicial e encontre seu próximo veículo.
        </p>
        
        <Link to="/" className="btn-gold inline-flex items-center gap-2">
          <Home className="w-5 h-5" />
          Voltar para Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
