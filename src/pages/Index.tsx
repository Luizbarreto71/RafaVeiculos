import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedVehicles from '@/components/FeaturedVehicles';
import SearchBar from '@/components/SearchBar';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Search Section */}
      <section className="relative z-20 -mt-20">
        <div className="container mx-auto px-4">
          <SearchBar />
        </div>
      </section>

      <FeaturedVehicles />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
