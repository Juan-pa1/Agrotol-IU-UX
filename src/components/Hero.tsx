import { ImageWithFallback } from './figma/ImageWithFallback';
import { Logo } from './Logo';
import { PageType } from '../App';

interface HeroProps {
  onNavigate?: (page: PageType) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1652663500249-bd27b0f64cdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZpZWxkJTIwY3JvcHxlbnwxfHx8fDE3NjA3OTc4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Campo agrícola"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#003B02]/95 via-[#003B02]/85 to-[#90BA04]/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="flex justify-center mb-8">
          <div className="p-4">
            <Logo size="xl" />
          </div>
        </div>
        
        <div className="h-1 w-32 bg-[#F7D807] mx-auto mb-8"></div>
        
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          Información climática clara, práctica y accesible para agricultores
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate?.('funcionamiento')}
            className="bg-[#F7D807] text-[#003B02] px-8 py-4 rounded-lg hover:bg-[#F7D807]/90 transition-all shadow-lg"
          >
            Ver Información de Cultivos
          </button>
          <button 
            onClick={() => {
              onNavigate?.('funcionamiento');
              // Scroll to system explanation after navigation
              setTimeout(() => {
                const element = document.querySelector('#sistema-funcionamiento');
                element?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="bg-white/10 text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all border-2 border-white/30 backdrop-blur-sm"
          >
            Cómo Funciona
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
