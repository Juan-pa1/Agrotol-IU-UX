import { useState } from 'react';
import { Step1Municipality } from '../ConsultaRegional/Step1Municipality';
import { Step2Crop } from '../ConsultaRegional/Step2Crop';
import { Step3Dashboard } from '../ConsultaRegional/Step3Dashboard';

export function FuncionamientoPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMunicipio, setSelectedMunicipio] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');

  const handleMunicipioSelect = (municipio: string) => {
    setSelectedMunicipio(municipio);
    setCurrentStep(2);
  };

  const handleCropSelect = (crop: string) => {
    setSelectedCrop(crop);
    setCurrentStep(3);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedMunicipio('');
    setSelectedCrop('');
  };

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header del Centro de Consulta */}
      <div className="bg-[#003B02] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div>
            <h1 className="mb-4">Centro de Consulta Regional</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Obtén información climática y recomendaciones específicas para tu municipio y cultivo
            </p>
          </div>

          {/* Indicador de progreso */}
          <div className="flex items-center justify-center gap-4 mt-8 max-w-md mx-auto">
            <div className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                currentStep >= 1 ? 'bg-[#90BA04] text-white' : 'bg-white/20 text-white/50'
              }`}>
                1
              </div>
              <div className={`h-1 flex-1 rounded transition-colors ${
                currentStep >= 2 ? 'bg-[#90BA04]' : 'bg-white/20'
              }`} />
            </div>

            <div className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                currentStep >= 2 ? 'bg-[#90BA04] text-white' : 'bg-white/20 text-white/50'
              }`}>
                2
              </div>
              <div className={`h-1 flex-1 rounded transition-colors ${
                currentStep >= 3 ? 'bg-[#90BA04]' : 'bg-white/20'
              }`} />
            </div>

            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              currentStep >= 3 ? 'bg-[#90BA04] text-white' : 'bg-white/20 text-white/50'
            }`}>
              3
            </div>
          </div>
        </div>
      </div>

      {/* Contenido de los pasos */}
      {currentStep === 1 && (
        <Step1Municipality onSelectMunicipio={handleMunicipioSelect} />
      )}

      {currentStep === 2 && (
        <Step2Crop 
          municipio={selectedMunicipio} 
          onSelectCrop={handleCropSelect}
        />
      )}

      {currentStep === 3 && (
        <Step3Dashboard 
          municipio={selectedMunicipio}
          cultivo={selectedCrop}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
