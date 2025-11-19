import { HowItWorks } from '../HowItWorks';
import { ForWho } from '../ForWho';
import { Contact } from '../Contact';
import { Purpose } from '../Purpose';

export function TodoPage() {
  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-[#003B02] to-[#003B02]/95 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl text-white mb-6">
            Toda la Información sobre AGROTOL
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Conoce todo lo que necesitas saber sobre nuestra plataforma
          </p>
        </div>
      </div>
      
      <Purpose />
      <HowItWorks />
      <ForWho />
      <Contact />
    </div>
  );
}
