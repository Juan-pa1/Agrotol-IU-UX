import { TrendingDown, AlertTriangle, Database } from 'lucide-react';

export function StatsSection() {
  const stats = [
    {
      icon: TrendingDown,
      title: 'Pérdidas Recurrentes',
      description: 'Fenómenos climáticos imprevistos como sequías, heladas y lluvias excesivas',
      color: '#003B02'
    },
    {
      icon: AlertTriangle,
      title: 'Fuentes Poco Confiables',
      description: 'Información actual difícil de entender y poco precisa para la toma de decisiones',
      color: '#90BA04'
    },
    {
      icon: Database,
      title: 'Falta de Accesibilidad',
      description: 'Datos climáticos no están disponibles de forma clara y práctica',
      color: '#F7D807'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#003B02]/10 text-[#003B02] px-4 py-2 rounded-full mb-6">
            El Problema
          </div>
          <h2 className="text-4xl md:text-5xl text-[#003B02] mb-4">
            Los Desafíos Actuales
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon 
                  className="w-8 h-8" 
                  style={{ color: stat.color }}
                  strokeWidth={2}
                />
              </div>
              <h3 className="text-[#003B02] mb-4">
                {stat.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
