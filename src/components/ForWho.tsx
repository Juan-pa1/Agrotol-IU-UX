import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Briefcase, CheckCircle2 } from 'lucide-react';

export function ForWho() {
  const audiences = [
    {
      icon: Users,
      title: 'Para Agricultores',
      image: 'https://images.unsplash.com/photo-1669196740673-2f19424fc1f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGlycmlnYXRpb258ZW58MXx8fHwxNzYwODAwNTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Herramientas prácticas para proteger tus cultivos y tomar mejores decisiones diarias',
      benefits: [
        'Alertas de riesgos climáticos para proteger tu inversión',
        'Recomendaciones de riego y fertilización personalizadas',
        'Información clara sin complicaciones técnicas',
        'Acceso desde tu celular en cualquier momento',
        'Reducción de pérdidas por fenómenos climáticos',
        'Mejor planificación de tus actividades agrícolas'
      ],
      color: '#90BA04'
    },
    {
      icon: Briefcase,
      title: 'Para Agrónomos',
      image: 'https://images.unsplash.com/photo-1757171293079-ee6fa6ccca6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwbW9uaXRvcmluZ3xlbnwxfHx8fDE3NjA4MDA1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Datos precisos y análisis avanzados para ofrecer asesoramiento profesional basado en información confiable',
      benefits: [
        'Datos climáticos precisos y en tiempo real',
        'Reportes detallados para múltiples zonas',
        'Herramientas para asesorar mejor a tus clientes',
        'Análisis histórico de patrones climáticos',
        'Soporte técnico especializado',
        'Integración con tus sistemas de gestión'
      ],
      color: '#003B02'
    }
  ];

  return (
    <section id="para-quien" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#F7D807]/20 text-[#003B02] px-4 py-2 rounded-full mb-6">
            ¿Para Quién Es?
          </div>
          <h2 className="text-4xl md:text-5xl text-[#003B02] mb-4">
            Una Solución Para Todos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AGROTOL se adapta a tus necesidades específicas
          </p>
        </div>

        {/* Audiences */}
        <div className="space-y-16">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div 
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-full mb-6"
                  style={{ backgroundColor: `${audience.color}15` }}
                >
                  <audience.icon 
                    className="w-5 h-5" 
                    style={{ color: audience.color }}
                  />
                  <span style={{ color: audience.color }}>
                    {audience.title}
                  </span>
                </div>

                <h3 className="text-3xl text-[#003B02] mb-4">
                  {audience.description}
                </h3>

                <div className="space-y-3 mt-6">
                  {audience.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 
                        className="w-6 h-6 flex-shrink-0 mt-0.5" 
                        style={{ color: audience.color }}
                        strokeWidth={2.5}
                      />
                      <p className="text-gray-700">{benefit}</p>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-8 px-8 py-4 rounded-lg text-white transition-all shadow-lg hover:shadow-xl"
                  style={{ backgroundColor: audience.color }}
                >
                  Comenzar Ahora
                </button>
              </div>

              {/* Image */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="relative">
                  <div 
                    className="absolute -top-6 -right-6 w-48 h-48 rounded-full blur-3xl opacity-30"
                    style={{ backgroundColor: audience.color }}
                  ></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <ImageWithFallback
                      src={audience.image}
                      alt={audience.title}
                      className="w-full h-[500px] object-cover"
                    />
                    <div 
                      className="absolute inset-0 bg-gradient-to-t opacity-40"
                      style={{ 
                        background: `linear-gradient(to top, ${audience.color}, transparent)` 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
