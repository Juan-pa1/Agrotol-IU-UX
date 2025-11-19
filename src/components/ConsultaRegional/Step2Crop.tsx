import { Card } from '../ui/card';
import { CheckCircle2, Sprout } from 'lucide-react';

const cultivosPorMunicipio: Record<string, Array<{name: string, icon: string}>> = {
  'ibagué': [
    { name: 'Arroz', icon: '🌾' },
    { name: 'Café', icon: '☕' },
    { name: 'Maíz', icon: '🌽' },
    { name: 'Plátano', icon: '🍌' },
    { name: 'Yuca', icon: '🥔' },
    { name: 'Cítricos', icon: '🍊' }
  ],
  'espinal': [
    { name: 'Arroz', icon: '🌾' },
    { name: 'Sorgo', icon: '🌾' },
    { name: 'Algodón', icon: '🌸' },
    { name: 'Maíz', icon: '🌽' },
    { name: 'Soya', icon: '🌱' },
    { name: 'Ajonjolí', icon: '🌰' }
  ],
  'chaparral': [
    { name: 'Café', icon: '☕' },
    { name: 'Cacao', icon: '🍫' },
    { name: 'Plátano', icon: '🍌' },
    { name: 'Yuca', icon: '🥔' },
    { name: 'Maíz', icon: '🌽' },
    { name: 'Frijol', icon: '🫘' }
  ],
  'líbano': [
    { name: 'Café', icon: '☕' },
    { name: 'Cacao', icon: '🍫' },
    { name: 'Plátano', icon: '🍌' },
    { name: 'Aguacate', icon: '🥑' },
    { name: 'Cítricos', icon: '🍊' },
    { name: 'Caña', icon: '🎋' }
  ],
  'honda': [
    { name: 'Arroz', icon: '🌾' },
    { name: 'Sorgo', icon: '🌾' },
    { name: 'Maíz', icon: '🌽' },
    { name: 'Melón', icon: '🍈' },
    { name: 'Sandía', icon: '🍉' },
    { name: 'Mango', icon: '🥭' }
  ],
  'default': [
    { name: 'Arroz', icon: '🌾' },
    { name: 'Café', icon: '☕' },
    { name: 'Maíz', icon: '🌽' },
    { name: 'Plátano', icon: '🍌' },
    { name: 'Yuca', icon: '🥔' },
    { name: 'Frijol', icon: '🫘' }
  ]
};

interface Step2CropProps {
  municipio: string;
  onSelectCrop: (crop: string) => void;
}

export function Step2Crop({ municipio, onSelectCrop }: Step2CropProps) {
  const cultivosDisponibles = cultivosPorMunicipio[municipio.toLowerCase()] || cultivosPorMunicipio['default'];

  return (
    <div className="px-4 py-8">
      {/* Tarjeta de confirmación del municipio */}
      <Card className="max-w-2xl mx-auto mb-8 p-6 bg-gradient-to-r from-[#003B02] to-[#005803] text-white">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#90BA04]" />
          <div>
            <p className="text-sm opacity-90">Municipio seleccionado</p>
            <p className="text-xl">📍 {municipio}</p>
          </div>
        </div>
      </Card>

      {/* Tarjeta de selección de cultivo */}
      <Card className="max-w-4xl mx-auto p-8 bg-white shadow-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#90BA04]/10 mb-4">
            <Sprout className="w-8 h-8 text-[#90BA04]" />
          </div>
          <h2 className="mb-3 text-[#003B02]">
            ¡Perfecto! Ahora, ¿qué cultivo principal de esta zona quieres analizar?
          </h2>
          <p className="text-gray-600">
            Estos son los cultivos más comunes en {municipio}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cultivosDisponibles.map((cultivo) => (
            <button
              key={cultivo.name}
              onClick={() => onSelectCrop(cultivo.name)}
              className="p-6 rounded-xl border-2 border-gray-200 hover:border-[#90BA04] hover:bg-[#90BA04]/5 transition-all cursor-pointer group hover:scale-105"
            >
              <div className="text-5xl mb-3">{cultivo.icon}</div>
              <div className="text-lg text-[#003B02] group-hover:text-[#90BA04] transition-colors">
                {cultivo.name}
              </div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
