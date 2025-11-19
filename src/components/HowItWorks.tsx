import { Activity, Bell, FileText, Lightbulb, Smartphone, Wifi, Battery } from 'lucide-react';

export function HowItWorks() {
  const features = [
    {
      icon: Activity,
      title: 'Medición en Tiempo Real',
      description: 'Variables como temperatura, humedad, lluvia y viento actualizadas constantemente',
      highlights: ['Datos precisos', 'Actualización continua', 'Múltiples variables']
    },
    {
      icon: Bell,
      title: 'Alertas Tempranas',
      description: 'Notificaciones sobre riesgos climáticos como heladas, sequías o tormentas',
      highlights: ['Avisos oportunos', 'Prevención de pérdidas', 'Notificaciones personalizadas']
    },
    {
      icon: FileText,
      title: 'Reportes Claros',
      description: 'Información presentada de manera fácil de entender, sin tecnicismos complicados',
      highlights: ['Lenguaje sencillo', 'Gráficos visuales', 'Datos comprensibles']
    },
    {
      icon: Lightbulb,
      title: 'Recomendaciones Prácticas',
      description: 'Sugerencias concretas sobre riego y fertilización basadas en datos climáticos',
      highlights: ['Acciones específicas', 'Basadas en ciencia', 'Fáciles de implementar']
    }
  ];

  const technicalAspects = [
    {
      icon: Smartphone,
      title: 'Interfaz Sencilla',
      description: 'Muy fácil de usar, incluso con poca experiencia en tecnología'
    },
    {
      icon: Wifi,
      title: 'Disponible 24/7',
      description: 'Sistema confiable que funciona todo el tiempo con datos precisos'
    },
    {
      icon: Battery,
      title: 'Adaptable',
      description: 'Funciona en celulares y computadoras con bajo consumo de energía'
    }
  ];

  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#90BA04]/10 text-[#90BA04] px-4 py-2 rounded-full mb-6">
            Funciones Esenciales
          </div>
          <h2 className="text-4xl md:text-5xl text-[#003B02] mb-4">
            ¿Cómo Funciona AGROTOL?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un sistema completo diseñado para simplificar tu trabajo y mejorar tus decisiones
          </p>
        </div>

        {/* Main Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border-2 border-gray-100 hover:border-[#90BA04]/30 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-4 bg-[#003B02] rounded-xl group-hover:bg-[#90BA04] transition-colors">
                  <feature.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#003B02] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {feature.highlights.map((highlight, idx) => (
                  <span 
                    key={idx}
                    className="text-xs bg-[#F7D807]/20 text-[#003B02] px-3 py-1 rounded-full"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technical Aspects */}
        <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/95 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-3xl text-white mb-4">
              Diseñado Para Ti
            </h3>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Tecnología útil sin complicaciones
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {technicalAspects.map((aspect, index) => (
              <div 
                key={index}
                className="text-center group"
              >
                <div className="inline-flex p-6 bg-[#F7D807] rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <aspect.icon className="w-10 h-10 text-[#003B02]" strokeWidth={2} />
                </div>
                <h4 className="text-white mb-3">
                  {aspect.title}
                </h4>
                <p className="text-white/70 leading-relaxed">
                  {aspect.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
