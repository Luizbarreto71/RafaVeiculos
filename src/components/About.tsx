import { motion } from 'framer-motion';
import { Shield, Award, Users, TrendingUp } from 'lucide-react';

const About = () => {
  const stats = [
    { value: '500+', label: 'Veículos Vendidos' },
    { value: '10+', label: 'Anos de Experiência' },
    { value: '98%', label: 'Clientes Satisfeitos' },
    { value: '1 Ano', label: 'Garantia Inclusa' },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Garantia Total',
      description: 'Todos os nossos veículos contam com 1 ano de garantia em motor e câmbio, para sua total tranquilidade.',
    },
    {
      icon: Award,
      title: 'Procedência Garantida',
      description: 'Cada veículo passa por uma rigorosa inspeção de 150 pontos antes de entrar em nosso estoque.',
    },
    {
      icon: Users,
      title: 'Atendimento Personalizado',
      description: 'Nossa equipe de especialistas está pronta para encontrar o veículo ideal para você.',
    },
    {
      icon: TrendingUp,
      title: 'Melhores Preços',
      description: 'Trabalhamos com preços competitivos e condições de pagamento facilitadas.',
    },
  ];

  return (
    <section id="sobre" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-64 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Sobre Nós
          </span>
          <h2 className="section-title mb-4">
            Por Que Escolher a Rafa Veículos?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Há mais de 10 anos no mercado, a Rafa Veículos se consolidou como referência em veículos seminovos de qualidade. 
            Nossa missão é proporcionar a melhor experiência na compra do seu próximo carro.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:border-primary/30 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 shadow-gold group-hover:shadow-gold-lg transition-shadow">
                <feature.icon className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
