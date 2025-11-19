import { ImageWithFallback } from './figma/ImageWithFallback';
import { Target, CheckCircle2 } from 'lucide-react';

export function ProblemSection() {
  const solutions = [
    'Información climática clara y fácil de entender',
    'Datos precisos y actualizados en tiempo real',
    'Acceso simple desde cualquier dispositivo',
    'Alertas tempranas sobre fenómenos climáticos',
    'Herramientas para mejor toma de decisiones'
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-[#90BA04]/20 rounded-full blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYwNzc1NjAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tecnología agrícola"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-[#F7D807]/20 text-[#003B02] px-4 py-2 rounded-full mb-6">
              <Target className="w-5 h-5" />
              <span>Problema Central</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl text-[#003B02] mb-6">
              Falta de información climática clara, práctica y accesible
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Los agricultores enfrentan grandes desafíos debido a la falta de herramientas 
              adecuadas para acceder a información climática confiable y comprensible.
            </p>

            <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/90 p-8 rounded-2xl">
              <h3 className="text-white mb-6">
                AGROTOL proporciona:
              </h3>
              <ul className="space-y-4">
                {solutions.map((solution, index) => (
                  <li key={index} className="flex items-start gap-3 text-white/90">
                    <CheckCircle2 className="w-6 h-6 text-[#F7D807] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button className="bg-[#90BA04] text-white px-8 py-4 rounded-lg hover:bg-[#90BA04]/90 transition-all shadow-lg">
                Comenzar ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
