import { ImageWithFallback } from './figma/ImageWithFallback';
import { Thermometer, Droplets, Wind, CloudRain } from 'lucide-react';

export function ImportanceSection() {
  const variables = [
    {
      icon: Thermometer,
      title: 'Temperatura',
      description: 'Monitoreo preciso de las condiciones térmicas'
    },
    {
      icon: Droplets,
      title: 'Humedad',
      description: 'Control de niveles de humedad ambiental'
    },
    {
      icon: CloudRain,
      title: 'Lluvia',
      description: 'Predicción y registro de precipitaciones'
    },
    {
      icon: Wind,
      title: 'Viento',
      description: 'Información sobre velocidad y dirección'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-[#90BA04]/10 text-[#90BA04] px-4 py-2 rounded-full mb-6">
              La Importancia del Clima
            </div>
            
            <h2 className="text-4xl md:text-5xl text-[#003B02] mb-6">
              El clima es un factor determinante en la producción agrícola
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Los agricultores necesitan información confiable sobre variables climáticas 
              para tomar decisiones informadas y proteger sus cultivos.
            </p>

            {/* Variables Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {variables.map((variable, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-[#003B02] to-[#003B02]/90 p-6 rounded-xl text-white hover:scale-105 transition-transform"
                >
                  <variable.icon className="w-8 h-8 text-[#F7D807] mb-3" strokeWidth={2} />
                  <h3 className="mb-2">{variable.title}</h3>
                  <p className="text-sm text-white/80">
                    {variable.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#F7D807]/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#90BA04]/20 rounded-full blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1676131797631-1e7cdb98c5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjB3ZWF0aGVyJTIwY2xpbWF0ZXxlbnwxfHx8fDE3NjA3OTc4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Agricultor"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
