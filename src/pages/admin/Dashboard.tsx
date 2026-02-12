import { motion } from 'framer-motion';
import { Car, Eye, TrendingUp, DollarSign } from 'lucide-react';
import { mockVehicles } from '@/data/vehicles';

const Dashboard = () => {
  const totalVehicles = mockVehicles.length;
  const availableVehicles = mockVehicles.filter(v => v.status === 'Disponível').length;
  const soldVehicles = mockVehicles.filter(v => v.status === 'Vendido').length;
  const totalValue = mockVehicles.reduce((acc, v) => acc + v.price, 0);

  const stats = [
    {
      label: 'Total de Veículos',
      value: totalVehicles,
      icon: Car,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Disponíveis',
      value: availableVehicles,
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Vendidos',
      value: soldVehicles,
      icon: DollarSign,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Visualizações',
      value: mockVehicles.reduce((acc, v) => acc + v.viewCount, 0),
      icon: Eye,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Bem-vindo ao Painel
        </h1>
        <p className="text-muted-foreground">
          Visão geral do seu negócio
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <p className="text-3xl font-display font-bold text-foreground">
              {stat.value.toLocaleString('pt-BR')}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Vehicles */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-display font-semibold text-foreground mb-4">
          Veículos Recentes
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Veículo
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Ano
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Preço
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {mockVehicles.slice(0, 5).map((vehicle) => (
                <tr key={vehicle.id} className="border-b border-border/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={vehicle.images[0]}
                        alt={vehicle.model}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-foreground">
                          {vehicle.make} {vehicle.model}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {vehicle.year}
                  </td>
                  <td className="py-3 px-4 text-foreground font-medium">
                    R$ {vehicle.price.toLocaleString('pt-BR')}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        vehicle.status === 'Disponível'
                          ? 'bg-green-500/20 text-green-500'
                          : 'bg-red-500/20 text-red-500'
                      }`}
                    >
                      {vehicle.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
