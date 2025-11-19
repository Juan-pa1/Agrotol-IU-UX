import { useState, useEffect } from 'react';
import { Volume2, Eye, Type, X } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export function AccessibilityControls() {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);

  useEffect(() => {
    // Aplicar el tamaño de fuente al body
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  const increaseFontSize = () => {
    setFontSize(prev => Math.min(prev + 10, 150));
  };

  const decreaseFontSize = () => {
    setFontSize(prev => Math.max(prev - 10, 80));
  };

  const resetFontSize = () => {
    setFontSize(100);
  };

  return (
    <>
      {/* Botón flotante de accesibilidad */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-20 right-6 z-40 w-14 h-14 bg-[#003B02] hover:bg-[#005803] text-white rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110"
          aria-label="Abrir controles de accesibilidad"
          title="Accesibilidad"
        >
          <Eye className="w-6 h-6" />
        </button>
      )}

      {/* Panel de accesibilidad */}
      {isOpen && (
        <Card className="fixed top-20 right-6 z-40 w-80 shadow-2xl">
          <div className="p-4 bg-gradient-to-r from-[#003B02] to-[#005803] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <h3 className="text-sm">Accesibilidad</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {/* Control de tamaño de fuente */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Type className="w-5 h-5 text-[#003B02]" />
                <h4 className="text-[#003B02]">Tamaño de Texto</h4>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  onClick={decreaseFontSize}
                  className="flex-1 bg-white border-2 border-[#003B02] text-[#003B02] hover:bg-[#003B02] hover:text-white"
                  disabled={fontSize <= 80}
                >
                  A-
                </Button>
                
                <div className="px-4 py-2 bg-gray-100 rounded-lg text-center min-w-[60px]">
                  <span className="text-sm text-[#003B02]">{fontSize}%</span>
                </div>
                
                <Button
                  onClick={increaseFontSize}
                  className="flex-1 bg-white border-2 border-[#003B02] text-[#003B02] hover:bg-[#003B02] hover:text-white"
                  disabled={fontSize >= 150}
                >
                  A+
                </Button>
              </div>

              {fontSize !== 100 && (
                <Button
                  onClick={resetFontSize}
                  className="w-full mt-2 bg-gray-200 text-gray-700 hover:bg-gray-300 text-sm"
                >
                  Restablecer tamaño
                </Button>
              )}
            </div>

            {/* Información adicional */}
            <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="flex items-start gap-2">
                <Volume2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-blue-900">
                  Usa los iconos de altavoz junto a los precios para escuchar la información en voz alta
                </p>
              </div>
            </div>

            <div className="text-xs text-gray-500 text-center pt-2 border-t">
              Los cambios se aplicarán a toda la página
            </div>
          </div>
        </Card>
      )}

      {/* Barra superior fija con controles rápidos */}
      <div className="fixed top-16 left-0 right-0 z-30 bg-[#F7D807] shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-[#003B02]">
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">Controles de accesibilidad disponibles →</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={decreaseFontSize}
              disabled={fontSize <= 80}
              className="px-3 py-1 bg-[#003B02] text-white rounded hover:bg-[#005803] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              aria-label="Disminuir tamaño de texto"
            >
              A-
            </button>
            
            <span className="text-xs text-[#003B02] hidden sm:inline min-w-[50px] text-center">
              {fontSize}%
            </span>
            
            <button
              onClick={increaseFontSize}
              disabled={fontSize >= 150}
              className="px-3 py-1 bg-[#003B02] text-white rounded hover:bg-[#005803] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Aumentar tamaño de texto"
            >
              A+
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
