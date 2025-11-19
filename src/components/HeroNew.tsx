import { ImageWithFallback } from './figma/ImageWithFallback';
import { Activity, Bell, FileText, Lightbulb } from 'lucide-react';

export function HeroNew() {
  const features = [
    {
      icon: Activity,
      title: 'Medición en Tiempo Real',
      description: 'Variables climáticas actualizadas al instante'
    },
    {
      icon: Bell,
      title: 'Alertas Tempranas',
      description: 'Notificaciones sobre riesgos climáticos'
    },
    {
      icon: FileText,
      title: 'Reportes Claros',
      description: 'Información fácil de entender'
    },
    {
      icon: Lightbulb,
      title: 'Recomendaciones',
      description: 'Acciones prácticas para tu cultivo'
    }
  ];

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1683248892987-7b6181dfd718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYwODAwNTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Agricultura moderna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#003B02]/95 via-[#003B02]/90 to-[#90BA04]/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#F7D807] text-[#003B02] px-6 py-2 rounded-full mb-8">
            Información Climática Inteligente
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white mb-8 max-w-4xl mx-auto leading-tight">
            Transformamos el clima en <span className="text-[#F7D807]">decisiones</span> para tu cultivo
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Información climática clara, precisa y accesible para tomar mejores decisiones agrícolas
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#F7D807] text-[#003B02] px-8 py-4 rounded-lg hover:bg-[#F7D807]/90 transition-all shadow-lg"
            >
              Comenzar Ahora
            </button>
            <button 
              onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all border-2 border-white/30 backdrop-blur-sm"
            >
              Ver Cómo Funciona
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl hover:bg-white/15 transition-all group"
            >
              <feature.icon className="w-10 h-10 text-[#F7D807] mb-4 group-hover:scale-110 transition-transform" strokeWidth={2} />
              <h3 className="text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-white/80">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
