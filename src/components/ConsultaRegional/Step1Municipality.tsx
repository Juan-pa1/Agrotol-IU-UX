import { Search } from 'lucide-react';
import { Card } from '../ui/card';

const municipios = [
  'Ibagué', 'Alpujarra', 'Alvarado', 'Ambalema', 'Anzoátegui',
  'Armero (Guayabal)', 'Ataco', 'Cajamarca', 'Carmen de Apicalá', 'Casabianca',
  'Chaparral', 'Coello', 'Coyaima', 'Cunday', 'Dolores',
  'Espinal', 'Falan', 'Flandes', 'Fresno', 'Guamo',
  'Herveo', 'Honda', 'Icononzo', 'Lérida', 'Líbano',
  'Mariquita', 'Melgar', 'Murillo', 'Natagaima', 'Ortega',
  'Palocabildo', 'Piedras', 'Planadas', 'Prado', 'Purificación',
  'Rioblanco', 'Roncesvalles', 'Rovira', 'Saldaña', 'San Antonio',
  'San Luis', 'Santa Isabel', 'Suárez', 'Valle de San Juan',
  'Venadillo', 'Villahermosa', 'Villarrica'
];

interface Step1MunicipalityProps {
  onSelectMunicipio: (municipio: string) => void;
}

export function Step1Municipality({ onSelectMunicipio }: Step1MunicipalityProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value) {
      onSelectMunicipio(value);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-2xl p-8 bg-white shadow-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#90BA04]/10 mb-4">
            <Search className="w-8 h-8 text-[#90BA04]" />
          </div>
          <h2 className="mb-3 text-[#003B02]">
            Hola, agricultor. ¿Para qué municipio necesitas la información hoy?
          </h2>
          <p className="text-gray-600">
            Selecciona tu municipio para obtener datos específicos de tu región
          </p>
        </div>

        <select
          onChange={handleChange}
          className="w-full h-14 px-4 text-lg border-2 border-gray-300 rounded-lg hover:border-[#90BA04] focus:border-[#90BA04] focus:outline-none focus:ring-2 focus:ring-[#90BA04]/20 transition-colors bg-white"
          defaultValue=""
        >
          <option value="" disabled>
            Selecciona un municipio...
          </option>
          {municipios.map((municipio) => (
            <option key={municipio} value={municipio}>
              {municipio}
            </option>
          ))}
        </select>

        <div className="mt-6 text-center text-sm text-gray-500">
          47 municipios del Tolima disponibles
        </div>
      </Card>
    </div>
  );
}
