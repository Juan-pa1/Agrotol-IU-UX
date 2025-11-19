import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, TrendingDown, CloudOff, AlertCircle } from 'lucide-react';

export function Purpose() {
  const problems = [
    {
      icon: TrendingDown,
      title: 'Pérdidas por Clima',
      description: 'Sequías, heladas y tormentas afectan constantemente tus cultivos'
    },
    {
      icon: CloudOff,
      title: 'Información Poco Confiable',
      description: 'Fuentes difíciles de entender y poco precisas'
    },
    {
      icon: AlertCircle,
      title: 'Falta de Acceso',
      description: 'Datos climáticos no disponibles de forma clara y práctica'
    }
  ];

  return (
    <section id="proposito" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#003B02]/10 text-[#003B02] px-4 py-2 rounded-full mb-6">
              <Heart className="w-5 h-5" />
              <span>Nuestro Propósito</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl text-[#003B02] mb-6">
              ¿Por qué AGROTOL?
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Entendemos los desafíos que enfrentas día a día. La tecnología puede ser útil, 
              pero a veces resulta "muy enredada". Por eso creamos AGROTOL: una solución simple 
              que te da la información que necesitas, cuando la necesitas.
            </p>

            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="p-3 bg-[#003B02]/5 rounded-lg">
                    <problem.icon className="w-6 h-6 text-[#003B02]" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-[#003B02] mb-1">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {problem.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-[#90BA04] to-[#90BA04]/90 rounded-xl text-white">
              <p className="text-lg leading-relaxed">
                "Resolvemos el problema de la <strong>falta de información climática clara</strong>, 
                brindándote datos precisos y recomendaciones prácticas para proteger tu inversión 
                y mejorar tus resultados."
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-[#F7D807]/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#90BA04]/20 rounded-full blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1666015212938-b96bb465f5b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjBzbWFydHBob25lfGVufDF8fHx8MTc2MDgwMDUxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Agricultor usando tecnología"
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
