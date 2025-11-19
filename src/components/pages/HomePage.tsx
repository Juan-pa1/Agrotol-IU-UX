import { ImageWithFallback } from '../figma/ImageWithFallback';
import { CloudSun } from 'lucide-react';
import { PageType } from '../../App';
import { Purpose } from '../Purpose';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1683248892987-7b6181dfd718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYwODAwNTE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Agricultura moderna"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#003B02]/95 via-[#003B02]/90 to-[#90BA04]/80"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="flex justify-center mb-8">
            <div className="bg-[#F7D807] p-6 rounded-full shadow-2xl">
              <CloudSun className="w-16 h-16 text-[#003B02]" strokeWidth={2.5} />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white mb-8 max-w-4xl mx-auto leading-tight">
            Transformamos el clima en <span className="text-[#F7D807]">decisiones</span> para tu cultivo
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Información climática clara, precisa y accesible para tomar mejores decisiones agrícolas
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                onNavigate('funcionamiento');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F7D807] text-[#003B02] px-8 py-4 rounded-lg hover:bg-[#F7D807]/90 transition-all shadow-lg"
            >
              Ver Información de Cultivos
            </button>
            <button 
              onClick={() => {
                onNavigate('funcionamiento');
                setTimeout(() => {
                  const element = document.querySelector('#sistema-funcionamiento');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }, 300);
              }}
              className="bg-white/10 text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all border-2 border-white/30 backdrop-blur-sm"
            >
              Cómo Funciona el Sistema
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

      {/* Purpose Section */}
      <Purpose />
    </>
  );
}
