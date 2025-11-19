import { Sprout, Cpu, ArrowDown } from 'lucide-react';

export function FuncionamientoIntro() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#003B02] via-[#003B02]/95 to-[#90BA04]/30 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#F7D807] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#90BA04] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl mb-6">
            Funcionamiento de AGROTOL
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Descubre cómo AGROTOL te ayuda a tomar mejores decisiones para tus cultivos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Card 1: Información de Cultivos */}
          <button
            onClick={() => scrollToSection('#informacion-cultivos')}
            className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all group text-left"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-[#F7D807] rounded-xl group-hover:scale-110 transition-transform">
                <Sprout className="w-8 h-8 text-[#003B02]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl">
                Información de Cultivos
              </h3>
            </div>
            <p className="text-white/80 mb-4">
              Consulta datos climáticos específicos para cada tipo de cultivo y recibe recomendaciones personalizadas sobre riego, fertilización y cuidados.
            </p>
            <div className="flex items-center gap-2 text-[#F7D807] group-hover:gap-4 transition-all">
              <span>Ir a información de cultivos</span>
              <ArrowDown className="w-4 h-4" />
            </div>
          </button>

          {/* Card 2: Cómo Funciona el Sistema */}
          <button
            onClick={() => scrollToSection('#sistema-funcionamiento')}
            className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all group text-left"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-[#90BA04] rounded-xl group-hover:scale-110 transition-transform">
                <Cpu className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-2xl">
                Cómo Funciona el Sistema
              </h3>
            </div>
            <p className="text-white/80 mb-4">
              Entiende el proceso detrás de AGROTOL: desde la recolección de datos hasta las alertas y recomendaciones que recibes en tu dispositivo.
            </p>
            <div className="flex items-center gap-2 text-[#90BA04] group-hover:gap-4 transition-all">
              <span>Ver funcionamiento del sistema</span>
              <ArrowDown className="w-4 h-4" />
            </div>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center animate-bounce">
          <ArrowDown className="w-8 h-8 text-white/60" />
        </div>
      </div>
    </section>
  );
}
