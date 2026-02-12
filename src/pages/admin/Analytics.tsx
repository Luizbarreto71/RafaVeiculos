import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockVehicles } from '@/data/vehicles';

const Analytics = () => {
  // Sort vehicles by view count and get top 5
  const topVehicles = [...mockVehicles]
    .sort((a, b) => b.viewCount - a.viewCount)
    .slice(0, 5)
    .map((v) => ({
      name: `${v.make} ${v.model}`,
      views: v.viewCount,
    }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Análises
        </h1>
        <p className="text-muted-foreground">
          Insights sobre o desempenho dos veículos
        </p>
      </div>

      {/* Top Vehicles Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <h2 className="text-lg font-display font-semibold text-foreground mb-6">
          Veículos Mais Visualizados
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topVehicles} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis
                type="category"
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                width={150}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Bar dataKey="views" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* All Vehicles Table */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-display font-semibold text-foreground mb-4">
          Contagem de Visualizações por Veículo
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  #
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Veículo
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Visualizações
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {[...mockVehicles]
                .sort((a, b) => b.viewCount - a.viewCount)
                .map((vehicle, index) => (
                  <tr key={vehicle.id} className="border-b border-border/50">
                    <td className="py-3 px-4 text-muted-foreground">
                      {index + 1}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={vehicle.images[0]}
                          alt={vehicle.model}
                          className="w-12 h-8 rounded object-cover"
                        />
                        <span className="font-medium text-foreground">
                          {vehicle.make} {vehicle.model}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full max-w-32">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{
                              width: `${(vehicle.viewCount / Math.max(...mockVehicles.map((v) => v.viewCount))) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-foreground font-medium">
                          {vehicle.viewCount}
                        </span>
                      </div>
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

export default Analytics;
